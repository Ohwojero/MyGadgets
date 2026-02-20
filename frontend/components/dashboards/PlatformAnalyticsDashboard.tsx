'use client'

import { useEffect, useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts'
import { StatsCard } from '@/components/cards/StatsCard'
import { DollarSign, Store, TrendingUp, Activity, ArrowUp, ArrowDown, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatNaira } from '@/lib/formatters'
import { analyticsApi, MonthlyPerformance, ShopPerformance } from '@/lib/api'
import { useToast } from '@/hooks/use-toast'

export function PlatformAnalyticsDashboard() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(true)
  const [monthlyPerformance, setMonthlyPerformance] = useState<MonthlyPerformance[]>([])
  const [shopPerformance, setShopPerformance] = useState<ShopPerformance[]>([])
  const [totalRevenue, setTotalRevenue] = useState(0)
  const [totalProfit, setTotalProfit] = useState(0)
  const [totalTransactions, setTotalTransactions] = useState(0)
  const [avgOrderValue, setAvgOrderValue] = useState(0)

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const data = await analyticsApi.getPlatformAnalytics()
        setMonthlyPerformance(data.monthlyPerformance)
        setShopPerformance(data.shopPerformance)
        setTotalRevenue(data.totalRevenue)
        setTotalProfit(data.totalProfit)
        setTotalTransactions(data.totalTransactions)
        setAvgOrderValue(data.avgOrderValue)
      } catch (error) {
        toast({
          title: 'Error',
          description: 'Failed to load analytics data',
          variant: 'destructive',
        })
      } finally {
        setLoading(false)
      }
    }
    fetchAnalytics()
  }, [])

  if (loading) {
    return <div className="flex items-center justify-center h-96">Loading analytics...</div>
  }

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
          subtitle="Last 6 months"
        />
        <StatsCard
          title="Total Profit"
          value={formatNaira(totalProfit)}
          icon={TrendingUp}
          color="blue"
          subtitle="Last 6 months"
        />
        <StatsCard
          title="Total Transactions"
          value={totalTransactions.toLocaleString()}
          icon={Activity}
          color="purple"
          subtitle="Last 6 months"
        />
        <StatsCard
          title="Avg Order Value"
          value={formatNaira(avgOrderValue)}
          icon={Store}
          color="orange"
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
              {shopPerformance.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-muted-foreground">No shop data available</td>
                </tr>
              ) : (
                shopPerformance.map((shop) => (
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
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
