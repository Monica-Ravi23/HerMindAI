"""
User Behavior Prediction - emotional forecast, stress risk, preventive suggestions.
"""
from typing import List, Dict, Any, Optional


class PredictionModel:
    def predict_emotional_state(
        self,
        mood_history: List[Dict],
        cycle_phase: Optional[str] = None,
        day_of_week: Optional[int] = None,
    ) -> Dict[str, Any]:
        if not mood_history:
            return {"predicted_mood": "neutral", "confidence": 0.5, "risk_level": "low"}
        scores = []
        mood_map = {"sad": 2, "anxious": 3, "neutral": 5, "happy": 7, "excited": 8, "tired": 4, "overwhelmed": 2, "irritated": 3}
        for m in mood_history[:14]:
            s = m.get("intensity") or mood_map.get((m.get("mood") or "").lower(), 5)
            scores.append(s)
        avg = sum(scores) / len(scores) if scores else 5
        trend = "stable"
        if len(scores) >= 3 and scores[0] < scores[-1]:
            trend = "improving"
        elif len(scores) >= 3 and scores[0] > scores[-1]:
            trend = "declining"
        mood_label = "happy" if avg >= 7 else "neutral" if avg >= 5 else "low" if avg >= 3 else "struggling"
        risk = "low" if trend != "declining" and avg >= 4 else "medium" if avg >= 3 else "elevated"
        return {"predicted_mood": mood_label, "trend": trend, "average_score": round(avg, 1), "risk_level": risk, "confidence": 0.7}

    def recommend_preventive(self, risk_level: str, cycle_phase: Optional[str]) -> List[str]:
        if risk_level == "elevated":
            return ["Schedule a short break", "Try 5 min breathing", "Reach out to someone you trust"]
        if risk_level == "medium":
            return ["Light walk", "Hydrate", "One relaxing activity today"]
        return ["Keep up your routine", "Optional: gentle movement or meditation"]


def get_prediction_model() -> PredictionModel:
    return PredictionModel()
