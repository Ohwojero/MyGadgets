'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { useAuth } from '@/contexts/AuthContext'
import { api } from '@/lib/api'

interface SalesPoint {
  date: string
  sales: number
  orders: number
}

const dayLabel = (date: Date) =>
  date.toLocaleDateString('en-NG', { weekday: 'short' })

const dayKey = (date: Date) => date.toISOString().slice(0, 10)

export function SalesOverviewChart() {
  const { user } = useAuth()
  const [salesPoints, setSalesPoints] = useState<SalesPoint[]>([])

  useEffect(() => {
    if (!user) {
      setSalesPoints([])
      return
    }

    api
      .get<{ data?: any[] }>('/reports/sales?limit=300')
      .then((result) => {
        const rows = Array.isArray(result?.data) ? result.data : []
        const today = new Date()
        const days: Array<{ key: string; label: string; sales: number; orders: number }> = []

        for (let i = 6; i >= 0; i -= 1) {
          const date = new Date(today)
          date.setDate(today.getDate() - i)
          days.push({ key: dayKey(date), label: dayLabel(date), sales: 0, orders: 0 })
        }

        const byDay = new Map(days.map((item) => [item.key, item]))
        rows.forEach((sale) => {
          const createdAt = new Date(sale.createdAt ?? Date.now())
          const key = dayKey(createdAt)
          const bucket = byDay.get(key)
          if (!bucket) return
          bucket.sales += Number(sale.total ?? 0)
          bucket.orders += 1
        })

        setSalesPoints(days.map((item) => ({ date: item.label, sales: item.sales, orders: item.orders })))
      })
      .catch(() => setSalesPoints([]))
  }, [user])

  const hasData = useMemo(() => salesPoints.some((point) => point.sales > 0 || point.orders > 0), [salesPoints])

  return (
    <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">Sales Overview</h3>
        <p className="mt-1 text-sm text-muted-foreground">Last 7 days from live sales records</p>
      </div>

      {hasData ? (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={salesPoints}>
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
            <Bar dataKey="sales" fill="hsl(var(--chart-1))" name="Sales (NGN)" />
            <Bar dataKey="orders" fill="hsl(var(--chart-2))" name="Orders" />
          </BarChart>
        </ResponsiveContainer>
      ) : (
        <div className="h-[300px] flex items-center justify-center text-sm text-muted-foreground">
          No sales data available for the last 7 days.
        </div>
      )}
    </div>
  )
}
