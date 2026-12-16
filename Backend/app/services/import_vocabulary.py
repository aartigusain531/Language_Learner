import argparse
import json
import re
import requests

from app.services.vocabulary_db import get_db

DATASETS = {
    "en": "English",
    "ja": "Japanese",
    "fr": "French",
    "es": "Spanish",
    "ko": "Korean",
    "de": "German",
    "it": "Italian",
    "hi": "Hindi",
}

BASE_URL = "https://kaikki.org/dictionary"

# Prioritize useful everyday vocabulary.
PREFERRED_POS = {
    "noun", "verb", "adjective", "adverb",
    "pronoun", "determiner", "numeral",
    "interjection", "proper noun"
}

REJECTED_POS = {
    "suffix", "prefix", "infix", "circumfix",
    "character", "symbol", "punctuation",
    "letter", "diacritical mark"
}


def is_valid_entry(word, pos, language_code):
    if not word or not pos:
        return False

    if pos.lower() in REJECTED_POS:
        return False

    if pos.lower() not in PREFERRED_POS:
        return False

    if len(word) > 60:
        return False

    # Reject entries consisting only of punctuation or symbols.
    if not any(char.isalnum() for char in word):
        return False

    # Reject English-style standalone affixes.
    if language_code == "en" and (
        word.startswith("-") or word.endswith("-")
    ):
        return False

    return True


def import_language(language_code, limit):
    language = DATASETS[language_code]
    filename = f"kaikki.org-dictionary-{language}.jsonl"
    url = f"{BASE_URL}/{language}/{filename}"

    conn = get_db()
    imported = 0
    processed = 0
    rejected = 0

    print(f"\nStarting {language} import...")

    try:
        with requests.get(url, stream=True, timeout=(30, 120)) as response:
            response.raise_for_status()
            response.encoding = "utf-8"

            for line in response.iter_lines(decode_unicode=True):
                if not line:
                    continue

                try:
                    entry = json.loads(line)
                except (json.JSONDecodeError, TypeError):
                    continue

                if entry.get("lang_code") != language_code:
                    continue

                word = (entry.get("word") or "").strip()
                part_of_speech = (entry.get("pos") or "").strip()

                if not is_valid_entry(word, part_of_speech, language_code):
                    rejected += 1
                    continue

                meanings = []
                examples = []

                for sense in entry.get("senses", []):
                    for gloss in sense.get("glosses", []):
                        if gloss and gloss not in meanings:
                            meanings.append(gloss)

                    for example in sense.get("examples", []):
                        if example.get("type") == "example":
                            text = example.get("text", "").strip()
                            if text and text not in examples:
                                examples.append(text)

                meaning = "; ".join(meanings[:3])
                if not meaning:
                    rejected += 1
                    continue

                pronunciation = next(
                    (
                        sound.get("ipa", "")
                        for sound in entry.get("sounds", [])
                        if sound.get("ipa")
                    ),
                    ""
                )

                conn.execute(
                    """
                    INSERT OR IGNORE INTO vocabulary_words
                    (language_code, word, pronunciation, meaning,
                     part_of_speech, category_id, access_tier, source)
                    VALUES (?, ?, ?, ?, ?, 'general', 'free', 'kaikki')
                    """,
                    (language_code, word, pronunciation,
                     meaning, part_of_speech)
                )

                row = conn.execute(
                    """
                    SELECT id FROM vocabulary_words
                    WHERE language_code = ? AND word = ?
                    AND part_of_speech = ?
                    """,
                    (language_code, word, part_of_speech)
                ).fetchone()

                if not row:
                    continue

                word_id = row["id"]

                if language_code != "en":
                    conn.execute(
                        """
                        INSERT INTO vocabulary_translations
                        (word_id, language_code, translation)
                        SELECT ?, 'en', ?
                        WHERE NOT EXISTS (
                            SELECT 1 FROM vocabulary_translations
                            WHERE word_id = ? AND language_code = 'en'
                            AND translation = ?
                        )
                        """,
                        (word_id, meaning, word_id, meaning)
                    )

                for example in examples[:3]:
                    conn.execute(
                        """
                        INSERT INTO vocabulary_examples
                        (word_id, sentence)
                        SELECT ?, ?
                        WHERE NOT EXISTS (
                            SELECT 1 FROM vocabulary_examples
                            WHERE word_id = ? AND sentence = ?
                        )
                        """,
                        (word_id, example, word_id, example)
                    )

                imported += 1
                processed += 1

                if processed % 500 == 0:
                    conn.commit()
                    print(f"Processed: {processed} | Saved: {imported}")

                if limit and processed >= limit:
                    break

        conn.commit()
        print(f"\n{language} complete.")
        print(f"Accepted entries: {processed}")
        print(f"Rejected entries: {rejected}")

    finally:
        conn.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--language", choices=list(DATASETS), required=True)
    parser.add_argument("--limit", type=int, default=2000)
    args = parser.parse_args()

    import_language(args.language, args.limit)
