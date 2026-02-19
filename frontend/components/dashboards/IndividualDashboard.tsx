'use client'

import { useEffect, useMemo, useState } from 'react'
import { ShoppingCart, DollarSign, Package, TrendingUp, Users } from 'lucide-react'
import { StatsCard } from '@/components/cards/StatsCard'
import { SalesOverviewChart } from '@/components/charts/SalesOverviewChart'
import { RecentActivityWidget } from '@/components/widgets/RecentActivityWidget'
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
}

export function IndividualDashboard() {
  const [summary, setSummary] = useState<SummaryResponse>({})
  const [inventory, setInventory] = useState<InventoryResponse>({})
  const [staffCount, setStaffCount] = useState(0)

  useEffect(() => {
    Promise.all([
      api.get<SummaryResponse>('/reports/summary'),
      api.get<InventoryResponse>('/reports/inventory'),
      api.get<any[]>('/users'),
    ])
      .then(([summaryData, inventoryData, users]) => {
        setSummary(summaryData || {})
        setInventory(inventoryData || {})
        setStaffCount(Array.isArray(users) ? users.length : 0)
      })
      .catch(() => {
        setSummary({})
        setInventory({})
        setStaffCount(0)
      })
  }, [])

  const totalInventoryUnits =
    Number(inventory.phones?.totalQuantity ?? 0) + Number(inventory.accessories?.totalQuantity ?? 0)
  const totalStockValue =
    Number(inventory.phones?.estimatedSalesValue ?? 0) + Number(inventory.accessories?.estimatedSalesValue ?? 0)
  const profitMargin = useMemo(() => {
    const revenue = Number(summary.totalRevenue ?? 0)
    const profit = Number(summary.netProfit ?? 0)
    if (revenue <= 0) return '0.0%'
    return `${((profit / revenue) * 100).toFixed(1)}%`
  }, [summary.netProfit, summary.totalRevenue])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Shop Dashboard</h1>
        <p className="text-muted-foreground">Live operational overview</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <StatsCard
          title="Total Revenue"
          value={formatNaira(Number(summary.totalRevenue ?? 0))}
          icon={DollarSign}
          color="orange"
          subtitle="Recorded sales"
        />
        <StatsCard
          title="Total Orders"
          value={Number(summary.totalSales ?? 0).toLocaleString('en-NG')}
          icon={ShoppingCart}
          color="blue"
          subtitle="Sales count"
        />
        <StatsCard
          title="Stock Value"
          value={formatNaira(totalStockValue)}
          icon={Package}
          color="green"
          subtitle="Estimated current inventory"
        />
        <StatsCard
          title="Inventory Units"
          value={totalInventoryUnits.toLocaleString('en-NG')}
          icon={Package}
          color="indigo"
          subtitle="Phones + accessories"
        />
        <StatsCard
          title="Staff Members"
          value={staffCount.toString()}
          icon={Users}
          color="purple"
          subtitle="Configured users"
        />
        <StatsCard
          title="Profit Margin"
          value={profitMargin}
          icon={TrendingUp}
          color="emerald"
          subtitle="Revenue vs expenses"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SalesOverviewChart />
        </div>

        <div className="lg:col-span-1">
          <RecentActivityWidget />
        </div>
      </div>
    </div>
  )
}
