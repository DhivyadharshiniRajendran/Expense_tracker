from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select
from pydantic import BaseModel
from app.database import get_db
from app.models import Goal

router = APIRouter(prefix="/goals", tags=["goals"])

class GoalCreate(BaseModel):
    name: str
    target: float
    current: float = 0.0

@router.get("/")
def get_goals(db: Session = Depends(get_db)):
    goals = db.exec(select(Goal)).all()
    if not goals:
        return [
            {"id": 1, "name": "MacBook Pro", "target": 1650, "current": 412, "progress": 25},
            {"id": 2, "name": "New car", "target": 60000, "current": 25200, "progress": 42},
            {"id": 3, "name": "New house", "target": 300000, "current": 9000, "progress": 3},
        ]
    return [{"id": g.id, "name": g.name, "target": g.target, "current": g.current, "progress": round((g.current / g.target) * 100)} for g in goals]

@router.post("/")
def create_goal(goal: GoalCreate, db: Session = Depends(get_db)):
    new_goal = Goal(name=goal.name, target=goal.target, current=goal.current)
    db.add(new_goal)
    db.commit()
    db.refresh(new_goal)
    return new_goal