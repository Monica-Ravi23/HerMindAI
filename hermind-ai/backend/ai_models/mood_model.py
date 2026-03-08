"""
Mood Detection Model - emotional state classification.
Fallback: rule-based + keyword scoring when no trained model is loaded.
"""
from typing import List, Dict, Any, Optional

EMOTION_KEYWORDS = {
    "anxiety": ["anxious", "worried", "nervous", "panic", "stress", "overwhelm", "scared", "fear"],
    "sadness": ["sad", "down", "low", "lonely", "grief", "cry", "depressed", "blue"],
    "stress": ["stressed", "pressure", "tension", "burnout", "exhausted", "tired", "drain"],
    "calm": ["calm", "peaceful", "relaxed", "serene", "content", "balanced"],
    "excitement": ["excited", "happy", "joy", "great", "amazing", "energized", "thrilled"],
    "overwhelm": ["overwhelmed", "too much", "can't cope", "drowning", "chaos"],
    "irritation": ["irritated", "angry", "frustrated", "annoyed", "mad"],
}

MOOD_TO_SCORE = {
    "sad": 2.5, "anxious": 3.0, "neutral": 5.0, "happy": 7.5, "excited": 8.5,
    "irritated": 3.5, "overwhelmed": 2.0, "tired": 4.0,
}


class MoodModel:
    def __init__(self, use_trained: bool = False):
        self.use_trained = use_trained
        self._classifier = None

    def analyze(
        self,
        text: Optional[str] = None,
        mood_label: Optional[str] = None,
        intensity: Optional[float] = None,
        history: Optional[List[Dict]] = None,
    ) -> Dict[str, Any]:
        text = (text or "").lower().strip()
        labels = []
        score = 5.0
        if mood_label:
            mood_lower = mood_label.lower()
            score = MOOD_TO_SCORE.get(mood_lower, 5.0)
            if intensity is not None:
                score = (score + intensity) / 2
            score = max(1.0, min(10.0, score))
            labels.append(mood_lower)
        for emotion, keywords in EMOTION_KEYWORDS.items():
            if any(kw in text for kw in keywords):
                if emotion not in labels:
                    labels.append(emotion)
                if emotion in ("anxiety", "sadness", "stress", "overwhelm", "irritation"):
                    score = max(1.0, score - 0.5)
                elif emotion in ("calm", "excitement"):
                    score = min(10.0, score + 0.5)
        if history and len(history) >= 3:
            recent_avg = sum(MOOD_TO_SCORE.get(m.get("mood", "").lower(), 5.0) for m in history[:5]) / min(5, len(history))
            score = 0.6 * score + 0.4 * recent_avg
        insight = self._insight(score, labels, text)
        return {"score": round(score, 1), "labels": labels if labels else ["neutral"], "insight": insight}

    def _insight(self, score: float, labels: List[str], text: str) -> str:
        if score >= 7:
            return "You're in a positive space today. Small wins and self-care will keep this momentum going."
        if score >= 5:
            return "You're holding steady. A little movement or a moment of breath can gently lift your energy."
        if score >= 3:
            return "It's okay to not be okay. Be kind to yourself."
        return "You're going through a tough moment. Reach out if you need support."


def get_mood_model(use_trained: bool = False) -> MoodModel:
    return MoodModel(use_trained=use_trained)
