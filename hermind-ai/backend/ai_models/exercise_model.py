# Exercise Recommendation Model
from typing import List, Dict, Any, Optional

EXERCISE_POOL = {
    "yoga": ["Sun salutation", "Restorative yoga", "Yin yoga", "Gentle flow"],
    "stretching": ["Full body stretch", "Neck shoulders", "Hip opener"],
    "walking": ["Brisk walk", "Nature walk", "Short walk"],
    "light_cardio": ["Light jog", "Cycling", "Dance cardio"],
    "dance": ["Dance workout", "Zumba", "Free dance"],
    "breathing_movement": ["Breathing and stretch", "Pranayama movement"],
    "restorative": ["Restorative yoga", "Gentle stretch", "Rest day"],
}


class ExerciseModel:
    def recommend(self, mood: str, stress_level: Optional[str] = None, energy_level: Optional[str] = None,
                  cycle_phase: Optional[str] = None, fitness_level: Optional[str] = None,
                  recent_activity: Optional[str] = None) -> List[Dict[str, Any]]:
        results = []
        mood_lower = (mood or "neutral").lower()
        energy = (energy_level or "medium").lower()
        phase = (cycle_phase or "").lower()
        if mood_lower in ("anxious", "stressed", "overwhelmed"):
            results.append({"type": "breathing_movement", "suggestions": EXERCISE_POOL["breathing_movement"][:3], "duration_min": 10, "intensity": "light", "reason": "Calming."})
            results.append({"type": "yoga", "suggestions": ["Restorative yoga", "Gentle flow"], "duration_min": 15, "intensity": "light", "reason": "Gentle movement."})
        elif mood_lower in ("tired", "low energy"):
            results.append({"type": "stretching", "suggestions": EXERCISE_POOL["stretching"][:3], "duration_min": 10, "intensity": "light", "reason": "Low effort."})
            results.append({"type": "walking", "suggestions": ["Short walk", "Nature walk"], "duration_min": 15, "intensity": "light", "reason": "Light activity."})
        elif mood_lower in ("happy", "excited") and energy in ("high", "medium"):
            results.append({"type": "dance", "suggestions": EXERCISE_POOL["dance"][:3], "duration_min": 20, "intensity": "moderate", "reason": "Fun movement."})
            results.append({"type": "light_cardio", "suggestions": EXERCISE_POOL["light_cardio"][:3], "duration_min": 20, "intensity": "moderate", "reason": "Sustain mood."})
        else:
            results.append({"type": "yoga", "suggestions": EXERCISE_POOL["yoga"][:3], "duration_min": 15, "intensity": "light", "reason": "Balanced movement."})
            results.append({"type": "walking", "suggestions": EXERCISE_POOL["walking"][:2], "duration_min": 20, "intensity": "light", "reason": "Steady wellness."})
        if "menstrual" in phase or "period" in phase:
            results.insert(0, {"type": "restorative", "suggestions": EXERCISE_POOL["restorative"][:3], "duration_min": 15, "intensity": "light", "reason": "Cycle-friendly."})
        return results[:5]


def get_exercise_model() -> ExerciseModel:
    return ExerciseModel()
