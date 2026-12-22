from app.services.vocabulary_db import get_db

LANGUAGES = [
    "en", "es", "fr", "ja", "de",
    "ko", "it", "hi", "th", "nl"
]

CATEGORIES = [
    ("fruits", "Fruits", "Common fruit names"),
    ("colors", "Colors", "Common colors"),
    ("greetings", "Greetings", "Everyday greetings and polite expressions"),
    ("food", "Food and Drinks", "Common food and drinks"),
]

# Each word contains translations in this order:
# English, Spanish, French, Japanese, German,
# Korean, Italian, Hindi, Thai, Dutch.
WORDS = [
    ("Apple", "A common fruit", "fruits",
     ["apple", "manzana", "pomme", "りんご", "Apfel",
      "사과", "mela", "सेब", "แอปเปิล", "appel"]),
    ("Banana", "A long yellow fruit", "fruits",
     ["banana", "plátano", "banane", "バナナ", "Banane",
      "바나나", "banana", "केला", "กล้วย", "banaan"]),
    ("Orange", "A round citrus fruit", "fruits",
     ["orange", "naranja", "orange", "オレンジ", "Orange",
      "오렌지", "arancia", "संतरा", "ส้ม", "sinaasappel"]),
    ("Mango", "A sweet tropical fruit", "fruits",
     ["mango", "mango", "mangue", "マンゴー", "Mango",
      "망고", "mango", "आम", "มะม่วง", "mango"]),
    ("Grape", "A small round fruit", "fruits",
     ["grape", "uva", "raisin", "ぶどう", "Traube",
      "포도", "uva", "अंगूर", "องุ่น", "druif"]),

    ("Red", "The color of a ripe tomato", "colors",
     ["red", "rojo", "rouge", "赤", "Rot",
      "빨간색", "rosso", "लाल", "สีแดง", "rood"]),
    ("Blue", "The color of a clear sky", "colors",
     ["blue", "azul", "bleu", "青", "Blau",
      "파란색", "blu", "नीला", "สีน้ำเงิน", "blauw"]),
    ("Green", "The color of grass", "colors",
     ["green", "verde", "vert", "緑", "Grün",
      "초록색", "verde", "हरा", "สีเขียว", "groen"]),
    ("Yellow", "The color of sunshine", "colors",
     ["yellow", "amarillo", "jaune", "黄色", "Gelb",
      "노란색", "giallo", "पीला", "สีเหลือง", "geel"]),
    ("Black", "The darkest color", "colors",
     ["black", "negro", "noir", "黒", "Schwarz",
      "검은색", "nero", "काला", "สีดำ", "zwart"]),
    ("White", "The color of snow", "colors",
     ["white", "blanco", "blanc", "白", "Weiß",
      "흰색", "bianco", "सफेद", "สีขาว", "wit"]),

    ("Hello", "A greeting", "greetings",
     ["hello", "hola", "bonjour", "こんにちは", "Hallo",
      "안녕하세요", "ciao", "नमस्ते", "สวัสดี", "hallo"]),
    ("Goodbye", "A word used when leaving", "greetings",
     ["goodbye", "adiós", "au revoir", "さようなら", "Auf Wiedersehen",
      "안녕히 가세요", "arrivederci", "अलविदा", "ลาก่อน", "tot ziens"]),
    ("Please", "A polite expression when asking", "greetings",
     ["please", "por favor", "s'il vous plaît", "お願いします", "Bitte",
      "부탁합니다", "per favore", "कृपया", "กรุณา", "alsjeblieft"]),
    ("Thank you", "An expression of gratitude", "greetings",
     ["thank you", "gracias", "merci", "ありがとう", "Danke",
      "감사합니다", "grazie", "धन्यवाद", "ขอบคุณ", "dank je"]),

    ("Water", "A liquid essential for life", "food",
     ["water", "agua", "eau", "水", "Wasser",
      "물", "acqua", "पानी", "น้ำ", "water"]),
    ("Milk", "A common white drink", "food",
     ["milk", "leche", "lait", "牛乳", "Milch",
      "우유", "latte", "दूध", "นม", "melk"]),
    ("Bread", "A food made from flour", "food",
     ["bread", "pan", "pain", "パン", "Brot",
      "빵", "pane", "रोटी", "ขนมปัง", "brood"]),
    ("Rice", "A common grain eaten as food", "food",
     ["rice", "arroz", "riz", "米", "Reis",
      "쌀", "riso", "चावल", "ข้าว", "rijst"]),
    ("Egg", "A food laid by birds", "food",
     ["egg", "huevo", "œuf", "卵", "Ei",
      "달걀", "uovo", "अंडा", "ไข่", "ei"]),
]

# Romanization for languages that use non-Latin scripts.
ROMANIZATION = {
    "りんご": "ringo", "バナナ": "banana", "オレンジ": "orenji",
    "マンゴー": "mango", "ぶどう": "budou",
    "赤": "aka", "青": "ao", "緑": "midori",
    "黄色": "kiiro", "黒": "kuro", "白": "shiro",
    "こんにちは": "konnichiwa", "さようなら": "sayounara",
    "お願いします": "onegaishimasu", "ありがとう": "arigatou",
    "水": "mizu", "牛乳": "gyuunyuu", "パン": "pan",
    "米": "kome", "卵": "tamago",

    "사과": "sagwa", "바나나": "banana", "오렌지": "orenji",
    "망고": "manggo", "포도": "podo",
    "빨간색": "ppalgansaek", "파란색": "paransaek",
    "초록색": "choroksaek", "노란색": "noransaek",
    "검은색": "geomeunsaek", "흰색": "huinsaek",
    "안녕하세요": "annyeonghaseyo", "안녕히 가세요": "annyeonghi gaseyo",
    "부탁합니다": "butakhamnida", "감사합니다": "gamsahamnida",
    "물": "mul", "우유": "uyu", "빵": "ppang",
    "쌀": "ssal", "달걀": "dalgyal",

    "नमस्ते": "namaste", "अलविदा": "alvida",
    "कृपया": "kripya", "धन्यवाद": "dhanyavaad",
    "पानी": "paani", "दूध": "doodh", "रोटी": "roti",
    "चावल": "chaawal", "अंडा": "anda",
}

conn = get_db()

try:
    conn.execute("BEGIN")

    for category_id, name, description in CATEGORIES:
        conn.execute("""
            INSERT OR IGNORE INTO vocabulary_categories
            (id, name, description) VALUES (?, ?, ?)
        """, (category_id, name, description))

    for english_word, meaning, category_id, translations in WORDS:
        conn.execute("""
            INSERT OR IGNORE INTO vocabulary_concepts
            (english_word, english_meaning, category_id,
             cefr_level, access_tier)
            VALUES (?, ?, ?, 'A1', 'free')
        """, (english_word, meaning, category_id))

        concept = conn.execute("""
            SELECT id FROM vocabulary_concepts
            WHERE english_word = ?
        """, (english_word,)).fetchone()

        for language_code, word in zip(LANGUAGES, translations):
            conn.execute("""
                INSERT OR IGNORE INTO vocabulary_localizations
                (concept_id, language_code, word, romanization)
                VALUES (?, ?, ?, ?)
            """, (
                concept["id"],
                language_code,
                word,
                ROMANIZATION.get(word, "")
            ))

    conn.commit()

    concepts = conn.execute(
        "SELECT COUNT(*) FROM vocabulary_concepts"
    ).fetchone()[0]

    localizations = conn.execute(
        "SELECT COUNT(*) FROM vocabulary_localizations"
    ).fetchone()[0]

    print("Vocabulary import completed!")
    print("Total concepts:", concepts)
    print("Total localizations:", localizations)

    print("\nWords available per language:")
    for code in LANGUAGES:
        count = conn.execute("""
            SELECT COUNT(*)
            FROM vocabulary_localizations
            WHERE language_code = ?
        """, (code,)).fetchone()[0]
        print(f"{code}: {count}")

except Exception:
    conn.rollback()
    raise

finally:
    conn.close()
