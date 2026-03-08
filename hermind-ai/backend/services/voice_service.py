"""Voice assistant response from transcript."""
from typing import Dict, Any
from models.user import User
from ai_models.voice_assistant_model import get_voice_assistant_model
from ai_models.recommendation_engine import get_recommendation_engine


def get_voice_response(user: User, transcript: str, db=None) -> Dict[str, Any]:
    va = get_voice_assistant_model()
    engine = get_recommendation_engine()
    processed = va.process(transcript)
    intent = processed.get("intent", "general_support")
    tone = processed.get("tone", "neutral")
    response_text = va.get_response_template(intent, tone)
    if intent == "food_suggestion":
        recs = engine.get_personalized_recommendations(user=user, mood=tone or "neutral", db=db)
        diet = recs.get("diet", [])[:3]
        if diet:
            response_text += " Consider: " + ", ".join(diet) + "."
    if intent == "workout":
        recs = engine.get_personalized_recommendations(user=user, mood=tone or "neutral", db=db)
        ex = recs.get("exercise", [])[:2]
        if ex:
            response_text += " Try: " + ", ".join(ex) + "."
    return {"intent": intent, "tone": tone, "response": response_text, "transcript": transcript}
