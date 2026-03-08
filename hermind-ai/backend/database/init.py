"""Create all tables. Run on app startup or via CLI."""
from .session import engine, Base
from models import User, MoodEntry, CycleEntry, ActivityLog, Recommendation, CoachMessage, VoiceLog, ProgressScore  # noqa: F401 - register tables


def init_db():
    Base.metadata.create_all(bind=engine)
