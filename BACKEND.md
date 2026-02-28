# Backend — Technical Overview

The backend is a **FastAPI** REST API that handles expense data storage and AI-powered chat. It is entirely self-contained and communicates with the frontend over HTTP.

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| FastAPI | Web framework — async, auto-generates Swagger docs |
| SQLAlchemy | ORM for interacting with the database |
| SQLite | Embedded database stored as `finance.db` |
| python-dotenv | Loads environment variables from `.env` |
| Anthropic SDK | Calls Claude AI |
| OpenAI SDK | Calls ChatGPT (optional, switchable) |

---

## File Structure

```
backend/
├── main.py              # App entry point
├── database.py          # DB engine and session management
├── models.py            # Expense table definition
├── requirements.txt     # All Python dependencies
├── .env                 # Secret keys and config
├── routes/
│   ├── __init__.py
│   ├── expenses.py      # CRUD routes for expenses
│   └── chat.py          # AI chat route
└── llm/
    ├── __init__.py
    ├── claude.py        # Claude API wrapper
    ├── openai_llm.py    # OpenAI API wrapper
    └── factory.py       # Returns the right LLM function
```

---

## Entry Point — `main.py`

Bootstraps the application:

- Loads environment variables from `.env`
- Creates the SQLite database tables on startup (if they don't exist)
- Registers the expense and chat routers
- Adds CORS middleware so the React frontend on port 5173 can communicate with it

```
http://localhost:8000/       → health check
http://localhost:8000/docs   → interactive Swagger UI
```

---

## Database — `database.py` + `models.py`

**`database.py`** configures a SQLite connection using SQLAlchemy. It exposes:
- `engine` — the database connection
- `SessionLocal` — a factory for creating DB sessions
- `get_db()` — a FastAPI dependency that opens and closes a session per request

**`models.py`** defines the single `Expense` table:

| Column | Type | Notes |
|--------|------|-------|
| `id` | Integer | Primary key, auto-incremented |
| `amount` | Float | Dollar amount |
| `category` | String | One of: Food, Transport, Entertainment, Shopping, Health, Other |
| `date` | String | ISO 8601 format — `YYYY-MM-DD` |
| `note` | String | Optional free-text description |

The database file (`finance.db`) is created automatically in the `backend/` directory on first run.

---

## Expense Routes — `routes/expenses.py`

Full CRUD for the `Expense` model.

### `POST /expenses`
Creates a new expense.

Request body:
```json
{
  "amount": 12.50,
  "category": "Food",
  "date": "2026-02-27",
  "note": "Lunch"
}
```

### `GET /expenses`
Returns all expenses, ordered by date descending. Supports optional query parameters:

| Param | Type | Description |
|-------|------|-------------|
| `category` | string | Filter by category |
| `start_date` | string | Filter expenses on or after this date |
| `end_date` | string | Filter expenses on or before this date |
| `limit` | int | Max number of results to return |

### `PUT /expenses/{id}`
Updates any fields of an existing expense. All fields are optional — only the ones provided will be updated.

### `DELETE /expenses/{id}`
Deletes an expense by ID. Returns a confirmation message.

---

## Chat Route — `routes/chat.py`

### `POST /chat`

The AI assistant endpoint. Accepts a plain-English question and returns a natural language answer grounded in the user's expense data.

**How it works:**
1. Fetches all expenses from the last 90 days from the database
2. Formats them as a structured text block (one line per expense)
3. Injects the data into a system prompt as context
4. Sends the user's message + context to the LLM
5. Returns the model's response

Request body:
```json
{ "message": "How much did I spend on food this month?" }
```

Response:
```json
{ "response": "You spent $87.50 on food this month across 4 transactions." }
```

The system prompt template looks like:
```
You are a personal finance assistant. The user has the following
expense history from the last 90 days:

- 2026-02-27: $12.50 on Food (Lunch)
- 2026-02-25: $45.00 on Transport (Train pass)
...

Answer their question helpfully and concisely.
```

---

## LLM Layer — `llm/`

### `factory.py`
The entry point for all LLM calls. Reads the `LLM_PROVIDER` environment variable and returns the appropriate function:

```python
get_llm()  # returns ask_claude or ask_openai
```

### `claude.py`
Calls **Anthropic Claude** (`claude-sonnet-4-6`) using the `anthropic` Python SDK. Sends the system prompt and user message, returns the response text.

### `openai_llm.py`
Calls **OpenAI** (`gpt-4o-mini`) using the `openai` Python SDK. Structures the request as a chat completion with system + user messages.

To switch providers, change `LLM_PROVIDER` in `.env` — no code changes needed.

---

## Running the Backend

```bash
cd backend
python -m uvicorn main:app --reload
```

The `--reload` flag enables hot reloading during development — the server restarts automatically when you save a file.
