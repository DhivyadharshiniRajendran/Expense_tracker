from pydantic import BaseModel

class GoalOut(BaseModel):
    name: str
    target: float
    current: float
    progress: float  # computed