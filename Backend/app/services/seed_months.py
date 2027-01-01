from app.services.vocabulary_db import get_db
from app.services.supported_languages import LANGUAGE_CODES

SUBCATEGORY_ID = "months"
CATEGORY_ID = "basic_vocabulary"

MONTHS = [
    ("January", "The first month of the year.", {
        "en": ("January", ""), "es": ("enero", ""), "fr": ("janvier", ""),
        "ja": ("1月", "ichigatsu"), "de": ("Januar", ""),
        "ko": ("1월", "irwol"), "it": ("gennaio", ""),
        "hi": ("जनवरी", "janavari"), "th": ("มกราคม", "mokkharakhom"),
        "nl": ("januari", "")
    }),
    ("February", "The second month of the year.", {
        "en": ("February", ""), "es": ("febrero", ""), "fr": ("février", ""),
        "ja": ("2月", "nigatsu"), "de": ("Februar", ""),
        "ko": ("2월", "iwol"), "it": ("febbraio", ""),
        "hi": ("फ़रवरी", "faravari"), "th": ("กุมภาพันธ์", "kumphaphan"),
        "nl": ("februari", "")
    }),
    ("March", "The third month of the year.", {
        "en": ("March", ""), "es": ("marzo", ""), "fr": ("mars", ""),
        "ja": ("3月", "sangatsu"), "de": ("März", ""),
        "ko": ("3월", "samwol"), "it": ("marzo", ""),
        "hi": ("मार्च", "maarch"), "th": ("มีนาคม", "miinakhom"),
        "nl": ("maart", "")
    }),
    ("April", "The fourth month of the year.", {
        "en": ("April", ""), "es": ("abril", ""), "fr": ("avril", ""),
        "ja": ("4月", "shigatsu"), "de": ("April", ""),
        "ko": ("4월", "sawol"), "it": ("aprile", ""),
        "hi": ("अप्रैल", "aprail"), "th": ("เมษายน", "mesayon"),
        "nl": ("april", "")
    }),
    ("May", "The fifth month of the year.", {
        "en": ("May", ""), "es": ("mayo", ""), "fr": ("mai", ""),
        "ja": ("5月", "gogatsu"), "de": ("Mai", ""),
        "ko": ("5월", "owol"), "it": ("maggio", ""),
        "hi": ("मई", "mai"), "th": ("พฤษภาคม", "phruetsaphakhom"),
        "nl": ("mei", "")
    }),
    ("June", "The sixth month of the year.", {
        "en": ("June", ""), "es": ("junio", ""), "fr": ("juin", ""),
        "ja": ("6月", "rokugatsu"), "de": ("Juni", ""),
        "ko": ("6월", "yuwol"), "it": ("giugno", ""),
        "hi": ("जून", "joon"), "th": ("มิถุนายน", "mithunayon"),
        "nl": ("juni", "")
    }),
    ("July", "The seventh month of the year.", {
        "en": ("July", ""), "es": ("julio", ""), "fr": ("juillet", ""),
        "ja": ("7月", "shichigatsu"), "de": ("Juli", ""),
        "ko": ("7월", "chirwol"), "it": ("luglio", ""),
        "hi": ("जुलाई", "julaai"), "th": ("กรกฎาคม", "karakadaakhom"),
        "nl": ("juli", "")
    }),
    ("August", "The eighth month of the year.", {
        "en": ("August", ""), "es": ("agosto", ""), "fr": ("août", ""),
        "ja": ("8月", "hachigatsu"), "de": ("August", ""),
        "ko": ("8월", "parwol"), "it": ("agosto", ""),
        "hi": ("अगस्त", "agast"), "th": ("สิงหาคม", "singhakhom"),
        "nl": ("augustus", "")
    }),
    ("September", "The ninth month of the year.", {
        "en": ("September", ""), "es": ("septiembre", ""), "fr": ("septembre", ""),
        "ja": ("9月", "kugatsu"), "de": ("September", ""),
        "ko": ("9월", "guwol"), "it": ("settembre", ""),
        "hi": ("सितंबर", "sitambar"), "th": ("กันยายน", "kanyayon"),
        "nl": ("september", "")
    }),
    ("October", "The tenth month of the year.", {
        "en": ("October", ""), "es": ("octubre", ""), "fr": ("octobre", ""),
        "ja": ("10月", "jūgatsu"), "de": ("Oktober", ""),
        "ko": ("10월", "siwol"), "it": ("ottobre", ""),
        "hi": ("अक्टूबर", "aktubar"), "th": ("ตุลาคม", "tulakhom"),
        "nl": ("oktober", "")
    }),
    ("November", "The eleventh month of the year.", {
        "en": ("November", ""), "es": ("noviembre", ""), "fr": ("novembre", ""),
        "ja": ("11月", "jūichigatsu"), "de": ("November", ""),
        "ko": ("11월", "sibirwol"), "it": ("novembre", ""),
        "hi": ("नवंबर", "navambar"), "th": ("พฤศจิกายน", "phruetsachikayon"),
        "nl": ("november", "")
    }),
    ("December", "The twelfth month of the year.", {
        "en": ("December", ""), "es": ("diciembre", ""), "fr": ("décembre", ""),
        "ja": ("12月", "jūnigatsu"), "de": ("Dezember", ""),
        "ko": ("12월", "sibiwol"), "it": ("dicembre", ""),
        "hi": ("दिसंबर", "disambar"), "th": ("ธันวาคม", "thanwakhom"),
        "nl": ("december", "")
    }),
]


def main():
    if len(MONTHS) != 12:
        raise ValueError(f"Expected 12 months, found {len(MONTHS)}")

    expected = set(LANGUAGE_CODES)
    conn = get_db()

    try:
        subcategory = conn.execute(
            "SELECT topic_id FROM vocabulary_subcategories WHERE id = ?",
            (SUBCATEGORY_ID,)
        ).fetchone()

        if not subcategory:
            raise ValueError(f"Subcategory not found: {SUBCATEGORY_ID}")

        if subcategory["topic_id"] != CATEGORY_ID:
            raise ValueError(f"Unexpected parent topic: {subcategory['topic_id']}")

        added = 0
        skipped = 0

        for english_word, meaning, translations in MONTHS:
            if set(translations) != expected:
                raise ValueError(f"Language mismatch for {english_word}")

            existing = conn.execute(
                """
                SELECT id FROM vocabulary_concepts
                WHERE english_word = ? AND subcategory_id = ?
                """,
                (english_word, SUBCATEGORY_ID)
            ).fetchone()

            if existing:
                conn.execute(
                    "UPDATE vocabulary_concepts SET access_tier = ? WHERE id = ?",
                    ("free", existing["id"])
                )
                skipped += 1
                continue

            cursor = conn.execute(
                """
                INSERT INTO vocabulary_concepts (
                    english_word, english_meaning, category_id,
                    subcategory_id, cefr_level, access_tier
                ) VALUES (?, ?, ?, ?, ?, ?)
                """,
                (english_word, meaning, CATEGORY_ID, SUBCATEGORY_ID, "A1", "free")
            )

            concept_id = cursor.lastrowid

            for code, (word, romanization) in translations.items():
                conn.execute(
                    """
                    INSERT INTO vocabulary_localizations (
                        concept_id, language_code, word, romanization
                    ) VALUES (?, ?, ?, ?)
                    """,
                    (concept_id, code, word, romanization)
                )

            added += 1

        conn.commit()

        total = conn.execute(
            "SELECT COUNT(*) FROM vocabulary_concepts WHERE subcategory_id = ?",
            (SUBCATEGORY_ID,)
        ).fetchone()[0]

        print(f"New concepts added: {added}")
        print(f"Existing concepts skipped: {skipped}")
        print(f"Total concepts in Months: {total}")

        counts = conn.execute(
            """
            SELECT l.language_code, COUNT(*)
            FROM vocabulary_localizations l
            JOIN vocabulary_concepts c ON c.id = l.concept_id
            WHERE c.subcategory_id = ?
            GROUP BY l.language_code
            ORDER BY l.language_code
            """,
            (SUBCATEGORY_ID,)
        ).fetchall()

        print("Localization counts:")
        for code, count in counts:
            print(f"  {code}: {count}")

    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()


if __name__ == "__main__":
    main()
