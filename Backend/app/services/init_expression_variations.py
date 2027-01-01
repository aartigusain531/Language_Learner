from app.services.vocabulary_db import get_db


def init_expression_variations():
    conn = get_db()

    try:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS vocabulary_expression_variations (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                concept_id INTEGER NOT NULL,
                language_code TEXT NOT NULL,
                expression TEXT NOT NULL,
                romanization TEXT DEFAULT '',
                pronunciation TEXT DEFAULT '',
                audio_uri TEXT DEFAULT '',
                meaning TEXT DEFAULT '',
                audience TEXT DEFAULT '',
                formality TEXT DEFAULT 'polite',
                situation TEXT DEFAULT '',
                usage_note TEXT DEFAULT '',
                image_uri TEXT DEFAULT '',
                sort_order INTEGER DEFAULT 0,
                FOREIGN KEY (concept_id)
                    REFERENCES vocabulary_concepts(id)
                    ON DELETE CASCADE
            )
        """)

        conn.execute("""
            CREATE INDEX IF NOT EXISTS
            idx_expression_variations_lookup
            ON vocabulary_expression_variations
            (concept_id, language_code, sort_order)
        """)

        conn.commit()
        print("Expression variations table created successfully.")

    finally:
        conn.close()


if __name__ == "__main__":
    init_expression_variations()
