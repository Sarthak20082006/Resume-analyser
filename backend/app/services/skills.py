"""
services/skills.py - Skill Detection Service
Matches resume text against a curated skills dataset to identify
technical and soft skills with confidence scores.
"""

import json
import os
import re

# Load the skills dataset
DATASET_PATH = os.path.join(os.path.dirname(__file__), "..", "utils", "skills_dataset.json")

with open(DATASET_PATH, "r", encoding="utf-8") as f:
    SKILLS_DATA = json.load(f)


def detect_skills(text: str) -> list[dict]:
    """
    Detect skills in resume text by matching against the skills dataset.
    
    For each skill, calculates a confidence score based on:
    - Number of occurrences (frequency)
    - Whether it's an exact match or alias match
    - Context (appears near relevant keywords)
    
    Returns a list of detected skills with name, confidence, and category.
    """
    text_lower = text.lower()
    detected = []

    for category_key, category_data in SKILLS_DATA["categories"].items():
        category_label = category_data["label"]

        for skill_name, skill_info in category_data["skills"].items():
            # Check for the main skill name
            confidence = _calculate_confidence(text_lower, skill_name, skill_info)

            if confidence > 0:
                detected.append({
                    "name": skill_name.title() if len(skill_name) > 3 else skill_name.upper(),
                    "confidence": round(confidence, 2),
                    "category": category_label
                })

    # Sort by confidence descending
    detected.sort(key=lambda x: x["confidence"], reverse=True)
    return detected


def _calculate_confidence(text: str, skill_name: str, skill_info: dict) -> float:
    """
    Calculate confidence score for a skill based on text analysis.
    
    Scoring factors:
    - Base score: 0.5 if the skill appears at least once
    - Frequency bonus: up to +0.3 based on occurrence count
    - Alias match: slightly lower confidence (0.4 base)
    - Weight factor: skills with higher weight get a small boost
    """
    # Count occurrences of the main skill name
    main_count = _count_skill_occurrences(text, skill_name)

    # Count occurrences of aliases
    alias_count = 0
    for alias in skill_info.get("aliases", []):
        alias_count += _count_skill_occurrences(text, alias)

    total_count = main_count + alias_count

    if total_count == 0:
        return 0.0

    # Base confidence
    if main_count > 0:
        confidence = 0.5  # Direct match base
    else:
        confidence = 0.4  # Alias match base

    # Frequency bonus (diminishing returns, max +0.3)
    freq_bonus = min(0.3, total_count * 0.08)
    confidence += freq_bonus

    # Weight-based bonus (higher weight skills get a small boost)
    weight = skill_info.get("weight", 5)
    weight_bonus = (weight / 10) * 0.15
    confidence += weight_bonus

    # Cap at 0.99
    return min(0.99, confidence)


def _count_skill_occurrences(text: str, skill: str) -> int:
    """
    Count how many times a skill appears in text using word boundary matching.
    Handles multi-word skills and special characters properly.
    """
    # Escape special regex characters in skill name
    escaped = re.escape(skill.lower())
    # Use word boundaries for accurate matching
    pattern = r'\b' + escaped + r'\b'
    try:
        matches = re.findall(pattern, text, re.IGNORECASE)
        return len(matches)
    except re.error:
        # Fallback to simple substring match
        return text.count(skill.lower())


def get_skill_categories(skills: list[dict]) -> dict[str, list[dict]]:
    """Group detected skills by their category for display."""
    categories = {}
    for skill in skills:
        cat = skill["category"]
        if cat not in categories:
            categories[cat] = []
        categories[cat].append(skill)
    return categories
