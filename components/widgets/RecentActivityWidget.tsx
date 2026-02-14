'use client'

import { Clock, ShoppingCart, Repeat2, Wrench, DollarSign } from 'lucide-react'
import { useInventory } from '@/contexts/InventoryContext'

interface Activity {
  id: string
  type: 'sale' | 'transfer' | 'repair' | 'expense'
  title: string
  description: string
  timestamp: Date
  amount?: string
  icon: React.ComponentType<{ size: number }>
}

const activities: Activity[] = [
  {
    id: '1',
    type: 'sale',
    title: 'New Sale Created',
    description: 'iPhone 14 Pro sold to Chinedu Okafor',
    timestamp: new Date(Date.now() - 30 * 60000),
    amount: '₦600,000',
    icon: ShoppingCart,
  },
  {
    id: '2',
    type: 'transfer',
    title: 'Stock Transfer Approved',
    description: 'Transfer from Main to West branch approved',
    timestamp: new Date(Date.now() - 2 * 60 * 60000),
    amount: '12 units',
    icon: Repeat2,
  },
  {
    id: '3',
    type: 'repair',
    title: 'Repair Job Completed',
    description: 'Samsung Galaxy S23 repair completed',
    timestamp: new Date(Date.now() - 4 * 60 * 60000),
    amount: '₦35,000',
    icon: Wrench,
  },
  {
    id: '4',
    type: 'expense',
    title: 'Expense Recorded',
    description: 'Electricity bill payment processed',
    timestamp: new Date(Date.now() - 8 * 60 * 60000),
    amount: '₦25,000',
    icon: DollarSign,
  },
  {
    id: '5',
    type: 'sale',
    title: 'Multiple Sales',
    description: '5 accessories sold today',
    timestamp: new Date(Date.now() - 24 * 60 * 60000),
    amount: '₦95,000',
    icon: ShoppingCart,
  },
]

const getActivityColor = (type: string) => {
  switch (type) {
    case 'sale':
      return 'bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400'
    case 'transfer':
      return 'bg-cyan-50 dark:bg-cyan-950/30 border-cyan-200 dark:border-cyan-800 text-cyan-600 dark:text-cyan-400'
    case 'repair':
      return 'bg-purple-50 dark:bg-purple-950/30 border-purple-200 dark:border-purple-800 text-purple-600 dark:text-purple-400'
    case 'expense':
      return 'bg-orange-50 dark:bg-orange-950/30 border-orange-200 dark:border-orange-800 text-orange-600 dark:text-orange-400'
    default:
      return 'bg-gray-50 dark:bg-gray-950/30 border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400'
  }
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
  const { recentActivities } = useInventory()

  const liveSaleActivities: Activity[] = recentActivities.map((activity) => ({
    ...activity,
    timestamp: new Date(activity.timestamp),
    icon: ShoppingCart,
  }))

  const displayActivities = [...liveSaleActivities, ...activities]
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
    .slice(0, 8)

  return (
    <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
        <Clock size={20} className="text-muted-foreground" />
      </div>

      <div className="space-y-3">
        {displayActivities.map((activity) => {
          const Icon = activity.icon
          const colors = getActivityColor(activity.type)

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
