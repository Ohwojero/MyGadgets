'use client'

import { ShoppingCart, DollarSign, Package, TrendingUp, Users, Wrench } from 'lucide-react'
import { StatsCard } from '@/components/cards/StatsCard'
import { SalesOverviewChart } from '@/components/charts/SalesOverviewChart'
import { RecentActivityWidget } from '@/components/widgets/RecentActivityWidget'

export function IndividualDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Shop Dashboard</h1>
        <p className="text-muted-foreground">Welcome to your shop management system</p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <StatsCard
          title="Today's Sales"
          value="₦580,000"
          icon={ShoppingCart}
          color="blue"
          trend={{ value: 12, isPositive: true }}
          subtitle="Last 24 hours"
        />
        <StatsCard
          title="Stock Value"
          value="₦2,450,000"
          icon={Package}
          color="green"
          trend={{ value: 5, isPositive: true }}
          subtitle="Current inventory"
        />
        <StatsCard
          title="Staff Members"
          value="6"
          icon={Users}
          color="purple"
          subtitle="Active staff"
        />
        <StatsCard
          title="Monthly Revenue"
          value="₦8,500,000"
          icon={DollarSign}
          color="orange"
          trend={{ value: 18, isPositive: true }}
          subtitle="This month"
        />
        <StatsCard
          title="Pending Repairs"
          value="8"
          icon={Wrench}
          color="red"
          subtitle="In progress"
        />
        <StatsCard
          title="Profit Margin"
          value="35.2%"
          icon={TrendingUp}
          color="indigo"
          trend={{ value: 2.1, isPositive: true }}
          subtitle="Average margin"
        />
      </div>

      {/* Charts & Activity */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SalesOverviewChart />
        </div>

        <div className="lg:col-span-1">
          <RecentActivityWidget />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <button className="text-left p-4 rounded-lg border border-border hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-colors">
            <div className="font-semibold text-foreground">Create Sale</div>
            <div className="text-sm text-muted-foreground">Record a new transaction</div>
          </button>
          <button className="text-left p-4 rounded-lg border border-border hover:border-green-500 hover:bg-green-50 dark:hover:bg-green-950/30 transition-colors">
            <div className="font-semibold text-foreground">Add Inventory</div>
            <div className="text-sm text-muted-foreground">Add new stock items</div>
          </button>
          <button className="text-left p-4 rounded-lg border border-border hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-950/30 transition-colors">
            <div className="font-semibold text-foreground">Manage Staff</div>
            <div className="text-sm text-muted-foreground">Add or update staff members</div>
          </button>
          <button className="text-left p-4 rounded-lg border border-border hover:border-orange-500 hover:bg-orange-50 dark:hover:bg-orange-950/30 transition-colors">
            <div className="font-semibold text-foreground">View Reports</div>
            <div className="text-sm text-muted-foreground">Check sales and profit data</div>
          </button>
        </div>
      </div>
    </div>
  )
}
