import os
from pathlib import Path
from typing import Any, Dict, List


class HackathonRAG:
    """
    Minimal RAG wrapper.

    - Uses local docs in `backend/app/agents/docs/`
    - For hackathon reliability, returns a concatenated snippet context.
    - We keep the interface compatible with later swapping in a real vector store.
    """

    def __init__(self) -> None:
        self._docs_dir = Path(__file__).parent / "docs"

    async def get_context(self, idea: Dict[str, Any]) -> str:
        # For now: load a few docs (fast, deterministic).
        if not self._docs_dir.exists():
            return ""

        files = sorted([p for p in self._docs_dir.glob("*.md")])[:6]
        chunks: List[str] = []
        for p in files:
            try:
                chunks.append(f"[{p.name}]\n{p.read_text(encoding='utf-8')}".strip())
            except Exception:
                continue

        # Small cap so we don't flood the UI.
        ctx = "\n\n---\n\n".join(chunks)
        return ctx[:4000]

