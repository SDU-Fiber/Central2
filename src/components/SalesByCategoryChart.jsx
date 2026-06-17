import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { salesByCategory } from '../data/mockData'

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const d = payload[0]
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-lg p-3 text-sm">
      <p className="font-semibold text-slate-700">{d.name}</p>
      <p className="text-slate-500 mt-0.5">{d.value}% of sales</p>
    </div>
  )
}

export default function SalesByCategoryChart() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
      <h2 className="text-base font-semibold text-slate-800">Sales by Category</h2>
      <p className="text-xs text-slate-400 mt-0.5 mb-4">Share of revenue, this month</p>

      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie
            data={salesByCategory}
            cx="50%"
            cy="50%"
            innerRadius={52}
            outerRadius={76}
            paddingAngle={3}
            dataKey="value"
          >
            {salesByCategory.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      <ul className="mt-3 space-y-2">
        {salesByCategory.map((cat) => (
          <li key={cat.name} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: cat.color }} />
              <span className="text-slate-600">{cat.name}</span>
            </div>
            <span className="font-semibold text-slate-700">{cat.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
