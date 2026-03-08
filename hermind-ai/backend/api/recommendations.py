"""Recommendations API - diet, exercise, relax, games, daily-plan."""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database.session import get_db
from models.user import User
from auth.jwt import get_current_user
from ai_models.recommendation_engine import get_recommendation_engine

router = APIRouter()


def _user_context(user: User, db: Session):
    engine = get_recommendation_engine()
    recs = engine.get_personalized_recommendations(
        user=user,
        mood=getattr(user, "stress_level") or "neutral",
        sleep_quality=user.sleep_quality,
        stress_level=user.stress_level,
        activity_level=user.activity_level,
        symptoms=user.symptoms,
        db=db,
    )
    return recs


@router.get("/diet")
def get_diet_recommendations(
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
    mood: str = "neutral",
):
    engine = get_recommendation_engine()
    recs = engine.get_personalized_recommendations(
        user=user, mood=mood, db=db,
        sleep_quality=user.sleep_quality, stress_level=user.stress_level,
        activity_level=user.activity_level, symptoms=user.symptoms,
    )
    return {"diet": recs.get("diet", []), "diet_detail": recs.get("diet_detail", [])}


@router.get("/exercise")
def get_exercise_recommendations(
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
    mood: str = "neutral",
    energy: str = "medium",
):
    engine = get_recommendation_engine()
    recs = engine.get_personalized_recommendations(
        user=user, mood=mood, db=db, activity_level=energy,
        stress_level=user.stress_level, symptoms=user.symptoms,
    )
    return {"exercise": recs.get("exercise", []), "exercise_detail": recs.get("exercise_detail", [])}


@router.get("/relax")
def get_relax_recommendations(
    user: User = Depends(get_current_user),
    mood: str = "neutral",
    time_min: int = 10,
):
    from ai_models.relaxation_model import get_relaxation_model
    model = get_relaxation_model()
    recs = model.recommend(emotional_state=mood, time_available_min=time_min)
    return {"relaxation": recs}


@router.get("/games")
def get_game_recommendations(
    user: User = Depends(get_current_user),
    stress: str = "medium",
    mood: str = "neutral",
):
    from ai_models.game_model import get_game_model
    model = get_game_model()
    recs = model.recommend(stress_level=stress, emotional_state=mood)
    return {"games": recs}


@router.get("/daily-plan")
def get_daily_plan(
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
    mood: str = "neutral",
):
    recs = _user_context(user, db)
    return {
        "diet": recs.get("diet", [])[:5],
        "exercise": recs.get("exercise", [])[:4],
        "relaxation": recs.get("relaxation"),
        "game": recs.get("game"),
        "cycle_advice": recs.get("cycle_advice"),
    }
