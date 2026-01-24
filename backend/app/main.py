import sys
import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
from datetime import datetime
from dotenv import load_dotenv

from app.api.v1.router import api_router

# Add current directory to Python path to fix import issues
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# Load environment variables
load_dotenv()

app = FastAPI(
    title="Smart Hackathon Mentor API",
    description="AI-powered mentor for hackathon teams",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins during hackathon development
    allow_credentials=True,
    allow_methods=["*"],  # Allows GET, POST, OPTIONS, etc.
    allow_headers=["*"],  # Allows all headers
)

# Include modular router from frontend-analyzed branch
app.include_router(api_router, prefix="/api/v1")

# --- FALLBACK ENDPOINTS (If modular import fails) ---
class ProjectIdea(BaseModel):
    title: str = "New Session"
    description: str
    team_size: int = 1
    skills: List[str] = []

@app.post("/api/v1/agent/analyze")
async def analyze_idea(idea: ProjectIdea):
    return {
        "status": "success",
        "analysis": {
            "complexity": "Medium (Full Stack AI)",
            "feasibility": "High",
            "mvp_features": ["User auth", "Mentor Dashboard", "AI Analysis Engine"],
            "tech_stack": ["React", "FastAPI", "Supabase"],
            "technical_risk": 45,
            "feasibility_score": 85
        }
    }

@app.get("/api/v1/agent/test")
async def test():
    return {"message": "Agent endpoint working"}

# --- ROOT ENDPOINTS ---
@app.get("/")
async def root():
    return {"message": "Smart Hackathon Mentor API is running!"}

@app.get("/health")
async def health():
    return {"status": "healthy", "service": "hackathon-mentor"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
