from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime, date


class CycleLogCreate(BaseModel):
    period_start: datetime
    period_end: Optional[datetime] = None
    cycle_length: Optional[int] = None
    symptoms: Optional[str] = None
    flow_level: Optional[str] = None
    notes: Optional[str] = None


class CycleEntryResponse(BaseModel):
    id: int
    user_id: int
    period_start: datetime
    period_end: Optional[datetime] = None
    cycle_length: Optional[int] = None
    symptoms: Optional[str] = None
    flow_level: Optional[str] = None
    notes: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True


class CyclePredictions(BaseModel):
    next_period_start: Optional[date] = None
    next_ovulation: Optional[date] = None
    current_phase: str
    fertile_window_start: Optional[date] = None
    fertile_window_end: Optional[date] = None


class CycleInsights(BaseModel):
    phase_insight: str
    mood_cycle_insight: Optional[str] = None
    diet_suggestions: List[str]
    exercise_suggestions: List[str]
    pms_support: Optional[List[str]] = None
