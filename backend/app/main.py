from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

from app.api.v1.router import api_router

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

load_dotenv()

app.include_router(api_router, prefix="/api/v1")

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