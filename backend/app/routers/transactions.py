from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select
from pydantic import BaseModel
from datetime import datetime
from app.database import get_db
from app.models import Transaction

router = APIRouter(prefix="/transactions", tags=["transactions"])

class TransactionCreate(BaseModel):
    amount: float
    name: str
    method: str
    category: str
    type: str = "expense"
    date: datetime = None

@router.get("/recent")
def get_recent(db: Session = Depends(get_db)):
    txns = db.exec(select(Transaction).order_by(Transaction.date.desc()).limit(10)).all()
    if not txns:
        return [
            {"id": 1, "date": "2024-07-25T12:30:00", "amount": -10, "name": "YouTube", "method": "VISA *3234", "category": "Subscription", "type": "expense"},
            {"id": 2, "date": "2024-07-26T15:00:00", "amount": -150, "name": "Reserved", "method": "Mastercard *2154", "category": "Shopping", "type": "expense"},
            {"id": 3, "date": "2024-07-27T09:00:00", "amount": -80, "name": "Yaposika", "method": "Mastercard *2154", "category": "Cafe & Restaurants", "type": "expense"},
            {"id": 4, "date": "2024-07-24T10:00:00", "amount": 8500, "name": "Salary", "method": "Bank Transfer", "category": "Income", "type": "income"},
        ]
    return [{"id": t.id, "date": t.date, "amount": t.amount, "name": t.name, "method": t.method, "category": t.category, "type": t.type} for t in txns]

@router.post("/")
def create_transaction(txn: TransactionCreate, db: Session = Depends(get_db)):
    new_txn = Transaction(
        amount=txn.amount,
        name=txn.name,
        method=txn.method,
        category=txn.category,
        type=txn.type,
        date=txn.date or datetime.now()
    )
    db.add(new_txn)
    db.commit()
    db.refresh(new_txn)
    return new_txn

@router.delete("/{txn_id}")
def delete_transaction(txn_id: int, db: Session = Depends(get_db)):
    txn = db.get(Transaction, txn_id)
    if not txn:
        raise HTTPException(status_code=404, detail="Transaction not found")
    db.delete(txn)
    db.commit()
    return {"ok": True}