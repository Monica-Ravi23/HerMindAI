"""
Game Recommendation Model - calming mini-games by stress and focus.
"""
from typing import List, Dict, Any, Optional

GAMES = [
    {"id": "bubble_breathing", "name": "Bubble Breathing", "focus": "calm", "duration_min": 2},
    {"id": "calm_tap", "name": "Calm Tap Rhythm", "focus": "rhythm", "duration_min": 3},
    {"id": "mindful_match", "name": "Mindful Match", "focus": "focus", "duration_min": 5},
    {"id": "color_soothe", "name": "Color Soothe", "focus": "creative", "duration_min": 5},
    {"id": "focus_petals", "name": "Focus Petals", "focus": "focus", "duration_min": 4},
    {"id": "gratitude_reflection", "name": "Gratitude Reflection", "focus": "reflection", "duration_min": 3},
]


class GameModel:
    def recommend(
        self,
        stress_level: Optional[str] = None,
        focus_needed: bool = False,
        emotional_state: Optional[str] = None,
        time_available_min: Optional[int] = None,
    ) -> List[Dict[str, Any]]:
        state = (emotional_state or "neutral").lower()
        results = []
        for g in GAMES:
            reason = "A gentle game for your mind."
            if state in ("anxious", "stressed", "overwhelmed") and g["id"] == "bubble_breathing":
                reason = "Breathing with visuals can ease anxiety."
            elif focus_needed and g["focus"] == "focus":
                reason = "Supports focus and calm."
            results.append({**g, "reason": reason})
        return results[:5]


def get_game_model() -> GameModel:
    return GameModel()
