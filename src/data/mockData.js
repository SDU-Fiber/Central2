export const kpiData = [
  {
    id: 'revenue',
    label: 'Total Revenue',
    value: '$1,284,500',
    change: +14.2,
    subtext: 'vs last month',
    color: 'blue',
  },
  {
    id: 'orders',
    label: 'Total Orders',
    value: '8,342',
    change: +6.8,
    subtext: 'vs last month',
    color: 'violet',
  },
  {
    id: 'customers',
    label: 'New Customers',
    value: '1,593',
    change: +9.1,
    subtext: 'vs last month',
    color: 'emerald',
  },
  {
    id: 'conversion',
    label: 'Conversion Rate',
    value: '3.84%',
    change: -0.4,
    subtext: 'vs last month',
    color: 'amber',
  },
]

export const monthlyRevenue = [
  { month: 'Jan', revenue: 820000, target: 800000 },
  { month: 'Feb', revenue: 932000, target: 850000 },
  { month: 'Mar', revenue: 901000, target: 900000 },
  { month: 'Apr', revenue: 1034000, target: 950000 },
  { month: 'May', revenue: 1120000, target: 1000000 },
  { month: 'Jun', revenue: 1090000, target: 1050000 },
  { month: 'Jul', revenue: 1205000, target: 1100000 },
  { month: 'Aug', revenue: 1180000, target: 1150000 },
  { month: 'Sep', revenue: 1284500, target: 1200000 },
  { month: 'Oct', revenue: null,    target: 1250000 },
  { month: 'Nov', revenue: null,    target: 1300000 },
  { month: 'Dec', revenue: null,    target: 1350000 },
]

export const salesByCategory = [
  { name: 'Electronics',   value: 34, color: '#3b82f6' },
  { name: 'Apparel',       value: 22, color: '#8b5cf6' },
  { name: 'Home & Garden', value: 18, color: '#10b981' },
  { name: 'Sports',        value: 14, color: '#f59e0b' },
  { name: 'Other',         value: 12, color: '#64748b' },
]

export const topProducts = [
  { name: 'Pro Wireless Headset',  sales: 2840, revenue: 426000 },
  { name: '4K Smart TV 55"',       sales: 1230, revenue: 861000 },
  { name: 'Running Shoes X9',      sales: 3410, revenue: 204600 },
  { name: 'Standing Desk Pro',     sales: 890,  revenue: 311500 },
  { name: 'Yoga Mat Premium',      sales: 4120, revenue: 82400  },
  { name: 'Coffee Maker Deluxe',   sales: 1650, revenue: 148500 },
]

export const recentOrders = [
  { id: '#ORD-9912', customer: 'Alice Moreau',     product: 'Pro Wireless Headset', amount: '$150.00', status: 'Delivered', date: 'Jun 16, 2026' },
  { id: '#ORD-9911', customer: 'Ben Nakamura',     product: '4K Smart TV 55"',      amount: '$700.00', status: 'Shipped',   date: 'Jun 16, 2026' },
  { id: '#ORD-9910', customer: 'Clara Dos Santos', product: 'Standing Desk Pro',    amount: '$350.00', status: 'Processing',date: 'Jun 15, 2026' },
  { id: '#ORD-9909', customer: 'David Osei',       product: 'Running Shoes X9',     amount: '$60.00',  status: 'Delivered', date: 'Jun 15, 2026' },
  { id: '#ORD-9908', customer: 'Eva Lindström',    product: 'Coffee Maker Deluxe',  amount: '$90.00',  status: 'Cancelled', date: 'Jun 14, 2026' },
  { id: '#ORD-9907', customer: 'Faisal Al-Rashid', product: 'Yoga Mat Premium',     amount: '$20.00',  status: 'Delivered', date: 'Jun 14, 2026' },
  { id: '#ORD-9906', customer: 'Grace Kim',        product: '4K Smart TV 55"',      amount: '$700.00', status: 'Shipped',   date: 'Jun 13, 2026' },
  { id: '#ORD-9905', customer: 'Hiro Tanaka',      product: 'Pro Wireless Headset', amount: '$150.00', status: 'Processing',date: 'Jun 13, 2026' },
]

export const weeklySales = [
  { day: 'Mon', sales: 420 },
  { day: 'Tue', sales: 380 },
  { day: 'Wed', sales: 510 },
  { day: 'Thu', sales: 470 },
  { day: 'Fri', sales: 640 },
  { day: 'Sat', sales: 580 },
  { day: 'Sun', sales: 310 },
]
