"""Cycle tracker API."""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from datetime import datetime
from database.session import get_db
from models.user import User
from models.cycle import CycleEntry
from schemas.cycle import CycleLogCreate, CycleEntryResponse, CyclePredictions, CycleInsights
from auth.jwt import get_current_user
from services.cycle_service import get_predictions, get_insights

router = APIRouter()


@router.post("/log", response_model=CycleEntryResponse)
def log_cycle(
    data: CycleLogCreate,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    entry = CycleEntry(
        user_id=user.id,
        period_start=data.period_start,
        period_end=data.period_end,
        cycle_length=data.cycle_length,
        symptoms=data.symptoms,
        flow_level=data.flow_level,
        notes=data.notes,
    )
    db.add(entry)
    db.commit()
    db.refresh(entry)
    return entry


@router.get("/history", response_model=list[CycleEntryResponse])
def get_cycle_history(
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
    limit: int = 24,
):
    entries = (
        db.query(CycleEntry)
        .filter(CycleEntry.user_id == user.id)
        .order_by(CycleEntry.period_start.desc())
        .limit(limit)
        .all()
    )
    return entries


@router.get("/predictions", response_model=CyclePredictions)
def get_cycle_predictions(
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return get_predictions(user, db)


@router.get("/insights", response_model=CycleInsights)
def get_cycle_insights(
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return get_insights(user, db)
