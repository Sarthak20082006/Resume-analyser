"""
services/parser.py - Resume File Parser
Extracts raw text from PDF and DOCX resume files.
Uses pdfplumber for PDFs and python-docx for DOCX files.
"""

import pdfplumber
from docx import Document
import io


def parse_pdf(file_bytes: bytes) -> str:
    """
    Extract text content from a PDF file.
    Reads all pages and concatenates their text.
    """
    text = ""
    with pdfplumber.open(io.BytesIO(file_bytes)) as pdf:
        for page in pdf.pages:
            page_text = page.extract_text()
            if page_text:
                text += page_text + "\n"
    return text


def parse_docx(file_bytes: bytes) -> str:
    """
    Extract text content from a DOCX file.
    Reads all paragraphs and joins them with newlines.
    """
    doc = Document(io.BytesIO(file_bytes))
    text = ""
    for paragraph in doc.paragraphs:
        if paragraph.text.strip():
            text += paragraph.text + "\n"
    return text


def parse_resume(file_bytes: bytes, filename: str) -> str:
    """
    Parse a resume file based on its extension.
    Supports .pdf and .docx formats.
    Returns the extracted text content.
    """
    filename_lower = filename.lower()

    if filename_lower.endswith(".pdf"):
        return parse_pdf(file_bytes)
    elif filename_lower.endswith(".docx"):
        return parse_docx(file_bytes)
    else:
        raise ValueError(f"Unsupported file format: {filename}")
