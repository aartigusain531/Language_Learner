from app.services.vocabulary_db import get_db
from app.services.supported_languages import LANGUAGE_CODES


CEFR_LEVELS = {"A1", "A2", "B1", "B2", "C1", "C2"}
ACCESS_TIERS = {"free", "premium"}


def create_vocabulary_concept(data: dict) -> int:
    """
    Create one curated vocabulary concept with all 10 supported languages.

    Required:
        english_word
        english_meaning
        subcategory_id
        cefr_level
        localizations

    Optional:
        english_pronunciation
        english_audio_uri
        image_uri
        access_tier
        examples
    """

    if not isinstance(data, dict):
        raise ValueError("Concept data must be a dictionary.")

    english_word = data.get("english_word")
    english_meaning = data.get("english_meaning")
    subcategory_id = data.get("subcategory_id")
    cefr_level = data.get("cefr_level")
    access_tier = data.get("access_tier", "free")
    localizations = data.get("localizations")
    examples = data.get("examples", [])

    if not isinstance(english_word, str) or not english_word.strip():
        raise ValueError("English word is required.")

    if not isinstance(english_meaning, str) or not english_meaning.strip():
        raise ValueError("English meaning is required.")

    if not isinstance(subcategory_id, str) or not subcategory_id.strip():
        raise ValueError("Subcategory ID is required.")

    if cefr_level not in CEFR_LEVELS:
        raise ValueError("Invalid CEFR level.")

    if access_tier not in ACCESS_TIERS:
        raise ValueError("Invalid access tier.")

    if not isinstance(localizations, list):
        raise ValueError("Localizations must be a list.")

    if len(localizations) != len(LANGUAGE_CODES):
        raise ValueError("Exactly 10 localizations are required.")

    supplied_codes = []

    for item in localizations:
        if not isinstance(item, dict):
            raise ValueError("Each localization must be a dictionary.")

        language_code = item.get("language_code")
        word = item.get("word")

        if language_code not in LANGUAGE_CODES:
            raise ValueError(f"Unsupported language: {language_code}")

        if not isinstance(word, str) or not word.strip():
            raise ValueError(
                f"Missing word for language: {language_code}"
            )

        supplied_codes.append(language_code)

    if len(set(supplied_codes)) != len(supplied_codes):
        raise ValueError("Duplicate localization language codes found.")

    if set(supplied_codes) != LANGUAGE_CODES:
        raise ValueError("Every supported language must be provided.")

    if not isinstance(examples, list):
        raise ValueError("Examples must be a list.")

    for example in examples:
        if not isinstance(example, dict):
            raise ValueError("Each example must be a dictionary.")

        if example.get("language_code") not in LANGUAGE_CODES:
            raise ValueError("Invalid example language code.")

        sentence = example.get("sentence")

        if not isinstance(sentence, str) or not sentence.strip():
            raise ValueError("Example sentence is required.")

        translation = example.get("translation", "")

        if not isinstance(translation, str):
            raise ValueError("Example translation must be text.")

    conn = get_db()

    try:
        subcategory = conn.execute(
            """
            SELECT id
            FROM vocabulary_subcategories
            WHERE id = ?
            """,
            (subcategory_id.strip(),),
        ).fetchone()

        if not subcategory:
            raise ValueError("Invalid subcategory ID.")

        cursor = conn.execute(
            """
            INSERT INTO vocabulary_concepts (
                english_word,
                english_pronunciation,
                english_audio_uri,
                english_meaning,
                image_uri,
                category_id,
                subcategory_id,
                cefr_level,
                access_tier
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                english_word.strip(),
                data.get("english_pronunciation", ""),
                data.get("english_audio_uri", ""),
                english_meaning.strip(),
                data.get("image_uri", ""),
                subcategory_id.strip(),
                subcategory_id.strip(),
                cefr_level,
                access_tier,
            ),
        )

        concept_id = cursor.lastrowid

        for item in localizations:
            conn.execute(
                """
                INSERT INTO vocabulary_localizations (
                    concept_id,
                    language_code,
                    word,
                    romanization,
                    pronunciation,
                    audio_uri,
                    meaning
                )
                VALUES (?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    concept_id,
                    item["language_code"],
                    item["word"].strip(),
                    item.get("romanization", ""),
                    item.get("pronunciation", ""),
                    item.get("audio_uri", ""),
                    item.get("meaning", ""),
                ),
            )

        for example in examples:
            conn.execute(
                """
                INSERT INTO vocabulary_concept_examples (
                    concept_id,
                    language_code,
                    sentence,
                    translation
                )
                VALUES (?, ?, ?, ?)
                """,
                (
                    concept_id,
                    example["language_code"],
                    example["sentence"].strip(),
                    example.get("translation", ""),
                ),
            )

        conn.commit()
        return concept_id

    except Exception:
        conn.rollback()
        raise

    finally:
        conn.close()
