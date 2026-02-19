'use client'

import { useEffect, useMemo, useState } from 'react'
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis, YAxis, PieChart, Pie, Cell } from 'recharts'
import { StatsCard } from '@/components/cards/StatsCard'
import { Users, DollarSign, Store, TrendingUp, ShoppingCart } from 'lucide-react'
import { formatNaira } from '@/lib/formatters'
import { api } from '@/lib/api'

interface SummaryResponse {
  totalSales?: number
  totalRevenue?: number
  totalExpenses?: number
  netProfit?: number
}

const CHART_COLORS = ['#2563eb', '#16a34a', '#d97706', '#7c3aed', '#0891b2', '#dc2626']

export function OwnerDashboard() {
  const [summary, setSummary] = useState<SummaryResponse>({})
  const [salesRows, setSalesRows] = useState<any[]>([])
  const [expenseRows, setExpenseRows] = useState<any[]>([])
  const [branches, setBranches] = useState<any[]>([])
  const [users, setUsers] = useState<any[]>([])

  useEffect(() => {
    Promise.all([
      api.get<SummaryResponse>('/reports/summary'),
      api.get<{ data?: any[] }>('/reports/sales?limit=500'),
      api.get<{ data?: any[] }>('/reports/expenses?limit=500'),
      api.get<any[]>('/branches'),
      api.get<any[]>('/users'),
    ])
      .then(([summaryData, salesData, expensesData, branchData, usersData]) => {
        setSummary(summaryData || {})
        setSalesRows(Array.isArray(salesData?.data) ? salesData.data : [])
        setExpenseRows(Array.isArray(expensesData?.data) ? expensesData.data : [])
        setBranches(Array.isArray(branchData) ? branchData : [])
        setUsers(Array.isArray(usersData) ? usersData : [])
      })
      .catch(() => {
        setSummary({})
        setSalesRows([])
        setExpenseRows([])
        setBranches([])
        setUsers([])
      })
  }, [])

  const monthlyTrend = useMemo(() => {
    const totals = new Map<string, { revenue: number; expenses: number }>()
    salesRows.forEach((sale) => {
      const month = new Date(sale.createdAt ?? Date.now()).toLocaleDateString('en-NG', {
        year: 'numeric',
        month: 'short',
      })
      const item = totals.get(month) ?? { revenue: 0, expenses: 0 }
      item.revenue += Number(sale.total ?? 0)
      totals.set(month, item)
    })
    expenseRows.forEach((expense) => {
      const month = new Date(expense.createdAt ?? `${expense.date}T00:00:00.000Z`).toLocaleDateString('en-NG', {
        year: 'numeric',
        month: 'short',
      })
      const item = totals.get(month) ?? { revenue: 0, expenses: 0 }
      item.expenses += Number(expense.amount ?? 0)
      totals.set(month, item)
    })

    return Array.from(totals.entries())
      .map(([month, values]) => ({
        month,
        revenue: values.revenue,
        expenses: values.expenses,
        profit: values.revenue - values.expenses,
      }))
      .slice(-6)
  }, [expenseRows, salesRows])

  const branchDistribution = useMemo(() => {
    const branchNameById = branches.reduce<Record<string, string>>((acc, branch) => {
      acc[branch.id] = branch.name
      return acc
    }, {})

    const totals = new Map<string, number>()
    salesRows.forEach((sale) => {
      const name = sale.branchId ? branchNameById[sale.branchId] || 'Unknown Branch' : 'Own Store'
      totals.set(name, (totals.get(name) || 0) + Number(sale.total ?? 0))
    })

    return Array.from(totals.entries())
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6)
  }, [branches, salesRows])

  const staffByRole = useMemo(() => {
    const totals = new Map<string, number>()
    users.forEach((item) => {
      const role = String(item.role ?? 'unknown')
      totals.set(role, (totals.get(role) || 0) + 1)
    })
    return Array.from(totals.entries()).map(([role, count]) => ({ role, count }))
  }, [users])

  const profitMargin =
    Number(summary.totalRevenue ?? 0) > 0
      ? `${(((Number(summary.netProfit ?? 0) / Number(summary.totalRevenue ?? 0)) * 100) || 0).toFixed(1)}%`
      : '0.0%'

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-foreground">Platform Dashboard</h1>
        <p className="mt-2 text-muted-foreground">Live platform-wide performance data</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Revenue"
          value={formatNaira(Number(summary.totalRevenue ?? 0))}
          icon={DollarSign}
          color="green"
          subtitle="Recorded sales"
        />
        <StatsCard
          title="Net Profit"
          value={formatNaira(Number(summary.netProfit ?? 0))}
          icon={TrendingUp}
          color="blue"
          subtitle="Revenue - expenses"
        />
        <StatsCard
          title="Total Orders"
          value={Number(summary.totalSales ?? 0).toLocaleString('en-NG')}
          icon={ShoppingCart}
          color="orange"
          subtitle="Sales records"
        />
        <StatsCard
          title="Total Staff"
          value={users.length.toString()}
          icon={Users}
          color="purple"
          subtitle={`${branches.length} branches`}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <StatsCard
          title="Total Expenses"
          value={formatNaira(Number(summary.totalExpenses ?? 0))}
          icon={DollarSign}
          color="red"
          subtitle="All expense records"
        />
        <StatsCard
          title="Profit Margin"
          value={profitMargin}
          icon={TrendingUp}
          color="emerald"
          subtitle="Revenue vs expenses"
        />
        <StatsCard
          title="Active Branches"
          value={branches.length.toString()}
          icon={Store}
          color="cyan"
          subtitle="Configured locations"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-lg border border-border bg-white dark:bg-card p-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">Revenue, Expenses, Profit (Monthly)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={monthlyTrend}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value: number) => formatNaira(value)} />
              <Area type="monotone" dataKey="revenue" stroke="#2563eb" fill="#2563eb33" />
              <Area type="monotone" dataKey="expenses" stroke="#dc2626" fill="#dc262633" />
              <Area type="monotone" dataKey="profit" stroke="#16a34a" fill="#16a34a33" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">Revenue by Branch</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={branchDistribution} dataKey="value" nameKey="name" outerRadius={90} label>
                {branchDistribution.map((entry, index) => (
                  <Cell key={entry.name} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => formatNaira(value)} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
        <h3 className="mb-4 text-lg font-semibold text-foreground">Staff Distribution by Role</h3>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {staffByRole.map((row) => (
            <div key={row.role} className="rounded-lg border border-border p-4">
              <p className="text-sm text-muted-foreground">{row.role}</p>
              <p className="text-2xl font-bold text-foreground">{row.count}</p>
            </div>
          ))}
          {staffByRole.length === 0 && <p className="text-sm text-muted-foreground">No staff records found.</p>}
        </div>
      </div>
    </div>
  )
}
