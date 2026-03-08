"""
Voice Assistant Intelligence - intent and tone from transcript.
"""
import re
from typing import Dict, Any, Optional

INTENT_PATTERNS = {
    "mood_prediction": [r"how (?:am i|will i) (?:likely to )?feel", r"predict my mood"],
    "food_suggestion": [r"suggest (?:food|meal)", r"what (?:to )?eat", r"food for (?:stress|period)"],
    "breathing": [r"breathing", r"calm (?:breath|breathing)", r"guide.*breath", r"2 (?:min|minute)"],
    "workout": [r"workout", r"exercise", r"what (?:workout|exercise)", r"matches my energy"],
    "mood_checkin": [r"check (?:in|) (?:my )?mood", r"log mood"],
    "general_support": [r"help", r"anxious", r"stressed", r"can't sleep", r"barely slept"],
}


class VoiceAssistantModel:
    def process(self, transcript: str) -> Dict[str, Any]:
        text = (transcript or "").lower().strip()
        intent = "general_support"
        for name, patterns in INTENT_PATTERNS.items():
            if any(re.search(p, text) for p in patterns):
                intent = name
                break
        tone = "neutral"
        if any(w in text for w in ["anxious", "stress", "worried", "overwhelm", "can't sleep"]):
            tone = "anxious"
        elif any(w in text for w in ["sad", "down", "low"]):
            tone = "sad"
        elif any(w in text for w in ["great", "good", "happy"]):
            tone = "positive"
        return {"intent": intent, "tone": tone, "transcript": transcript}

    def get_response_template(self, intent: str, tone: str) -> str:
        templates = {
            "mood_prediction": "Based on your recent check-ins, you're likely to feel steady today.",
            "food_suggestion": "I'd suggest something gentle and nourishing. I can send specific meal ideas to your app.",
            "breathing": "Let's do two minutes of calm breathing. Breathe in for four, hold for four, out for six.",
            "workout": "A short walk or gentle yoga would be a great match. I've added a suggestion to your plan.",
            "mood_checkin": "Take a moment and notice how you feel. You can log it in the app.",
            "general_support": "I hear you. Try a few deep breaths, and when you're ready we can go through something that might help.",
        }
        return templates.get(intent, templates["general_support"])


def get_voice_assistant_model() -> VoiceAssistantModel:
    return VoiceAssistantModel()
