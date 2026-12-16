import re
from app.services.vocabulary_db import get_db

CATEGORIES = {
    "fruits": ("Fruits", "Fruit names", [
        "fruit", "apple", "banana", "orange", "grape", "mango",
        "lemon", "pear", "peach", "cherry", "strawberry", "watermelon",
        "pineapple", "papaya", "coconut", "guava", "plum", "kiwi"
    ]),
    "vegetables": ("Vegetables", "Vegetable names", [
        "vegetable", "potato", "tomato", "onion", "carrot", "cabbage",
        "spinach", "cucumber", "pumpkin", "radish", "garlic", "ginger",
        "cauliflower", "broccoli", "eggplant", "pepper"
    ]),
    "colors": ("Colors", "Color names", [
        "color", "colour", "red", "blue", "green", "yellow", "black",
        "white", "purple", "pink", "brown", "orange-colored", "grey",
        "gray", "violet", "golden", "silver"
    ]),
    "numbers": ("Numbers", "Numbers and numerals", [
        "number", "numeral", "digit", "zero", "one", "two", "three",
        "four", "five", "six", "seven", "eight", "nine", "ten",
        "hundred", "thousand", "ordinal"
    ]),
    "days": ("Days", "Days of the week", [
        "day of the week", "weekday", "monday", "tuesday", "wednesday",
        "thursday", "friday", "saturday", "sunday"
    ]),
    "months": ("Months", "Months of the year", [
        "month of the year", "january", "february", "march", "april",
        "may", "june", "july", "august", "september", "october",
        "november", "december"
    ]),
    "family": ("Family", "Family and relationships", [
        "family", "mother", "father", "parent", "brother", "sister",
        "son", "daughter", "grandmother", "grandfather", "husband",
        "wife", "uncle", "aunt", "cousin", "relative", "sibling"
    ]),
    "animals": ("Animals", "Animal names", [
        "animal", "mammal", "bird", "fish", "reptile", "insect",
        "dog", "cat", "horse", "cow", "elephant", "lion", "tiger",
        "monkey", "rabbit", "snake", "butterfly"
    ]),
    "food_drinks": ("Food & Drinks", "Food and beverages", [
        "food", "drink", "beverage", "bread", "rice", "milk", "water",
        "tea", "coffee", "cheese", "meat", "egg", "soup", "sugar",
        "salt", "flour", "juice", "meal"
    ]),
    "body_parts": ("Body Parts", "Parts of the human body", [
        "body part", "human body", "head", "face", "eye", "ear",
        "nose", "mouth", "hand", "finger", "foot", "leg", "arm",
        "heart", "brain", "tooth", "teeth", "skin", "stomach"
    ]),
    "clothes": ("Clothes", "Clothing and accessories", [
        "clothing", "clothes", "garment", "shirt", "trousers", "dress",
        "skirt", "shoe", "sock", "hat", "coat", "jacket", "sari",
        "saree", "uniform", "scarf"
    ]),
    "weather": ("Weather", "Weather and seasons", [
        "weather", "rain", "rainy", "snow", "snowfall", "wind",
        "windy", "cloud", "cloudy", "sunshine", "sunny", "storm",
        "thunder", "lightning", "fog", "season"
    ]),
    "greetings": ("Greetings", "Greetings and common expressions", [
        "hello", "goodbye", "greeting", "farewell", "thank you",
        "please", "welcome", "good morning", "good night",
        "good evening", "apology"
    ]),
    "travel": ("Travel", "Travel and transportation", [
        "travel", "journey", "transport", "vehicle", "car", "bus",
        "train", "airplane", "airport", "station", "ticket", "road",
        "street", "hotel", "passport", "bicycle"
    ]),
    "school": ("School", "Education and school", [
        "school", "education", "student", "teacher", "classroom",
        "class", "lesson", "book", "notebook", "pencil", "pen",
        "exam", "university", "study", "learn"
    ]),
}

def matches(text, keywords):
    for keyword in keywords:
        pattern = r"(?<!\w)" + re.escape(keyword) + r"(?!\w)"
        if re.search(pattern, text):
            return True
    return False

def classify(meaning):
    text = (meaning or "").lower()
    for category_id, (_, _, keywords) in CATEGORIES.items():
        if matches(text, keywords):
            return category_id
    return "general"

def main():
    conn = get_db()

    conn.execute("""
        INSERT OR IGNORE INTO vocabulary_categories (id, name, description)
        VALUES ('general', 'General', 'Other vocabulary')
    """)

    for category_id, (name, description, _) in CATEGORIES.items():
        conn.execute("""
            INSERT OR IGNORE INTO vocabulary_categories (id, name, description)
            VALUES (?, ?, ?)
        """, (category_id, name, description))

    rows = conn.execute(
        "SELECT id, meaning FROM vocabulary_words"
    ).fetchall()

    counts = {}
    for row in rows:
        category_id = classify(row["meaning"])
        conn.execute(
            "UPDATE vocabulary_words SET category_id = ? WHERE id = ?",
            (category_id, row["id"])
        )
        counts[category_id] = counts.get(category_id, 0) + 1

    conn.commit()
    conn.close()

    print("\nCategory classification complete:")
    for category_id, count in sorted(counts.items()):
        print(f"{category_id}: {count}")
    print(f"\nTotal classified: {sum(counts.values())}")

if __name__ == "__main__":
    main()
