"""
database.py - SQLite Database Setup
Handles database connection and table creation for storing resume analysis history.
Uses Python's built-in sqlite3 module — no external DB required.
"""

import sqlite3
import os
import json
from datetime import datetime

# Path to the SQLite database file (stored in backend directory)
DB_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), "resume_analyzer.db")


def get_connection():
    """Create and return a database connection with row factory enabled."""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row  # Access columns by name
    return conn


def init_db():
    """
    Initialize the database by creating the analyses table if it doesn't exist.
    Called once when the FastAPI app starts.
    """
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS analyses (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            filename TEXT NOT NULL,
            file_size INTEGER DEFAULT 0,
            analysis_data TEXT NOT NULL,
            ats_score INTEGER DEFAULT 0,
            created_at TEXT NOT NULL
        )
    """)
    conn.commit()
    conn.close()


def save_analysis(filename: str, file_size: int, analysis_data: dict, ats_score: int) -> int:
    """
    Save an analysis result to the database.
    Keeps only the last 5 analyses by deleting older entries.
    Returns the ID of the newly inserted row.
    """
    conn = get_connection()
    cursor = conn.cursor()

    # Insert the new analysis
    cursor.execute(
        "INSERT INTO analyses (filename, file_size, analysis_data, ats_score, created_at) VALUES (?, ?, ?, ?, ?)",
        (filename, file_size, json.dumps(analysis_data), ats_score, datetime.now().isoformat())
    )
    new_id = cursor.lastrowid

    # Keep only the last 5 analyses — delete older ones
    cursor.execute("""
        DELETE FROM analyses WHERE id NOT IN (
            SELECT id FROM analyses ORDER BY created_at DESC LIMIT 5
        )
    """)

    conn.commit()
    conn.close()
    return new_id


def get_all_analyses() -> list:
    """Retrieve all stored analyses, ordered by most recent first."""
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM analyses ORDER BY created_at DESC")
    rows = cursor.fetchall()
    conn.close()

    results = []
    for row in rows:
        results.append({
            "id": row["id"],
            "filename": row["filename"],
            "file_size": row["file_size"],
            "analysis_data": json.loads(row["analysis_data"]),
            "ats_score": row["ats_score"],
            "created_at": row["created_at"]
        })
    return results


def get_analysis_by_id(analysis_id: int) -> dict | None:
    """Retrieve a single analysis by its ID."""
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM analyses WHERE id = ?", (analysis_id,))
    row = cursor.fetchone()
    conn.close()

    if row is None:
        return None

    return {
        "id": row["id"],
        "filename": row["filename"],
        "file_size": row["file_size"],
        "analysis_data": json.loads(row["analysis_data"]),
        "ats_score": row["ats_score"],
        "created_at": row["created_at"]
    }


def delete_analysis(analysis_id: int) -> bool:
    """Delete an analysis by ID. Returns True if a row was deleted."""
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM analyses WHERE id = ?", (analysis_id,))
    deleted = cursor.rowcount > 0
    conn.commit()
    conn.close()
    return deleted
