from fastapi import APIRouter

from app.api.v1.endpoints import agent, stream

api_router = APIRouter()
api_router.include_router(agent.router, prefix="/agent", tags=["agent"])
api_router.include_router(stream.router, prefix="/stream", tags=["stream"])

