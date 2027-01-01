
import json
from pathlib import Path

from fastapi import APIRouter, HTTPException

router = APIRouter()

BASE_DIR = Path(__file__).resolve().parents[1]
ALPHABET_DIR = BASE_DIR / "data" / "alphabets"


@router.get("/")
def get_available_alphabets():
    """
    Get all language codes that have alphabet data.
    """

    ALPHABET_DIR.mkdir(parents=True, exist_ok=True)

    languages = [
        file.stem
        for file in ALPHABET_DIR.glob("*.json")
    ]

    return {
        "languages": sorted(languages)
    }


@router.get("/{language_code}")
def get_alphabet(language_code: str):
    """
    Get alphabet or writing-system data for a language.
    """

    language_code = language_code.lower().strip()

    if not language_code.isalpha() or len(language_code) not in (2, 3):
        raise HTTPException(
            status_code=400,
            detail="Invalid language code."
        )

    file_path = ALPHABET_DIR / f"{language_code}.json"

    if not file_path.is_file():
        raise HTTPException(
            status_code=404,
            detail=f"Alphabet data for '{language_code}' was not found."
        )

    try:
        with file_path.open("r", encoding="utf-8") as file:
            alphabet_data = json.load(file)

    except json.JSONDecodeError:
        raise HTTPException(
            status_code=500,
            detail="Alphabet data file contains invalid JSON."
        )

    return alphabet_data
