from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.routes import auth, languages, levels, goals, vocabulary, vocabulary_concepts, vocabulary_expressions

app = FastAPI(title="Language_Learner_Api")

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
    vocabulary_expressions.router,
    prefix="/vocabulary-expressions",
    tags=["Vocabulary Expressions"],
)

@app.get("/")
def home():
    return {"message": "Welcome to Auvyant API"}