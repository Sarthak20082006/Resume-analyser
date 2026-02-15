"""
main.py - FastAPI Application Entry Point
Sets up CORS, includes route modules, and initializes the database.
"""

import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from app.database import init_db
from app.routes import upload, history

# Load environment variables from .env file
load_dotenv()

# Create the FastAPI application
app = FastAPI(
    title="AI Resume Analyzer",
    description="Upload resumes and get AI-powered insights, ATS scores, and improvement suggestions.",
    version="1.0.0"
)

# Configure CORS (Cross-Origin Resource Sharing)
# Allows the React frontend to communicate with this backend
allowed_origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:5173").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def startup_event():
    """Initialize the database when the server starts."""
    init_db()
    print("✅ Database initialized")
    print("✅ AI Resume Analyzer API is running!")


@app.get("/")
async def root():
    """Health check endpoint."""
    return {
        "message": "AI Resume Analyzer API",
        "version": "1.0.0",
        "docs": "/docs"
    }


# Include route modules under /api prefix
app.include_router(upload.router, prefix="/api", tags=["Upload"])
app.include_router(history.router, prefix="/api", tags=["History"])


if __name__ == "__main__":
    import uvicorn
    host = os.getenv("HOST", "0.0.0.0")
    port = int(os.getenv("PORT", "8000"))
    uvicorn.run("main:app", host=host, port=port, reload=True)
