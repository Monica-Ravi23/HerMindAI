from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime


class MoodCreate(BaseModel):
    mood: str
    intensity: Optional[float] = None
    note: Optional[str] = None
    trigger: Optional[str] = None
    symptoms: Optional[str] = None


class MoodResponse(BaseModel):
    id: int
    user_id: int
    mood: str
    intensity: Optional[float] = None
    note: Optional[str] = None
    trigger: Optional[str] = None
    symptoms: Optional[str] = None
    timestamp: datetime

    class Config:
        from_attributes = True


class MoodAnalyzeResponse(BaseModel):
    diet_suggestions: List[str]
    exercise_suggestions: List[str]
    relaxation_suggestion: str
    mini_game_suggestion: str
    cycle_aware_advice: Optional[str] = None
    motivational_insight: str
    emotional_score: Optional[float] = None
    detected_emotions: Optional[List[str]] = None
