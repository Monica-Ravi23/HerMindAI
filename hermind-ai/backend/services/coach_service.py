"""AI Coach chat - empathetic response with diet, exercise, breathing, cycle context."""
from typing import Optional
from sqlalchemy.orm import Session
from models.user import User
from ai_models.recommendation_engine import get_recommendation_engine
from ai_models.mood_model import get_mood_model


def get_coach_response(user: User, message: str, db: Optional[Session] = None) -> str:
    message_lower = (message or "").lower()
    engine = get_recommendation_engine()
    mood_model = get_mood_model()
    # Detect mood from message
    emotion = mood_model.analyze(text=message, mood_label=None)
    mood_label = emotion.get("labels", ["neutral"])[0] if emotion.get("labels") else "neutral"
    recs = engine.get_personalized_recommendations(
        user=user,
        mood=mood_label,
        mood_intensity=emotion.get("score", 5.0),
        sleep_quality=user.sleep_quality,
        stress_level=user.stress_level,
        activity_level=user.activity_level,
        symptoms=user.symptoms,
        db=db,
    )
    parts = []
    parts.append("I hear you. " + emotion.get("insight", "Let's take a moment for you."))
    if "anxious" in message_lower or "stress" in message_lower or "overwhelm" in message_lower:
        parts.append("Try 4-7-8 breathing: breathe in for 4, hold for 7, out for 8. Repeat a few times.")
    if "sleep" in message_lower or "slept" in message_lower or "tired" in message_lower:
        parts.append("For sleep: avoid screens before bed, try a short evening stretch or calming tea. A 10-minute wind-down can help.")
    if recs.get("diet"):
        parts.append("Food-wise: " + ", ".join(recs["diet"][:3]) + " can support how you feel.")
    if recs.get("exercise"):
        parts.append("Movement: " + ", ".join(recs["exercise"][:2]) + " might help when you're ready.")
    if recs.get("cycle_advice"):
        parts.append(recs["cycle_advice"])
    parts.append("You're not alone. Take one small step that feels right for you right now.")
    return " ".join(parts)
