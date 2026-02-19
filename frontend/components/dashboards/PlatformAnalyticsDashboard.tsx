'use client'

import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts'
import { StatsCard } from '@/components/cards/StatsCard'
import { Users, DollarSign, Store, TrendingUp, Activity, Clock, ArrowUp, ArrowDown, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatNaira } from '@/lib/formatters'

// Detailed analytics data
const monthlyPerformance = [
  { month: 'Jan', revenue: 8500000, expenses: 3200000, profit: 5300000, transactions: 1250 },
  { month: 'Feb', revenue: 9200000, expenses: 3500000, profit: 5700000, transactions: 1380 },
  { month: 'Mar', revenue: 12100000, expenses: 4100000, profit: 8000000, transactions: 1850 },
  { month: 'Apr', revenue: 14800000, expenses: 4800000, profit: 10000000, transactions: 2100 },
  { month: 'May', revenue: 13200000, expenses: 4500000, profit: 8700000, transactions: 1950 },
  { month: 'Jun', revenue: 15900000, expenses: 5200000, profit: 10700000, transactions: 2400 },
]

const shopPerformance = [
  { name: 'Electronics Hub', revenue: 4500000, growth: 12.5, orders: 450, rating: 4.8 },
  { name: 'Tech Store Pro', revenue: 2800000, growth: 8.2, orders: 280, rating: 4.5 },
  { name: 'Mobile City', revenue: 1200000, growth: 15.3, orders: 180, rating: 4.2 },
  { name: 'Phone Paradise', revenue: 900000, growth: -2.1, orders: 120, rating: 4.0 },
  { name: 'Device Paradise', revenue: 3200000, growth: 5.7, orders: 320, rating: 4.6 },
]

const revenueByCategory = [
  { name: 'Smartphones', value: 45, color: '#3b82f6' },
  { name: 'Accessories', value: 25, color: '#10b981' },
  { name: 'Tablets', value: 15, color: '#f59e0b' },
  { name: 'Smartwatches', value: 10, color: '#8b5cf6' },
  { name: 'Other', value: 5, color: '#6b7280' },
]

const topProducts = [
  { id: 1, name: 'iPhone 15 Pro', sales: 245, revenue: 122500000 },
  { id: 2, name: 'Samsung S24 Ultra', sales: 180, revenue: 90000000 },
  { id: 3, name: 'AirPods Pro', sales: 320, revenue: 32000000 },
  { id: 4, name: 'iPad Air', sales: 95, revenue: 28500000 },
  { id: 5, name: 'Apple Watch Series 9', sales: 150, revenue: 22500000 },
]

const regionalData = [
  { region: 'Lagos', shops: 2, revenue: 8500000, share: 28 },
  { region: 'Abuja', shops: 1, revenue: 2800000, share: 9 },
  { region: 'Port Harcourt', shops: 1, revenue: 1200000, share: 4 },
  { region: 'Ibadan', shops: 1, revenue: 900000, share: 3 },
  { region: 'Kano', shops: 1, revenue: 3200000, share: 11 },
]

export function PlatformAnalyticsDashboard() {
  const totalRevenue = monthlyPerformance.reduce((sum, m) => sum + m.revenue, 0)
  const totalProfit = monthlyPerformance.reduce((sum, m) => sum + m.profit, 0)
  const totalTransactions = monthlyPerformance.reduce((sum, m) => sum + m.transactions, 0)
  const avgOrderValue = Math.round(totalRevenue / totalTransactions)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Platform Analytics</h1>
          <p className="mt-2 text-muted-foreground">Detailed platform performance metrics and insights</p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download size={16} />
          Export Report
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Revenue"
          value={formatNaira(totalRevenue)}
          icon={DollarSign}
          color="green"
          trend={{ value: 23.5, isPositive: true }}
          subtitle="Last 6 months"
        />
        <StatsCard
          title="Total Profit"
          value={formatNaira(totalProfit)}
          icon={TrendingUp}
          color="blue"
          trend={{ value: 28.2, isPositive: true }}
          subtitle="Last 6 months"
        />
        <StatsCard
          title="Total Transactions"
          value={totalTransactions.toLocaleString()}
          icon={Activity}
          color="purple"
          trend={{ value: 15.3, isPositive: true }}
          subtitle="Last 6 months"
        />
        <StatsCard
          title="Avg Order Value"
          value={formatNaira(avgOrderValue)}
          icon={Store}
          color="orange"
          trend={{ value: 7.1, isPositive: true }}
          subtitle="Per transaction"
        />
      </div>

      {/* Revenue vs Profit Trend */}
      <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
        <h3 className="mb-6 text-lg font-semibold text-foreground">Revenue vs Profit Trend</h3>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={monthlyPerformance}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis tickFormatter={(value) => `₦${(value / 1000000).toFixed(0)}M`} />
            <Tooltip 
              formatter={(value: number) => formatNaira(value)}
              labelFormatter={(label) => `Month: ${label}`}
            />
            <Legend />
            <Area type="monotone" dataKey="revenue" stackId="1" stroke="hsl(var(--chart-1))" fill="hsl(var(--chart-1))" fillOpacity={0.6} name="Revenue" />
            <Area type="monotone" dataKey="profit" stackId="2" stroke="hsl(var(--chart-2))" fill="hsl(var(--chart-2))" fillOpacity={0.6} name="Profit" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue by Category */}
        <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
          <h3 className="mb-6 text-lg font-semibold text-foreground">Revenue by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={revenueByCategory}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {revenueByCategory.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `${value}%`} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly Transactions */}
        <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
          <h3 className="mb-6 text-lg font-semibold text-foreground">Monthly Transactions</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyPerformance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip 
                formatter={(value: number) => value.toLocaleString()}
                labelFormatter={(label) => `Month: ${label}`}
              />
              <Legend />
              <Bar dataKey="transactions" fill="hsl(var(--chart-3))" name="Transactions" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Shop Performance Table */}
      <div className="rounded-lg border border-border bg-white dark:bg-card overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground">Shop Performance</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Shop Name</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">Revenue</th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">Growth</th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">Orders</th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">Rating</th>
              </tr>
            </thead>
            <tbody>
              {shopPerformance.map((shop) => (
                <tr key={shop.name} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-medium text-foreground">{shop.name}</p>
                  </td>
                  <td className="px-6 py-4 text-right font-semibold text-foreground">{formatNaira(shop.revenue)}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex items-center gap-1 text-sm font-medium ${
                      shop.growth >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {shop.growth >= 0 ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
                      {Math.abs(shop.growth)}%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center text-foreground">{shop.orders}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 dark:bg-yellow-950 text-yellow-700 dark:text-yellow-300">
                      {shop.rating} ★
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Regional Analysis & Top Products */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Regional Data */}
        <div className="rounded-lg border border-border bg-white dark:bg-card overflow-hidden">
          <div className="px-6 py-4 border-b border-border">
            <h3 className="text-lg font-semibold text-foreground">Regional Analysis</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Region</th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">Shops</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">Revenue</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">Share</th>
                </tr>
              </thead>
              <tbody>
                {regionalData.map((region) => (
                  <tr key={region.region} className="border-b border-border hover:bg-muted/50">
                    <td className="px-6 py-3 font-medium text-foreground">{region.region}</td>
                    <td className="px-6 py-3 text-center text-foreground">{region.shops}</td>
                    <td className="px-6 py-3 text-right font-semibold text-foreground">{formatNaira(region.revenue)}</td>
                    <td className="px-6 py-3 text-right text-muted-foreground">{region.share}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Products */}
        <div className="rounded-lg border border-border bg-white dark:bg-card overflow-hidden">
          <div className="px-6 py-4 border-b border-border">
            <h3 className="text-lg font-semibold text-foreground">Top Products</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Product</th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">Sales</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">Revenue</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((product) => (
                  <tr key={product.id} className="border-b border-border hover:bg-muted/50">
                    <td className="px-6 py-3 font-medium text-foreground">{product.name}</td>
                    <td className="px-6 py-3 text-center text-foreground">{product.sales}</td>
                    <td className="px-6 py-3 text-right font-semibold text-foreground">{formatNaira(product.revenue)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
