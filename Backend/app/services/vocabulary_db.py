from pathlib import Path
import sqlite3

DATABASE = Path(__file__).resolve().parents[1] / "auvyant.db"

def get_db():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn

def init_vocabulary_db():
    conn = get_db()
    conn.executescript("""
    CREATE TABLE IF NOT EXISTS vocabulary_words (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        language_code TEXT NOT NULL,
        word TEXT NOT NULL,
        pronunciation TEXT DEFAULT '',
        meaning TEXT DEFAULT '',
        part_of_speech TEXT DEFAULT '',
        category_id TEXT DEFAULT 'general',
        cefr_level TEXT,
        access_tier TEXT NOT NULL DEFAULT 'free',
        source TEXT DEFAULT 'kaikki',
        UNIQUE(language_code, word, part_of_speech)
    );
    CREATE TABLE IF NOT EXISTS vocabulary_translations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        word_id INTEGER NOT NULL REFERENCES vocabulary_words(id),
        language_code TEXT NOT NULL,
        translation TEXT NOT NULL,
        romanization TEXT DEFAULT ''
    );
    CREATE TABLE IF NOT EXISTS vocabulary_examples (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        word_id INTEGER NOT NULL REFERENCES vocabulary_words(id),
        sentence TEXT NOT NULL,
        translation TEXT DEFAULT ''
    );
    CREATE TABLE IF NOT EXISTS vocabulary_categories (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        description TEXT DEFAULT ''
    );
    CREATE TABLE IF NOT EXISTS vocabulary_sources (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        license TEXT NOT NULL,
        attribution TEXT NOT NULL
    );
    INSERT OR IGNORE INTO vocabulary_categories VALUES
    ('general', 'General', 'General vocabulary');
    INSERT OR IGNORE INTO vocabulary_sources
    (name, license, attribution) VALUES
    ('Kaikki/Wiktionary', 'CC-BY-SA and GFDL',
    'Derived from Wiktionary via Kaikki.org');
    """)
    conn.commit()
    conn.close()

init_vocabulary_db()
