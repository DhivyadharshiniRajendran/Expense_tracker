from sqlmodel import Field, SQLModel
from typing import Optional

class Goal(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: int = Field(foreign_key="user.id")
    name: str
    target: float
    current: float = 0.0