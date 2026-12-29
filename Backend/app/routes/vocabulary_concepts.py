
from fastapi import APIRouter, HTTPException, Query
from pydantic import BaseModel, Field

from app.services.vocabulary_db import get_db
from app.services.supported_languages import LANGUAGE_CODES

router = APIRouter()


class Localization(BaseModel):
    language_code: str
    word: str = Field(min_length=1)
    romanization: str = ""
    pronunciation: str = ""
    audio_uri: str = ""
    meaning: str = ""


class ConceptCreate(BaseModel):
    english_word: str = Field(min_length=1)
    english_pronunciation: str = ""
    english_audio_uri: str = ""
    english_meaning: str = ""
    image_uri: str = ""
    category_id: str = "general"
    subcategory_id: str | None = None
    cefr_level: str | None = None
    access_tier: str = "free"
    localizations: list[Localization] = Field(default_factory=list)


def validate_language(language_code: str):
    if language_code not in LANGUAGE_CODES:
        raise HTTPException(400, f"Unsupported language: {language_code}")


def format_concept(concept, localization, examples):
    return {
        "id": concept["id"],
        "englishWord": concept["english_word"],
        "englishPronunciation": concept["english_pronunciation"],
        "englishAudioUri": concept["english_audio_uri"],
        "englishMeaning": concept["english_meaning"],
        "imageUri": concept["image_uri"],
        "categoryId": concept["category_id"],
        "subcategoryId": concept["subcategory_id"],
        "level": concept["cefr_level"],
        "accessTier": concept["access_tier"],
        "localization": dict(localization) if localization else None,
        "examples": [dict(row) for row in examples],
    }


@router.post("")
def create_concept(data: ConceptCreate):
    if data.access_tier not in ("free", "premium"):
        raise HTTPException(400, "Invalid access tier")

    if data.cefr_level and data.cefr_level not in (
        "A1", "A2", "B1", "B2", "C1", "C2"
    ):
        raise HTTPException(400, "Invalid CEFR level")

    for item in data.localizations:
        validate_language(item.language_code)

    conn = get_db()

    try:
        if data.subcategory_id:
            subcategory = conn.execute(
                "SELECT id FROM vocabulary_subcategories WHERE id = ?",
                (data.subcategory_id,)
            ).fetchone()

            if not subcategory:
                raise HTTPException(400, "Invalid subcategory ID")

        cursor = conn.execute("""
            INSERT INTO vocabulary_concepts (
                english_word, english_pronunciation,
                english_audio_uri, english_meaning,
                image_uri, category_id, subcategory_id,
                cefr_level, access_tier
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            data.english_word,
            data.english_pronunciation,
            data.english_audio_uri,
            data.english_meaning,
            data.image_uri,
            data.category_id,
            data.subcategory_id,
            data.cefr_level,
            data.access_tier,
        ))

        concept_id = cursor.lastrowid

        for item in data.localizations:
            conn.execute("""
                INSERT INTO vocabulary_localizations (
                    concept_id, language_code, word,
                    romanization, pronunciation, audio_uri, meaning
                ) VALUES (?, ?, ?, ?, ?, ?, ?)
            """, (
                concept_id,
                item.language_code,
                item.word,
                item.romanization,
                item.pronunciation,
                item.audio_uri,
                item.meaning,
            ))

        conn.commit()

        return {
            "message": "Vocabulary concept created",
            "id": concept_id,
        }

    except HTTPException:
        conn.rollback()
        raise

    except Exception:
        conn.rollback()
        raise

    finally:
        conn.close()


# Keep these routes before /{concept_id}.

@router.get("/topics")
def get_topics(language_code: str = Query(...)):
    validate_language(language_code)

    conn = get_db()

    try:
        rows = conn.execute("""
            SELECT
                t.id,
                t.name,
                t.description,
                t.sort_order,
                COUNT(DISTINCT s.id) AS subcategory_count,
                COUNT(DISTINCT vc.id) AS word_count
            FROM vocabulary_topics t
            LEFT JOIN vocabulary_subcategories s
                ON s.topic_id = t.id
            LEFT JOIN vocabulary_concepts vc
                ON vc.subcategory_id = s.id
            LEFT JOIN vocabulary_localizations vl
                ON vl.concept_id = vc.id
                AND vl.language_code = ?
            GROUP BY t.id, t.name, t.description, t.sort_order
            ORDER BY t.sort_order
        """, (language_code,)).fetchall()

        result = []

        for row in rows:
            item = dict(row)
            item["word_count"] = conn.execute("""
                SELECT COUNT(DISTINCT vc.id)
                FROM vocabulary_concepts vc
                INNER JOIN vocabulary_subcategories s
                    ON s.id = vc.subcategory_id
                INNER JOIN vocabulary_localizations vl
                    ON vl.concept_id = vc.id
                WHERE s.topic_id = ?
                  AND vl.language_code = ?
            """, (row["id"], language_code)).fetchone()[0]
            result.append(item)

        return result

    finally:
        conn.close()


@router.get("/subcategories")
def get_subcategories(
    topic_id: str | None = None,
    language_code: str = Query(...)
):
    validate_language(language_code)

    conn = get_db()

    try:
        query = """
            SELECT
                s.id,
                s.topic_id,
                s.name,
                s.description,
                s.sort_order,
                COUNT(DISTINCT vc.id) AS word_count
            FROM vocabulary_subcategories s
            LEFT JOIN vocabulary_concepts vc
                ON vc.subcategory_id = s.id
            LEFT JOIN vocabulary_localizations vl
                ON vl.concept_id = vc.id
                AND vl.language_code = ?
        """

        params = [language_code]

        if topic_id:
            query += " WHERE s.topic_id = ?"
            params.append(topic_id)

        query += """
            GROUP BY
                s.id, s.topic_id, s.name,
                s.description, s.sort_order
            ORDER BY s.sort_order
        """

        rows = conn.execute(query, params).fetchall()
        result = []

        for row in rows:
            item = dict(row)
            item["word_count"] = conn.execute("""
                SELECT COUNT(DISTINCT vc.id)
                FROM vocabulary_concepts vc
                INNER JOIN vocabulary_localizations vl
                    ON vl.concept_id = vc.id
                WHERE vc.subcategory_id = ?
                  AND vl.language_code = ?
            """, (row["id"], language_code)).fetchone()[0]
            result.append(item)

        return result

    finally:
        conn.close()


@router.get("/categories")
def get_concept_categories(language_code: str = Query(...)):
    validate_language(language_code)

    conn = get_db()

    try:
        rows = conn.execute("""
            SELECT
                c.id,
                c.name,
                c.description,
                COUNT(DISTINCT vc.id) AS word_count
            FROM vocabulary_categories c
            INNER JOIN vocabulary_concepts vc
                ON vc.category_id = c.id
            INNER JOIN vocabulary_localizations vl
                ON vl.concept_id = vc.id
                AND vl.language_code = ?
            GROUP BY c.id, c.name, c.description
            ORDER BY c.name COLLATE NOCASE
        """, (language_code,)).fetchall()

        return [dict(row) for row in rows]

    finally:
        conn.close()


@router.get("")
def list_concepts(
    language_code: str = Query(...),
    category_id: str | None = None,
    subcategory_id: str | None = None,
    level: str | None = None,
    access_tier: str | None = None,
    search: str | None = None,
    limit: int = Query(200, ge=1, le=500),
    offset: int = Query(0, ge=0),
):
    validate_language(language_code)

    if level and level not in ("A1", "A2", "B1", "B2", "C1", "C2"):
        raise HTTPException(400, "Invalid CEFR level")

    if access_tier and access_tier not in ("free", "premium"):
        raise HTTPException(400, "Invalid access tier")

    query = """
        SELECT
            vc.*,
            vl.language_code,
            vl.word AS target_word,
            vl.romanization,
            vl.pronunciation,
            vl.audio_uri AS target_audio_uri,
            vl.meaning AS target_meaning
        FROM vocabulary_concepts vc
        INNER JOIN vocabulary_localizations vl
            ON vl.concept_id = vc.id
            AND vl.language_code = ?
        WHERE 1 = 1
    """

    params = [language_code]

    if category_id:
        query += " AND vc.category_id = ?"
        params.append(category_id)

    if subcategory_id:
        query += " AND vc.subcategory_id = ?"
        params.append(subcategory_id)

    if level:
        query += " AND vc.cefr_level = ?"
        params.append(level)

    if access_tier:
        query += " AND vc.access_tier = ?"
        params.append(access_tier)

    if search and search.strip():
        query += """
            AND (
                vc.english_word LIKE ?
                OR vc.english_meaning LIKE ?
                OR vl.word LIKE ?
                OR vl.romanization LIKE ?
                OR vl.meaning LIKE ?
            )
        """
        term = f"%{search.strip()}%"
        params.extend([term] * 5)

    query += """
        ORDER BY
            CASE
                WHEN vc.subcategory_id = 'days_of_the_week' THEN
                    CASE vc.english_word
                        WHEN 'Monday' THEN 1
                        WHEN 'Tuesday' THEN 2
                        WHEN 'Wednesday' THEN 3
                        WHEN 'Thursday' THEN 4
                        WHEN 'Friday' THEN 5
                        WHEN 'Saturday' THEN 6
                        WHEN 'Sunday' THEN 7
                        WHEN 'Day' THEN 8
                        WHEN 'Day off' THEN 9
                        WHEN 'Daily' THEN 10
                        WHEN 'Every day' THEN 11
                        WHEN 'Weekday' THEN 12
                        WHEN 'Weekend' THEN 13
                        WHEN 'Working day' THEN 14
                        WHEN 'Today' THEN 15
                        WHEN 'Tomorrow' THEN 16
                        WHEN 'Yesterday' THEN 17
                        WHEN 'The day before yesterday' THEN 18
                        WHEN 'The day after tomorrow' THEN 19
                        WHEN 'Next week' THEN 20
                        ELSE 999
                    END

                WHEN vc.subcategory_id = 'months' THEN
                    CASE vc.english_word
                        WHEN 'January' THEN 1
                        WHEN 'February' THEN 2
                        WHEN 'March' THEN 3
                        WHEN 'April' THEN 4
                        WHEN 'May' THEN 5
                        WHEN 'June' THEN 6
                        WHEN 'July' THEN 7
                        WHEN 'August' THEN 8
                        WHEN 'September' THEN 9
                        WHEN 'October' THEN 10
                        WHEN 'November' THEN 11
                        WHEN 'December' THEN 12
                        ELSE 999
                    END

                ELSE 999
            END,
            vc.english_word COLLATE NOCASE
        LIMIT ? OFFSET ?
    """

    params.extend([limit, offset])

    conn = get_db()

    try:
        concepts = conn.execute(query, params).fetchall()

        items = []

        for concept in concepts:
            examples = conn.execute("""
                SELECT language_code, sentence, translation
                FROM vocabulary_concept_examples
                WHERE concept_id = ?
                  AND language_code IN (?, 'en')
                ORDER BY language_code
            """, (concept["id"], language_code)).fetchall()

            localization = {
                "language_code": concept["language_code"],
                "word": concept["target_word"],
                "romanization": concept["romanization"],
                "pronunciation": concept["pronunciation"],
                "audio_uri": concept["target_audio_uri"],
                "meaning": concept["target_meaning"],
            }

            items.append(
                format_concept(concept, localization, examples)
            )

        return {
            "items": items,
            "limit": limit,
            "offset": offset,
        }

    finally:
        conn.close()


@router.get("/{concept_id}")
def get_concept(concept_id: int):
    conn = get_db()

    try:
        concept = conn.execute("""
            SELECT * FROM vocabulary_concepts WHERE id = ?
        """, (concept_id,)).fetchone()

        if not concept:
            raise HTTPException(404, "Vocabulary concept not found")

        localizations = conn.execute("""
            SELECT language_code, word, romanization,
                   pronunciation, audio_uri, meaning
            FROM vocabulary_localizations
            WHERE concept_id = ?
            ORDER BY language_code
        """, (concept_id,)).fetchall()

        examples = conn.execute("""
            SELECT language_code, sentence, translation
            FROM vocabulary_concept_examples
            WHERE concept_id = ?
            ORDER BY language_code
        """, (concept_id,)).fetchall()

        return {
            "id": concept["id"],
            "englishWord": concept["english_word"],
            "englishPronunciation": concept["english_pronunciation"],
            "englishAudioUri": concept["english_audio_uri"],
            "englishMeaning": concept["english_meaning"],
            "imageUri": concept["image_uri"],
            "categoryId": concept["category_id"],
            "subcategoryId": concept["subcategory_id"],
            "level": concept["cefr_level"],
            "accessTier": concept["access_tier"],
            "localizations": [dict(row) for row in localizations],
            "examples": [dict(row) for row in examples],
        }

    finally:
        conn.close()
