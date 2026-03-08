"""Activity log model."""
from sqlalchemy import Column, Integer, String, DateTime, Float, Text, ForeignKey
from sqlalchemy.sql import func
from database.session import Base


class ActivityLog(Base):
    __tablename__ = "activity_logs"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    activity_type = Column(String(100), nullable=False)
    duration = Column(Integer, nullable=True)  # minutes
    calories = Column(Float, nullable=True)
    mood_before = Column(String(50), nullable=True)
    mood_after = Column(String(50), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
