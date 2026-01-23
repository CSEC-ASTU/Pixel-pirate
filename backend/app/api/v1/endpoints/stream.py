import json
from typing import Any, AsyncIterator, Dict, Optional

from fastapi import APIRouter, Query
from sse_starlette.sse import EventSourceResponse

from app.agents.mentor_engine import MentorEngine

router = APIRouter()


def _sse_event(event: str, data: Dict[str, Any]) -> Dict[str, Any]:
    return {"event": event, "data": json.dumps(data, ensure_ascii=False)}


@router.get("/mentor")
async def mentor_stream(
    title: str = Query(..., min_length=1),
    description: str = Query(..., min_length=1),
    team_size: int = Query(1, ge=1, le=20),
    timebox_hours: int = Query(24, ge=1, le=240),
    skills: Optional[str] = Query(None, description="Comma-separated skills (e.g. 'react,python,figma')"),
    constraints: Optional[str] = Query(None),
):
    """
    Server-Sent Events stream for real-time mentorship.

    Events:
    - meta: session metadata
    - state: current node/state + explanation
    - output: partial/final artifacts (risk, mvp, architecture, plan, pitch)
    - done: final payload
    - error: error details
    """

    skills_list = [s.strip() for s in (skills or "").split(",") if s.strip()]
    payload = {
        "title": title,
        "description": description,
        "team_size": team_size,
        "timebox_hours": timebox_hours,
        "skills": skills_list,
        "constraints": constraints,
    }

    engine = MentorEngine()

    async def event_generator() -> AsyncIterator[Dict[str, Any]]:
        yield _sse_event("meta", {"service": "hackathon-mentor-agent", "mode": "stream"})
        try:
            async for evt in engine.stream(payload):
                yield _sse_event(evt["type"], evt)
            yield _sse_event("done", {"ok": True})
        except Exception as e:
            yield _sse_event("error", {"ok": False, "message": str(e)})

    return EventSourceResponse(event_generator())