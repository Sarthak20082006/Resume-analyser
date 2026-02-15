"""
services/scorer.py - ATS Score Generator
Calculates an ATS (Applicant Tracking System) compatibility score (0-100)
based on keyword density, section completeness, formatting, and skill coverage.
"""

import re


def calculate_ats_score(
    text: str,
    skills: list[dict],
    extracted_info: dict
) -> tuple[int, list[dict]]:
    """
    Calculate the overall ATS score and section-by-section strength.
    
    Scoring breakdown (100 points total):
    - Contact Info (10 pts): Name, email, phone present
    - Skills Coverage (30 pts): Number and quality of detected skills
    - Experience Section (25 pts): Presence and detail of work experience
    - Education Section (15 pts): Presence of education information
    - Formatting & Structure (10 pts): Clean formatting, proper sections
    - Keyword Optimization (10 pts): Relevant keyword density
    
    Returns: (total_score, section_strengths)
    """
    section_strengths = []

    # --- 1. Contact Information (10 points) ---
    contact_score = _score_contact_info(extracted_info)
    section_strengths.append({
        "section": "Contact Information",
        "score": contact_score,
        "feedback": _contact_feedback(contact_score)
    })

    # --- 2. Skills Coverage (30 points) ---
    skills_score = _score_skills(skills)
    section_strengths.append({
        "section": "Skills",
        "score": skills_score,
        "feedback": _skills_feedback(skills_score, len(skills))
    })

    # --- 3. Experience Section (25 points) ---
    experience_score = _score_experience(text, extracted_info)
    section_strengths.append({
        "section": "Experience",
        "score": experience_score,
        "feedback": _experience_feedback(experience_score)
    })

    # --- 4. Education Section (15 points) ---
    education_score = _score_education(extracted_info)
    section_strengths.append({
        "section": "Education",
        "score": education_score,
        "feedback": _education_feedback(education_score)
    })

    # --- 5. Formatting & Structure (10 points) ---
    formatting_score = _score_formatting(text)
    section_strengths.append({
        "section": "Formatting",
        "score": formatting_score,
        "feedback": _formatting_feedback(formatting_score)
    })

    # --- 6. Keyword Optimization (10 points) ---
    keyword_score = _score_keywords(text, skills)
    section_strengths.append({
        "section": "Keywords",
        "score": keyword_score,
        "feedback": _keyword_feedback(keyword_score)
    })

    # Calculate weighted total
    total = (
        (contact_score / 100 * 10) +
        (skills_score / 100 * 30) +
        (experience_score / 100 * 25) +
        (education_score / 100 * 15) +
        (formatting_score / 100 * 10) +
        (keyword_score / 100 * 10)
    )

    return round(total), section_strengths


# ---- Scoring Functions ----

def _score_contact_info(info: dict) -> int:
    """Score contact information completeness."""
    score = 0
    # Name (30 pts)
    if info.get("name", "Not detected") != "Not detected":
        score += 30
    
    # Email (35 pts) - Critical for contact
    if info.get("email", "Not detected") != "Not detected":
        score += 35
        
    # Phone (35 pts)
    if info.get("phone", "Not detected") != "Not detected":
        score += 35
        
    return score


def _score_skills(skills: list[dict]) -> int:
    """Score based on number and quality of detected skills."""
    if not skills:
        return 0
    count = len(skills)
    # Base score from skill count (up to 60 pts for 10+ skills)
    count_score = min(60, count * 6)
    # Quality bonus: average confidence of top skills
    top_skills = skills[:10]
    avg_confidence = sum(s["confidence"] for s in top_skills) / len(top_skills)
    quality_score = avg_confidence * 40
    return min(100, round(count_score + quality_score))


def _score_experience(text: str, info: dict) -> int:
    """Score experience section quality."""
    score = 0
    experience = info.get("experience", [])

    # Has experience entries
    if experience:
        score += 30
        # More detailed experience = higher score
        score += min(30, len(experience) * 8)

    # Check for action verbs (shows impactful writing)
    action_verbs = [
        "developed", "managed", "led", "created", "implemented",
        "designed", "built", "improved", "increased", "reduced",
        "optimized", "delivered", "launched", "maintained", "analyzed"
    ]
    text_lower = text.lower()
    verb_count = sum(1 for verb in action_verbs if verb in text_lower)
    score += min(20, verb_count * 4)

    # Check for quantifiable achievements (numbers, percentages)
    metrics = re.findall(r'\d+%|\$\d+|\d+ (?:users|clients|projects|team)', text_lower)
    score += min(20, len(metrics) * 5)

    return min(100, score)


def _score_education(info: dict) -> int:
    """Score education section."""
    education = info.get("education", [])
    if not education:
        return 20  # Some resumes are valid without formal education listed

    score = 40  # Base score for having education
    score += min(40, len(education) * 15)

    # Check for specifics (degree, university, dates)
    edu_text = " ".join(education).lower()
    if any(d in edu_text for d in ["bachelor", "b.tech", "b.s", "b.e", "b.a", "b.com"]):
        score += 10
    if any(d in edu_text for d in ["master", "m.tech", "m.s", "m.e", "mba", "phd"]):
        score += 10

    return min(100, score)


def _score_formatting(text: str) -> int:
    """Score document formatting and structure."""
    score = 30  # Base score for having content
    lines = text.split('\n')
    non_empty = [l for l in lines if l.strip()]

    # Check for section headers
    section_keywords = ["education", "experience", "skills", "projects", "summary", "objective", "certifications"]
    found_sections = sum(1 for kw in section_keywords if any(kw in line.lower() for line in non_empty))
    score += min(30, found_sections * 8)

    # Check for reasonable text length (200-2000 words is ideal)
    word_count = len(text.split())
    if 200 <= word_count <= 2000:
        score += 20
    elif 100 <= word_count < 200 or 2000 < word_count <= 3000:
        score += 10

    # Check for consistent formatting (not all caps, not too short lines)
    avg_line_length = sum(len(l) for l in non_empty) / max(len(non_empty), 1)
    if 20 <= avg_line_length <= 120:
        score += 20

    return min(100, score)


def _score_keywords(text: str, skills: list[dict]) -> int:
    """Score keyword optimization."""
    if not skills:
        return 10

    text_lower = text.lower()
    # Check for resume-critical keywords
    important_keywords = [
        "experience", "skills", "education", "projects",
        "achievements", "responsibilities", "results"
    ]
    keyword_count = sum(1 for kw in important_keywords if kw in text_lower)
    score = min(50, keyword_count * 10)

    # High-confidence skills indicate good keyword usage
    high_confidence = [s for s in skills if s["confidence"] > 0.6]
    score += min(50, len(high_confidence) * 8)

    return min(100, score)


# ---- Feedback Generators ----

def _contact_feedback(score: int) -> str:
    if score >= 90: return "All contact details are present. Great!"
    if score >= 60: return "Most contact details found. Consider adding missing items."
    return "Important contact information is missing. Add name, email, and phone."

def _skills_feedback(score: int, count: int) -> str:
    if score >= 80: return f"Excellent! {count} relevant skills detected."
    if score >= 50: return f"{count} skills found. Consider adding more technical skills."
    return "Few skills detected. Add a dedicated skills section with relevant technologies."

def _experience_feedback(score: int) -> str:
    if score >= 80: return "Strong experience section with action verbs and metrics."
    if score >= 50: return "Good experience section. Try adding quantifiable achievements."
    return "Experience section needs improvement. Use action verbs and add metrics."

def _education_feedback(score: int) -> str:
    if score >= 80: return "Education section is well-detailed."
    if score >= 50: return "Education section is adequate. Add degree details if missing."
    return "Education section is minimal. Include degree, institution, and dates."

def _formatting_feedback(score: int) -> str:
    if score >= 80: return "Well-structured resume with clear sections."
    if score >= 50: return "Decent formatting. Ensure all key sections have clear headers."
    return "Formatting needs work. Add clear section headers and organize content."

def _keyword_feedback(score: int) -> str:
    if score >= 80: return "Great keyword optimization for ATS systems."
    if score >= 50: return "Good keyword usage. Consider adding more industry-specific terms."
    return "Low keyword density. Add more relevant technical terms and section headers."
