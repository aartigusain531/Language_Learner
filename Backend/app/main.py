from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

<<<<<<< HEAD
from app.routes import (
    auth,
    languages,
    levels,
    goals,
    vocabulary,
    vocabulary_concepts,
    univ_alphabet,
)
=======
from app.routes import auth, languages, levels, goals, vocabulary, vocabulary_concepts, vocabulary_expressions
>>>>>>> 647b43e3e1fc48845c82522cda3eacee8ca8f1dc

app = FastAPI(
    title="Language Galaxy API",
    description="Backend API for the Language Galaxy learning application",
    version="1.0.0",
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Serve vocabulary images
STATIC_DIR = Path(__file__).parent / "static"
STATIC_DIR.mkdir(parents=True, exist_ok=True)

app.mount(
    "/static",
    StaticFiles(directory=str(STATIC_DIR)),
    name="static",
)

# API routes
app.include_router(auth.router, prefix="/auth", tags=["Authentication"])
app.include_router(languages.router, prefix="/languages", tags=["Languages"])
app.include_router(levels.router, prefix="/levels", tags=["Levels"])
app.include_router(goals.router, prefix="/goals", tags=["Goals"])
app.include_router(vocabulary.router, prefix="/vocabulary", tags=["Vocabulary"])

app.include_router(
    vocabulary_concepts.router,
    prefix="/vocabulary-concepts",
    tags=["Vocabulary Concepts"],
)

app.include_router(
<<<<<<< HEAD
    univ_alphabet.router,
    prefix="/univ-alphabet",
    tags=["Alphabet & Sounds"],
)

=======
    vocabulary_expressions.router,
    prefix="/vocabulary-expressions",
    tags=["Vocabulary Expressions"],
)
>>>>>>> 647b43e3e1fc48845c82522cda3eacee8ca8f1dc

@app.get("/")
def home():
    return {
        "message": "Welcome to Language Galaxy API",
        "status": "running",
    }