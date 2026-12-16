from app.services.vocabulary_db import get_db

conn = get_db()

conn.executescript("""
CREATE TABLE IF NOT EXISTS vocabulary_concepts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    english_word TEXT NOT NULL,
    english_pronunciation TEXT DEFAULT '',
    english_audio_uri TEXT DEFAULT '',
    english_meaning TEXT DEFAULT '',
    image_uri TEXT DEFAULT '',
    category_id TEXT DEFAULT 'general',
    cefr_level TEXT,
    access_tier TEXT NOT NULL DEFAULT 'free',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(english_word)
);

CREATE TABLE IF NOT EXISTS vocabulary_localizations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    concept_id INTEGER NOT NULL,
    language_code TEXT NOT NULL,
    word TEXT NOT NULL,
    romanization TEXT DEFAULT '',
    pronunciation TEXT DEFAULT '',
    audio_uri TEXT DEFAULT '',
    meaning TEXT DEFAULT '',
    FOREIGN KEY (concept_id)
        REFERENCES vocabulary_concepts(id),
    UNIQUE(concept_id, language_code)
);

CREATE TABLE IF NOT EXISTS vocabulary_concept_examples (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    concept_id INTEGER NOT NULL,
    language_code TEXT NOT NULL,
    sentence TEXT NOT NULL,
    translation TEXT DEFAULT '',
    FOREIGN KEY (concept_id)
        REFERENCES vocabulary_concepts(id)
);

CREATE INDEX IF NOT EXISTS idx_localizations_language
ON vocabulary_localizations(language_code);

CREATE INDEX IF NOT EXISTS idx_concept_category
ON vocabulary_concepts(category_id);
""")

conn.commit()
conn.close()

print("New vocabulary concept tables created successfully.")
