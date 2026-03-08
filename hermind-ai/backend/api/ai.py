"""AI endpoints: analyze-mood, coach, voice-assistant."""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional, List
from database.session import get_db
from models.user import User
from models.coach_message import CoachMessage
from models.voice_log import VoiceLog
from auth.jwt import get_current_user
from services.mood_service import analyze_mood
from services.coach_service import get_coach_response
from services.voice_service import get_voice_response
from schemas.mood import MoodAnalyzeResponse

router = APIRouter()


class AnalyzeMoodBody(BaseModel):
    mood: str
    intensity: Optional[float] = None
    note: Optional[str] = None


class CoachBody(BaseModel):
    message: str


class VoiceBody(BaseModel):
    transcript: str


class VoiceResponseBody(BaseModel):
    transcript: Optional[str] = None
    intent: Optional[str] = None


@router.post("/analyze-mood", response_model=MoodAnalyzeResponse)
def post_analyze_mood(
    body: AnalyzeMoodBody,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    result = analyze_mood(user, body.mood, body.intensity, body.note, db)
    return MoodAnalyzeResponse(**result)


@router.post("/coach")
def post_coach(
    body: CoachBody,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    response_text = get_coach_response(user, body.message, db)
    msg = CoachMessage(user_id=user.id, message=body.message, response=response_text)
    db.add(msg)
    db.commit()
    return {"response": response_text}


@router.post("/voice-assistant")
def post_voice_assistant(
    body: VoiceBody,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    result = get_voice_response(user, body.transcript, db)
    log = VoiceLog(user_id=user.id, transcript=body.transcript, intent=result.get("intent"), response=result.get("response"))
    db.add(log)
    db.commit()
    return result


@router.post("/voice-transcribe")
def post_voice_transcribe(body: VoiceResponseBody):
    return {"transcript": body.transcript, "status": "received"}


@router.post("/voice-response")
def post_voice_response(body: VoiceResponseBody, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    result = get_voice_response(user, body.transcript or "", db)
    return result
