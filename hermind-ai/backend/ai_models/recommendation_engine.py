"""
Central Recommendation Engine - aggregates diet, exercise, relaxation, game, cycle support.
Uses user context and AI models for personalized output.
"""
from typing import Dict, Any, List, Optional
from sqlalchemy.orm import Session

from .diet_model import get_diet_model
from .exercise_model import get_exercise_model
from .relaxation_model import get_relaxation_model
from .game_model import get_game_model
from .cycle_model import get_cycle_model

# Lazy singletons
_diet = None
_exercise = None
_relaxation = None
_game = None
_cycle = None


def _user_cycle_phase(user, db: Optional[Session]) -> Optional[str]:
    if not db or not user:
        return None
    from models.cycle import CycleEntry
    last = db.query(CycleEntry).filter(CycleEntry.user_id == user.id).order_by(CycleEntry.period_start.desc()).first()
    if not last:
        return None
    from .cycle_model import get_cycle_model
    cm = get_cycle_model()
    pred = cm.predict([last.period_start], [last.cycle_length] if last.cycle_length else None)
    return pred.get("current_phase")


def get_recommendation_engine() -> "RecommendationEngine":
    return RecommendationEngine()


class RecommendationEngine:
    def __init__(self):
        global _diet, _exercise, _relaxation, _game, _cycle
        if _diet is None:
            _diet = get_diet_model()
        if _exercise is None:
            _exercise = get_exercise_model()
        if _relaxation is None:
            _relaxation = get_relaxation_model()
        if _game is None:
            _game = get_game_model()
        if _cycle is None:
            _cycle = get_cycle_model()
        self.diet = _diet
        self.exercise = _exercise
        self.relaxation = _relaxation
        self.game = _game
        self.cycle = _cycle

    def get_personalized_recommendations(
        self,
        user,
        mood: str,
        mood_intensity: float = 5.0,
        sleep_quality: Optional[str] = None,
        stress_level: Optional[str] = None,
        activity_level: Optional[str] = None,
        cycle_phase: Optional[str] = None,
        symptoms: Optional[str] = None,
        db: Optional[Session] = None,
    ) -> Dict[str, Any]:
        cycle_phase = cycle_phase or _user_cycle_phase(user, db)
        sleep_quality = sleep_quality or getattr(user, "sleep_quality", None)
        stress_level = stress_level or getattr(user, "stress_level", None)
        activity_level = activity_level or getattr(user, "activity_level", None)
        symptoms = symptoms or getattr(user, "symptoms", None)
        dietary_preference = getattr(user, "dietary_preference", None)
        fitness_preference = getattr(user, "fitness_preference", None)

        diet_recs = self.diet.recommend(
            mood=mood,
            sleep_quality=sleep_quality,
            stress_level=stress_level,
            cycle_phase=cycle_phase,
            symptoms=symptoms,
            dietary_preference=dietary_preference,
        )
        diet_items = []
        for d in diet_recs:
            diet_items.extend(d.get("items", [])[:3])
        diet_items = list(dict.fromkeys(diet_items))[:8]

        exercise_recs = self.exercise.recommend(
            mood=mood,
            stress_level=stress_level,
            energy_level=activity_level,
            cycle_phase=cycle_phase,
            fitness_level=fitness_preference,
        )
        exercise_list = []
        for e in exercise_recs:
            exercise_list.extend(e.get("suggestions", [])[:2])
        exercise_list = list(dict.fromkeys(exercise_list))[:6]

        relax_recs = self.relaxation.recommend(emotional_state=mood, time_available_min=10)
        relaxation_str = "Try a short breathing exercise or calming music."
        if relax_recs:
            first = relax_recs[0]
            acts = first.get("activities", [])
            if acts:
                relaxation_str = acts[0]

        game_recs = self.game.recommend(stress_level=stress_level, emotional_state=mood)
        game_name = game_recs[0]["name"] if game_recs else "Bubble Breathing"

        cycle_advice = None
        if cycle_phase:
            insights = self.cycle.phase_insights(cycle_phase)
            cycle_advice = f"Your cycle phase is {cycle_phase}. Consider {', '.join(insights.get('exercise', [])[:2])} and gentle nutrition."

        return {
            "diet": diet_items,
            "exercise": exercise_list,
            "relaxation": relaxation_str,
            "game": game_name,
            "cycle_advice": cycle_advice,
            "diet_detail": diet_recs,
            "exercise_detail": exercise_recs,
        }
