"""Application configuration via environment variables."""
from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    # Default: SQLite for local dev (no PostgreSQL needed). For production use PostgreSQL in .env
    DATABASE_URL: str = "sqlite:///./hermind.db"
    # Optional MongoDB (e.g. mongodb://localhost:27017 or MongoDB Atlas URI). Leave empty to skip.
    MONGO_URI: str = ""
    MONGO_DB_NAME: str = "hermind"
    JWT_SECRET: str = "change-me-in-production"
    JWT_ALGORITHM: str = "HS256"
    JWT_EXPIRE_MINUTES: int = 10080  # 7 days
    GOOGLE_CLIENT_ID: str = ""
    APPLE_CLIENT_ID: str = ""
    AWS_ACCESS_KEY_ID: str = ""
    AWS_SECRET_ACCESS_KEY: str = ""
    AWS_S3_BUCKET: str = "hermind-ai-assets"
    API_BASE_URL: str = "http://localhost:8000"
    # With allow_credentials=True, browser rejects "*". Use explicit origins (e.g. http://localhost:8082 for Expo web).
    CORS_ORIGINS: List[str] = ["http://localhost:8082", "http://localhost:3000", "http://127.0.0.1:8082", "http://127.0.0.1:3000", "http://localhost:19006"]

    class Config:
        env_file = ".env"
        extra = "ignore"


def get_settings() -> Settings:
    return Settings()
