from fastapi import APIRouter
from sqlmodel import Session, select, func
from app.database import get_db
from app.models import Transaction
from fastapi import Depends

router = APIRouter(prefix="/dashboard", tags=["dashboard"])

@router.get("/stats")
def get_stats(db: Session = Depends(get_db)):
    income = db.exec(select(func.sum(Transaction.amount)).where(Transaction.type == "income")).first() or 8500.0
    expense = db.exec(select(func.sum(Transaction.amount)).where(Transaction.type == "expense")).first() or 6222.0
    balance = income - expense
    return {
        "total_balance": round(balance, 2),
        "income": round(income, 2),
        "expense": round(expense, 2),
        "total_savings": round(balance * 2.1, 2),
        "balance_change": "+12.3%",
        "income_change": "+6.3%",
        "expense_change": "+2.4%",
        "savings_change": "+12.3%",
    }

@router.get("/money-flow")
def get_money_flow():
    return {
        "labels": ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
        "income": [12000, 11000, 13000, 10000, 14000, 9000, 15000],
        "expense": [8000, 9000, 7000, 10000, 6000, 11000, 5000],
    }