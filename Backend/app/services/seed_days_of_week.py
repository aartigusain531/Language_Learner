from app.services.vocabulary_db import get_db
from app.services.supported_languages import LANGUAGE_CODES

SUBCATEGORY_ID = "days_of_the_week"
CATEGORY_ID = "basic_vocabulary"

WORDS = [
    {
        "en": "Monday", "access_tier": "free", "meaning": "The first day of the working week.",
        "translations": {
            "en": ("Monday", ""), "es": ("lunes", ""), "fr": ("lundi", ""),
            "ja": ("月曜日", "getsuyōbi"), "de": ("Montag", ""),
            "ko": ("월요일", "woryoil"), "it": ("lunedì", ""),
            "hi": ("सोमवार", "somvaar"), "th": ("วันจันทร์", ""),
            "nl": ("maandag", "")
        }
    },
    {
        "en": "Tuesday", "access_tier": "free", "meaning": "The day after Monday.",
        "translations": {
            "en": ("Tuesday", ""), "es": ("martes", ""), "fr": ("mardi", ""),
            "ja": ("火曜日", "kayōbi"), "de": ("Dienstag", ""),
            "ko": ("화요일", "hwayoil"), "it": ("martedì", ""),
            "hi": ("मंगलवार", "mangalvaar"), "th": ("วันอังคาร", ""),
            "nl": ("dinsdag", "")
        }
    },
    {
        "en": "Wednesday", "access_tier": "free", "meaning": "The day after Tuesday.",
        "translations": {
            "en": ("Wednesday", ""), "es": ("miércoles", ""), "fr": ("mercredi", ""),
            "ja": ("水曜日", "suiyōbi"), "de": ("Mittwoch", ""),
            "ko": ("수요일", "suyoil"), "it": ("mercoledì", ""),
            "hi": ("बुधवार", "budhvaar"), "th": ("วันพุธ", ""),
            "nl": ("woensdag", "")
        }
    },
    {
        "en": "Thursday", "access_tier": "free", "meaning": "The day after Wednesday.",
        "translations": {
            "en": ("Thursday", ""), "es": ("jueves", ""), "fr": ("jeudi", ""),
            "ja": ("木曜日", "mokuyōbi"), "de": ("Donnerstag", ""),
            "ko": ("목요일", "mogyoil"), "it": ("giovedì", ""),
            "hi": ("गुरुवार", "guruvaar"), "th": ("วันพฤหัสบดี", ""),
            "nl": ("donderdag", "")
        }
    },
    {
        "en": "Friday", "access_tier": "free", "meaning": "The day after Thursday.",
        "translations": {
            "en": ("Friday", ""), "es": ("viernes", ""), "fr": ("vendredi", ""),
            "ja": ("金曜日", "kin'yōbi"), "de": ("Freitag", ""),
            "ko": ("금요일", "geumyoil"), "it": ("venerdì", ""),
            "hi": ("शुक्रवार", "shukravaar"), "th": ("วันศุกร์", ""),
            "nl": ("vrijdag", "")
        }
    },
    {
        "en": "Saturday", "access_tier": "free", "meaning": "The day after Friday.",
        "translations": {
            "en": ("Saturday", ""), "es": ("sábado", ""), "fr": ("samedi", ""),
            "ja": ("土曜日", "doyōbi"), "de": ("Samstag", ""),
            "ko": ("토요일", "toyoil"), "it": ("sabato", ""),
            "hi": ("शनिवार", "shanivaar"), "th": ("วันเสาร์", ""),
            "nl": ("zaterdag", "")
        }
    },
    {
        "en": "Sunday", "access_tier": "free", "meaning": "The day after Saturday.",
        "translations": {
            "en": ("Sunday", ""), "es": ("domingo", ""), "fr": ("dimanche", ""),
            "ja": ("日曜日", "nichiyōbi"), "de": ("Sonntag", ""),
            "ko": ("일요일", "iryoil"), "it": ("domenica", ""),
            "hi": ("रविवार", "ravivaar"), "th": ("วันอาทิตย์", ""),
            "nl": ("zondag", "")
        }
    },
    {
        "en": "Weekday", "access_tier": "premium", "meaning": "A day from Monday to Friday.",
        "translations": {
            "en": ("Weekday", ""), "es": ("día laborable", ""), "fr": ("jour de semaine", ""),
            "ja": ("平日", "heijitsu"), "de": ("Wochentag", ""),
            "ko": ("평일", "pyeongil"), "it": ("giorno feriale", ""),
            "hi": ("कार्यदिवस", "kaaryadivas"), "th": ("วันธรรมดา", ""),
            "nl": ("werkdag", "")
        }
    },
    {
        "en": "Weekend", "access_tier": "premium", "meaning": "Saturday and Sunday.",
        "translations": {
            "en": ("Weekend", ""), "es": ("fin de semana", ""), "fr": ("week-end", ""),
            "ja": ("週末", "shūmatsu"), "de": ("Wochenende", ""),
            "ko": ("주말", "jumal"), "it": ("fine settimana", ""),
            "hi": ("सप्ताहांत", "saptahaant"), "th": ("วันหยุดสุดสัปดาห์", ""),
            "nl": ("weekend", "")
        }
    },
    {
        "en": "Day", "access_tier": "premium", "meaning": "A period of 24 hours.",
        "translations": {
            "en": ("Day", ""), "es": ("día", ""), "fr": ("jour", ""),
            "ja": ("日", "hi"), "de": ("Tag", ""),
            "ko": ("날", "nal"), "it": ("giorno", ""),
            "hi": ("दिन", "din"), "th": ("วัน", "wan"),
            "nl": ("dag", "")
        }
    },
    {
        "en": "Today", "access_tier": "premium", "meaning": "The present day.",
        "translations": {
            "en": ("Today", ""), "es": ("hoy", ""), "fr": ("aujourd'hui", ""),
            "ja": ("今日", "kyō"), "de": ("heute", ""),
            "ko": ("오늘", "oneul"), "it": ("oggi", ""),
            "hi": ("आज", "aaj"), "th": ("วันนี้", "wan-níi"),
            "nl": ("vandaag", "")
        }
    },
    {
        "en": "Tomorrow", "access_tier": "premium", "meaning": "The day after today.",
        "translations": {
            "en": ("Tomorrow", ""), "es": ("mañana", ""), "fr": ("demain", ""),
            "ja": ("明日", "ashita"), "de": ("morgen", ""),
            "ko": ("내일", "naeil"), "it": ("domani", ""),
            "hi": ("कल", "kal"), "th": ("พรุ่งนี้", "phrûng-níi"),
            "nl": ("morgen", "")
        }
    },
    {
        "en": "Yesterday", "access_tier": "premium", "meaning": "The day before today.",
        "translations": {
            "en": ("Yesterday", ""), "es": ("ayer", ""), "fr": ("hier", ""),
            "ja": ("昨日", "kinō"), "de": ("gestern", ""),
            "ko": ("어제", "eoje"), "it": ("ieri", ""),
            "hi": ("बीता हुआ कल", "beeta hua kal"), "th": ("เมื่อวาน", "muea-waan"),
            "nl": ("gisteren", "")
        }
    },
    {
        "en": "Every day", "access_tier": "premium", "meaning": "On each day.",
        "translations": {
            "en": ("Every day", ""), "es": ("todos los días", ""), "fr": ("tous les jours", ""),
            "ja": ("毎日", "mainichi"), "de": ("jeden Tag", ""),
            "ko": ("매일", "maeil"), "it": ("ogni giorno", ""),
            "hi": ("हर दिन", "har din"), "th": ("ทุกวัน", "thúk wan"),
            "nl": ("elke dag", "")
        }
    },
    {
        "en": "Daily", "access_tier": "premium", "meaning": "Happening or done every day.",
        "translations": {
            "en": ("Daily", ""), "es": ("diario", ""), "fr": ("quotidien", ""),
            "ja": ("毎日の", "mainichi no"), "de": ("täglich", ""),
            "ko": ("매일의", "maeil-ui"), "it": ("quotidiano", ""),
            "hi": ("दैनिक", "dainik"), "th": ("ประจำวัน", "prajam-wan"),
            "nl": ("dagelijks", "")
        }
    },
    {
        "en": "Day off", "access_tier": "premium", "meaning": "A day when you do not have to work or study.",
        "translations": {
            "en": ("Day off", ""), "es": ("día libre", ""), "fr": ("jour de repos", ""),
            "ja": ("休みの日", "yasumi no hi"), "de": ("freier Tag", ""),
            "ko": ("쉬는 날", "swineun nal"), "it": ("giorno libero", ""),
            "hi": ("छुट्टी का दिन", "chhutti ka din"), "th": ("วันหยุด", "wan-yut"),
            "nl": ("vrije dag", "")
        }
    },
    {
        "en": "Working day", "access_tier": "premium", "meaning": "A day when people normally work.",
        "translations": {
            "en": ("Working day", ""), "es": ("día laborable", ""), "fr": ("jour ouvrable", ""),
            "ja": ("営業日", "eigyōbi"), "de": ("Arbeitstag", ""),
            "ko": ("근무일", "geunmuil"), "it": ("giorno lavorativo", ""),
            "hi": ("कामकाजी दिन", "kaamkaaji din"), "th": ("วันทำงาน", "wan-tham-ngaan"),
            "nl": ("werkdag", "")
        }
    },
    {
        "en": "The day before yesterday", "access_tier": "premium", "meaning": "Two days before today.",
        "translations": {
            "en": ("The day before yesterday", ""), "es": ("anteayer", ""), "fr": ("avant-hier", ""),
            "ja": ("一昨日", "ototoi"), "de": ("vorgestern", ""),
            "ko": ("그저께", "geujeokke"), "it": ("l'altro ieri", ""),
            "hi": ("परसों", "parson"), "th": ("เมื่อวานซืน", "muea-waan-suen"),
            "nl": ("eergisteren", "")
        }
    },
    {
        "en": "The day after tomorrow", "access_tier": "premium", "meaning": "Two days after today.",
        "translations": {
            "en": ("The day after tomorrow", ""), "es": ("pasado mañana", ""), "fr": ("après-demain", ""),
            "ja": ("明後日", "asatte"), "de": ("übermorgen", ""),
            "ko": ("모레", "more"), "it": ("dopodomani", ""),
            "hi": ("परसों", "parson"), "th": ("มะรืนนี้", "ma-reun-nii"),
            "nl": ("overmorgen", "")
        }
    },
    {
        "en": "Next week", "access_tier": "premium", "meaning": "The week after the current week.",
        "translations": {
            "en": ("Next week", ""), "es": ("la próxima semana", ""), "fr": ("la semaine prochaine", ""),
            "ja": ("来週", "raishū"), "de": ("nächste Woche", ""),
            "ko": ("다음 주", "daeum ju"), "it": ("la prossima settimana", ""),
            "hi": ("अगले सप्ताह", "agle saptah"), "th": ("สัปดาห์หน้า", "sapda naa"),
            "nl": ("volgende week", "")
        }
    },
]

def main():
    if len(WORDS) != 20:
        raise ValueError(f"Expected 20 entries, found {len(WORDS)}")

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
            raise ValueError(
                f"Unexpected parent topic: {subcategory['topic_id']}"
            )

        added = 0
        skipped = 0

        for item in WORDS:
            translations = item["translations"]
            if set(translations) != expected:
                raise ValueError(
                    f"Language mismatch for {item['en']}: "
                    f"{set(translations) ^ expected}"
                )

            existing = conn.execute(
                """
                SELECT id FROM vocabulary_concepts
                WHERE english_word = ? AND subcategory_id = ?
                """,
                (item["en"], SUBCATEGORY_ID)
            ).fetchone()

            if existing:
                conn.execute(
                    "UPDATE vocabulary_concepts SET access_tier = ? WHERE id = ?",
                    (item["access_tier"], existing["id"])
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
                (
                    item["en"], item["meaning"], CATEGORY_ID,
                    SUBCATEGORY_ID, "A1", item["access_tier"]
                )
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

        localization_counts = conn.execute(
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

        print(f"New concepts added: {added}")
        print(f"Existing concepts skipped: {skipped}")
        print(f"Total concepts in Days of the Week: {total}")
        print("Localization counts:")
        for code, count in localization_counts:
            print(f"  {code}: {count}")

    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()


if __name__ == "__main__":
    main()
