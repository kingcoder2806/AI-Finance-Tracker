import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from 'recharts'

const COLORS = ['#7c3aed', '#2563eb', '#059669', '#d97706', '#dc2626', '#6b7280']

function buildPieData(expenses) {
  const byCategory = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount
    return acc
  }, {})
  return Object.entries(byCategory).map(([name, value]) => ({ name, value: +value.toFixed(2) }))
}

function buildLineData(expenses) {
  const cutoff = new Date()
  cutoff.setDate(cutoff.getDate() - 29)
  const cutoffIso = cutoff.toISOString().slice(0, 10)

  const byDay = expenses
    .filter((e) => e.date >= cutoffIso)
    .reduce((acc, e) => {
      acc[e.date] = (acc[e.date] || 0) + e.amount
      return acc
    }, {})

  const days = []
  for (let i = 29; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const iso = d.toISOString().slice(0, 10)
    days.push({ date: iso.slice(5), spend: +(byDay[iso] || 0).toFixed(2) })
  }
  return days
}

export default function Charts({ expenses }) {
  const pieData = buildPieData(expenses)
  const lineData = buildLineData(expenses)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div className="bg-neutral-800 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-neutral-400 mb-4">Spending by Category</h3>
        {pieData.length === 0 ? (
          <p className="text-neutral-500 text-sm text-center py-8">No data yet</p>
        ) : (
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
                dataKey="value"
              >
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(v) => `$${v.toFixed(2)}`}
                contentStyle={{ background: '#1f1f1f', border: 'none', borderRadius: 8 }}
                labelStyle={{ color: '#fff' }}
                itemStyle={{ color: '#ccc' }}
              />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ color: '#9ca3af', fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="bg-neutral-800 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-neutral-400 mb-4">Daily Spend — Last 30 Days</h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={lineData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis
              dataKey="date"
              tick={{ fill: '#9ca3af', fontSize: 10 }}
              interval={4}
            />
            <YAxis tick={{ fill: '#9ca3af', fontSize: 10 }} tickFormatter={(v) => `$${v}`} />
            <Tooltip
              formatter={(v) => [`$${v.toFixed(2)}`, 'Spend']}
              contentStyle={{ background: '#1f1f1f', border: 'none', borderRadius: 8 }}
              labelStyle={{ color: '#fff' }}
              itemStyle={{ color: '#ccc' }}
            />
            <Line
              type="monotone"
              dataKey="spend"
              stroke="#7c3aed"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
