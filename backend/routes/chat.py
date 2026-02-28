from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from pydantic import BaseModel
from datetime import date, timedelta
from database import get_db
from models import Expense
from llm.factory import get_llm

router = APIRouter(prefix="/chat", tags=["chat"])


class ChatRequest(BaseModel):
    message: str


def format_expenses(expenses: list) -> str:
    if not expenses:
        return "No expenses recorded."
    lines = []
    for e in expenses:
        note = f" ({e.note})" if e.note else ""
        lines.append(f"- {e.date}: ${e.amount:.2f} on {e.category}{note}")
    return "\n".join(lines)


@router.post("")
def chat(request: ChatRequest, db: Session = Depends(get_db)):
    cutoff = (date.today() - timedelta(days=90)).isoformat()
    expenses = (
        db.query(Expense)
        .filter(Expense.date >= cutoff)
        .order_by(Expense.date.desc())
        .all()
    )
    expense_text = format_expenses(expenses)
    system_prompt = (
        "You are a personal finance assistant. "
        "The user has the following expense history from the last 90 days:\n\n"
        f"{expense_text}\n\n"
        "Answer their question helpfully and concisely. "
        "Use dollar amounts and specific figures when relevant."
    )
    ask = get_llm()
    response = ask(system_prompt, request.message)
    return {"response": response}
