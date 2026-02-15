"""
services/recommender.py - Job Role Recommendation Service
Suggests matching job roles based on detected skills using
weighted scoring against a curated job roles dataset.
"""

import json
import os

# Load the job roles dataset
ROLES_PATH = os.path.join(os.path.dirname(__file__), "..", "utils", "job_roles.json")

with open(ROLES_PATH, "r", encoding="utf-8") as f:
    ROLES_DATA = json.load(f)


def recommend_roles(detected_skills: list[dict], top_n: int = 5) -> list[dict]:
    """
    Recommend job roles based on the user's detected skills.
    
    Algorithm:
    1. For each job role, check how many required/preferred skills match
    2. Required skill matches are weighted 2x more than preferred
    3. Skill confidence is factored into the match score
    4. Returns top N roles sorted by match percentage
    
    Args:
        detected_skills: List of skill dicts with 'name' and 'confidence'
        top_n: Number of top roles to return
        
    Returns:
        List of role recommendations with match details
    """
    # Build a set of detected skill names (lowercase for matching)
    skill_names = {s["name"].lower() for s in detected_skills}
    # Also build a confidence map
    confidence_map = {s["name"].lower(): s["confidence"] for s in detected_skills}

    recommendations = []

    for role in ROLES_DATA["roles"]:
        required = [s.lower() for s in role["required_skills"]]
        preferred = [s.lower() for s in role["preferred_skills"]]
        all_role_skills = required + preferred

        # Calculate matches
        matched_required = [s for s in required if s in skill_names]
        matched_preferred = [s for s in preferred if s in skill_names]
        matched_all = matched_required + matched_preferred

        # No matches = skip this role
        if not matched_all:
            continue

        # Calculate weighted score
        # Required skills: 2 points each, Preferred: 1 point each
        max_score = len(required) * 2 + len(preferred) * 1
        actual_score = len(matched_required) * 2 + len(matched_preferred) * 1

        # Add confidence bonus
        confidence_bonus = sum(confidence_map.get(s, 0) for s in matched_all) / len(matched_all) * 0.1
        actual_score += confidence_bonus * max_score

        match_pct = min(100, round((actual_score / max_score) * 100))

        # Find missing skills (important ones the user doesn't have)
        missing_required = [s.title() for s in required if s not in skill_names]
        missing_preferred = [s.title() for s in preferred if s not in skill_names]
        # Show up to 5 missing skills, prioritizing required ones
        missing = (missing_required + missing_preferred)[:5]

        recommendations.append({
            "title": role["title"],
            "match_percentage": match_pct,
            "matched_skills": [s.title() if len(s) > 3 else s.upper() for s in matched_all],
            "missing_skills": missing
        })

    # Sort by match percentage descending
    recommendations.sort(key=lambda x: x["match_percentage"], reverse=True)
    return recommendations[:top_n]
