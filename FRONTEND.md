# Frontend — Technical Overview

The frontend is a **React** single-page application built with Vite. It provides a dashboard for managing expenses and an AI-powered chat interface, communicating with the backend over HTTP via Axios.

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 19 + Vite | UI framework and dev/build tooling |
| TailwindCSS v4 | Utility-first CSS styling |
| Recharts | Chart library for pie and line charts |
| Axios | HTTP client for backend API calls |

> **Tailwind v4 note:** This project uses the new `@tailwindcss/vite` plugin. There is no `tailwind.config.js` — configuration happens through the Vite plugin and `@import "tailwindcss"` in `index.css`.

---

## File Structure

```
frontend/src/
├── main.jsx                  # React entry point
├── App.jsx                   # Root component — tab navigation
├── index.css                 # Tailwind import
├── api/
│   ├── expenses.js           # Axios wrappers for expense endpoints
│   └── chat.js               # Axios wrapper for chat endpoint
├── components/
│   ├── ExpenseForm.jsx       # Add-expense form
│   ├── ExpenseTable.jsx      # Expense list with inline edit/delete
│   ├── StatCards.jsx         # Summary metric cards
│   ├── Charts.jsx            # Pie + line charts
│   └── ChatPanel.jsx         # Chat bubble UI
└── pages/
    ├── Dashboard.jsx         # Composes dashboard components
    └── Chat.jsx              # Full-height chat view
```

---

## Navigation — `App.jsx`

A simple tab bar at the top switches between two views using local `useState` — no router library needed.

- **Dashboard** — expense management and visualizations
- **Chat** — AI assistant

The header is sticky and always visible. The active tab is highlighted in violet.

---

## API Layer — `src/api/`

All backend communication is centralized here. Every function returns a Promise with the parsed response data.

### `api/expenses.js`

| Function | Method | Endpoint | Description |
|----------|--------|----------|-------------|
| `getExpenses(params)` | GET | `/expenses` | Fetch all expenses (optional filters) |
| `createExpense(data)` | POST | `/expenses` | Add a new expense |
| `updateExpense(id, data)` | PUT | `/expenses/{id}` | Update an expense |
| `deleteExpense(id)` | DELETE | `/expenses/{id}` | Delete an expense |

### `api/chat.js`

| Function | Method | Endpoint | Description |
|----------|--------|----------|-------------|
| `sendMessage(message)` | POST | `/chat` | Send a message, receive AI response string |

---

## Components

### `ExpenseForm.jsx`

A controlled form for adding new expenses. Fields:
- **Amount** — number input (step 0.01)
- **Category** — dropdown: Food, Transport, Entertainment, Shopping, Health, Other
- **Date** — date picker, defaults to today
- **Note** — optional text field

On submit: calls `createExpense`, clears the form, and triggers a parent refresh via the `onCreated` callback prop.

---

### `ExpenseTable.jsx`

Displays all expenses in a sortable table (most recent first). Each row shows date, category badge, amount, and note.

**Inline editing:** Clicking "Edit" on a row replaces that row's cells with input fields. Clicking "Save" calls `updateExpense` and refreshes. Clicking "Cancel" discards changes.

**Delete:** Prompts for confirmation, then calls `deleteExpense` and refreshes.

Props:
- `expenses` — array of expense objects
- `onRefresh` — callback to re-fetch expenses from the backend

---

### `StatCards.jsx`

Three summary cards computed entirely from the `expenses` prop (no additional API calls):

| Card | Calculation |
|------|-------------|
| Total This Month | Sum of all expenses where `date` starts with current year-month |
| Biggest Category | Category with the highest total spend across all expenses |
| Avg Daily Spend | Total spend in last 30 days ÷ 30 |

---

### `Charts.jsx`

Two charts rendered with Recharts inside `ResponsiveContainer` (adapts to parent width).

**Pie Chart — Spending by Category**
- Donut-style with inner radius
- Each category gets a distinct color from a preset palette
- Tooltip shows dollar amount on hover

**Line Chart — Daily Spend Last 30 Days**
- X-axis: MM-DD labels for each of the past 30 days
- Y-axis: dollar amounts
- Days with no spending show as $0
- Smooth monotone curve in violet

---

### `ChatPanel.jsx`

A chat interface with:
- **Message bubbles** — user messages right-aligned in violet, assistant messages left-aligned in dark grey
- **Animated typing indicator** — three bouncing dots shown while waiting for the AI response
- **Auto-scroll** — the view scrolls to the latest message automatically
- **Keyboard shortcut** — `Enter` sends the message; `Shift+Enter` adds a new line

The panel starts with a greeting message from the assistant explaining what it can do.

---

## Pages

### `Dashboard.jsx`

Fetches all expenses from the backend on mount using `useEffect`. Passes the data down to child components and provides a `fetchExpenses` callback so any child can trigger a refresh after a mutation.

Render order:
1. StatCards
2. Charts
3. ExpenseForm
4. ExpenseTable

### `Chat.jsx`

A thin wrapper that renders `ChatPanel` at full viewport height (minus the header).

---

## Styling

- **Color palette:** Neutral greys (`neutral-700`, `neutral-800`, `neutral-900`) for backgrounds; violet (`violet-500`, `violet-600`) for primary actions and accents; red for destructive actions
- **Dark theme:** The entire app uses a dark neutral background — no light mode toggle
- **Responsive:** Single-column stacked layout on mobile; two-column charts on large screens (`lg:grid-cols-2`)
- **Typography:** System font stack via Tailwind defaults

---

## Running the Frontend

```bash
cd frontend
npm run dev
```

Open **http://localhost:5173** in your browser. The page hot-reloads on file save.

> The frontend expects the backend to be running on `http://localhost:8000`. Start the backend first.
