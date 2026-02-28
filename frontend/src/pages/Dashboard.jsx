import { useState, useEffect, useCallback } from 'react'
import { getExpenses } from '../api/expenses'
import StatCards from '../components/StatCards'
import Charts from '../components/Charts'
import ExpenseForm from '../components/ExpenseForm'
import ExpenseTable from '../components/ExpenseTable'

export default function Dashboard() {
  const [expenses, setExpenses] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchExpenses = useCallback(async () => {
    try {
      const data = await getExpenses()
      setExpenses(data)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchExpenses()
  }, [fetchExpenses])

  return (
    <div className="space-y-6">
      {loading ? (
        <div className="text-center text-neutral-500 py-16">Loading…</div>
      ) : (
        <>
          <StatCards expenses={expenses} />
          <Charts expenses={expenses} />
          <ExpenseForm onCreated={fetchExpenses} />
          <ExpenseTable expenses={expenses} onRefresh={fetchExpenses} />
        </>
      )}
    </div>
  )
}
