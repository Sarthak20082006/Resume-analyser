"""
services/suggestions.py - Resume Improvement Suggestions
Generates actionable improvement tips based on the analysis results.
Covers missing skills, weak sections, formatting, and ATS optimization.
"""


def generate_suggestions(
    text: str,
    skills: list[dict],
    section_strengths: list[dict],
    extracted_info: dict,
    ats_score: int
) -> list[dict]:
    """
    Generate improvement suggestions based on the full analysis.
    
    Categories:
    - skills: Missing in-demand skills
    - content: Weak or missing content sections
    - formatting: Document structure improvements
    - ats: ATS optimization tips
    
    Each suggestion has a severity: high, medium, or low.
    """
    suggestions = []

    # --- Skill-based suggestions ---
    suggestions.extend(_skill_suggestions(skills))

    # --- Section strength suggestions ---
    suggestions.extend(_section_suggestions(section_strengths))

    # --- Content suggestions ---
    suggestions.extend(_content_suggestions(text, extracted_info))

    # --- ATS optimization suggestions ---
    suggestions.extend(_ats_suggestions(text, ats_score, skills))

    # --- Formatting suggestions ---
    suggestions.extend(_formatting_suggestions(text))

    # Sort by severity (high first)
    severity_order = {"high": 0, "medium": 1, "low": 2}
    suggestions.sort(key=lambda x: severity_order.get(x["severity"], 3))

    return suggestions


def _skill_suggestions(skills: list[dict]) -> list[dict]:
    """Suggestions based on detected skills."""
    suggestions = []
    skill_count = len(skills)

    if skill_count == 0:
        suggestions.append({
            "category": "skills",
            "severity": "high",
            "message": "No technical skills detected in your resume.",
            "tip": "Add a dedicated 'Skills' section listing your programming languages, frameworks, tools, and technologies."
        })
    elif skill_count < 5:
        suggestions.append({
            "category": "skills",
            "severity": "medium",
            "message": f"Only {skill_count} skills detected. Most competitive resumes have 10+.",
            "tip": "Include all relevant technical skills, certifications, and tools you've used in projects or work."
        })

    # Check for low-confidence skills
    low_conf = [s for s in skills if s["confidence"] < 0.5]
    if len(low_conf) > 3:
        suggestions.append({
            "category": "skills",
            "severity": "low",
            "message": "Some skills are mentioned only briefly.",
            "tip": "Elaborate on your key skills by mentioning them in project descriptions and work experience, not just in a list."
        })

    # Suggest in-demand skills if missing common ones
    skill_names = {s["name"].lower() for s in skills}
    hot_skills = ["python", "javascript", "sql", "git", "docker", "aws"]
    missing_hot = [s for s in hot_skills if s not in skill_names]
    if missing_hot and len(missing_hot) <= 4:
        suggestions.append({
            "category": "skills",
            "severity": "low",
            "message": f"Consider adding in-demand skills: {', '.join(s.title() for s in missing_hot)}.",
            "tip": "If you have experience with these technologies, make sure to include them. They're highly sought by employers."
        })

    return suggestions


def _section_suggestions(section_strengths: list[dict]) -> list[dict]:
    """Suggestions based on section strength scores."""
    suggestions = []

    for section in section_strengths:
        score = section["score"]
        name = section["section"]

        if score < 30:
            suggestions.append({
                "category": "content",
                "severity": "high",
                "message": f"Your '{name}' section is very weak (score: {score}/100).",
                "tip": f"Significantly improve your {name.lower()} section. {section['feedback']}"
            })
        elif score < 60:
            suggestions.append({
                "category": "content",
                "severity": "medium",
                "message": f"Your '{name}' section could be stronger (score: {score}/100).",
                "tip": section["feedback"]
            })

    return suggestions


def _content_suggestions(text: str, info: dict) -> list[dict]:
    """Suggestions about resume content quality."""
    suggestions = []
    text_lower = text.lower()

    # Check for summary/objective section
    if "summary" not in text_lower and "objective" not in text_lower and "about" not in text_lower:
        suggestions.append({
            "category": "content",
            "severity": "medium",
            "message": "No professional summary or objective found.",
            "tip": "Add a 2-3 sentence professional summary at the top of your resume highlighting your key qualifications and career goals."
        })

    # Check for projects section
    if "project" not in text_lower:
        suggestions.append({
            "category": "content",
            "severity": "medium",
            "message": "No projects section detected.",
            "tip": "Add a 'Projects' section showcasing 2-3 relevant projects with technologies used and outcomes achieved."
        })

    # Check for certifications
    if "certif" not in text_lower:
        suggestions.append({
            "category": "content",
            "severity": "low",
            "message": "No certifications mentioned.",
            "tip": "If you have any relevant certifications (AWS, Google, etc.), add them to boost credibility."
        })

    # Missing contact info
    if info.get("email", "Not detected") == "Not detected":
        suggestions.append({
            "category": "content",
            "severity": "high",
            "message": "No email address detected.",
            "tip": "Always include a professional email address at the top of your resume."
        })

    return suggestions


def _ats_suggestions(text: str, ats_score: int, skills: list[dict]) -> list[dict]:
    """ATS optimization suggestions."""
    suggestions = []
    text_lower = text.lower()

    if ats_score < 50:
        suggestions.append({
            "category": "ats",
            "severity": "high",
            "message": f"Your ATS score is low ({ats_score}/100). Many companies use ATS to filter resumes.",
            "tip": "Use standard section headers (Education, Experience, Skills), include relevant keywords, and avoid tables/images that ATS can't parse."
        })

    # Check for common ATS-unfriendly practices
    if len(text.split()) < 150:
        suggestions.append({
            "category": "ats",
            "severity": "medium",
            "message": "Your resume appears too short.",
            "tip": "Aim for 300-700 words. Include detailed descriptions of your roles, skills, and achievements."
        })

    # Check for action verbs
    action_verbs = ["developed", "managed", "led", "created", "implemented", "designed", "built", "improved"]
    verb_count = sum(1 for v in action_verbs if v in text_lower)
    if verb_count < 3:
        suggestions.append({
            "category": "ats",
            "severity": "medium",
            "message": "Few action verbs detected in your resume.",
            "tip": "Start bullet points with strong action verbs: Developed, Implemented, Designed, Led, Optimized, etc."
        })

    return suggestions


def _formatting_suggestions(text: str) -> list[dict]:
    """Suggestions about document formatting."""
    suggestions = []
    lines = [l.strip() for l in text.split('\n') if l.strip()]
    word_count = len(text.split())

    # Check resume length
    if word_count > 2000:
        suggestions.append({
            "category": "formatting",
            "severity": "medium",
            "message": "Your resume is quite long. Most recruiters spend 6-10 seconds on initial screening.",
            "tip": "Keep your resume to 1-2 pages. Focus on the most relevant and recent experience."
        })

    # Check for very long paragraphs (walls of text)
    long_lines = [l for l in lines if len(l) > 200]
    if len(long_lines) > 3:
        suggestions.append({
            "category": "formatting",
            "severity": "low",
            "message": "Some sections have very long text blocks.",
            "tip": "Break long paragraphs into bullet points. Use concise, impactful statements."
        })

    # Check for consistent structure
    if len(lines) < 10:
        suggestions.append({
            "category": "formatting",
            "severity": "high",
            "message": "Very little content detected. The resume may not be parsing correctly.",
            "tip": "Ensure your resume is in a standard format. Avoid heavy graphics or unusual layouts that may not parse well."
        })

    return suggestions
