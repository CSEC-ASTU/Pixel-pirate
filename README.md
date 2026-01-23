# 🧠 Smart Hackathon Mentor Agent

An AI-powered mentor that guides hackathon teams from idea to demo using real-time reasoning, RAG, and agent orchestration.

---

## 📌 Project Overview

The **Smart Hackathon Mentor Agent** is an intelligent, stateful AI system designed to act like an experienced hackathon mentor.  
It helps teams refine ideas, reduce scope, choose the right architecture, plan implementation, and prepare a winning pitch — all in **real time**.

---

## 🎯 Problem Statement

During hackathons:

- Teams often choose overly ambitious ideas
- Critical architectural components are missed
- Mentors are limited or unavailable
- Poor planning leads to unfinished demos

No system currently exists that:

- Thinks like a mentor
- Understands time, skill, and scope constraints
- Guides teams step by step

---

## 💡 Solution

The Smart Hackathon Mentor Agent provides personalized mentorship by:

- Understanding a team’s idea and constraints
- Detecting scope and feasibility risks
- Generating hackathon-ready MVPs
- Recommending simple, demo-focused architectures
- Producing realistic build timelines
- Helping teams prepare pitches and demos

---

## 🚀 Key Features

1. **Idea Understanding & Context Analysis** — Extracts goals, users, tech stack, and constraints while maintaining memory.
2. **Clarifying Question Loop (Agent Reasoning)** — Asks smart questions until clarity is achieved.
3. **Scope Risk & Feasibility Analyzer** — Evaluates ideas against time, team size, and complexity.
4. **Automatic MVP Generator** — Converts large ideas into realistic MVPs with feature prioritization.
5. **Team Skill–Aware Planning** — Adapts plans based on team roles and experience.
6. **RAG-Powered Best Practices** — Grounds advice in real hackathon patterns and templates.
7. **Architecture Recommendation & Explanation** — Outputs and explains a clear, demo-ready system architecture.
8. **Step-by-Step Build Plan** — Provides time-boxed, demo-focused development roadmap.
9. **Real-Time Streaming Mentorship (SSE)** — Streams agent reasoning live.
10. **Failure Prediction & Warning System** — Detects unrealistic goals and missing demo paths.
11. **Pitch & Demo Script Generator** — Auto-generates judge-friendly pitch and demo scripts.
12. **Agent Reasoning Visualization** — Displays agent state, decisions, and reasoning paths.

---

## 🧠 Technical Architecture

Frontend (React)
│
│ Server-Sent Events (Live Updates)
▼
Backend (FastAPI)
│
├── LangGraph Agent
│ ├── Idea Analyzer
│ ├── Clarification Node
│ ├── Feasibility Analyzer
│ ├── MVP Generator
│ ├── RAG Retriever
│ ├── Planner
│ └── Pitch Generator
│
├── Vector Database (Docs & Patterns)
└── LLM

---

## 📁 Folder Structure (Generalized)

Pixel-pirate/
├── frontend/ # Frontend application (UI)
├── backend/ # Backend API & agent logic
├── .gitignore
└── README.md
