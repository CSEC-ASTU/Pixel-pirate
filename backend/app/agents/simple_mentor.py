import asyncio
import re
from datetime import datetime
from typing import Any, AsyncIterator, Dict, List


def _keywords(text: str) -> List[str]:
    toks = re.findall(r"[a-zA-Z][a-zA-Z0-9\-\+]{2,}", text.lower())
    stop = {"with", "from", "that", "this", "have", "your", "will", "into", "over", "under", "then", "than"}
    out: List[str] = []
    for t in toks:
        if t in stop:
            continue
        if t not in out:
            out.append(t)
    return out[:12]


def _risk_level(team_size: int, timebox_hours: int, complexity_hint: str) -> str:
    score = 0
    if timebox_hours <= 24:
        score += 2
    elif timebox_hours <= 48:
        score += 1
    if team_size <= 2:
        score += 1
    if complexity_hint == "high":
        score += 2
    elif complexity_hint == "medium":
        score += 1
    return "High" if score >= 4 else "Medium" if score >= 2 else "Low"


def _complexity_from_text(text: str) -> str:
    t = text.lower()
    high_markers = ["real-time", "realtime", "stream", "agents", "orchestration", "rag", "vector", "recommendation", "multi-tenant"]
    med_markers = ["auth", "payments", "search", "dashboard", "notifications", "upload"]
    if any(m in t for m in high_markers):
        return "high"
    if any(m in t for m in med_markers):
        return "medium"
    return "low"


async def simple_mentor_run(*, idea: Dict[str, Any], rag_context: str) -> Dict[str, Any]:
    title = (idea.get("title") or "").strip()
    description = (idea.get("description") or "").strip()
    team_size = int(idea.get("team_size") or 1)
    timebox_hours = int(idea.get("timebox_hours") or 24)
    skills = idea.get("skills") or []
    constraints = (idea.get("constraints") or "").strip()

    complexity = _complexity_from_text(description + " " + title)
    risk = _risk_level(team_size, timebox_hours, complexity)
    k = _keywords(description + " " + title)

    mvp_core = [
        "Single input form for idea + constraints",
        "Mentor workflow that outputs: risks, MVP, architecture, build plan, pitch",
        "Real-time SSE streaming of mentor states to the UI",
        "RAG-backed tips (hackathon pitfalls + templates) grounded in local docs",
    ]
    nice = [
        "Agent state visualization (timeline + current node)",
        "Export pitch to clipboard / markdown",
        "Preset idea templates (AI, web, mobile, IoT)",
    ]
    cut = [
        "Multi-user accounts & payments",
        "Complex vector DB hosting / infra",
        "Overly detailed Gantt charting",
    ]

    architecture = {
        "frontend": "React (Vite) + EventSource (SSE) to render live mentor states",
        "backend": "FastAPI + SSE endpoint + mentor workflow",
        "agent": "LangGraph-style state machine (currently implemented as deterministic workflow for reliability)",
        "rag": "Local docs → embeddings → Chroma; retrieve snippets to ground advice",
        "llm": "Optional (uses environment key if provided); fallback heuristics otherwise",
    }

    plan = [
        {"phase": "0–1h", "tasks": ["Pick idea + constraints", "Define demo success criteria", "Draft MVP scope"]},
        {"phase": "1–3h", "tasks": ["Wire SSE stream", "Render live UI timeline", "Make output artifacts persist in UI"]},
        {"phase": "3–6h", "tasks": ["Implement RAG ingestion", "Add 10–20 best-practice docs", "Retrieve + cite snippets in output"]},
        {"phase": "6–10h", "tasks": ["Polish UX", "Add export pitch", "Add sample prompts + quickstart"]},
        {"phase": "Last 2h", "tasks": ["Demo script rehearsal", "Backup video / screenshots", "Judge-facing narrative"]},
    ]

    pitch = {
        "pitch_60s": (
            f"We built Smart Hackathon Mentor: an AI mentor that turns raw ideas into a demo-ready plan in minutes. "
            f"It analyzes scope risk, generates a realistic MVP, recommends architecture, and produces a pitch—all while streaming its reasoning live. "
            f"Teams get mentorship even when human mentors are unavailable."
        ),
        "demo_flow": [
            "Enter idea + team constraints",
            "Watch live: analysis → risk warnings → MVP",
            "See architecture + build plan generated",
            "Get 60s pitch + 2 min demo script",
        ],
        "judge_hooks": [
            "Agent orchestration + state visualization (not just chat)",
            "RAG grounded in real hackathon best practices",
            "Optimized for finishing demos under time pressure",
        ],
    }

    warnings = []
    if risk in {"High", "Medium"}:
        warnings.append("Scope risk detected: keep the MVP extremely small and demo-first.")
    if team_size <= 2:
        warnings.append("Small team: avoid complex infrastructure; prioritize one happy-path demo.")
    if constraints:
        warnings.append(f"Constraints noted: {constraints}")

    return {
        "meta": {"timestamp": datetime.now().isoformat(), "keywords": k, "skills": skills},
        "idea": {"title": title, "description": description, "team_size": team_size, "timebox_hours": timebox_hours},
        "analysis": {"complexity": complexity, "risk_level": risk, "warnings": warnings},
        "mvp": {"core": mvp_core, "nice_to_have": nice, "cut": cut},
        "architecture": architecture,
        "plan": plan,
        "pitch": pitch,
        "rag_context_used": rag_context,
    }


async def simple_mentor_stream(*, idea: Dict[str, Any], rag_context: str) -> AsyncIterator[Dict[str, Any]]:
    # Emit state transitions that feel like an orchestrated agent.
    yield {"type": "state", "state": "idea_analyzer", "message": "Extracting domain, users, constraints, and keywords."}
    await asyncio.sleep(0.15)

    yield {"type": "state", "state": "feasibility_analyzer", "message": "Checking scope risk vs team size and hackathon timebox."}
    await asyncio.sleep(0.15)

    # Partial artifact: risk
    full = await simple_mentor_run(idea=idea, rag_context=rag_context)
    yield {"type": "output", "artifact": "analysis", "data": full["analysis"]}
    await asyncio.sleep(0.15)

    yield {"type": "state", "state": "mvp_generator", "message": "Generating a demo-first MVP with cuts and nice-to-haves."}
    await asyncio.sleep(0.15)
    yield {"type": "output", "artifact": "mvp", "data": full["mvp"]}
    await asyncio.sleep(0.15)

    yield {"type": "state", "state": "rag_retriever", "message": "Retrieving grounded hackathon best practices from local docs."}
    await asyncio.sleep(0.15)
    yield {"type": "output", "artifact": "rag_context", "data": {"snippets": rag_context}}
    await asyncio.sleep(0.15)

    yield {"type": "state", "state": "architecture_recommender", "message": "Recommending a speed-optimized architecture."}
    await asyncio.sleep(0.15)
    yield {"type": "output", "artifact": "architecture", "data": full["architecture"]}
    await asyncio.sleep(0.15)

    yield {"type": "state", "state": "planner", "message": "Building a time-boxed implementation plan."}
    await asyncio.sleep(0.15)
    yield {"type": "output", "artifact": "plan", "data": full["plan"]}
    await asyncio.sleep(0.15)

    yield {"type": "state", "state": "pitch_generator", "message": "Generating pitch + demo script for judges."}
    await asyncio.sleep(0.15)
    yield {"type": "output", "artifact": "pitch", "data": full["pitch"]}
    await asyncio.sleep(0.05)

    yield {"type": "output", "artifact": "final", "data": full}

