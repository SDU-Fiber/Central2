import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { weeklySales } from '../data/mockData'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-lg p-3 text-sm">
      <p className="font-semibold text-slate-700">{label}</p>
      <p className="text-slate-500 mt-0.5">Orders: <span className="font-medium text-slate-700">{payload[0].value}</span></p>
    </div>
  )
}

export default function WeeklySalesChart() {
  const maxDay = weeklySales.reduce((a, b) => (a.sales > b.sales ? a : b))

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-semibold text-slate-800">Weekly Orders</h2>
          <p className="text-xs text-slate-400 mt-0.5">Daily order volume</p>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold text-slate-800">
            {weeklySales.reduce((s, d) => s + d.sales, 0).toLocaleString()}
          </p>
          <p className="text-xs text-slate-400">this week</p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={140}>
        <BarChart data={weeklySales} barSize={28} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
          <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f8fafc' }} />
          <Bar dataKey="sales" radius={[6, 6, 4, 4]}>
            {weeklySales.map((d, i) => (
              <Cell
                key={i}
                fill={d.day === maxDay.day ? '#3b82f6' : '#e2e8f0'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
