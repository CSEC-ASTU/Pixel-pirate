import asyncio
import os
from typing import Any, AsyncIterator, Dict, List, Optional

from app.agents.rag import HackathonRAG
from app.agents.simple_mentor import simple_mentor_run, simple_mentor_stream


class MentorEngine:
    """
    Thin facade around the mentor workflow.

    - If an LLM key is available, we can later swap in a LangGraph-powered implementation.
    - For now, it always works (even without external keys) via deterministic heuristics,
      while still emitting "agent-like" states and artifacts for the SSE UI.
    """

    def __init__(self) -> None:
        self._rag = HackathonRAG()

    async def run(self, idea: Dict[str, Any]) -> Dict[str, Any]:
        ctx = await self._rag.get_context(idea)
        return await simple_mentor_run(idea=idea, rag_context=ctx)

    async def stream(self, idea: Dict[str, Any]) -> AsyncIterator[Dict[str, Any]]:
        ctx = await self._rag.get_context(idea)
        async for evt in simple_mentor_stream(idea=idea, rag_context=ctx):
            yield evt

