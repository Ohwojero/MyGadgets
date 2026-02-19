'use client'

import { useEffect, useMemo, useState } from 'react'
import { Clock, ShoppingCart, DollarSign } from 'lucide-react'
import { useInventory } from '@/contexts/InventoryContext'
import { useAuth } from '@/contexts/AuthContext'
import { api } from '@/lib/api'

interface Activity {
  id: string
  type: 'sale' | 'expense'
  title: string
  description: string
  timestamp: Date
  amount?: string
}

const getActivityColor = (type: Activity['type']) => {
  if (type === 'sale') {
    return 'bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400'
  }
  return 'bg-orange-50 dark:bg-orange-950/30 border-orange-200 dark:border-orange-800 text-orange-600 dark:text-orange-400'
}

const formatTime = (date: Date) => {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 60) return `${minutes}m ago`
  if (hours < 24) return `${hours}h ago`
  return `${days}d ago`
}

export function RecentActivityWidget() {
  const { user } = useAuth()
  const { recentActivities } = useInventory()
  const [apiActivities, setApiActivities] = useState<Activity[]>([])

  useEffect(() => {
    if (!user) {
      setApiActivities([])
      return
    }

    Promise.all([
      api.get<{ data?: any[] }>('/reports/sales?limit=5'),
      api.get<{ data?: any[] }>('/reports/expenses?limit=5'),
    ])
      .then(([salesResult, expensesResult]) => {
        const salesRows = Array.isArray(salesResult?.data) ? salesResult.data : []
        const expenseRows = Array.isArray(expensesResult?.data) ? expensesResult.data : []

        const salesActivities: Activity[] = salesRows.map((sale) => ({
          id: `sale-${sale.id}`,
          type: 'sale',
          title: 'New Sale',
          description: sale.customerName ? `Sale for ${sale.customerName}` : 'Sale recorded',
          timestamp: new Date(sale.createdAt ?? Date.now()),
          amount: `NGN ${Number(sale.total ?? 0).toLocaleString('en-NG')}`,
        }))

        const expenseActivities: Activity[] = expenseRows.map((expense) => ({
          id: `expense-${expense.id}`,
          type: 'expense',
          title: 'Expense Recorded',
          description: expense.description || `${expense.category} expense`,
          timestamp: new Date(expense.createdAt ?? `${expense.date}T00:00:00.000Z`),
          amount: `NGN ${Number(expense.amount ?? 0).toLocaleString('en-NG')}`,
        }))

        setApiActivities([...salesActivities, ...expenseActivities])
      })
      .catch(() => setApiActivities([]))
  }, [user])

  const liveSaleActivities: Activity[] = useMemo(
    () =>
      recentActivities.map((activity) => ({
        id: activity.id,
        type: 'sale',
        title: activity.title,
        description: activity.description,
        timestamp: new Date(activity.timestamp),
        amount: activity.amount,
      })),
    [recentActivities],
  )

  const displayActivities = useMemo(
    () =>
      [...liveSaleActivities, ...apiActivities]
        .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
        .slice(0, 8),
    [apiActivities, liveSaleActivities],
  )

  return (
    <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
        <Clock size={20} className="text-muted-foreground" />
      </div>

      <div className="space-y-3">
        {displayActivities.length === 0 && (
          <div className="text-sm text-muted-foreground">No recent activity.</div>
        )}
        {displayActivities.map((activity) => {
          const colors = getActivityColor(activity.type)
          const Icon = activity.type === 'sale' ? ShoppingCart : DollarSign

          return (
            <div
              key={activity.id}
              className={`flex items-start gap-4 rounded-lg border p-3 ${colors}`}
            >
              <div className="mt-0.5 rounded-lg bg-white/50 dark:bg-black/30 p-2">
                <Icon size={16} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground text-sm">{activity.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{activity.description}</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                {activity.amount && (
                  <p className="text-sm font-semibold text-foreground">{activity.amount}</p>
                )}
                <p className="text-xs text-muted-foreground">{formatTime(activity.timestamp)}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
