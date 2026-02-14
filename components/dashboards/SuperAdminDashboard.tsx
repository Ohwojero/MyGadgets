'use client'

import { StatsCard } from '@/components/cards/StatsCard'
import { DollarSign, Users, Package, ShoppingCart, TrendingUp, Zap } from 'lucide-react'
import { RecentActivityWidget } from '@/components/widgets/RecentActivityWidget'
import { SalesOverviewChart } from '@/components/charts/SalesOverviewChart'

export function SuperAdminDashboard() {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="mt-1 text-muted-foreground">Welcome back! Here's your business overview.</p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatsCard
          title="Total Revenue"
          value="₦4,825,000"
          icon={DollarSign}
          color="green"
          trend={{ value: 12, isPositive: true }}
          subtitle="This month"
        />
        <StatsCard
          title="Total Orders"
          value="1,234"
          icon={ShoppingCart}
          color="blue"
          trend={{ value: 8, isPositive: true }}
          subtitle="This month"
        />
        <StatsCard
          title="Inventory Items"
          value="856"
          icon={Package}
          color="orange"
          trend={{ value: 5, isPositive: false }}
          subtitle="Total stock"
        />
        <StatsCard
          title="Total Staff"
          value="48"
          icon={Users}
          color="purple"
          trend={{ value: 3, isPositive: true }}
          subtitle="Across branches"
        />
      </div>

      {/* Secondary Metrics */}
      <div className="grid gap-4 md:grid-cols-3 mb-8">
        <StatsCard
          title="Active Branches"
          value="5"
          icon={Zap}
          color="indigo"
          subtitle="All operational"
        />
        <StatsCard
          title="Profit Margin"
          value="28.5%"
          icon={TrendingUp}
          color="emerald"
          subtitle="Year to date"
        />
        <StatsCard
          title="Pending Transfers"
          value="3"
          icon={Package}
          color="cyan"
          subtitle="Awaiting approval"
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
