from fastapi import APIRouter
from pydantic import BaseModel
from typing import List
from datetime import datetime
from app.agents.mentor import run_mentor_analysis

# This is the 'router' Python is looking for!
router = APIRouter()

class ProjectIdea(BaseModel):
    title: str = "New Session"
    description: str
    team_size: int = 1
    skills: List[str] = []

@router.post("/analyze")
async def analyze_idea(idea: ProjectIdea):
    result = await run_mentor_analysis(idea.description)
    return {
        "status": "success",
        "timestamp": datetime.now().isoformat(),
        "analysis": result
    }