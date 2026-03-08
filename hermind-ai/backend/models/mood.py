"""Mood entry model."""
from sqlalchemy import Column, Integer, String, DateTime, Float, Text, ForeignKey
from sqlalchemy.sql import func
from database.session import Base


class MoodEntry(Base):
    __tablename__ = "mood_entries"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    mood = Column(String(50), nullable=False)
    intensity = Column(Float, nullable=True)  # 1-10
    note = Column(Text, nullable=True)
    trigger = Column(String(255), nullable=True)
    symptoms = Column(Text, nullable=True)  # JSON or comma-separated
    timestamp = Column(DateTime(timezone=True), server_default=func.now())
