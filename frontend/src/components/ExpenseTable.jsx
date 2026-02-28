import { useState } from 'react'
import { updateExpense, deleteExpense } from '../api/expenses'

const CATEGORIES = ['Food', 'Transport', 'Entertainment', 'Shopping', 'Health', 'Other']

export default function ExpenseTable({ expenses, onRefresh }) {
  const [editId, setEditId] = useState(null)
  const [editForm, setEditForm] = useState({})
  const [loading, setLoading] = useState(false)

  const startEdit = (expense) => {
    setEditId(expense.id)
    setEditForm({
      amount: expense.amount,
      category: expense.category,
      date: expense.date,
      note: expense.note || '',
    })
  }

  const cancelEdit = () => setEditId(null)

  const saveEdit = async (id) => {
    setLoading(true)
    try {
      await updateExpense(id, { ...editForm, amount: parseFloat(editForm.amount) })
      setEditId(null)
      onRefresh()
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this expense?')) return
    await deleteExpense(id)
    onRefresh()
  }

  if (expenses.length === 0) {
    return (
      <div className="bg-neutral-800 rounded-xl p-5 text-center text-neutral-500 text-sm">
        No expenses yet. Add one above!
      </div>
    )
  }

  return (
    <div className="bg-neutral-800 rounded-xl overflow-hidden">
      <h2 className="text-lg font-semibold text-white px-5 pt-5 pb-3">Expenses</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-neutral-700 text-neutral-400">
            <tr>
              <th className="text-left px-4 py-2">Date</th>
              <th className="text-left px-4 py-2">Category</th>
              <th className="text-right px-4 py-2">Amount</th>
              <th className="text-left px-4 py-2">Note</th>
              <th className="text-right px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense) =>
              editId === expense.id ? (
                <tr key={expense.id} className="border-t border-neutral-700 bg-neutral-750">
                  <td className="px-4 py-2">
                    <input
                      type="date"
                      value={editForm.date}
                      onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
                      className="bg-neutral-600 text-white rounded px-2 py-1 text-sm w-full focus:outline-none"
                    />
                  </td>
                  <td className="px-4 py-2">
                    <select
                      value={editForm.category}
                      onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                      className="bg-neutral-600 text-white rounded px-2 py-1 text-sm focus:outline-none"
                    >
                      {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </td>
                  <td className="px-4 py-2">
                    <input
                      type="number"
                      step="0.01"
                      value={editForm.amount}
                      onChange={(e) => setEditForm({ ...editForm, amount: e.target.value })}
                      className="bg-neutral-600 text-white rounded px-2 py-1 text-sm w-24 text-right focus:outline-none"
                    />
                  </td>
                  <td className="px-4 py-2">
                    <input
                      type="text"
                      value={editForm.note}
                      onChange={(e) => setEditForm({ ...editForm, note: e.target.value })}
                      className="bg-neutral-600 text-white rounded px-2 py-1 text-sm w-full focus:outline-none"
                    />
                  </td>
                  <td className="px-4 py-2 text-right space-x-2">
                    <button
                      onClick={() => saveEdit(expense.id)}
                      disabled={loading}
                      className="text-green-400 hover:text-green-300 text-xs font-medium"
                    >
                      Save
                    </button>
                    <button onClick={cancelEdit} className="text-neutral-400 hover:text-white text-xs">
                      Cancel
                    </button>
                  </td>
                </tr>
              ) : (
                <tr key={expense.id} className="border-t border-neutral-700 hover:bg-neutral-750 text-neutral-200">
                  <td className="px-4 py-2">{expense.date}</td>
                  <td className="px-4 py-2">
                    <span className="px-2 py-0.5 rounded-full text-xs bg-neutral-700 text-neutral-300">
                      {expense.category}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-right font-mono">${expense.amount.toFixed(2)}</td>
                  <td className="px-4 py-2 text-neutral-400">{expense.note || '—'}</td>
                  <td className="px-4 py-2 text-right space-x-3">
                    <button
                      onClick={() => startEdit(expense)}
                      className="text-violet-400 hover:text-violet-300 text-xs font-medium"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(expense.id)}
                      className="text-red-400 hover:text-red-300 text-xs font-medium"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
