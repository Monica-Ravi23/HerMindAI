"""
Cycle Model - phase estimation, next period/ovulation prediction, symptom inference.
"""
from datetime import datetime, timedelta
from typing import List, Dict, Any, Optional

PHASES = ["menstrual", "follicular", "ovulation", "luteal"]


class CycleModel:
    def __init__(self):
        self.default_cycle_length = 28
        self.default_luteal = 14

    def predict(
        self,
        period_dates: List[datetime],
        cycle_lengths: Optional[List[int]] = None,
    ) -> Dict[str, Any]:
        """
        period_dates: list of period start dates (most recent first).
        Returns: next_period_start, next_ovulation, current_phase, fertile_window.
        """
        if not period_dates:
            return {
                "next_period_start": None,
                "next_ovulation": None,
                "current_phase": "unknown",
                "fertile_window_start": None,
                "fertile_window_end": None,
            }
        lengths = cycle_lengths or [self.default_cycle_length]
        avg_length = sum(lengths[-6:]) / len(lengths[-6:]) if lengths else self.default_cycle_length
        last_start = period_dates[0]
        if isinstance(last_start, str):
            last_start = datetime.fromisoformat(last_start.replace("Z", "+00:00"))
        next_start = last_start + timedelta(days=int(avg_length))
        # Ovulation ~14 days before next period
        next_ov = next_start - timedelta(days=self.default_luteal)
        fertile_start = next_ov - timedelta(days=5)
        fertile_end = next_ov + timedelta(days=1)

        now = datetime.utcnow()
        if last_start.tzinfo:
            now = now.replace(tzinfo=last_start.tzinfo)
        days_since = (now - last_start).days
        phase = "menstrual" if days_since < 5 else "follicular" if days_since < 13 else "ovulation" if days_since < 17 else "luteal"

        return {
            "next_period_start": next_start.date() if hasattr(next_start, "date") else next_start,
            "next_ovulation": next_ov.date() if hasattr(next_ov, "date") else next_ov,
            "current_phase": phase,
            "fertile_window_start": fertile_start.date() if hasattr(fertile_start, "date") else fertile_start,
            "fertile_window_end": fertile_end.date() if hasattr(fertile_end, "date") else fertile_end,
        }

    def phase_insights(self, phase: str) -> Dict[str, Any]:
        insights = {
            "menstrual": {"diet": ["iron-rich", "magnesium", "hydration"], "exercise": ["restorative", "gentle stretch"], "pms": []},
            "follicular": {"diet": ["balanced", "energy"], "exercise": ["cardio", "strength"], "pms": []},
            "ovulation": {"diet": ["hormone-supportive"], "exercise": ["peak performance"], "pms": []},
            "luteal": {"diet": ["magnesium", "comfort"], "exercise": ["moderate", "yoga"], "pms": ["cramps", "mood", "bloating"]},
        }
        return insights.get(phase, insights["follicular"])


def get_cycle_model() -> CycleModel:
    return CycleModel()
