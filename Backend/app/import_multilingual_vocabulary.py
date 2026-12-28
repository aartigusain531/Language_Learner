import json
import sqlite3
from pathlib import Path

DB_PATH = Path(__file__).parent / "auvyant_import_test.db"
DATA_PATH = Path(__file__).parent / "data" / "multilingual_vocabulary.json"

LANGUAGES = {"en", "ja", "fr", "es", "ko", "de", "it", "hi", "th", "nl"}

def main():
    if not DATA_PATH.exists():
        raise FileNotFoundError(f"Dataset not found: {DATA_PATH}")

    data = json.loads(DATA_PATH.read_text(encoding="utf-8"))

    if not isinstance(data, list) or not data:
        raise ValueError("Dataset must be a non-empty JSON list.")

    db = sqlite3.connect(DB_PATH)
    db.execute("PRAGMA foreign_keys = ON")

    inserted = 0
    skipped = 0

    try:
        for item in data:
            word = item["english_word"].strip()
            subcategory = item["subcategory_id"].strip()
            category = item["category_id"].strip()
            localizations = item["localizations"]

            if not word:
                raise ValueError("English word cannot be empty.")

            if len(localizations) != 10:
                raise ValueError(f"{word}: exactly 10 localizations required.")

            codes = [loc["language_code"] for loc in localizations]
            if set(codes) != LANGUAGES or len(codes) != len(set(codes)):
                raise ValueError(f"{word}: incorrect or duplicate language codes.")

            for loc in localizations:
                if not loc.get("word", "").strip():
                    raise ValueError(f"{word}: missing translation for {loc['language_code']}.")

            exists = db.execute(
                "SELECT id FROM vocabulary_concepts WHERE LOWER(english_word)=LOWER(?)",
                (word,)
            ).fetchone()

            if exists:
                skipped += 1
                continue

            valid_subcategory = db.execute(
                "SELECT 1 FROM vocabulary_subcategories WHERE id=?",
                (subcategory,)
            ).fetchone()

            valid_category = db.execute(
                "SELECT 1 FROM vocabulary_categories WHERE id=?",
                (category,)
            ).fetchone()

            if not valid_subcategory:
                raise ValueError(f"Unknown subcategory: {subcategory}")

            if not valid_category:
                raise ValueError(f"Unknown category: {category}")

            cursor = db.execute("""
                INSERT INTO vocabulary_concepts
                (english_word, english_meaning, category_id,
                 subcategory_id, cefr_level, access_tier)
                VALUES (?, ?, ?, ?, ?, ?)
            """, (
                word,
                item.get("english_meaning", ""),
                category,
                subcategory,
                item.get("cefr_level", "A1"),
                item.get("access_tier", "free")
            ))

            concept_id = cursor.lastrowid

            for loc in localizations:
                db.execute("""
                    INSERT INTO vocabulary_localizations
                    (concept_id, language_code, word, romanization,
                     pronunciation, meaning)
                    VALUES (?, ?, ?, ?, ?, ?)
                """, (
                    concept_id,
                    loc["language_code"],
                    loc["word"].strip(),
                    loc.get("romanization"),
                    loc.get("pronunciation"),
                    loc.get("meaning")
                ))

            inserted += 1

        db.commit()
        print(f"Successfully inserted: {inserted}")
        print(f"Skipped existing words: {skipped}")

    except Exception:
        db.rollback()
        raise
    finally:
        db.close()

if __name__ == "__main__":
    main()
