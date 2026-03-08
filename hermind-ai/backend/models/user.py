"""User and personalization model."""
from sqlalchemy import Column, Integer, String, DateTime, Float, Text, Enum
from sqlalchemy.sql import func
from database.session import Base
import enum


class AuthProvider(str, enum.Enum):
    email = "email"
    google = "google"
    apple = "apple"


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    email = Column(String(255), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=True)  # null for OAuth
    auth_provider = Column(String(20), default=AuthProvider.email.value)

    # Personalization
    age = Column(Integer, nullable=True)
    sleep_quality = Column(String(50), nullable=True)
    stress_level = Column(String(50), nullable=True)
    activity_level = Column(String(50), nullable=True)
    water_intake = Column(String(50), nullable=True)
    dietary_preference = Column(String(100), nullable=True)
    fitness_preference = Column(String(100), nullable=True)
    wellness_goals = Column(Text, nullable=True)  # JSON or comma-separated
    menstrual_cycle_details = Column(Text, nullable=True)
    cycle_regularity = Column(String(50), nullable=True)
    symptoms = Column(Text, nullable=True)
    preferred_relaxation = Column(Text, nullable=True)
    communication_tone = Column(String(50), nullable=True)
    voice_assistant_preference = Column(String(50), nullable=True)

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
