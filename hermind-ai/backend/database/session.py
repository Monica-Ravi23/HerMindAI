"""SQLAlchemy session and engine configuration."""
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from utils.config import get_settings

settings = get_settings()
db_url = settings.DATABASE_URL
# Use pg8000 if URL is plain postgresql:// so it works on Windows
if db_url.startswith("postgresql://") and "+" not in db_url.split("?")[0]:
    db_url = db_url.replace("postgresql://", "postgresql+pg8000://", 1)
# SQLite needs check_same_thread=False for FastAPI
connect_args = {}
if db_url.startswith("sqlite"):
    connect_args["check_same_thread"] = False
engine = create_engine(db_url, connect_args=connect_args, pool_pre_ping=not db_url.startswith("sqlite"))
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
