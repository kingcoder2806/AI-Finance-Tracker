import { useState } from 'react'
import { createExpense } from '../api/expenses'

const CATEGORIES = ['Food', 'Transport', 'Entertainment', 'Shopping', 'Health', 'Other']

const today = () => new Date().toISOString().slice(0, 10)

export default function ExpenseForm({ onCreated }) {
  const [form, setForm] = useState({ amount: '', category: 'Food', date: today(), note: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.amount || !form.category || !form.date) return
    setLoading(true)
    setError(null)
    try {
      await createExpense({ ...form, amount: parseFloat(form.amount) })
      setForm({ amount: '', category: 'Food', date: today(), note: '' })
      onCreated()
    } catch {
      setError('Failed to add expense.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-neutral-800 rounded-xl p-5 space-y-4">
      <h2 className="text-lg font-semibold text-white">Add Expense</h2>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-sm text-neutral-400 block mb-1">Amount ($)</label>
          <input
            type="number"
            name="amount"
            step="0.01"
            min="0"
            value={form.amount}
            onChange={handleChange}
            required
            placeholder="0.00"
            className="w-full bg-neutral-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>

        <div>
          <label className="text-sm text-neutral-400 block mb-1">Category</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full bg-neutral-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
          >
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-sm text-neutral-400 block mb-1">Date</label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
            className="w-full bg-neutral-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>

        <div>
          <label className="text-sm text-neutral-400 block mb-1">Note (optional)</label>
          <input
            type="text"
            name="note"
            value={form.note}
            onChange={handleChange}
            placeholder="e.g. lunch with team"
            className="w-full bg-neutral-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>
      </div>

      {error && <p className="text-red-400 text-sm">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-medium rounded-lg py-2 text-sm transition-colors"
      >
        {loading ? 'Adding…' : 'Add Expense'}
      </button>
    </form>
  )
}
