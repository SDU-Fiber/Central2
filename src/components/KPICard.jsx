import { TrendingUp, TrendingDown } from 'lucide-react'
import clsx from 'clsx'

const colorMap = {
  blue:    { bg: 'bg-blue-50',    icon: 'bg-blue-100 text-blue-600',    badge: 'text-blue-600' },
  violet:  { bg: 'bg-violet-50',  icon: 'bg-violet-100 text-violet-600', badge: 'text-violet-600' },
  emerald: { bg: 'bg-emerald-50', icon: 'bg-emerald-100 text-emerald-600', badge: 'text-emerald-600' },
  amber:   { bg: 'bg-amber-50',   icon: 'bg-amber-100 text-amber-600',   badge: 'text-amber-600' },
}

export default function KPICard({ label, value, change, subtext, color, icon: Icon }) {
  const c = colorMap[color] || colorMap.blue
  const positive = change >= 0

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col gap-3 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className={clsx('w-10 h-10 rounded-xl flex items-center justify-center', c.icon)}>
          <Icon size={20} />
        </div>
        <span
          className={clsx(
            'inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full',
            positive
              ? 'bg-emerald-50 text-emerald-600'
              : 'bg-red-50 text-red-500',
          )}
        >
          {positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {positive ? '+' : ''}{change}%
        </span>
      </div>

      <div>
        <p className="text-2xl font-bold text-slate-800 leading-none">{value}</p>
        <p className="text-sm text-slate-500 mt-1">{label}</p>
      </div>

      <p className="text-xs text-slate-400">{subtext}</p>
    </div>
  )
}
