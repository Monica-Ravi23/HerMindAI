"""Mind score and dashboard computation."""
from typing import Dict, Any
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from models.user import User
from models.mood import MoodEntry
from models.progress_score import ProgressScore
from models.cycle import CycleEntry
from ai_models.prediction_model import get_prediction_model

MOOD_SCORE_MAP = {"sad": 25, "anxious": 35, "neutral": 55, "happy": 75, "excited": 85, "irritated": 40, "overwhelmed": 30, "tired": 50}


def compute_mind_score(user: User, db: Session) -> float:
    since = datetime.utcnow() - timedelta(days=7)
    entries = (
        db.query(MoodEntry)
        .filter(MoodEntry.user_id == user.id, MoodEntry.timestamp >= since)
        .order_by(MoodEntry.timestamp.desc())
        .limit(30)
        .all()
    )
    if not entries:
        return 65.0
    scores = []
    for e in entries:
        s = e.intensity if e.intensity is not None else MOOD_SCORE_MAP.get((e.mood or "").lower(), 50)
        if e.mood and e.intensity is None:
            s = MOOD_SCORE_MAP.get(e.mood.lower(), 50)
        scores.append(s)
    avg = sum(scores) / len(scores)
    return round(min(100, max(0, avg)), 1)


def get_dashboard(user: User, db: Session, days: int) -> Dict[str, Any]:
    mind_score = compute_mind_score(user, db)
    since = datetime.utcnow() - timedelta(days=days)
    mood_entries = (
        db.query(MoodEntry)
        .filter(MoodEntry.user_id == user.id, MoodEntry.timestamp >= since)
        .order_by(MoodEntry.timestamp.desc())
        .all()
    )
    mood_history = [{"mood": e.mood, "intensity": e.intensity, "timestamp": e.timestamp.isoformat()} for e in mood_entries[:30]]
    pred_model = get_prediction_model()
    forecast = pred_model.predict_emotional_state(mood_history) if mood_history else {}
    preventive = pred_model.recommend_preventive(forecast.get("risk_level", "low"), None) if forecast else []
    cycle_entries = (
        db.query(CycleEntry)
        .filter(CycleEntry.user_id == user.id)
        .order_by(CycleEntry.period_start.desc())
        .limit(6)
        .all()
    )
    cycle_regularity = "unknown"
    if len(cycle_entries) >= 2:
        lengths = [e.cycle_length for e in cycle_entries if e.cycle_length]
        if lengths:
            cycle_regularity = "regular" if max(lengths) - min(lengths) <= 3 else "variable"
    return {
        "mind_score_today": mind_score,
        "mind_score_max": 100,
        "mood_trend": [e["mood"] for e in mood_history[:7]],
        "wellness_trend": forecast.get("trend", "stable"),
        "emotional_forecast": forecast.get("predicted_mood", "neutral"),
        "risk_level": forecast.get("risk_level", "low"),
        "preventive_suggestions": preventive,
        "cycle_regularity": cycle_regularity,
        "cycle_insight": "Track your cycle for personalized insights." if not cycle_entries else f"Your cycle pattern: {cycle_regularity}.",
    }
