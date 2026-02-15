"""
models/analysis.py - Pydantic Models
Defines request/response schemas for the resume analysis API.
"""

from pydantic import BaseModel
from typing import Optional


class SkillItem(BaseModel):
    """A single detected skill with its confidence and category."""
    name: str
    confidence: float  # 0.0 - 1.0
    category: str      # e.g. "language", "framework", "tool"


class SectionStrength(BaseModel):
    """Strength rating for a resume section."""
    section: str    # e.g. "Education", "Experience"
    score: int      # 0-100
    feedback: str   # Brief feedback about this section


class JobRole(BaseModel):
    """A recommended job role with match percentage."""
    title: str
    match_percentage: float  # 0-100
    matched_skills: list[str]
    missing_skills: list[str]


class Suggestion(BaseModel):
    """An improvement suggestion for the resume."""
    category: str     # "skills", "formatting", "content", "ats"
    severity: str     # "high", "medium", "low"
    message: str
    tip: str


class ExtractedInfo(BaseModel):
    """Personal and professional info extracted from the resume."""
    name: str = "Not detected"
    email: str = "Not detected"
    phone: str = "Not detected"
    education: list[str] = []
    experience: list[str] = []


class AnalysisResult(BaseModel):
    """Complete analysis result returned by the API."""
    filename: str
    file_size: int
    extracted_info: ExtractedInfo
    skills: list[SkillItem]
    ats_score: int
    section_strengths: list[SectionStrength]
    job_roles: list[JobRole]
    suggestions: list[Suggestion]
    keyword_density: dict[str, int] = {}
    summary: str = ""


class AnalysisHistoryItem(BaseModel):
    """A stored analysis entry from the database."""
    id: int
    filename: str
    file_size: int
    analysis_data: AnalysisResult
    ats_score: int
    created_at: str
