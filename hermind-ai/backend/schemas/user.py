import re
from pydantic import BaseModel, EmailStr, field_validator
from typing import Optional
from datetime import datetime


def _validate_password(v: str) -> str:
    if not (6 <= len(v) <= 24):
        raise ValueError("Password must be between 6 and 24 characters")
    if not re.search(r"[A-Z]", v):
        raise ValueError("Password must contain at least one capital letter")
    if not re.search(r"[!@#$%^&*()_+\-=\[\]{};':\"\\|,.<>/?`~]", v):
        raise ValueError("Password must contain at least one special character")
    return v


class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    auth_provider: Optional[str] = "email"

    @field_validator("password")
    @classmethod
    def password_rules(cls, v: str) -> str:
        return _validate_password(v)


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class PersonalizationUpdate(BaseModel):
    age: Optional[int] = None
    sleep_quality: Optional[str] = None
    stress_level: Optional[str] = None
    activity_level: Optional[str] = None
    water_intake: Optional[str] = None
    dietary_preference: Optional[str] = None
    fitness_preference: Optional[str] = None
    wellness_goals: Optional[str] = None
    menstrual_cycle_details: Optional[str] = None
    cycle_regularity: Optional[str] = None
    symptoms: Optional[str] = None
    preferred_relaxation: Optional[str] = None
    communication_tone: Optional[str] = None
    voice_assistant_preference: Optional[str] = None

    @field_validator("age", mode="before")
    @classmethod
    def age_int_or_none(cls, v):
        if v is None or v == "":
            return None
        if isinstance(v, int):
            return v
        if isinstance(v, str):
            try:
                return int(v) if v.strip() else None
            except ValueError:
                return None
        return None


class UserResponse(BaseModel):
    id: int
    name: str
    email: str
    auth_provider: Optional[str] = None
    age: Optional[int] = None
    sleep_quality: Optional[str] = None
    stress_level: Optional[str] = None
    activity_level: Optional[str] = None
    dietary_preference: Optional[str] = None
    fitness_preference: Optional[str] = None
    wellness_goals: Optional[str] = None
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True
