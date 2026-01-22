# from fastapi import APIRouter
# from pydantic import BaseModel
# from typing import List
# from datetime import datetime 

# router = APIRouter()

# class ProjectIdea(BaseModel):
#     title: str
#     description: str
#     team_size: int = 1
#     skills: List[str] = []

# @router.post("/analyze")
# async def analyze_idea(idea: ProjectIdea):
#     return {
#         "status": "success",
#         "analysis": {
#             "complexity": "medium",
#             "feasibility": "high",
#             "mvp_features": ["User auth", "Basic UI", "Core feature"],
#             "tech_stack": ["React", "FastAPI", "Supabase"]
#         }
#     }

# @router.get("/test")
# async def test():
#     return {"message": "Agent endpoint working"}

# # ADD THIS HEALTH ENDPOINT ↓
# @router.get("/health")
# async def health_check():
#     return {
#         "status": "healthy", 
#         "service": "hackathon-mentor",
#         "timestamp": datetime.now().isoformat()
#     }