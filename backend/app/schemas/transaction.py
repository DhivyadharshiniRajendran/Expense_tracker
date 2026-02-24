from pydantic import BaseModel
from datetime import datetime

class TransactionBase(BaseModel):
    date: datetime
    amount: float
    name: str
    method: str
    category: str

class TransactionOut(TransactionBase):
    id: int