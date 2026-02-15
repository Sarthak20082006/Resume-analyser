"""
utils/helpers.py - Shared Utility Functions
Common helpers used across backend services.
"""

import re
import os

# Allowed file extensions for upload
ALLOWED_EXTENSIONS = {".pdf", ".docx"}
# Maximum file size: 10 MB
MAX_FILE_SIZE = 10 * 1024 * 1024


def validate_file(filename: str, file_size: int) -> tuple[bool, str]:
    """
    Validate uploaded file by extension and size.
    Returns (is_valid, error_message).
    """
    ext = os.path.splitext(filename)[1].lower()
    if ext not in ALLOWED_EXTENSIONS:
        return False, f"Invalid file type '{ext}'. Only PDF and DOCX files are allowed."
    if file_size > MAX_FILE_SIZE:
        return False, f"File too large ({file_size / 1024 / 1024:.1f} MB). Maximum is 10 MB."
    return True, ""


def clean_text(text: str) -> str:
    """
    Clean extracted text by removing excessive whitespace,
    special characters, and normalizing line breaks.
    """
    # Replace multiple newlines with single newline
    text = re.sub(r'\n\s*\n', '\n\n', text)
    # Replace multiple spaces with single space
    text = re.sub(r'[ \t]+', ' ', text)
    # Remove non-printable characters (except newlines)
    text = re.sub(r'[^\S\n]+', ' ', text)
    # Strip leading/trailing whitespace from each line
    lines = [line.strip() for line in text.split('\n')]
    text = '\n'.join(lines)
    return text.strip()


def extract_email(text: str) -> str:
    """Extract the first email address from text."""
    pattern = r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}'
    match = re.search(pattern, text)
    return match.group(0) if match else "Not detected"


def extract_phone(text: str) -> str:
    """Extract the first phone number from text."""
    patterns = [
        r'\+?\d{1,3}[-.\s]?\(?\d{2,4}\)?[-.\s]?\d{3,4}[-.\s]?\d{3,4}',
        r'\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}',
        r'\d{10,12}',
    ]
    for pattern in patterns:
        match = re.search(pattern, text)
        if match:
            return match.group(0).strip()
    return "Not detected"


def calculate_word_frequency(text: str) -> dict[str, int]:
    """
    Calculate word frequency for keyword density analysis.
    Filters out common stop words and short words.
    """
    stop_words = {
        'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
        'of', 'with', 'by', 'from', 'is', 'was', 'are', 'were', 'be', 'been',
        'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would',
        'could', 'should', 'may', 'might', 'can', 'shall', 'this', 'that',
        'these', 'those', 'i', 'me', 'my', 'we', 'our', 'you', 'your', 'he',
        'she', 'it', 'they', 'them', 'its', 'his', 'her', 'their', 'as', 'if',
        'not', 'no', 'so', 'up', 'out', 'about', 'into', 'over', 'after',
    }

    words = re.findall(r'\b[a-zA-Z]{3,}\b', text.lower())
    freq = {}
    for word in words:
        if word not in stop_words:
            freq[word] = freq.get(word, 0) + 1

    # Sort by frequency descending, return top 30
    sorted_freq = dict(sorted(freq.items(), key=lambda x: x[1], reverse=True)[:30])
    return sorted_freq
