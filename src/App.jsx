import { useState } from 'react'
import {
  DollarSign,
  ShoppingCart,
  UserPlus,
  MousePointerClick,
} from 'lucide-react'

import Sidebar from './components/Sidebar'
import Header from './components/Header'
import KPICard from './components/KPICard'
import RevenueChart from './components/RevenueChart'
import SalesByCategoryChart from './components/SalesByCategoryChart'
import TopProductsChart from './components/TopProductsChart'
import WeeklySalesChart from './components/WeeklySalesChart'
import RecentOrdersTable from './components/RecentOrdersTable'
import { kpiData } from './data/mockData'

const iconMap = {
  revenue:    DollarSign,
  orders:     ShoppingCart,
  customers:  UserPlus,
  conversion: MousePointerClick,
}

export default function App() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />

      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Header onMenuClick={() => setCollapsed((c) => !c)} />

        <main className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {/* Page title */}
          <div>
            <h1 className="text-xl font-bold text-slate-800">Sales Dashboard</h1>
            <p className="text-sm text-slate-400 mt-0.5">
              Overview for June 2026 · Last updated just now
            </p>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {kpiData.map((kpi) => (
              <KPICard key={kpi.id} {...kpi} icon={iconMap[kpi.id]} />
            ))}
          </div>

          {/* Charts row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <RevenueChart />
            <SalesByCategoryChart />
          </div>

          {/* Charts row 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <TopProductsChart />
            <WeeklySalesChart />
          </div>

          {/* Orders table */}
          <div className="grid grid-cols-3 gap-4">
            <RecentOrdersTable />
          </div>
        </main>
      </div>
    </div>
  )
}
