from datetime import datetime
from typing import List, Optional

from fastapi import APIRouter
from pydantic import BaseModel, Field

from app.agents.mentor_engine import MentorEngine

router = APIRouter()


class ProjectIdea(BaseModel):
    title: str = Field(..., min_length=1)
    description: str = Field(..., min_length=1)
    team_size: int = Field(1, ge=1, le=20)
    skills: List[str] = Field(default_factory=list)
    timebox_hours: int = Field(24, ge=1, le=240)
    constraints: Optional[str] = None


@router.post("/analyze")
async def analyze_idea(idea: ProjectIdea):
    """Non-streaming endpoint: returns the full mentor output in one response."""
    engine = MentorEngine()
    result = await engine.run(idea.model_dump())
    return {"status": "success", "timestamp": datetime.now().isoformat(), "result": result}


@router.get("/test")
async def agent_test():
    return {"message": "Agent endpoint working via router."}


@router.get("/health")
async def agent_health():
    return {"status": "healthy", "service": "hackathon-mentor-agent", "timestamp": datetime.now().isoformat()}