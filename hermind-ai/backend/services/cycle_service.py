from sqlalchemy.orm import Session
from models.user import User
from models.cycle import CycleEntry
from ai_models.cycle_model import get_cycle_model


def get_predictions(user, db):
    entries = db.query(CycleEntry).filter(CycleEntry.user_id == user.id).order_by(CycleEntry.period_start.desc()).limit(12).all()
    if not entries:
        return {"next_period_start": None, "next_ovulation": None, "current_phase": "unknown", "fertile_window_start": None, "fertile_window_end": None}
    period_dates = [e.period_start for e in entries]
    cycle_lengths = [e.cycle_length for e in entries if e.cycle_length]
    cm = get_cycle_model()
    return cm.predict(period_dates, cycle_lengths or None)


def get_insights(user, db):
    pred = get_predictions(user, db)
    phase = pred.get("current_phase", "follicular")
    cm = get_cycle_model()
    phase_data = cm.phase_insights(phase)
    diet = phase_data.get("diet", [])
    exercise = phase_data.get("exercise", [])
    pms = phase_data.get("pms", [])
    phase_insight = "You're in the " + phase + " phase. Gentle movement and balanced nutrition can support you."
    return {"phase_insight": phase_insight, "mood_cycle_insight": "Tracking mood with your cycle helps spot patterns.", "diet_suggestions": diet, "exercise_suggestions": exercise, "pms_support": pms if pms else None}
