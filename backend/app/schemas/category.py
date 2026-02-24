from pydantic import BaseModel

class CategoryOut(BaseModel):
    name: str
    spent: float