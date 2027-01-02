from app.services.vocabulary_db import get_db
from app.services.supported_languages import LANGUAGE_CODES

SUBCATEGORY_ID = "colors"
CATEGORY_ID = "basic_vocabulary"

FREE_COLORS = {
    "Red", "Blue", "Yellow", "Green", "Scarlet",
    "Purple", "Pink", "Black", "White", "Brown",
    "Gray", "Gold", "Navy Blue", "Turquoise", "Maroon",
    "Violet", "Indigo", "Lime Green", "Teal", "Rose Gold"
}

COLORS = [
    ("Red", "The color of ripe strawberries.", {
        "en": ("Red", ""), "es": ("rojo", ""), "fr": ("rouge", ""),
        "ja": ("赤", "aka"), "de": ("Rot", ""), "ko": ("빨간색", "ppalgansaek"),
        "it": ("rosso", ""), "hi": ("लाल", "laal"),
        "th": ("สีแดง", "si daeng"), "nl": ("rood", "")
    }),
    ("Blue", "The color of a clear sky.", {
        "en": ("Blue", ""), "es": ("azul", ""), "fr": ("bleu", ""),
        "ja": ("青", "ao"), "de": ("Blau", ""), "ko": ("파란색", "paransaek"),
        "it": ("blu", ""), "hi": ("नीला", "neela"),
        "th": ("สีน้ำเงิน", "si nam ngoen"), "nl": ("blauw", "")
    }),
    ("Yellow", "The color of the sun.", {
        "en": ("Yellow", ""), "es": ("amarillo", ""), "fr": ("jaune", ""),
        "ja": ("黄色", "kiiro"), "de": ("Gelb", ""), "ko": ("노란색", "noransaek"),
        "it": ("giallo", ""), "hi": ("पीला", "peela"),
        "th": ("สีเหลือง", "si lueang"), "nl": ("geel", "")
    }),
    ("Green", "The color of fresh grass.", {
        "en": ("Green", ""), "es": ("verde", ""), "fr": ("vert", ""),
        "ja": ("緑", "midori"), "de": ("Grün", ""), "ko": ("초록색", "choroksaek"),
        "it": ("verde", ""), "hi": ("हरा", "hara"),
        "th": ("สีเขียว", "si khiao"), "nl": ("groen", "")
    }),

    ("Purple", "A color made by combining red and blue.", {
        "en": ("Purple", ""), "es": ("morado", ""), "fr": ("violet", ""),
        "ja": ("紫", "murasaki"), "de": ("Lila", ""), "ko": ("보라색", "borasaek"),
        "it": ("viola", ""), "hi": ("बैंगनी", "baingani"),
        "th": ("สีม่วง", "si muang"), "nl": ("paars", "")
    }),
    ("Pink", "A light color associated with flowers.", {
        "en": ("Pink", ""), "es": ("rosa", ""), "fr": ("rose", ""),
        "ja": ("ピンク色", "pinku-iro"), "de": ("Rosa", ""),
        "ko": ("분홍색", "bunhongsaek"), "it": ("rosa", ""),
        "hi": ("गुलाबी", "gulabi"), "th": ("สีชมพู", "si chomphu"),
        "nl": ("roze", "")
    }),
    ("Black", "The darkest color.", {
        "en": ("Black", ""), "es": ("negro", ""), "fr": ("noir", ""),
        "ja": ("黒", "kuro"), "de": ("Schwarz", ""), "ko": ("검은색", "geomeunsaek"),
        "it": ("nero", ""), "hi": ("काला", "kaala"),
        "th": ("สีดำ", "si dam"), "nl": ("zwart", "")
    }),
    ("White", "The color of fresh snow.", {
        "en": ("White", ""), "es": ("blanco", ""), "fr": ("blanc", ""),
        "ja": ("白", "shiro"), "de": ("Weiß", ""), "ko": ("흰색", "huinsaek"),
        "it": ("bianco", ""), "hi": ("सफेद", "safed"),
        "th": ("สีขาว", "si khao"), "nl": ("wit", "")
    }),
    ("Brown", "The color of soil and tree bark.", {
        "en": ("Brown", ""), "es": ("marrón", ""), "fr": ("marron", ""),
        "ja": ("茶色", "chairo"), "de": ("Braun", ""), "ko": ("갈색", "galsaek"),
        "it": ("marrone", ""), "hi": ("भूरा", "bhoora"),
        "th": ("สีน้ำตาล", "si nam tan"), "nl": ("bruin", "")
    }),
    ("Gray", "A color between black and white.", {
        "en": ("Gray", ""), "es": ("gris", ""), "fr": ("gris", ""),
        "ja": ("灰色", "haiiro"), "de": ("Grau", ""), "ko": ("회색", "hoesaek"),
        "it": ("grigio", ""), "hi": ("धूसर", "dhoosar"),
        "th": ("สีเทา", "si thao"), "nl": ("grijs", "")
    }),
    ("Gold", "A yellow metallic color.", {
        "en": ("Gold", ""), "es": ("dorado", ""), "fr": ("doré", ""),
        "ja": ("金色", "kin-iro"), "de": ("Gold", ""), "ko": ("금색", "geumsaek"),
        "it": ("dorato", ""), "hi": ("सुनहरा", "sunahra"),
        "th": ("สีทอง", "si thong"), "nl": ("goudkleurig", "")
    }),
    ("Silver", "A shiny metallic gray color.", {
        "en": ("Silver", ""), "es": ("plateado", ""), "fr": ("argenté", ""),
        "ja": ("銀色", "gin-iro"), "de": ("Silber", ""),
        "ko": ("은색", "eunsaek"), "it": ("argentato", ""),
        "hi": ("चाँदी जैसा", "chaandi jaisa"),
        "th": ("สีเงิน", "si ngoen"), "nl": ("zilver", "")
    }),
    ("Beige", "A pale sandy color.", {
        "en": ("Beige", ""), "es": ("beige", ""), "fr": ("beige", ""),
        "ja": ("ベージュ", "beeju"), "de": ("Beige", ""),
        "ko": ("베이지색", "beijisaek"), "it": ("beige", ""),
        "hi": ("बेज", "bej"), "th": ("สีเบจ", "si bej"),
        "nl": ("beige", "")
    }),
    ("Navy Blue", "A very dark shade of blue.", {
        "en": ("Navy Blue", ""), "es": ("azul marino", ""),
        "fr": ("bleu marine", ""), "ja": ("紺色", "kon-iro"),
        "de": ("Marineblau", ""), "ko": ("남색", "namsaek"),
        "it": ("blu navy", ""), "hi": ("गहरा नीला", "gehra neela"),
        "th": ("สีน้ำเงินเข้ม", "si nam ngoen khem"),
        "nl": ("marineblauw", "")
    }),
    ("Turquoise", "A blue-green color like the sea.", {
        "en": ("Turquoise", ""), "es": ("turquesa", ""),
        "fr": ("turquoise", ""), "ja": ("ターコイズ色", "taakoizu-iro"),
        "de": ("Türkis", ""), "ko": ("청록색", "cheongnoksaek"),
        "it": ("turchese", ""), "hi": ("फ़िरोज़ी", "firozi"),
        "th": ("สีเทอร์ควอยซ์", "si thoe-khwoi"),
        "nl": ("turkoois", "")
    }),
    ("Maroon", "A deep reddish-brown color.", {
        "en": ("Maroon", ""), "es": ("granate", ""),
        "fr": ("bordeaux", ""), "ja": ("えんじ色", "enji-iro"),
        "de": ("Kastanienbraun", ""), "ko": ("적갈색", "jeokgalsaek"),
        "it": ("bordeaux", ""), "hi": ("गहरा लाल", "gehra laal"),
        "th": ("สีเลือดหมู", "si lueat mu"),
        "nl": ("kastanjebruin", "")
    }),
    ("Violet", "A color between blue and purple.", {
        "en": ("Violet", ""), "es": ("violeta", ""),
        "fr": ("violet", ""), "ja": ("すみれ色", "sumire-iro"),
        "de": ("Violett", ""), "ko": ("보라빛", "borabit"),
        "it": ("violetto", ""), "hi": ("जामुनी", "jamuni"),
        "th": ("สีม่วงอมฟ้า", "si muang om fa"),
        "nl": ("violet", "")
    }),
    ("Indigo", "A deep blue-purple color.", {
        "en": ("Indigo", ""), "es": ("índigo", ""),
        "fr": ("indigo", ""), "ja": ("藍色", "aiiro"),
        "de": ("Indigo", ""), "ko": ("남보라색", "namborasaek"),
        "it": ("indaco", ""), "hi": ("जामुनी नीला", "jamuni neela"),
        "th": ("สีคราม", "si khram"), "nl": ("indigo", "")
    }),
    ("Cyan", "A bright blue-green color.", {
        "en": ("Cyan", ""), "es": ("cian", ""), "fr": ("cyan", ""),
        "ja": ("シアン", "shian"), "de": ("Cyan", ""),
        "ko": ("시안색", "sian-saek"), "it": ("ciano", ""),
        "hi": ("सियान", "siyan"), "th": ("สีฟ้าอมเขียว", "si fa om khiao"),
        "nl": ("cyaan", "")
    }),
    ("Magenta", "A vivid purplish-red color.", {
        "en": ("Magenta", ""), "es": ("magenta", ""),
        "fr": ("magenta", ""), "ja": ("マゼンタ", "mazenta"),
        "de": ("Magenta", ""), "ko": ("마젠타색", "majenta-saek"),
        "it": ("magenta", ""), "hi": ("मैजेंटा", "majenta"),
        "th": ("สีม่วงแดง", "si muang daeng"),
        "nl": ("magenta", "")
    }),
    ("Lime Green", "A bright yellowish-green color.", {
        "en": ("Lime Green", ""), "es": ("verde lima", ""),
        "fr": ("vert citron", ""), "ja": ("ライムグリーン", "raimu-guriin"),
        "de": ("Limettengrün", ""), "ko": ("라임색", "raimsaek"),
        "it": ("verde lime", ""), "hi": ("नींबू हरा", "neembu hara"),
        "th": ("สีเขียวมะนาว", "si khiao manao"),
        "nl": ("limoengroen", "")
    }),
    ("Teal", "A medium blue-green color.", {
        "en": ("Teal", ""), "es": ("verde azulado", ""),
        "fr": ("bleu sarcelle", ""), "ja": ("青緑色", "aomidori-iro"),
        "de": ("Blaugrün", ""), "ko": ("청록색", "cheongnoksaek"),
        "it": ("verde petrolio", ""), "hi": ("नील हरित", "neel harit"),
        "th": ("สีเขียวอมฟ้า", "si khiao om fa"),
        "nl": ("blauwgroen", "")
    }),
    ("Coral", "A warm pinkish-orange color.", {
        "en": ("Coral", ""), "es": ("coral", ""),
        "fr": ("corail", ""), "ja": ("コーラル色", "kooraru-iro"),
        "de": ("Koralle", ""), "ko": ("산호색", "sanho-saek"),
        "it": ("corallo", ""), "hi": ("मूंगा रंग", "moonga rang"),
        "th": ("สีปะการัง", "si pakarang"),
        "nl": ("koraalrood", "")
    }),

    ("Lavender", "A soft pale purple color.", {
        "en": ("Lavender", ""), "es": ("lavanda", ""),
        "fr": ("lavande", ""), "ja": ("ラベンダー色", "rabendaa-iro"),
        "de": ("Lavendel", ""), "ko": ("라벤더색", "rabendeosaek"),
        "it": ("lavanda", ""), "hi": ("हल्का बैंगनी", "halka baingani"),
        "th": ("สีลาเวนเดอร์", "si lavender"),
        "nl": ("lavendel", "")
    }),
    ("Mint Green", "A light fresh green color.", {
        "en": ("Mint Green", ""), "es": ("verde menta", ""),
        "fr": ("vert menthe", ""), "ja": ("ミントグリーン", "minto-guriin"),
        "de": ("Minzgrün", ""), "ko": ("민트색", "minteusaek"),
        "it": ("verde menta", ""), "hi": ("पुदीना हरा", "pudina hara"),
        "th": ("สีเขียวมิ้นต์", "si khiao mint"),
        "nl": ("mintgroen", "")
    }),
    ("Olive Green", "A muted green color like olives.", {
        "en": ("Olive Green", ""), "es": ("verde oliva", ""),
        "fr": ("vert olive", ""), "ja": ("オリーブ色", "oriibu-iro"),
        "de": ("Olivgrün", ""), "ko": ("올리브색", "ollibeusaek"),
        "it": ("verde oliva", ""), "hi": ("जैतूनी हरा", "jaitooni hara"),
        "th": ("สีเขียวมะกอก", "si khiao makok"),
        "nl": ("olijfgroen", "")
    }),
    ("Cream", "A soft pale yellow-white color.", {
        "en": ("Cream", ""), "es": ("crema", ""),
        "fr": ("crème", ""), "ja": ("クリーム色", "kuriimu-iro"),
        "de": ("Cremefarben", ""), "ko": ("크림색", "keurimsaek"),
        "it": ("color crema", ""), "hi": ("क्रीम रंग", "cream rang"),
        "th": ("สีครีม", "si khriim"), "nl": ("crèmekleurig", "")
    }),
    ("Charcoal", "A very dark gray color.", {
        "en": ("Charcoal", ""), "es": ("gris carbón", ""),
        "fr": ("gris anthracite", ""), "ja": ("チャコールグレー", "chaakooru-guree"),
        "de": ("Anthrazit", ""), "ko": ("차콜색", "chakolsaek"),
        "it": ("grigio antracite", ""), "hi": ("गहरा स्लेटी", "gehra slatee"),
        "th": ("สีเทาเข้ม", "si thao khem"),
        "nl": ("antraciet", "")
    }),
    ("Burgundy", "A dark red color with a purple tone.", {
        "en": ("Burgundy", ""), "es": ("burdeos", ""),
        "fr": ("bordeaux", ""), "ja": ("バーガンディ色", "baagandi-iro"),
        "de": ("Burgunderrot", ""), "ko": ("버건디색", "beogeondisaek"),
        "it": ("bordeaux", ""), "hi": ("गहरा बरगंडी", "gehra burgundy"),
        "th": ("สีเบอร์กันดี", "si boe-kan-di"),
        "nl": ("bordeauxrood", "")
    }),
    ("Ivory", "A soft off-white color.", {
        "en": ("Ivory", ""), "es": ("marfil", ""),
        "fr": ("ivoire", ""), "ja": ("アイボリー", "aiborii"),
        "de": ("Elfenbein", ""), "ko": ("아이보리색", "aiborisaek"),
        "it": ("avorio", ""), "hi": ("हाथीदांत रंग", "haathidaant rang"),
        "th": ("สีงาช้าง", "si nga chang"),
        "nl": ("ivoorkleurig", "")
    }),
    ("Scarlet","A bright, vivid red color.",{
        "en": ("Scarlet", ""),
        "es": ("Escarlata", ""),
        "fr": ("Écarlate", ""),
        "ja": ("スカーレット", "Sukaaretto"),
        "de": ("Scharlachrot", ""),
        "ko": ("주홍색", "Juhongsaek"),
        "it": ("Scarlatto", ""),
        "hi": ("गहरा लाल", "Gahra laal"),
        "th": ("สีแดงสด", "Si daeng sot"),
        "nl": ("Scharlakenrood", ""),
    },),
    ("Rose Gold","A soft metallic color combining pink and gold.", {
        "en": ("Rose Gold", ""),
        "es": ("Oro rosa", ""),
        "fr": ("Or rose", ""),
        "ja": ("ローズゴールド", "Roozu Goorudo"),
        "de": ("Roségold", ""),
        "ko": ("로즈 골드", "Rojeu Goldeu"),
        "it": ("Oro rosa", ""),
        "hi": ("रोज़ गोल्ड", "Roz gold"),
        "th": ("สีโรสโกลด์", "Si rose gold"),
        "nl": ("Roségoud", ""),
    },),
]


def main():
    if len(COLORS) != 32:
        raise ValueError(f"Expected 32 colors, found {len(COLORS)}")

    if len(FREE_COLORS) != 20:
        raise ValueError(f"Expected 20 free colors, found {len(FREE_COLORS)}")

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
        reused = 0

        for english_word, meaning, translations in COLORS:
            access_tier = "free" if english_word in FREE_COLORS else "premium"
            cefr_level = "A1" if access_tier == "free" else "A2"

            if set(translations) != expected:
                raise ValueError(f"Language mismatch for {english_word}")

            existing = conn.execute(
                """
                SELECT id, subcategory_id
                FROM vocabulary_concepts
                WHERE LOWER(english_word) = LOWER(?)
                """,
                (english_word,)
            ).fetchone()

            if existing:
                concept_id = existing["id"]

                if existing["subcategory_id"] == SUBCATEGORY_ID:
                    skipped += 1
                else:
                    reused += 1

                conn.execute(
                    """
                    UPDATE vocabulary_concepts
                    SET access_tier = ?, cefr_level = ?
                    WHERE id = ?
                    """,
                    (access_tier, cefr_level, concept_id)
                )

                for code, (word, romanization) in translations.items():
                    conn.execute(
                        """
                        INSERT OR IGNORE INTO vocabulary_localizations
                        (concept_id, language_code, word, romanization)
                        VALUES (?, ?, ?, ?)
                        """,
                        (concept_id, code, word, romanization)
                    )

                continue

            cursor = conn.execute(
                """
                INSERT INTO vocabulary_concepts (
                    english_word, english_meaning, category_id,
                    subcategory_id, cefr_level, access_tier
                ) VALUES (?, ?, ?, ?, ?, ?)
                """,
                (english_word, meaning, CATEGORY_ID, SUBCATEGORY_ID,
                 cefr_level, access_tier)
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

        print(f"New concepts added: {added}")
        print(f"Existing concepts skipped: {skipped}")
        print(f"Existing concepts reused: {reused}")

        counts = conn.execute(
            """
            SELECT access_tier, COUNT(*)
            FROM vocabulary_concepts
            WHERE subcategory_id = ?
            GROUP BY access_tier
            """,
            (SUBCATEGORY_ID,)
        ).fetchall()

        print("Colors access tiers:")
        for tier, count in counts:
            print(f"  {tier}: {count}")

    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()


if __name__ == "__main__":
    main()  
     
     
         

          
    