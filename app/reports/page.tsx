'use client'

import { useState } from 'react'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { StatsCard } from '@/components/cards/StatsCard'
import { SalesOverviewChart } from '@/components/charts/SalesOverviewChart'
import { TrendingUp, DollarSign, Package, Users, BarChart3, PieChart, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'

function ReportsContent() {
  const [selectedReport, setSelectedReport] = useState<string | null>(null)
  const reportCards = [
    {
      title: 'Sales Report',
      icon: TrendingUp,
      color: 'blue' as const,
      description: 'Daily, weekly, and monthly sales metrics',
    },
    {
      title: 'Profit Analysis',
      icon: DollarSign,
      color: 'green' as const,
      description: 'Cost vs selling price comparison',
    },
    {
      title: 'Inventory Report',
      icon: Package,
      color: 'orange' as const,
      description: 'Stock levels and low stock alerts',
    },
    {
      title: 'Staff Performance',
      icon: Users,
      color: 'purple' as const,
      description: 'Individual and team metrics',
    },
    {
      title: 'Branch Comparison',
      icon: BarChart3,
      color: 'indigo' as const,
      description: 'Performance across all branches',
    },
    {
      title: 'Warranty Report',
      icon: PieChart,
      color: 'cyan' as const,
      description: 'Expired and valid warranties',
    },
  ]

  const reportDetails = {
    'Sales Report': 'Daily, weekly, and monthly sales metrics with trends, top products, and customer insights.',
    'Profit Analysis': 'Detailed cost vs selling price comparison across all products and branches.',
    'Inventory Report': 'Current stock levels, low stock alerts, and slow-moving inventory analysis.',
    'Staff Performance': 'Individual and team performance metrics including sales, targets, and ratings.',
    'Branch Comparison': 'Performance metrics comparison across all branches with rankings.',
    'Warranty Report': 'Expired and valid warranties list with customer details.',
  }

  return (
    <div className="space-y-6 p-8">
      {/* Report Details Modal */}
      {selectedReport && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-card rounded-lg max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">{selectedReport}</h2>
              <button
                onClick={() => setSelectedReport(null)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div className="rounded-lg bg-muted/50 p-4">
                <p className="text-sm text-foreground">{reportDetails[selectedReport as keyof typeof reportDetails]}</p>
              </div>

              <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <p className="text-sm font-semibold text-foreground mb-2">Report Generated:</p>
                <p className="text-sm text-muted-foreground">{new Date().toLocaleDateString('en-NG', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              </div>

              <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-4">
                <p className="text-sm font-semibold text-foreground mb-2">Data Range:</p>
                <p className="text-sm text-muted-foreground">Current Quarter (Jan - Mar 2024)</p>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setSelectedReport(null)}
                className="flex-1"
              >
                Close
              </Button>
              <Button className="flex-1 bg-blue-600 hover:bg-blue-700 gap-2">
                <Download size={16} />
                Export PDF
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Reports & Analytics</h1>
        <p className="mt-1 text-muted-foreground">View detailed business analytics and reports</p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatsCard
          title="Total Revenue"
          value="₦25,450,000"
          icon={DollarSign}
          color="green"
          trend={{ value: 22, isPositive: true }}
          subtitle="This quarter"
        />
        <StatsCard
          title="Total Orders"
          value="5,234"
          icon={TrendingUp}
          color="blue"
          trend={{ value: 18, isPositive: true }}
          subtitle="This quarter"
        />
        <StatsCard
          title="Profit Margin"
          value="32.5%"
          icon={BarChart3}
          color="emerald"
          subtitle="Average margin"
        />
        <StatsCard
          title="Items Sold"
          value="3,456"
          icon={Package}
          color="purple"
          subtitle="Units moved"
        />
      </div>

      {/* Reports Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
        {reportCards.map((card, index) => {
          const Icon = card.icon
          return (
            <div
              key={index}
              className="rounded-lg border border-border bg-white dark:bg-card p-6 hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="rounded-lg bg-blue-100 dark:bg-blue-900/30 p-3">
                  <Icon size={24} className="text-blue-600 dark:text-blue-400" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-1">{card.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{card.description}</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedReport(card.title)}
                className="w-full gap-2"
              >
                <Download size={16} />
                View Report
              </Button>
            </div>
          )
        })}
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SalesOverviewChart />
        </div>
        <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
          <h3 className="text-lg font-semibold text-foreground mb-6">Top Selling Products</h3>
          <div className="space-y-4">
            {[
              { name: 'iPhone 15 Pro', sales: 156, revenue: '₦150.5M' },
              { name: 'Samsung S24', sales: 98, revenue: '₦88.2M' },
              { name: 'OnePlus 12', sales: 87, revenue: '₦65.3M' },
              { name: 'Google Pixel 8', sales: 65, revenue: '₦48.5M' },
              { name: 'Accessories Bundle', sales: 234, revenue: '₦28.1M' },
            ].map((product, idx) => (
              <div key={idx} className="flex items-start justify-between pb-3 border-b border-border last:border-0">
                <div>
                  <p className="font-medium text-foreground">{product.name}</p>
                  <p className="text-xs text-muted-foreground">{product.sales} sold</p>
                </div>
                <p className="font-semibold text-green-600">{product.revenue}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ReportsPage() {
  return (
    <ProtectedRoute requiredRoles={['super_admin', 'branch_manager']}>
      <ReportsContent />
    </ProtectedRoute>
  )
}
