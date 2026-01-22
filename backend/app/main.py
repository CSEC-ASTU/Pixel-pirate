import os
from datetime import datetime
from typing import List
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(
    title="Smart Hackathon Mentor API",
    description="AI-powered mentor for hackathon teams",
    version="1.0.0"
)

# CORS configuration - Allows your React frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production change to specific URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- MODELS ---
class ProjectIdea(BaseModel):
    title: str
    description: str
    team_size: int = 1
    skills: List[str] = []

# --- AGENT ENDPOINTS (The ones giving 404) ---
@app.post("/api/v1/agent/analyze")
async def analyze_idea(idea: ProjectIdea):
    return {
        "status": "success",
        "timestamp": datetime.now().isoformat(),
        "analysis": {
            "complexity": "medium",
            "feasibility": "high",
            "mvp_features": ["Core logic", "User interface", "Database sync"],
            "tech_stack": ["React", "FastAPI", "MongoDB"]
        }
    }

@app.get("/api/v1/agent/test")
async def agent_test():
    return {"message": "Agent logic is successfully merged into main!"}

@app.get("/api/v1/agent/health")
async def agent_health():
    return {
        "status": "healthy",
        "service": "hackathon-mentor-agent",
        "timestamp": datetime.now().isoformat()
    }

# --- ROOT ENDPOINTS ---
@app.get("/")
async def root():
    return {"message": "Smart Hackathon Mentor API is running!"}

@app.get("/health")
async def health():
    return {"status": "healthy", "service": "main-server"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)