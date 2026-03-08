"""
Diet Recommendation Model - dynamic diet suggestions.
"""
from typing import List, Dict, Any, Optional

DIET_CATEGORIES = {
    "indian_vegetarian": ["dal", "roti", "sabzi", "curd", "paneer", "rice", "idli", "dosa"],
    "indian_non_vegetarian": ["chicken curry", "fish", "eggs", "dal", "roti", "rice"],
    "vegan": ["lentil soup", "quinoa bowl", "hummus", "tofu", "smoothie", "oatmeal"],
    "vegetarian": ["greek yogurt", "eggs", "beans", "cheese", "nuts", "salads"],
    "pescatarian": ["salmon", "tuna", "shrimp", "vegetables", "rice"],
    "high_protein": ["eggs", "chicken", "greek yogurt", "lentils", "quinoa"],
    "low_carb": ["leafy greens", "avocado", "eggs", "chicken", "fish", "nuts"],
    "anti_inflammatory": ["turmeric", "ginger", "leafy greens", "berries", "fatty fish"],
    "iron_rich": ["spinach", "lentils", "beans", "tofu", "pumpkin seeds"],
    "hormone_supportive": ["cruciferous vegetables", "flax seeds", "fatty fish"],
    "period_supportive": ["iron-rich foods", "magnesium-rich", "dark chocolate", "ginger tea"],
    "anxiety_calming": ["chamomile tea", "oats", "turmeric", "dark chocolate", "nuts"],
    "stress_reducing": ["berries", "avocado", "green tea", "nuts", "yogurt"],
    "energy_boosting": ["banana", "oats", "eggs", "nuts", "smoothie"],
    "hydration": ["water", "cucumber", "watermelon", "herbal tea", "coconut water"],
}


class DietModel:
    def recommend(
        self,
        mood: str,
        sleep_quality: Optional[str] = None,
        stress_level: Optional[str] = None,
        cycle_phase: Optional[str] = None,
        symptoms: Optional[str] = None,
        dietary_preference: Optional[str] = None,
        energy_level: Optional[str] = None,
        goals: Optional[str] = None,
    ) -> List[Dict[str, Any]]:
        suggestions = []
        mood_lower = (mood or "neutral").lower()
        pref = (dietary_preference or "").lower()
        pref_map = {"vegetarian": "vegetarian", "vegan": "vegan", "indian veg": "indian_vegetarian", "indian non veg": "indian_non_vegetarian", "pescatarian": "pescatarian"}
        base_cat = pref_map.get(pref, "vegetarian")
        if mood_lower in ("anxious", "stressed", "overwhelmed"):
            suggestions.append({"category": "anxiety_calming", "items": DIET_CATEGORIES["anxiety_calming"][:5], "reason": "Foods that can help ease anxiety."})
            suggestions.append({"category": "stress_reducing", "items": DIET_CATEGORIES["stress_reducing"][:4], "reason": "Nutrients that support stress resilience."})
        if mood_lower in ("tired", "low energy"):
            suggestions.append({"category": "energy_boosting", "items": DIET_CATEGORIES["energy_boosting"][:5], "reason": "Gentle energy."})
        if cycle_phase and "menstrual" in cycle_phase.lower():
            suggestions.append({"category": "period_supportive", "items": DIET_CATEGORIES["period_supportive"][:5], "reason": "Support during your period."})
        if base_cat in DIET_CATEGORIES:
            suggestions.insert(0, {"category": base_cat, "items": DIET_CATEGORIES[base_cat][:6], "reason": "Aligned with your preference."})
        suggestions.append({"category": "hydration", "items": DIET_CATEGORIES["hydration"][:4], "reason": "Stay hydrated."})
        return suggestions[:6]


def get_diet_model() -> DietModel:
    return DietModel()
