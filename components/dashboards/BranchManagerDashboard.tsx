'use client'

import { StatsCard } from '@/components/cards/StatsCard'
import { DollarSign, ShoppingCart, Package, Users } from 'lucide-react'
import { RecentActivityWidget } from '@/components/widgets/RecentActivityWidget'
import { SalesOverviewChart } from '@/components/charts/SalesOverviewChart'

export function BranchManagerDashboard() {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Branch Dashboard</h1>
        <p className="mt-1 text-muted-foreground">Main Branch - Overview and key metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatsCard
          title="Branch Revenue"
          value="₦1,205,000"
          icon={DollarSign}
          color="green"
          trend={{ value: 15, isPositive: true }}
          subtitle="This month"
        />
        <StatsCard
          title="Sales Today"
          value="42"
          icon={ShoppingCart}
          color="blue"
          trend={{ value: 10, isPositive: true }}
          subtitle="Transactions"
        />
        <StatsCard
          title="Stock Value"
          value="₦8,500,000"
          icon={Package}
          color="orange"
          subtitle="Current inventory"
        />
        <StatsCard
          title="Branch Staff"
          value="12"
          icon={Users}
          color="purple"
          subtitle="Active employees"
        />
      </div>

      {/* Charts and Activities */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SalesOverviewChart />
        </div>
        <RecentActivityWidget />
      </div>
    </>
  )
}
