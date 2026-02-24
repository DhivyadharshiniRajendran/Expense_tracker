from sqlmodel import Field, SQLModel
from typing import Optional

class Category(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: int = Field(foreign_key="user.id")
    name: str
    budget: float = 0.0
    spent: float = 0.0