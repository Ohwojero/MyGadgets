'use client'

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

const data = [
  { date: 'Mon', sales: 4000, orders: 24, profit: 2400 },
  { date: 'Tue', sales: 3000, orders: 18, profit: 2210 },
  { date: 'Wed', sales: 2000, orders: 15, profit: 2290 },
  { date: 'Thu', sales: 2780, orders: 20, profit: 2000 },
  { date: 'Fri', sales: 1890, orders: 14, profit: 2181 },
  { date: 'Sat', sales: 2390, orders: 16, profit: 2500 },
  { date: 'Sun', sales: 3490, orders: 22, profit: 2100 },
]

export function SalesOverviewChart() {
  return (
    <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">Sales Overview</h3>
        <p className="mt-1 text-sm text-muted-foreground">Weekly sales performance</p>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
          <YAxis stroke="hsl(var(--muted-foreground))" />
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '0.5rem',
              color: 'hsl(var(--foreground))',
            }}
          />
          <Legend />
          <Bar dataKey="sales" fill="hsl(var(--chart-1))" name="Sales (₦)" />
          <Bar dataKey="orders" fill="hsl(var(--chart-2))" name="Orders" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
