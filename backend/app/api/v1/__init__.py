
from fastapi import APIRouter
from .endpoints import router as agent_router
from .endpoints import router

router = APIRouter()

# This sub-prefix adds '/agent' to the URLs
router.include_router(agent_router, prefix="/agent")
