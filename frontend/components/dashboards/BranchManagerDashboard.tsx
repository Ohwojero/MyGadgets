'use client'

import { useEffect, useMemo, useState } from 'react'
import { StatsCard } from '@/components/cards/StatsCard'
import { DollarSign, ShoppingCart, Package, Users } from 'lucide-react'
import { RecentActivityWidget } from '@/components/widgets/RecentActivityWidget'
import { SalesOverviewChart } from '@/components/charts/SalesOverviewChart'
import { useAuth } from '@/contexts/AuthContext'
import { formatNaira } from '@/lib/formatters'
import { api } from '@/lib/api'

interface SummaryResponse {
  totalSales?: number
  totalRevenue?: number
}

interface InventoryResponse {
  phones?: { totalQuantity?: number; estimatedSalesValue?: number }
  accessories?: { totalQuantity?: number; estimatedSalesValue?: number }
}

export function BranchManagerDashboard() {
  const { user } = useAuth()
  const [summary, setSummary] = useState<SummaryResponse>({})
  const [inventory, setInventory] = useState<InventoryResponse>({})
  const [staffCount, setStaffCount] = useState(0)
  const [branchName, setBranchName] = useState('Branch')

  const selectedBranchName = useMemo(() => {
    if (typeof window === 'undefined') return null
    const stored = localStorage.getItem('selectedBranch')
    if (!stored) return null
    try {
      const parsed = JSON.parse(stored)
      return typeof parsed?.name === 'string' ? parsed.name : null
    } catch {
      return null
    }
  }, [])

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

        if (selectedBranchName) {
          setBranchName(selectedBranchName)
          return
        }

        const own = Array.isArray(branches) ? branches.find((b) => b.id === user?.branchId) : undefined
        setBranchName(own?.name || 'Branch')
      })
      .catch(() => {
        setSummary({})
        setInventory({})
        setStaffCount(0)
        setBranchName(selectedBranchName || 'Branch')
      })
  }, [selectedBranchName, user?.branchId])

  const totalUnits =
    Number(inventory.phones?.totalQuantity ?? 0) + Number(inventory.accessories?.totalQuantity ?? 0)
  const stockValue =
    Number(inventory.phones?.estimatedSalesValue ?? 0) + Number(inventory.accessories?.estimatedSalesValue ?? 0)

  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Branch Dashboard</h1>
        <p className="mt-1 text-muted-foreground">{branchName} - Live overview and metrics</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatsCard
          title="Branch Revenue"
          value={formatNaira(Number(summary.totalRevenue ?? 0))}
          icon={DollarSign}
          color="green"
          subtitle="Recorded sales"
        />
        <StatsCard
          title="Sales Orders"
          value={Number(summary.totalSales ?? 0).toLocaleString('en-NG')}
          icon={ShoppingCart}
          color="blue"
          subtitle="Total transactions"
        />
        <StatsCard
          title="Stock Value"
          value={formatNaira(stockValue)}
          icon={Package}
          color="orange"
          subtitle="Estimated value"
        />
        <StatsCard
          title="Branch Staff"
          value={staffCount.toString()}
          icon={Users}
          color="purple"
          subtitle="Accessible users"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 mb-8">
        <StatsCard
          title="Inventory Units"
          value={totalUnits.toLocaleString('en-NG')}
          icon={Package}
          color="indigo"
          subtitle="Phones + accessories"
        />
        <StatsCard
          title="Average Order"
          value={
            Number(summary.totalSales ?? 0) > 0
              ? formatNaira(Number(summary.totalRevenue ?? 0) / Number(summary.totalSales ?? 1))
              : formatNaira(0)
          }
          icon={ShoppingCart}
          color="cyan"
          subtitle="Per sale"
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
