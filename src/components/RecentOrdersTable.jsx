import clsx from 'clsx'
import { recentOrders } from '../data/mockData'

const statusStyles = {
  Delivered:  'bg-emerald-50 text-emerald-600',
  Shipped:    'bg-blue-50 text-blue-600',
  Processing: 'bg-amber-50 text-amber-600',
  Cancelled:  'bg-red-50 text-red-500',
}

export default function RecentOrdersTable() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 col-span-3">
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div>
          <h2 className="text-base font-semibold text-slate-800">Recent Orders</h2>
          <p className="text-xs text-slate-400 mt-0.5">Latest 8 transactions</p>
        </div>
        <button className="text-sm text-blue-600 font-medium hover:text-blue-700 transition-colors">
          View all →
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              <th className="px-5 py-3 text-left">Order</th>
              <th className="px-5 py-3 text-left">Customer</th>
              <th className="px-5 py-3 text-left hidden md:table-cell">Product</th>
              <th className="px-5 py-3 text-left">Amount</th>
              <th className="px-5 py-3 text-left">Status</th>
              <th className="px-5 py-3 text-left hidden lg:table-cell">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {recentOrders.map((order) => (
              <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-5 py-3.5 text-sm font-mono font-medium text-slate-600">
                  {order.id}
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
                      {order.customer.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <span className="text-sm text-slate-700 font-medium">{order.customer}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-sm text-slate-500 hidden md:table-cell">
                  {order.product}
                </td>
                <td className="px-5 py-3.5 text-sm font-semibold text-slate-700">
                  {order.amount}
                </td>
                <td className="px-5 py-3.5">
                  <span
                    className={clsx(
                      'text-xs font-semibold px-2.5 py-1 rounded-full',
                      statusStyles[order.status],
                    )}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-sm text-slate-400 hidden lg:table-cell">
                  {order.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
