from app.services.vocabulary_db import get_db

CONCEPTS = [
    ("Hello", "A greeting used when meeting someone.", "A1", "free"),
    ("Hi", "An informal greeting.", "A1", "free"),
    ("Good morning", "A greeting used in the morning.", "A1", "free"),
    ("Good afternoon", "A greeting used in the afternoon.", "A1", "free"),
    ("Good evening", "A greeting used in the evening.", "A1", "free"),
    ("Good night", "A phrase used when parting at night or before sleep.", "A1", "free"),
    ("Goodbye", "A phrase used when parting from someone.", "A1", "free"),
    ("Bye", "An informal way to say goodbye.", "A1", "free"),
    ("See you later", "A casual phrase used when expecting to meet again.", "A1", "free"),
    ("See you soon", "A phrase used when expecting to meet again soon.", "A1", "free"),
    ("How are you?", "A question asking about someone's well-being.", "A1", "free"),
    ("I'm fine", "A response saying that you are doing well.", "A1", "free"),
    ("Thank you", "An expression of gratitude.", "A1", "free"),
    ("You're welcome", "A response to someone thanking you.", "A1", "free"),
    ("Please", "A polite word used when making a request.", "A1", "free"),
    ("Excuse me", "A polite phrase used to get attention or pass by.", "A1", "free"),
    ("Sorry", "An expression of apology.", "A1", "free"),
    ("Nice to meet you", "A phrase used when meeting someone for the first time.", "A1", "free"),
    ("What's your name?", "A question asking someone's name.", "A1", "free"),
    ("Welcome", "A greeting given to someone arriving.", "A1", "free"),
    ("It's been ages!", "A friendly expression used after a long time apart.", "B1", "premium"),
    ("What a pleasant surprise!", "An expression of happiness at an unexpected meeting.", "B1", "premium"),
    ("I wasn't expecting to see you here.", "A phrase used when meeting someone unexpectedly.", "B1", "premium"),
    ("It's lovely to see you again.", "A warm phrase used when meeting someone again.", "B1", "premium"),
    ("How have things been going?", "A question asking how someone's life has been recently.", "B1", "premium"),
    ("I hope everything is going well.", "A polite expression of goodwill.", "B1", "premium"),
    ("What brings you here?", "A question asking the reason for someone's visit.", "B1", "premium"),
    ("It's been a while since we last spoke.", "A phrase acknowledging a long gap in communication.", "B1", "premium"),
    ("I'm delighted to make your acquaintance.", "A formal expression used when meeting someone.", "B2", "premium"),
    ("Please give my regards to your family.", "A polite request to send greetings to someone's family.", "B2", "premium"),
    ("I hope we cross paths again.", "A warm expression hoping to meet again.", "B2", "premium"),
    ("Wishing you all the best in your new journey.", "A phrase offering good wishes for a new beginning.", "B2", "premium"),
]

# Each entry: language, expression, romanization, meaning, audience,
# formality, situation, usage note, sort order.
VARIATIONS = [
    ("en","Hello","Hello","Hello","General audience","polite","Everyday greeting","A safe, neutral greeting.",1),
    ("en","Hi","Hi","Hi","Friends and familiar people","casual","Informal meeting","Use with friends or people you know.",2),
    ("en","Good morning","Good morning","Good morning","General and professional","polite","Morning greeting","Appropriate in most morning situations.",3),
    ("en","Goodbye","Goodbye","Goodbye","General audience","polite","Parting","A neutral way to end a conversation.",1),
    ("en","Bye","Bye","Bye","Friends and familiar people","casual","Informal parting","Casual and friendly.",2),
    ("en","See you later","See you later","See you later","Friends and colleagues","casual","Expecting to meet again","Use when you expect to see the person again.",3),

    ("es","Hola","OH-lah","Hello","General audience","neutral","Everyday greeting","Works in most everyday situations.",1),
    ("es","Buenas","BWEH-nahs","Hello / Good day","Familiar people and general situations","informal","Casual greeting","A shortened informal greeting.",2),
    ("es","Buenos días","BWEH-nohs DEE-ahs","Good morning","General and professional","polite","Morning greeting","A polite morning greeting.",3),
    ("es","Adiós","ah-DYOS","Goodbye","General audience","neutral","Parting","A standard farewell.",1),
    ("es","Hasta luego","AHS-tah LWEH-goh","See you later","General audience","polite","Parting","Suggests you may meet again.",2),
    ("es","Nos vemos","nohs VEH-mohs","See you","Friends and familiar people","casual","Informal parting","A friendly everyday farewell.",3),

    ("fr","Bonjour","bohn-ZHOOR","Hello / Good morning","General and professional","polite","Daytime greeting","The standard daytime greeting.",1),
    ("fr","Salut","sah-LU","Hi","Friends and familiar people","casual","Informal greeting","Use with people you know.",2),
    ("fr","Bonsoir","bohn-SWAHR","Good evening","General audience","polite","Evening greeting","Use in the evening.",3),
    ("fr","Au revoir","oh ruh-VWAHR","Goodbye","General audience","polite","Parting","The standard polite farewell.",1),
    ("fr","Salut","sah-LU","Bye","Friends and familiar people","casual","Informal parting","Can mean both hi and bye.",2),
    ("fr","À bientôt","ah byehn-TOH","See you soon","Friends and colleagues","polite","Parting","Use when you expect to meet again soon.",3),

    ("ja","こんにちは","Konnichiwa","Hello","General audience","polite","Daytime greeting","A common polite daytime greeting.",1),
    ("ja","やあ","Yaa","Hi","Close friends","casual","Informal greeting","Use with friends, not in formal settings.",2),
    ("ja","おはようございます","Ohayou gozaimasu","Good morning","Elders and professional contacts","polite","Morning greeting","Polite morning expression.",3),
    ("ja","さようなら","Sayounara","Goodbye","General audience","polite","Parting","Can sound like a more definite farewell.",1),
    ("ja","またね","Mata ne","See you","Close friends","casual","Informal parting","A friendly way to say see you.",2),
    ("ja","失礼します","Shitsurei shimasu","Excuse me / I will take my leave","Professional contacts and elders","formal","Leaving politely","Often used when politely leaving a place or conversation.",3),

    ("de","Hallo","HAH-loh","Hello","General audience","neutral","Everyday greeting","Common in everyday conversation.",1),
    ("de","Hi","Hai","Hi","Friends and familiar people","casual","Informal greeting","Casual greeting.",2),
    ("de","Guten Tag","GOO-ten tahk","Good day","Strangers and professional contacts","polite","Daytime greeting","A polite daytime greeting.",3),
    ("de","Auf Wiedersehen","owf VEE-der-zay-en","Goodbye","General and professional","formal","Parting","A polite, more formal farewell.",1),
    ("de","Tschüss","chews","Bye","Friends and familiar people","casual","Informal parting","Common casual farewell.",2),
    ("de","Bis bald","biss bahlt","See you soon","Friends and colleagues","neutral","Parting","Use when you expect to meet again soon.",3),

    ("ko","안녕하세요","Annyeonghaseyo","Hello","Strangers, elders and general polite situations","polite","Everyday greeting","A safe polite greeting in most situations.",1),
    ("ko","안녕","Annyeong","Hi","Close friends and younger people","casual","Informal greeting","Use with close friends or someone younger; avoid with elders and strangers.",2),
    ("ko","안녕하십니까","Annyeonghasimnikka","Hello","Formal or professional audience","formal","Formal greeting","A very formal greeting used in official or formal situations.",3),
    ("ko","안녕히 가세요","Annyeonghi gaseyo","Goodbye","A person who is leaving","polite","The other person leaves","Use when the other person is leaving and you are staying.",1),
    ("ko","안녕히 계세요","Annyeonghi gyeseyo","Goodbye","A person who is staying","polite","You are leaving","Use when you are leaving and the other person is staying.",2),
    ("ko","잘 가","Jal ga","Bye / Go well","Close friends or younger people","casual","The other person leaves","Casual farewell said to the person who is leaving.",3),

    ("it","Ciao","CHOW","Hi / Hello","Friends and familiar people","casual","Informal greeting","Can be used for both hello and goodbye.",1),
    ("it","Buongiorno","bwohn-JOR-noh","Good morning / Good day","General and professional","polite","Daytime greeting","A polite daytime greeting.",2),
    ("it","Salve","SAHL-veh","Hello","Strangers and general audience","polite","Neutral greeting","A useful neutral greeting.",3),
    ("it","Arrivederci","ah-ree-veh-DEHR-chee","Goodbye","General and professional","polite","Parting","A standard polite farewell.",1),
    ("it","Ciao","CHOW","Bye","Friends and familiar people","casual","Informal parting","Casual farewell.",2),
    ("it","A presto","ah PREH-stoh","See you soon","Friends and colleagues","neutral","Parting","Use when you expect to meet again soon.",3),

    ("hi","नमस्ते","Namaste","Hello","General audience and elders","polite","Everyday greeting","A respectful greeting suitable in many situations.",1),
    ("hi","हाय","Haay","Hi","Friends and familiar people","casual","Informal greeting","A casual greeting.",2),
    ("hi","नमस्कार","Namaskaar","Hello","Elders and formal situations","formal","Respectful greeting","A respectful and more formal greeting.",3),
    ("hi","अलविदा","Alvida","Goodbye","General audience","polite","Parting","A standard farewell.",1),
    ("hi","फिर मिलेंगे","Phir milenge","See you again","Friends and general audience","neutral","Parting","Use when you hope to meet again.",2),
    ("hi","नमस्ते","Namaste","Goodbye","General audience and elders","polite","Parting","Can also be used when taking leave.",3),

    ("th","สวัสดี","Sawatdee","Hello","General audience","polite","Everyday greeting","A standard polite greeting; particles may be added depending on the speaker.",1),
    ("th","หวัดดี","Watdee","Hi","Friends and familiar people","casual","Informal greeting","A shortened casual form.",2),
    ("th","สวัสดีครับ/ค่ะ","Sawatdee khrap/kha","Hello","General and professional","polite","Respectful greeting","ครับ is commonly used by male speakers and ค่ะ by female speakers.",3),
    ("th","ลาก่อน","Laa gon","Goodbye","General audience","polite","Parting","A standard farewell, sometimes more definite.",1),
    ("th","แล้วพบกันใหม่","Laeo phop kan mai","See you again","General audience","polite","Parting","A polite expression meaning see you again.",2),
    ("th","ไปก่อนนะ","Pai gon na","I'm going now / Bye","Friends and familiar people","casual","Informal parting","A casual way to say you are leaving now.",3),

    ("nl","Hallo","HAH-loh","Hello","General audience","neutral","Everyday greeting","Common everyday greeting.",1),
    ("nl","Hoi","Hoy","Hi","Friends and familiar people","casual","Informal greeting","Friendly informal greeting.",2),
    ("nl","Goedendag","KHOO-den-dakh","Good day","Strangers and professional contacts","polite","Daytime greeting","A polite daytime greeting.",3),
    ("nl","Tot ziens","tot zeens","Goodbye","General audience","polite","Parting","A standard polite farewell.",1),
    ("nl","Doei","DOO-ee","Bye","Friends and familiar people","casual","Informal parting","Common casual farewell.",2),
    ("nl","Tot snel","tot snell","See you soon","Friends and colleagues","neutral","Parting","Use when you expect to meet again soon.",3),
]

def main():
    conn = get_db()
    try:
        concept_ids = {}
        for word, meaning, level, tier in CONCEPTS:
            existing = conn.execute(
                "SELECT id FROM vocabulary_concepts WHERE english_word = ?",
                (word,)
            ).fetchone()
            if existing:
                concept_id = existing["id"]
            else:
                cur = conn.execute("""
                    INSERT INTO vocabulary_concepts
                    (english_word, english_meaning, category_id, subcategory_id,
                     cefr_level, access_tier)
                    VALUES (?, ?, 'greetings', 'greetings', ?, ?)
                """, (word, meaning, level, tier))
                concept_id = cur.lastrowid
            concept_ids[word] = concept_id

        for item in VARIATIONS:
            lang, expression, romanization, meaning, audience, formality, situation, note, order = item
            concept_word = "Hello" if order <= 3 and meaning in ("Hello", "Hi", "Good morning", "Good day", "Hello / Good morning") else "Goodbye"
            # Keep the two expression groups separate using their source-language meaning.
            if meaning in ("Goodbye", "Bye", "See you", "See you later", "See you soon",
                           "See you again", "I'm going now / Bye", "Excuse me / I will take my leave"):
                concept_word = "Goodbye"
            else:
                concept_word = "Hello"

            conn.execute("""
                INSERT INTO vocabulary_expression_variations
                (concept_id, language_code, expression, romanization, meaning,
                 audience, formality, situation, usage_note, sort_order)
                SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
                WHERE NOT EXISTS (
                    SELECT 1 FROM vocabulary_expression_variations
                    WHERE concept_id = ? AND language_code = ?
                      AND expression = ? AND situation = ?
                )
            """, (
                concept_ids[concept_word], lang, expression, romanization, meaning,
                audience, formality, situation, note, order,
                concept_ids[concept_word], lang, expression, situation
            ))

        conn.commit()
        print(f"Seeded {len(CONCEPTS)} greeting concepts.")
        print("Seeded contextual Hello and Goodbye variations for 10 languages.")
        print("Total expression variations:", conn.execute(
            "SELECT COUNT(*) FROM vocabulary_expression_variations"
        ).fetchone()[0])
    finally:
        conn.close()

if __name__ == "__main__":
    main()
