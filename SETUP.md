# Setup & Installation Guide

## Prerequisites

Make sure you have the following installed:

- **Python 3.9+** — [python.org](https://python.org)
- **Node.js 18+** and **npm** — [nodejs.org](https://nodejs.org)
- **Git** — [git-scm.com](https://git-scm.com)
- An **Anthropic API key** — [console.anthropic.com](https://console.anthropic.com) (or an OpenAI key if you prefer)

---

## Clone the Repository

```bash
git clone <your-repo-url>
cd AI-Finance-Tracker
```

---

## Backend Setup

### 1. Navigate to the backend directory

```bash
cd backend
```

### 2. (Recommended) Create a virtual environment

```bash
python -m venv venv
```

Activate it:

- **Windows:** `venv\Scripts\activate`
- **Mac/Linux:** `source venv/bin/activate`

### 3. Install Python dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure your API key

Open `backend/.env` and replace the placeholder with your real key:

```env
ANTHROPIC_API_KEY=sk-ant-your-key-here
OPENAI_API_KEY=your-openai-key-here   # optional
LLM_PROVIDER=claude                    # or "openai"
```

> You only need the key for the provider you intend to use. Leave the other as-is.

### 5. Start the backend server

```bash
python -m uvicorn main:app --reload
```

The API will be running at **http://localhost:8000**

Verify it's working by visiting **http://localhost:8000/docs** — you should see the Swagger UI with all endpoints listed.

---

## Frontend Setup

Open a **new terminal window**, leaving the backend running.

### 1. Navigate to the frontend directory

```bash
cd frontend
```

### 2. Install Node dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

The app will be running at **http://localhost:5173**

---

## Switching AI Providers

To switch between Claude and OpenAI, edit `backend/.env`:

```env
LLM_PROVIDER=claude    # uses Anthropic Claude (claude-sonnet-4-6)
LLM_PROVIDER=openai    # uses OpenAI (gpt-4o-mini)
```

Restart the backend after changing this value.

---

## Project Structure

```
AI-Finance-Tracker/
├── backend/
│   ├── main.py              # FastAPI entry point
│   ├── database.py          # SQLite connection
│   ├── models.py            # Expense data model
│   ├── requirements.txt     # Python dependencies
│   ├── .env                 # API keys (never commit this)
│   ├── routes/
│   │   ├── expenses.py      # CRUD endpoints
│   │   └── chat.py          # AI chat endpoint
│   └── llm/
│       ├── claude.py        # Claude integration
│       ├── openai_llm.py    # OpenAI integration
│       └── factory.py       # Provider switcher
├── frontend/
│   ├── index.html
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── api/             # Axios API wrappers
│       ├── components/      # Reusable UI components
│       └── pages/           # Dashboard and Chat pages
└── AI_Finance_Tracker_Project_Plan.md
```

---

## Common Issues

**`ModuleNotFoundError` when starting the backend**
Make sure your virtual environment is activated and you ran `pip install -r requirements.txt` inside it.

**`python -m uvicorn` not found**
Use `python -m uvicorn main:app --reload` (the `-m` flag is required on some systems where uvicorn isn't on the PATH directly).

**CORS errors in the browser**
Ensure the backend is running on port 8000 and the frontend on port 5173. The backend allows all origins in development by default.

**AI chat returns an error**
Double-check that your API key in `.env` is valid and that `LLM_PROVIDER` matches the key you provided.
