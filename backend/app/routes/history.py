"""
routes/history.py - Analysis History Routes
Endpoints for retrieving and managing stored analysis history.
"""

from fastapi import APIRouter, HTTPException
from app.database import get_all_analyses, get_analysis_by_id, delete_analysis

router = APIRouter()


@router.get("/history")
async def get_history():
    """
    Get all stored analysis results (last 5).
    Returns a list of previous analyses ordered by most recent first.
    """
    try:
        analyses = get_all_analyses()
        return {"history": analyses, "count": len(analyses)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to retrieve history: {str(e)}")


@router.get("/history/{analysis_id}")
async def get_single_analysis(analysis_id: int):
    """
    Get a specific analysis result by its ID.
    Useful for viewing full details of a past analysis.
    """
    analysis = get_analysis_by_id(analysis_id)
    if analysis is None:
        raise HTTPException(status_code=404, detail="Analysis not found")
    return analysis


@router.delete("/history/{analysis_id}")
async def remove_analysis(analysis_id: int):
    """
    Delete a specific analysis from history.
    Returns success/failure status.
    """
    deleted = delete_analysis(analysis_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Analysis not found")
    return {"message": "Analysis deleted successfully", "id": analysis_id}
