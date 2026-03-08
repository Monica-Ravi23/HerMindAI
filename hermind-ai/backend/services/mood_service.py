"""Mood analysis and logging service - delegates to AI models."""
from typing import List
from sqlalchemy.orm import Session
from models.user import User
from models.mood import MoodEntry
from ai_models.recommendation_engine import get_recommendation_engine
from ai_models.mood_model import get_mood_model

_engine = None
_mood_model = None


def get_engine():
    global _engine
    if _engine is None:
        _engine = get_recommendation_engine()
    return _engine


def get_mood_model_cached():
    global _mood_model
    if _mood_model is None:
        _mood_model = get_mood_model()
    return _mood_model


def analyze_mood(
    user: User,
    mood_label: str,
    intensity: float = None,
    note: str = None,
    db: Session = None,
) -> dict:
    """Analyze mood and return diet, exercise, relaxation, game suggestions + insight."""
    mood_model = get_mood_model_cached()
    engine = get_engine()
    # Build context from user and optional recent mood history
    mood_history = []
    if db:
        recent = (
            db.query(MoodEntry)
            .filter(MoodEntry.user_id == user.id)
            .order_by(MoodEntry.timestamp.desc())
            .limit(10)
            .all()
        )
        mood_history = [{"mood": m.mood, "intensity": m.intensity} for m in recent]
    emotion_result = mood_model.analyze(
        text=note or "",
        mood_label=mood_label,
        intensity=intensity,
        history=mood_history,
    )
    recs = engine.get_personalized_recommendations(
        user=user,
        mood=mood_label,
        mood_intensity=intensity or 5.0,
        sleep_quality=user.sleep_quality,
        stress_level=user.stress_level,
        activity_level=user.activity_level,
        cycle_phase=None,
        symptoms=user.symptoms,
        db=db,
    )
    return {
        "diet_suggestions": recs.get("diet", [])[:5],
        "exercise_suggestions": recs.get("exercise", [])[:5],
        "relaxation_suggestion": recs.get("relaxation", "Take a few deep breaths and a short walk."),
        "mini_game_suggestion": recs.get("game", "Bubble Breathing"),
        "cycle_aware_advice": recs.get("cycle_advice"),
        "motivational_insight": emotion_result.get("insight", "You're taking great care of yourself by checking in. 🌸"),
        "emotional_score": emotion_result.get("score"),
        "detected_emotions": emotion_result.get("labels"),
    }


def log_mood_and_analyze(
    user: User,
    data: dict,
    db: Session,
) -> tuple[MoodEntry, dict]:
    """Log mood entry and return analysis."""
    entry = MoodEntry(
        user_id=user.id,
        mood=data["mood"],
        intensity=data.get("intensity"),
        note=data.get("note"),
        trigger=data.get("trigger"),
        symptoms=data.get("symptoms"),
    )
    db.add(entry)
    db.commit()
    db.refresh(entry)
    analysis = analyze_mood(user, data["mood"], data.get("intensity"), data.get("note"), db)
    return entry, analysis
