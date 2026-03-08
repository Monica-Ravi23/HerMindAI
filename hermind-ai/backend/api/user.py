"""User personalization API."""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database.session import get_db
from models.user import User
from schemas.user import UserResponse, PersonalizationUpdate
from auth.jwt import get_current_user

router = APIRouter()


@router.post("/personalization", response_model=UserResponse)
def save_personalization(
    data: PersonalizationUpdate,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    update = data.model_dump(exclude_unset=True)
    for k, v in update.items():
        setattr(user, k, v)
    db.commit()
    db.refresh(user)
    return user


@router.put("/personalization", response_model=UserResponse)
def update_personalization(
    data: PersonalizationUpdate,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    update = data.model_dump(exclude_unset=True)
    for k, v in update.items():
        setattr(user, k, v)
    db.commit()
    db.refresh(user)
    return user


@router.get("/personalization", response_model=UserResponse)
def get_personalization(user: User = Depends(get_current_user)):
    return user
