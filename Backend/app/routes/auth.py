from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, EmailStr
from pathlib import Path
from dotenv import load_dotenv
from datetime import datetime, timedelta, timezone
import sqlite3
import os

from pwdlib import PasswordHash
from jose import jwt, JWTError

router = APIRouter()

# ---------------- CONFIG ----------------

BASE_DIR = Path(__file__).resolve().parents[1]

load_dotenv(BASE_DIR / ".env")

SECRET_KEY = os.getenv("SECRET_KEY")
if not SECRET_KEY:
    raise RuntimeError("SECRET_KEY missing in .env")

ALGORITHM = "HS256"

password_hash = PasswordHash.recommended()

DATABASE = BASE_DIR / "auvyant.db"


# ---------------- DATABASE ----------------

def get_db():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn


def create_users_table():
    conn = get_db()

    conn.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            password_hash TEXT NOT NULL,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    """)

    conn.commit()
    conn.close()


create_users_table()


# ---------------- SCHEMAS ----------------

class SignupRequest(BaseModel):
    name: str
    email: EmailStr
    password: str


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


# ---------------- TOKEN ----------------

def create_access_token(user_id: int):
    expire = datetime.now(timezone.utc) + timedelta(hours=24)

    payload = {
        "sub": str(user_id),
        "exp": expire
    }

    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)


# ---------------- SIGNUP ----------------

@router.post("/signup")
def signup(data: SignupRequest):

    name = data.name.strip()
    email = str(data.email).strip().lower()
    password = data.password

    if not name:
        raise HTTPException(
            status_code=400,
            detail="Name is required"
        )

    if len(password) < 8:
        raise HTTPException(
            status_code=400,
            detail="Password must be at least 8 characters"
        )

    hashed_password = password_hash.hash(password)

    conn = get_db()

    try:
        cursor = conn.execute(
            """
            INSERT INTO users (name, email, password_hash)
            VALUES (?, ?, ?)
            """,
            (name, email, hashed_password)
        )

        conn.commit()
        user_id = cursor.lastrowid

    except sqlite3.IntegrityError:
        raise HTTPException(
            status_code=409,
            detail="Account already exists"
        )

    finally:
        conn.close()

    token = create_access_token(user_id)

    return {
        "message": "Account created successfully",
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": user_id,
            "name": name,
            "email": email
        }
    }


# ---------------- LOGIN ----------------

@router.post("/login")
def login(data: LoginRequest):

    email = str(data.email).strip().lower()
    password = data.password

    conn = get_db()

    user = conn.execute(
        """
        SELECT id, name, email, password_hash
        FROM users
        WHERE email = ?
        """,
        (email,)
    ).fetchone()

    conn.close()

    # Account does not exist
    if user is None:
        raise HTTPException(
            status_code=404,
            detail="Account not found. Please sign up."
        )

    # Password incorrect
    if not password_hash.verify(password, user["password_hash"]):
        raise HTTPException(
            status_code=401,
            detail="Incorrect password"
        )

    # Login successful
    token = create_access_token(user["id"])

    return {
        "message": "Login successful",
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": user["id"],
            "name": user["name"],
            "email": user["email"]
        }
    }


# ---------------- CURRENT USER ----------------

@router.get("/me")
def get_me(token: str):

    try:
        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )

        user_id = int(payload["sub"])

    except (JWTError, ValueError, KeyError):
        raise HTTPException(
            status_code=401,
            detail="Invalid token"
        )

    conn = get_db()

    user = conn.execute(
        """
        SELECT id, name, email
        FROM users
        WHERE id = ?
        """,
        (user_id,)
    ).fetchone()

    conn.close()

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    return dict(user)