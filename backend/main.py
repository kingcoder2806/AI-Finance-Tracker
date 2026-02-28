from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

load_dotenv()

from database import engine, Base
from routes.expenses import router as expenses_router
from routes.chat import router as chat_router

Base.metadata.create_all(bind=engine)

app = FastAPI(title="AI Finance Tracker")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(expenses_router)
app.include_router(chat_router)


@app.get("/")
def root():
    return {"message": "AI Finance Tracker API"}
