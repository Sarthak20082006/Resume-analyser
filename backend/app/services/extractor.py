"""
services/extractor.py - Resume Information Extractor
Uses regex patterns and spaCy NLP to extract structured information
from resume text: name, email, phone, education, and experience.
"""

import re
import spacy

# Load spaCy English model (small version for speed)
# If not installed, run: python -m spacy download en_core_web_sm
try:
    nlp = spacy.load("en_core_web_sm")
except OSError:
    # Fallback: if model not installed, use blank English model
    nlp = spacy.blank("en")

# Common education-related keywords
EDUCATION_KEYWORDS = [
    r"bachelor", r"master", r"phd", r"ph\.d", r"doctorate", r"degree",
    r"b\.?s\.?c?", r"m\.?s\.?c?", r"b\.?e\.?", r"m\.?e\.?",
    r"b\.?tech", r"m\.?tech", r"b\.?a\.?", r"m\.?a\.?", r"mba",
    r"b\.?com", r"m\.?com", r"diploma", r"certificate", r"certification",
    r"university", r"college", r"institute", r"school", r"academy",
    r"graduated", r"graduation", r"gpa", r"cgpa"
]

# Common experience-related keywords
EXPERIENCE_KEYWORDS = [
    r"experience", r"work history", r"employment", r"professional",
    r"intern", r"internship", r"developer", r"engineer", r"analyst",
    r"manager", r"lead", r"senior", r"junior", r"associate",
    r"consultant", r"specialist", r"coordinator", r"director",
    r"worked at", r"working at", r"employed at", r"responsible for"
]


def extract_name(text: str) -> str:
    """
    Extract the candidate's name using spaCy NER.
    Looks for PERSON entities in the first few lines of the resume
    (where the name is most likely to appear).
    """
    # Focus on the first 500 characters (name is usually at the top)
    header_text = text[:500]
    doc = nlp(header_text)

    # Look for PERSON entities
    # Look for PERSON entities
    for ent in doc.ents:
        if ent.label_ == "PERSON":
            name = ent.text.strip()
            # Basic sanity check: name should be 2+ words, reasonable length
            if len(name.split()) >= 2 and len(name) < 50:
                # Must not contain specialized keywords (like "Curriculum Vitae")
                if not re.search(r'resume|curriculum|vitae|cv|bio|profile', name, re.IGNORECASE):
                    return name

    # Fallback: try the first few non-empty lines
    lines = [line.strip() for line in text.split('\n') if line.strip()]
    for i in range(min(5, len(lines))):
        line = lines[i]
        # skip lines that are too short or look like headers/contact info
        if len(line.split()) < 2 or len(line.split()) > 5:
            continue
        if re.search(r'resume|curriculum|vitae|email|phone|addr|contact', line, re.IGNORECASE):
            continue
        # If line is mostly letters and capitalized-ish
        if re.match(r'^[A-Z][a-zA-Z\s\.]+$', line):
            return line

    return "Not detected"


def extract_email(text: str) -> str:
    """Extract the first email address found in the resume."""
    pattern = r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}'
    match = re.search(pattern, text)
    return match.group(0) if match else "Not detected"


def extract_phone(text: str) -> str:
    """Extract the first phone number found in the resume."""
    patterns = [
        r'\+?\d{1,4}[-.\s]?\(?\d{1,4}\)?[-.\s]?\d{3,4}[-.\s]?\d{3,4}', # General international
        r'\+91[-.\s]?\d{10}',    # Indian format specific
        r'\d{10}',                # Plain 10 digit
    ]
    for pattern in patterns:
        match = re.search(pattern, text)
        if match:
            # Validate length (10-15 digits usually)
            digits = re.sub(r'\D', '', match.group(0))
            if 10 <= len(digits) <= 15:
                return match.group(0).strip()
    return "Not detected"


def extract_education(text: str) -> list[str]:
    """
    Extract education-related lines from the resume.
    Finds lines containing education keywords and returns them.
    """
    education_lines = []
    lines = text.split('\n')

    # Build a combined regex pattern for education keywords
    edu_pattern = re.compile(
        '|'.join(EDUCATION_KEYWORDS),
        re.IGNORECASE
    )

    in_education_section = False
    for line in lines:
        stripped = line.strip()
        if not stripped:
            continue

        # Check if we're entering an education section
        if re.match(r'^education', stripped, re.IGNORECASE):
            in_education_section = True
            continue

        # Check if we're leaving the education section (new section header)
        if in_education_section and re.match(r'^[A-Z][A-Za-z\s]+$', stripped) and len(stripped.split()) <= 4:
            if not edu_pattern.search(stripped):
                in_education_section = False
                continue

        # Add lines from the education section or lines containing education keywords
        if in_education_section or edu_pattern.search(stripped):
            if len(stripped) > 5 and len(stripped) < 200:
                education_lines.append(stripped)

    # Return unique entries, max 5
    seen = set()
    unique = []
    for line in education_lines:
        if line not in seen:
            seen.add(line)
            unique.append(line)
    return unique[:5]


def extract_experience(text: str) -> list[str]:
    """
    Extract experience-related lines from the resume.
    Finds lines containing job titles, company names, and responsibilities.
    """
    experience_lines = []
    lines = text.split('\n')

    exp_pattern = re.compile(
        '|'.join(EXPERIENCE_KEYWORDS),
        re.IGNORECASE
    )

    in_experience_section = False
    for line in lines:
        stripped = line.strip()
        if not stripped:
            continue

        # Check if we're entering an experience section
        if re.match(r'^(experience|work history|employment|professional)', stripped, re.IGNORECASE):
            in_experience_section = True
            continue

        # Check if we're leaving the experience section
        if in_experience_section and re.match(r'^[A-Z][A-Za-z\s]+$', stripped) and len(stripped.split()) <= 4:
            if not exp_pattern.search(stripped):
                in_experience_section = False
                continue

        # Add lines from the experience section or containing experience keywords
        if in_experience_section or exp_pattern.search(stripped):
            if len(stripped) > 5 and len(stripped) < 300:
                experience_lines.append(stripped)

    # Return unique entries, max 8
    seen = set()
    unique = []
    for line in experience_lines:
        if line not in seen:
            seen.add(line)
            unique.append(line)
    return unique[:8]


def extract_all(text: str) -> dict:
    """
    Run all extraction functions and return structured results.
    Main entry point for the extractor service.
    """
    return {
        "name": extract_name(text),
        "email": extract_email(text),
        "phone": extract_phone(text),
        "education": extract_education(text),
        "experience": extract_experience(text)
    }
