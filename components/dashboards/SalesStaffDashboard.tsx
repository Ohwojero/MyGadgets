'use client'

import { StatsCard } from '@/components/cards/StatsCard'
import { DollarSign, ShoppingCart, TrendingUp, Target, Award, Clock } from 'lucide-react'
import { RecentActivityWidget } from '@/components/widgets/RecentActivityWidget'

export function SalesStaffDashboard() {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Sales Dashboard</h1>
        <p className="mt-1 text-muted-foreground">Track your personal sales performance and metrics</p>
      </div>

      {/* Key Metrics - 6 Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
        <StatsCard
          title="Total Sales"
          value="₦2,450,000"
          icon={DollarSign}
          color="green"
          trend={{ value: 18, isPositive: true }}
          subtitle="This month"
        />
        <StatsCard
          title="Items Sold"
          value="156"
          icon={ShoppingCart}
          color="blue"
          subtitle="Total completed"
        />
        <StatsCard
          title="Avg Sale Value"
          value="₦15,700"
          icon={TrendingUp}
          color="purple"
          subtitle="Per transaction"
        />
        <StatsCard
          title="Sales Target"
          value="82%"
          icon={Target}
          color="orange"
          trend={{ value: 12, isPositive: true }}
          subtitle="Monthly progress"
        />
        <StatsCard
          title="Top Product"
          value="iPhone 15"
          icon={Award}
          color="indigo"
          subtitle="Highest sales"
        />
        <StatsCard
          title="Avg Time/Sale"
          value="4.2 min"
          icon={Clock}
          color="cyan"
          subtitle="Per transaction"
        />
      </div>

      {/* Performance Section */}
      <div className="grid gap-6 mb-8">
        <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Today's Performance</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-lg bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800">
              <p className="text-sm text-muted-foreground mb-1">Sales Today</p>
              <p className="text-2xl font-bold text-green-600">₦385,000</p>
            </div>
            <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
              <p className="text-sm text-muted-foreground mb-1">Transactions</p>
              <p className="text-2xl font-bold text-blue-600">12</p>
            </div>
            <div className="p-4 rounded-lg bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800">
              <p className="text-sm text-muted-foreground mb-1">Avg Per Sale</p>
              <p className="text-2xl font-bold text-purple-600">₦32,083</p>
            </div>
            <div className="p-4 rounded-lg bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800">
              <p className="text-sm text-muted-foreground mb-1">Phones Sold</p>
              <p className="text-2xl font-bold text-orange-600">8</p>
            </div>
          </div>
        </div>

        {/* Weekly Summary */}
        <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">This Week Overview</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Mon</span>
              <div className="flex items-center gap-2">
                <div className="h-2 bg-green-600 rounded-full" style={{ width: '85px' }}></div>
                <span className="text-sm font-semibold text-foreground">₦320,000</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Tue</span>
              <div className="flex items-center gap-2">
                <div className="h-2 bg-green-600 rounded-full" style={{ width: '72px' }}></div>
                <span className="text-sm font-semibold text-foreground">₦288,000</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Wed</span>
              <div className="flex items-center gap-2">
                <div className="h-2 bg-green-600 rounded-full" style={{ width: '95px' }}></div>
                <span className="text-sm font-semibold text-foreground">₦380,000</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Thu</span>
              <div className="flex items-center gap-2">
                <div className="h-2 bg-green-600 rounded-full" style={{ width: '68px' }}></div>
                <span className="text-sm font-semibold text-foreground">₦272,000</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Fri</span>
              <div className="flex items-center gap-2">
                <div className="h-2 bg-green-600 rounded-full" style={{ width: '100px' }}></div>
                <span className="text-sm font-semibold text-foreground">₦400,000</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Activities */}
      <RecentActivityWidget />
    </>
  )
}
