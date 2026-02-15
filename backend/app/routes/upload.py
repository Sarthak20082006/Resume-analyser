"""
routes/upload.py - Resume Upload & Analysis Route
Handles file upload, validation, and triggers the full analysis pipeline.
"""

from fastapi import APIRouter, UploadFile, File, HTTPException
from app.services.parser import parse_resume
from app.services.extractor import extract_all
from app.services.skills import detect_skills
from app.services.scorer import calculate_ats_score
from app.services.recommender import recommend_roles
from app.services.suggestions import generate_suggestions
from app.utils.helpers import validate_file, clean_text, calculate_word_frequency
from app.database import save_analysis

router = APIRouter()


@router.post("/upload")
async def upload_resume(file: UploadFile = File(...)):
    """
    Upload a resume file (PDF or DOCX) and run full analysis.
    
    Pipeline:
    1. Validate file type and size
    2. Parse file to extract text
    3. Extract personal info (name, email, phone, education, experience)
    4. Detect skills with confidence scores
    5. Calculate ATS score with section strengths
    6. Recommend matching job roles
    7. Generate improvement suggestions
    8. Save to database and return results
    """
    # Step 1: Read file content
    file_bytes = await file.read()
    file_size = len(file_bytes)

    # Step 2: Validate file
    is_valid, error_msg = validate_file(file.filename, file_size)
    if not is_valid:
        raise HTTPException(status_code=400, detail=error_msg)

    # Step 3: Parse the resume file to text
    try:
        raw_text = parse_resume(file_bytes, file.filename)
    except Exception as e:
        raise HTTPException(
            status_code=422,
            detail=f"Could not parse the file. Please ensure it's a valid PDF or DOCX. Error: {str(e)}"
        )

    if not raw_text or len(raw_text.strip()) < 20:
        raise HTTPException(
            status_code=422,
            detail="Could not extract meaningful text from the file. The file may be image-based or empty."
        )

    # Step 4: Clean the extracted text
    cleaned_text = clean_text(raw_text)

    # Step 5: Extract personal information
    extracted_info = extract_all(cleaned_text)

    # Step 6: Detect skills
    skills = detect_skills(cleaned_text)

    # Step 7: Calculate ATS score and section strengths
    ats_score, section_strengths = calculate_ats_score(cleaned_text, skills, extracted_info)

    # Step 8: Recommend job roles
    job_roles = recommend_roles(skills)

    # Step 9: Generate improvement suggestions
    suggestions = generate_suggestions(
        cleaned_text, skills, section_strengths, extracted_info, ats_score
    )

    # Step 10: Calculate keyword density
    keyword_density = calculate_word_frequency(cleaned_text)

    # Step 11: Generate a brief summary
    skill_names = [s["name"] for s in skills[:5]]
    summary = f"Resume analyzed with an ATS score of {ats_score}/100. "
    if skill_names:
        summary += f"Top skills: {', '.join(skill_names)}. "
    summary += f"{len(suggestions)} improvement suggestions generated."

    # Build the response
    result = {
        "filename": file.filename,
        "file_size": file_size,
        "extracted_info": extracted_info,
        "skills": skills,
        "ats_score": ats_score,
        "section_strengths": section_strengths,
        "job_roles": job_roles,
        "suggestions": suggestions,
        "keyword_density": keyword_density,
        "summary": summary
    }

    # Step 12: Save to database
    try:
        analysis_id = save_analysis(file.filename, file_size, result, ats_score)
        result["id"] = analysis_id
    except Exception:
        # Don't fail the request if DB save fails
        result["id"] = None

    return result
