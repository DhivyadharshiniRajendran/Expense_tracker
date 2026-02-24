from pydantic import BaseModel
from datetime import date

class BudgetOut(BaseModel):
    month: date
    total: float
    categories: list[CategoryOut]