"""
Optional MongoDB connection for HerMindAI.
Set MONGO_URI in .env to enable (e.g. mongodb://localhost:27017 or MongoDB Atlas URI).
Primary data stays in SQLite/PostgreSQL; use MongoDB for logs, analytics, or extra collections.
"""
from typing import Optional

from utils.config import get_settings

_client = None


def get_mongo_client():
    """Return pymongo MongoClient if MONGO_URI is set, else None."""
    global _client
    settings = get_settings()
    if not settings.MONGO_URI:
        return None
    if _client is None:
        try:
            from pymongo import MongoClient
            _client = MongoClient(
                settings.MONGO_URI,
                serverSelectionTimeoutMS=5000,
            )
            _client.admin.command("ping")
        except Exception as e:
            _client = None
            raise RuntimeError(f"MongoDB connection failed: {e}") from e
    return _client


def get_mongo_db():
    """Return the configured MongoDB database if MONGO_URI is set, else None."""
    settings = get_settings()
    if not settings.MONGO_URI:
        return None
    client = get_mongo_client()
    return client[settings.MONGO_DB_NAME] if client else None


def close_mongo():
    """Close MongoDB connection (call on app shutdown)."""
    global _client
    if _client is not None:
        try:
            _client.close()
        except Exception:
            pass
        _client = None
