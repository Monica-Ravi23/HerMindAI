"""Progress dashboard - mind score, insights, trends."""
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from database.session import get_db
from models.user import User
from models.mood import MoodEntry
from models.progress_score import ProgressScore
from auth.jwt import get_current_user
from ai_models.prediction_model import get_prediction_model
from services.progress_service import compute_mind_score, get_dashboard

router = APIRouter()


@router.get("/dashboard")
def get_progress_dashboard(
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
    days: int = Query(30, ge=7, le=90),
):
    return get_dashboard(user, db, days)


@router.get("/mind-score")
def get_mind_score(
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    score = compute_mind_score(user, db)
    return {"mind_score": score, "max_score": 100}


@router.get("/insights")
def get_progress_insights(
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
    days: int = Query(30, ge=7, le=90),
):
    dashboard = get_dashboard(user, db, days)
    return {
        "wellness_trend": dashboard.get("wellness_trend"),
        "emotional_forecast": dashboard.get("emotional_forecast"),
        "cycle_insight": dashboard.get("cycle_insight"),
    }
