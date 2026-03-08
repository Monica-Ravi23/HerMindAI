"""Mood tracking API."""
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from database.session import get_db
from models.user import User
from models.mood import MoodEntry
from schemas.mood import MoodCreate, MoodResponse, MoodAnalyzeResponse
from auth.jwt import get_current_user
from services.mood_service import log_mood_and_analyze

router = APIRouter()


@router.post("", response_model=MoodResponse)
def log_mood(
    data: MoodCreate,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    entry = MoodEntry(
        user_id=user.id,
        mood=data.mood,
        intensity=data.intensity,
        note=data.note,
        trigger=data.trigger,
        symptoms=data.symptoms,
    )
    db.add(entry)
    db.commit()
    db.refresh(entry)
    return entry


@router.get("/history", response_model=list[MoodResponse])
def get_mood_history(
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
    days: int = Query(30, ge=1, le=365),
    limit: int = Query(100, ge=1, le=500),
):
    since = datetime.utcnow() - timedelta(days=days)
    entries = (
        db.query(MoodEntry)
        .filter(MoodEntry.user_id == user.id, MoodEntry.timestamp >= since)
        .order_by(MoodEntry.timestamp.desc())
        .limit(limit)
        .all()
    )
    return entries
