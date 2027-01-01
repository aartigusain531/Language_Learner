from fastapi import APIRouter, HTTPException, Query

from app.services.vocabulary_db import get_db
from app.services.supported_languages import LANGUAGE_CODES

router = APIRouter()


@router.get("/{concept_id}")
def get_expression_variations(
    concept_id: int,
    language_code: str = Query(...)
):
    if language_code not in LANGUAGE_CODES:
        raise HTTPException(
            status_code=400,
            detail="Unsupported language"
        )

    conn = get_db()

    try:
        concept = conn.execute(
            "SELECT id FROM vocabulary_concepts WHERE id = ?",
            (concept_id,)
        ).fetchone()

        if not concept:
            raise HTTPException(
                status_code=404,
                detail="Vocabulary concept not found"
            )

        rows = conn.execute("""
            SELECT
                id,
                concept_id,
                language_code,
                expression,
                romanization,
                pronunciation,
                audio_uri,
                meaning,
                audience,
                formality,
                situation,
                usage_note,
                image_uri,
                sort_order
            FROM vocabulary_expression_variations
            WHERE concept_id = ?
              AND language_code = ?
            ORDER BY sort_order, id
        """, (concept_id, language_code)).fetchall()

        return [dict(row) for row in rows]

    finally:
        conn.close()
