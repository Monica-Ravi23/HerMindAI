# Relaxation Recommendation Model
from typing import List, Dict, Any, Optional

ACTIVITIES = {
    "breathing": ["4-7-8 breathing", "Box breathing", "Belly breathing", "2-min calm breath"],
    "meditation": ["Body scan", "Loving-kindness", "5-min mindfulness", "Guided relaxation"],
    "music": ["Calm playlist", "Nature sounds", "Piano", "Binaural beats"],
    "grounding": ["5-4-3-2-1 senses", "Grounding walk", "Cold water on wrists"],
}


class RelaxationModel:
    def recommend(self, emotional_state: str, time_available_min: Optional[int] = None, preference: Optional[str] = None) -> List[Dict[str, Any]]:
        time_available_min = time_available_min or 10
        state = (emotional_state or "neutral").lower()
        results = []
        if state in ("anxious", "stressed", "overwhelmed"):
            results.append({"category": "breathing", "activities": ACTIVITIES["breathing"][:4], "duration_min": min(5, time_available_min), "reason": "Calm nervous system."})
            results.append({"category": "grounding", "activities": ACTIVITIES["grounding"][:3], "duration_min": 5, "reason": "Reduce anxiety."})
        results.append({"category": "meditation", "activities": ACTIVITIES["meditation"][:3], "duration_min": min(10, time_available_min), "reason": "Emotional balance."})
        results.append({"category": "music", "activities": ACTIVITIES["music"][:3], "duration_min": time_available_min, "reason": "Soothing sounds."})
        return results[:5]


def get_relaxation_model() -> RelaxationModel:
    return RelaxationModel()
