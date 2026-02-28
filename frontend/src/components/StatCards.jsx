function Card({ label, value, sub }) {
  return (
    <div className="bg-neutral-800 rounded-xl p-5">
      <p className="text-neutral-400 text-sm mb-1">{label}</p>
      <p className="text-2xl font-bold text-white">{value}</p>
      {sub && <p className="text-xs text-neutral-500 mt-1">{sub}</p>}
    </div>
  )
}

export default function StatCards({ expenses }) {
  const now = new Date()
  const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`

  const monthExpenses = expenses.filter((e) => e.date.startsWith(thisMonth))
  const totalMonth = monthExpenses.reduce((s, e) => s + e.amount, 0)

  const byCategory = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount
    return acc
  }, {})
  const biggestCategory =
    Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0] || null

  const last30 = new Date(now)
  last30.setDate(last30.getDate() - 30)
  const last30Iso = last30.toISOString().slice(0, 10)
  const recentExpenses = expenses.filter((e) => e.date >= last30Iso)
  const avgDaily =
    recentExpenses.length > 0
      ? recentExpenses.reduce((s, e) => s + e.amount, 0) / 30
      : 0

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <Card
        label="Total This Month"
        value={`$${totalMonth.toFixed(2)}`}
        sub={`${monthExpenses.length} transactions`}
      />
      <Card
        label="Biggest Category"
        value={biggestCategory ? biggestCategory[0] : '—'}
        sub={biggestCategory ? `$${biggestCategory[1].toFixed(2)}` : ''}
      />
      <Card
        label="Avg Daily Spend"
        value={`$${avgDaily.toFixed(2)}`}
        sub="last 30 days"
      />
    </div>
  )
}
