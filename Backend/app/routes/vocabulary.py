from fastapi import APIRouter, Query
from app.services.vocabulary_db import get_db

router = APIRouter()


@router.get("/categories")
def get_categories(
    language_code: str = Query(..., min_length=2, max_length=10)
):
    conn = get_db()

    rows = conn.execute("""
        SELECT
            c.id,
            c.name,
            c.description,
            COUNT(w.id) AS word_count
        FROM vocabulary_categories c
        LEFT JOIN vocabulary_words w
            ON w.category_id = c.id
            AND w.language_code = ?
        GROUP BY c.id, c.name, c.description
        ORDER BY
            CASE WHEN c.id = 'general' THEN 1 ELSE 0 END,
            c.name
    """, (language_code,)).fetchall()

    conn.close()
    return [dict(row) for row in rows if row["word_count"] > 0]


@router.get("")
def get_vocabulary(
    language_code: str = Query(..., min_length=2, max_length=10),
    level: str | None = None,
    category_id: str | None = None,
    access_tier: str | None = None,
    search: str | None = None,
    limit: int = Query(100, ge=1, le=200),
    offset: int = Query(0, ge=0)
):
    sql = "SELECT * FROM vocabulary_words WHERE language_code = ?"
    params = [language_code]

    if level and level != "ALL":
        sql += " AND cefr_level = ?"
        params.append(level)

    if category_id:
        sql += " AND category_id = ?"
        params.append(category_id)

    if access_tier and access_tier != "ALL":
        sql += " AND access_tier = ?"
        params.append(access_tier)

    if search:
        sql += " AND (word LIKE ? OR meaning LIKE ?)"
        params.extend([f"%{search}%", f"%{search}%"])

    sql += " ORDER BY word LIMIT ? OFFSET ?"
    params.extend([limit, offset])

    conn = get_db()
    rows = conn.execute(sql, params).fetchall()

    results = []
    for row in rows:
        translations = conn.execute(
            "SELECT language_code, translation, romanization "
            "FROM vocabulary_translations WHERE word_id = ?",
            (row["id"],)
        ).fetchall()

        examples = conn.execute(
            "SELECT sentence, translation FROM vocabulary_examples "
            "WHERE word_id = ? LIMIT 5",
            (row["id"],)
        ).fetchall()

        results.append({
            "id": str(row["id"]),
            "languageCode": row["language_code"],
            "word": row["word"],
            "pronunciation": row["pronunciation"] or "",
            "categoryId": row["category_id"] or "general",
            "level": row["cefr_level"],
            "accessTier": row["access_tier"],
            "translations": [
                {
                    "languageCode": t["language_code"],
                    "meaning": t["translation"],
                    "romanization": t["romanization"]
                }
                for t in translations
            ],
            "examples": [dict(e) for e in examples],
            "meaning": row["meaning"] or "",
            "partOfSpeech": row["part_of_speech"] or ""
        })

    conn.close()

    return {
        "items": results,
        "count": len(results),
        "limit": limit,
        "offset": offset
    }
