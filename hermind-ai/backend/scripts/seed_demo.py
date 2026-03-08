"""Seed a demo user for local testing. Run from backend dir: python -m scripts.seed_demo"""
import os
import sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from database.session import SessionLocal, engine
from database.init import init_db
from models.user import User
from auth.password import hash_password

def seed():
    init_db()
    db = SessionLocal()
    if db.query(User).filter(User.email == "demo@hermindai.com").first():
        print("Demo user already exists.")
        db.close()
        return
    user = User(
        name="Monica",
        email="demo@hermindai.com",
        password_hash=hash_password("demo123"),
        auth_provider="email",
        age=28,
        sleep_quality="Good",
        stress_level="Medium",
        activity_level="Medium",
        dietary_preference="Vegetarian",
        fitness_preference="Yoga",
        wellness_goals="Better sleep, Less stress",
    )
    db.add(user)
    db.commit()
    print("Demo user created: demo@hermindai.com / demo123")
    db.close()

if __name__ == "__main__":
    seed()
