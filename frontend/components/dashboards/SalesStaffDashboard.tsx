'use client'

import { useEffect, useMemo, useState } from 'react'
import { StatsCard } from '@/components/cards/StatsCard'
import { DollarSign, ShoppingCart, TrendingUp, Award } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { formatNaira } from '@/lib/formatters'
import { api } from '@/lib/api'

interface SaleItem {
  itemName?: string
  quantity?: number
  totalPrice?: number
  unitPrice?: number
}

interface SaleRecord {
  id: string
  total?: number
  items?: SaleItem[]
}

export function SalesStaffDashboard() {
  const { user } = useAuth()
  const [sales, setSales] = useState<SaleRecord[]>([])

  useEffect(() => {
    if (!user) {
      setSales([])
      return
    }

    api
      .get<SaleRecord[]>('/sales')
      .then((data) => setSales(Array.isArray(data) ? data : []))
      .catch(() => setSales([]))
  }, [user])

  const { totalRevenue, totalItems, totalProfit, averageSale, topProduct } = useMemo(() => {
    const revenue = sales.reduce((sum, sale) => sum + Number(sale.total ?? 0), 0)
    let items = 0
    let profit = 0
    const productTotals: Record<string, number> = {}

    sales.forEach((sale) => {
      ;(sale.items ?? []).forEach((item) => {
        const quantity = Number(item.quantity ?? 0)
        const totalPrice = Number(item.totalPrice ?? 0)
        const unitPrice = Number(item.unitPrice ?? 0)
        const unitCost = unitPrice * 0.75
        items += quantity
        profit += totalPrice - unitCost * quantity
        const name = item.itemName || 'Unknown'
        productTotals[name] = (productTotals[name] || 0) + quantity
      })
    })

    const topProductName =
      Object.entries(productTotals).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A'

    const avgSale = sales.length ? Math.round(revenue / sales.length) : 0

    return {
      totalRevenue: revenue,
      totalItems: items,
      totalProfit: profit,
      averageSale: avgSale,
      topProduct: topProductName,
    }
  }, [sales])

  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Sales Dashboard</h1>
        <p className="mt-1 text-muted-foreground">Your live sales performance</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatsCard
          title="Total Sales"
          value={formatNaira(totalRevenue)}
          icon={DollarSign}
          color="green"
          subtitle="From API records"
        />
        <StatsCard
          title="Items Sold"
          value={String(totalItems)}
          icon={ShoppingCart}
          color="blue"
          subtitle="Total units"
        />
        <StatsCard
          title="Est. Profit"
          value={formatNaira(totalProfit)}
          icon={TrendingUp}
          color="emerald"
          subtitle="Estimated margin"
        />
        <StatsCard
          title="Top Product"
          value={topProduct}
          icon={Award}
          color="indigo"
          subtitle="Most sold"
        />
      </div>

      <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Sales Summary</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg bg-muted/50 p-4">
            <p className="text-sm text-muted-foreground mb-1">Transactions</p>
            <p className="text-2xl font-bold text-foreground">{sales.length}</p>
          </div>
          <div className="rounded-lg bg-muted/50 p-4">
            <p className="text-sm text-muted-foreground mb-1">Average Sale</p>
            <p className="text-2xl font-bold text-foreground">{formatNaira(averageSale)}</p>
          </div>
        </div>
      </div>
    </>
  )
}
