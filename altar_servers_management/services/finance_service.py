from sqlalchemy.orm import Session
from sqlalchemy import func
from models import Finance

def get_financial_summary(db: Session):
    income = db.query(func.sum(Finance.amount)).filter(Finance.transaction_type == "Income").scalar() or 0.0
    expense = db.query(func.sum(Finance.amount)).filter(Finance.transaction_type == "Expense").scalar() or 0.0
    return {
        "total_income": income,
        "total_expense": expense,
        "balance": income - expense
    }