"""Progress and Mind Score model."""
from sqlalchemy import Column, Integer, Float, DateTime, ForeignKey
from sqlalchemy.sql import func
from database.session import Base


class ProgressScore(Base):
    __tablename__ = "progress_scores"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    mind_score = Column(Float, nullable=True)  # 0-100
    sleep_score = Column(Float, nullable=True)
    stress_score = Column(Float, nullable=True)
    consistency_score = Column(Float, nullable=True)
    cycle_balance_score = Column(Float, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
