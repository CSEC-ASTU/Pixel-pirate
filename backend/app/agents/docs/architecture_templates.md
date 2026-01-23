## Speed-first architecture templates

### Web app template (fast + demo-friendly)

- Frontend: React (Vite)
- Backend: FastAPI
- Realtime updates: Server-Sent Events (SSE)
- Storage: local JSON/SQLite (upgrade later)

### AI agent template

- Orchestrator: LangGraph-style state machine (nodes for analyze → plan → pitch)
- Retrieval: local docs + embeddings + vector store (Chroma)
- Output artifacts: structured JSON + markdown pitch

## Rule of thumb

If it doesn't improve the demo in 2 minutes, it doesn't belong in the MVP.

