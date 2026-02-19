'use client'

import { useEffect, useState } from 'react'
import { StatsCard } from '@/components/cards/StatsCard'
import { DollarSign, Users, Package, ShoppingCart, TrendingUp, Zap } from 'lucide-react'
import { RecentActivityWidget } from '@/components/widgets/RecentActivityWidget'
import { SalesOverviewChart } from '@/components/charts/SalesOverviewChart'
import { formatNaira } from '@/lib/formatters'
import { api } from '@/lib/api'

interface SummaryResponse {
  totalSales?: number
  totalRevenue?: number
  totalExpenses?: number
  netProfit?: number
}

interface InventoryResponse {
  phones?: { totalQuantity?: number; estimatedSalesValue?: number }
  accessories?: { totalQuantity?: number; estimatedSalesValue?: number }
  lowStock?: { phones?: any[]; accessories?: any[] }
}

export function SuperAdminDashboard() {
  const [summary, setSummary] = useState<SummaryResponse>({})
  const [inventory, setInventory] = useState<InventoryResponse>({})
  const [staffCount, setStaffCount] = useState(0)
  const [branchCount, setBranchCount] = useState(0)

  useEffect(() => {
    Promise.all([
      api.get<SummaryResponse>('/reports/summary'),
      api.get<InventoryResponse>('/reports/inventory'),
      api.get<any[]>('/users'),
      api.get<any[]>('/branches'),
    ])
      .then(([summaryData, inventoryData, users, branches]) => {
        setSummary(summaryData || {})
        setInventory(inventoryData || {})
        setStaffCount(Array.isArray(users) ? users.length : 0)
        setBranchCount(Array.isArray(branches) ? branches.length : 0)
      })
      .catch(() => {
        setSummary({})
        setInventory({})
        setStaffCount(0)
        setBranchCount(0)
      })
  }, [])

  const totalInventoryUnits =
    Number(inventory.phones?.totalQuantity ?? 0) + Number(inventory.accessories?.totalQuantity ?? 0)
  const pendingAttention =
    (inventory.lowStock?.phones?.length ?? 0) + (inventory.lowStock?.accessories?.length ?? 0)
  const profitMargin =
    Number(summary.totalRevenue ?? 0) > 0
      ? `${(((Number(summary.netProfit ?? 0) / Number(summary.totalRevenue ?? 0)) * 100) || 0).toFixed(1)}%`
      : '0.0%'

  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="mt-1 text-muted-foreground">Live business overview from backend data.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatsCard
          title="Total Revenue"
          value={formatNaira(Number(summary.totalRevenue ?? 0))}
          icon={DollarSign}
          color="green"
          subtitle="All recorded sales"
        />
        <StatsCard
          title="Total Orders"
          value={Number(summary.totalSales ?? 0).toLocaleString('en-NG')}
          icon={ShoppingCart}
          color="blue"
          subtitle="Sales transactions"
        />
        <StatsCard
          title="Inventory Units"
          value={totalInventoryUnits.toLocaleString('en-NG')}
          icon={Package}
          color="orange"
          subtitle="Phones + accessories"
        />
        <StatsCard
          title="Total Staff"
          value={staffCount.toString()}
          icon={Users}
          color="purple"
          subtitle="User accounts"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-3 mb-8">
        <StatsCard
          title="Active Branches"
          value={branchCount.toString()}
          icon={Zap}
          color="indigo"
          subtitle="Configured branches"
        />
        <StatsCard
          title="Profit Margin"
          value={profitMargin}
          icon={TrendingUp}
          color="emerald"
          subtitle="Revenue vs expenses"
        />
        <StatsCard
          title="Low Stock Alerts"
          value={pendingAttention.toString()}
          icon={Package}
          color="cyan"
          subtitle="Needs restock"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SalesOverviewChart />
        </div>
        <RecentActivityWidget />
      </div>
    </>
  )
}
