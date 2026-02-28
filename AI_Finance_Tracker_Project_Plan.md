# AI-Powered Personal Finance Tracker
*Project Plan — 2 Weekends*

---

## Overview

A full-stack web application where users can log and manage their expenses, then interact with an AI assistant using natural language to query their spending history. The AI layer uses the Claude or ChatGPT API to translate conversational questions into actionable insights over the user's financial data — no auth, no complex infrastructure, just a clean portfolio-ready app.

---

## Tech Stack

### Frontend
- **React (Vite)** — UI framework
- **TailwindCSS** — styling
- **Recharts** — spending charts and visualizations
- **Axios** — HTTP client

### Backend
- **FastAPI (Python)** — REST API
- **SQLite** — local database (simple, no setup)
- **SQLAlchemy** — ORM

### AI Layer
- **Anthropic Claude API or OpenAI ChatGPT API** — switchable via env variable
- Natural language → spending insights (context injection, no SQL generation)

---

## Core Features

### Expense Management
- Add, edit, and delete expenses with amount, category, date, and optional note
- Categories: Food, Transport, Entertainment, Shopping, Health, Other
- Dashboard showing recent expenses in a clean table

### Spending Visualizations
- Pie chart: spending by category
- Line chart: daily spend over the past 30 days
- Summary cards: total spent this month, biggest category, average daily spend

### AI Chat Assistant
- Chat panel where users can ask questions in plain English
- Example queries: *"How much did I spend on food last week?"*, *"What's my biggest expense?"*, *"Am I on track for my monthly budget?"*
- Backend fetches relevant expense data, injects it as context into the LLM prompt, returns a natural language answer
- Supports both Claude API and OpenAI API — switchable via env variable

---

## Weekend Plan

### Weekend 1 — Core App

**Day 1 (Saturday)**
- Set up React (Vite) + TailwindCSS frontend project
- Set up FastAPI backend with SQLite + SQLAlchemy
- Build Expense model: `id`, `amount`, `category`, `date`, `note`
- CRUD endpoints: `POST /expenses`, `GET /expenses`, `PUT /expenses/{id}`, `DELETE /expenses/{id}`

**Day 2 (Sunday)**
- Build frontend: expense form, expense table, delete/edit actions
- Add Recharts visualizations (pie + line chart)
- Summary stat cards on dashboard
- Connect frontend to backend, verify everything works end-to-end

### Weekend 2 — AI Layer + Polish

**Day 1 (Saturday)**
- Build `POST /chat` endpoint in FastAPI
- Fetch relevant expenses from DB, format as context string
- Inject context into system prompt, call Claude or OpenAI API
- Return AI response to frontend

**Day 2 (Sunday)**
- Build chat UI panel in React (message bubbles, input box)
- Polish overall UI and make it look clean
- Add loading states and error handling
- Test with real queries, write a README

---

## AI Implementation Detail

The AI component is a straightforward context injection pattern — no vector databases or embeddings needed. The backend fetches the user's expenses from the last 90 days, formats them as a structured text block, and passes them as context to the LLM along with the user's question.

**System prompt structure:**
```
You are a personal finance assistant. The user has the following expense history:

[formatted expense data]

Answer their question helpfully and concisely.
```

To switch between Claude and ChatGPT, use an environment variable (`LLM_PROVIDER=claude` or `LLM_PROVIDER=openai`) and a simple factory function in the backend that returns the right API client.

---

## Project Structure

```
frontend/
  src/
    components/   # ExpenseForm, ExpenseTable, Charts, ChatPanel
    api/          # axios wrappers for backend calls
    pages/        # Dashboard, Chat

backend/
  main.py         # FastAPI app entry point
  models.py       # SQLAlchemy Expense model
  routes/
    expenses.py
    chat.py
  llm/
    claude.py
    openai.py
    factory.py
  .env            # ANTHROPIC_API_KEY, OPENAI_API_KEY, LLM_PROVIDER
```

---

## Resume Value

This project demonstrates the exact skills relevant to the Gen AI Engineer role at FICO and future applications to major tech companies: production-style full-stack architecture (React + FastAPI), LLM integration with real context injection, multi-provider AI abstraction, and a clean end-to-end application. It can be framed as a personal project showing initiative in building AI-native applications beyond your internship work.
