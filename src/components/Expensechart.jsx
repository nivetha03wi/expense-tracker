import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts'

const COLORS = [
  '#8b5cf6',
  '#10b981',
  '#f59e0b',
  '#f43f5e',
  '#3b82f6',
  '#06b6d4',
  '#ec4899',
  '#64748b'
]

function Expensechart({ transactions }) {
  const expenses = transactions.filter(
    item => item.type === 'expense'
  )

  const categoryData = Object.values(
    expenses.reduce((result, item) => {
      result[item.category] = result[item.category] || {
        name: item.category,
        value: 0
      }

      result[item.category].value += Number(item.amount)
      return result
    }, {})
  )

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold text-slate-800">
        Expense Breakdown
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Spending by category
      </p>

      {categoryData.length === 0 ? (
        <div className="flex h-72 items-center justify-center text-slate-400">
          No expense data available yet.
        </div>
      ) : (
        <div className="mt-5 h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={90}
                innerRadius={50}
                paddingAngle={3}
              >
                {categoryData.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>

              <Tooltip formatter={value => `₹${Number(value).toLocaleString('en-IN')}`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}

export default Expensechart