async def run_mentor_analysis(idea_data):
    # In the future, this is where you call OpenAI/Gemini
    # For now, we return your logic
    return {
        "complexity": "medium",
        "feasibility": "high",
        "mvp_features": ["Core logic", "User interface", "Database sync"],
        "tech_stack": ["React", "FastAPI", "MongoDB"],
        "technical_risk": 40,      # Added for your React Progress Bars
        "feasibility_score": 90    # Added for your React Progress Bars
    }