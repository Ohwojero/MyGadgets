'use client'

import { useEffect, useMemo, useState } from 'react'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { StatsCard } from '@/components/cards/StatsCard'
import { SalesOverviewChart } from '@/components/charts/SalesOverviewChart'
import { TrendingUp, DollarSign, Package, Users, BarChart3, Wallet, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { formatNaira } from '@/lib/formatters'
import { useInventory } from '@/contexts/InventoryContext'
import { api } from '@/lib/api'

interface CreatedSale {
  id: string
  saleNumber: string
  customer: string
  phone: string
  items: number
  amount: number
  paymentMethod: 'cash' | 'pos' | 'transfer'
  date: string
  time: string
  staff: string
  status: 'completed' | 'pending' | 'cancelled'
  branchName?: string
  managerName?: string
  salesStaffName?: string
  itemsDetailed?: Array<{ itemName: string; quantity: number; totalPrice: number }>
}

const csvEscape = (value: string | number) => {
  const text = String(value ?? '')
  if (text.includes(',') || text.includes('"') || text.includes('\n')) {
    return `"${text.replace(/"/g, '""')}"`
  }
  return text
}

const getExcelColumnLetter = (index: number) => {
  let current = index
  let letter = ''
  while (current > 0) {
    const mod = (current - 1) % 26
    letter = String.fromCharCode(65 + mod) + letter
    current = Math.floor((current - 1) / 26)
  }
  return letter
}

function ReportsContent() {
  const { user } = useAuth()
  const { branchNameById } = useInventory()
  const [selectedReport, setSelectedReport] = useState<string | null>(null)
  const [createdSales, setCreatedSales] = useState<CreatedSale[]>([])
  const [topProducts, setTopProducts] = useState<Array<{ name: string; sales: number; revenue: number }>>([])
  const [createdExpenses, setCreatedExpenses] = useState<Array<{
    id: string
    branch: string
    category: string
    amount: number
    description: string
    date: string
    paymentMethod: string
  }>>([])
  const [summary, setSummary] = useState<{
    totalSales: number
    totalRevenue: number
    totalExpenses: number
    totalExpenseEntries: number
  } | null>(null)

  useEffect(() => {
    if (!user) {
      setCreatedSales([])
      setCreatedExpenses([])
      setSummary(null)
      return
    }

    api.get<any>('/reports/summary').then((data) => {
      setSummary({
        totalSales: data.totalSales ?? 0,
        totalRevenue: data.totalRevenue ?? 0,
        totalExpenses: data.totalExpenses ?? 0,
        totalExpenseEntries: data.totalExpenseEntries ?? 0,
      })
    }).catch(() => undefined)

    api.get<any>('/reports/sales').then((result) => {
      const rows = Array.isArray(result?.data) ? result.data : []
      const mapped = rows.map((sale: any) => {
        const createdAt = new Date(sale.createdAt ?? Date.now())
        return {
          id: sale.id,
          saleNumber: sale.saleNumber,
          customer: sale.customerName ?? 'Walk-in',
          phone: sale.customerPhone ?? '',
          items: sale.items?.length ?? 0,
          amount: Number(sale.total ?? 0),
          paymentMethod: sale.paymentMethod,
          date: createdAt.toISOString().split('T')[0],
          time: createdAt.toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' }),
          staff: user.name ?? 'Staff',
          status: sale.status ?? 'completed',
          branchName: sale.branchId ? branchNameById[sale.branchId] ?? 'Own Store' : 'Own Store',
          itemsDetailed: (sale.items ?? []).map((item: any) => ({
            itemName: item.itemName,
            quantity: Number(item.quantity ?? 0),
            totalPrice: Number(item.totalPrice ?? 0),
          })),
        }
      })
      setCreatedSales(mapped)

      const totals = new Map<string, { sales: number; revenue: number }>()
      rows.forEach((sale: any) => {
        ;(sale.items ?? []).forEach((item: any) => {
          const name = item.itemName ?? 'Unknown'
          const prev = totals.get(name) ?? { sales: 0, revenue: 0 }
          totals.set(name, {
            sales: prev.sales + Number(item.quantity ?? 0),
            revenue: prev.revenue + Number(item.totalPrice ?? 0),
          })
        })
      })

      const sorted = Array.from(totals.entries())
        .map(([name, data]) => ({ name, sales: data.sales, revenue: data.revenue }))
        .sort((a, b) => b.revenue - a.revenue)
        .slice(0, 5)
      setTopProducts(sorted)
    }).catch(() => undefined)

    api.get<any>('/reports/expenses').then((result) => {
      const rows = Array.isArray(result?.data) ? result.data : []
      const mapped = rows.map((expense: any) => ({
        id: expense.id,
        branch: expense.branchId ? branchNameById[expense.branchId] ?? 'Own Store' : 'Own Store',
        category: expense.category,
        amount: Number(expense.amount),
        description: expense.description,
        date: expense.date,
        paymentMethod: expense.paymentMethod,
      }))
      setCreatedExpenses(mapped)
    }).catch(() => undefined)
  }, [branchNameById, user])

  const visibleSales = createdSales
  const visibleExpenses = createdExpenses

  const totalRevenue = summary?.totalRevenue ?? visibleSales.reduce((sum, sale) => sum + (sale.amount || 0), 0)
  const totalOrders = summary?.totalSales ?? visibleSales.length
  const totalItemsSold = useMemo(
    () => visibleSales.reduce((sum, sale) => sum + (sale.items || 0), 0),
    [visibleSales]
  )
  const totalExpensesAmount = summary?.totalExpenses ?? visibleExpenses.reduce((sum, expense) => sum + (expense.amount || 0), 0)
  const profitMargin = totalRevenue > 0
    ? (((totalRevenue - totalExpensesAmount) / totalRevenue) * 100).toFixed(1)
    : '0.0'

  const reportCards = [
    {
      title: 'Sales Report',
      icon: TrendingUp,
      color: 'blue' as const,
      description: 'Sales transactions, payment methods, and revenue totals',
    },
    {
      title: 'Expense Report',
      icon: Wallet,
      color: 'red' as const,
      description: 'Category, payment methods, and expense totals',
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
  ].filter((card) => !(user?.accountType === 'individual' && card.title === 'Branch Comparison'))

  const reportDetails = {
    'Sales Report': 'Transaction-level sales report showing sale number, customer, payment method, and total amount.',
    'Expense Report': 'Expense report showing category, payment method, amount, and date.',
    'Profit Analysis': 'Detailed cost vs selling price comparison across all products and branches.',
    'Inventory Report': 'Current stock levels, low stock alerts, and slow-moving inventory analysis.',
    'Staff Performance': 'Individual and team performance metrics including sales, targets, and ratings.',
    'Branch Comparison': 'Performance metrics comparison across all branches with rankings.',
  }

  const downloadBlob = (content: string, fileName: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType })
    const url = URL.createObjectURL(blob)
    const element = document.createElement('a')
    element.href = url
    element.download = fileName
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
    URL.revokeObjectURL(url)
  }

  const exportSalesCsv = () => {
    const includeBranch = user?.accountType !== 'individual'
    const headers = [
      'Sale Number',
      'Customer',
      ...(includeBranch ? ['Branch'] : []),
      'Items',
      'Amount',
      'Payment Method',
      'Date',
      'Time',
      'Staff',
      'Status',
    ]
    const rows = visibleSales.map((sale) => [
      sale.saleNumber,
      sale.customer,
      ...(includeBranch ? [sale.branchName || 'N/A'] : []),
      sale.items,
      sale.amount,
      sale.paymentMethod,
      sale.date,
      sale.time,
      sale.staff,
      sale.status,
    ])
    const amountColumnIndex = includeBranch ? 5 : 4
    const amountColumnLetter = getExcelColumnLetter(amountColumnIndex)
    const totalFormula = rows.length > 0
      ? `=SUM(${amountColumnLetter}2:${amountColumnLetter}${rows.length + 1})`
      : '0'
    const totalRow = new Array(headers.length).fill('')
    totalRow[0] = 'TOTAL'
    totalRow[amountColumnIndex - 1] = totalFormula
    const csv = [headers, ...rows, totalRow].map((row) => row.map(csvEscape).join(',')).join('\n')
    downloadBlob(csv, `sales-report-${new Date().toISOString().slice(0, 10)}.csv`, 'text/csv;charset=utf-8;')
  }

  const exportExpenseCsv = () => {
    const includeBranch = user?.accountType !== 'individual'
    const headers = [
      'Category',
      ...(includeBranch ? ['Branch'] : []),
      'Description',
      'Payment Method',
      'Date',
      'Amount',
    ]
    const rows = visibleExpenses.map((expense) => [
      expense.category,
      ...(includeBranch ? [expense.branch] : []),
      expense.description,
      expense.paymentMethod,
      expense.date,
      expense.amount,
    ])
    const amountColumnIndex = includeBranch ? 6 : 5
    const amountColumnLetter = getExcelColumnLetter(amountColumnIndex)
    const totalFormula = rows.length > 0
      ? `=SUM(${amountColumnLetter}2:${amountColumnLetter}${rows.length + 1})`
      : '0'
    const totalRow = new Array(headers.length).fill('')
    totalRow[0] = 'TOTAL'
    totalRow[amountColumnIndex - 1] = totalFormula
    const csv = [headers, ...rows, totalRow].map((row) => row.map(csvEscape).join(',')).join('\n')
    downloadBlob(csv, `expense-report-${new Date().toISOString().slice(0, 10)}.csv`, 'text/csv;charset=utf-8;')
  }

  const getSalesPdfHtml = () => {
    const includeBranch = user?.accountType !== 'individual'
    const rows = visibleSales.map((sale) => `
      <tr>
        <td>${sale.saleNumber}</td>
        <td>${sale.customer}</td>
        ${includeBranch ? `<td>${sale.branchName || 'N/A'}</td>` : ''}
        <td>${sale.items}</td>
        <td>${formatNaira(sale.amount)}</td>
        <td>${sale.paymentMethod}</td>
        <td>${sale.date} ${sale.time}</td>
        <td>${sale.staff}</td>
        <td>${sale.status}</td>
      </tr>
    `).join('')
    return `
      <html>
        <head>
          <title>Sales Report</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 24px; color: #111827; }
            h1 { margin: 0 0 8px; }
            p { margin: 4px 0 16px; color: #4b5563; }
            table { width: 100%; border-collapse: collapse; margin-top: 16px; }
            th, td { border: 1px solid #d1d5db; padding: 8px; font-size: 12px; text-align: left; }
            th { background: #f3f4f6; }
          </style>
        </head>
        <body>
          <h1>Sales Report</h1>
          <p>Generated: ${new Date().toLocaleString()}</p>
          <p>Total Revenue: ${formatNaira(totalRevenue)} | Total Orders: ${totalOrders}</p>
          <table>
            <thead>
              <tr>
                <th>Sale #</th>
                <th>Customer</th>
                ${includeBranch ? '<th>Branch</th>' : ''}
                <th>Items</th>
                <th>Amount</th>
                <th>Payment</th>
                <th>Date/Time</th>
                <th>Staff</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>${rows || '<tr><td colspan="9">No sales data available</td></tr>'}</tbody>
          </table>
        </body>
      </html>
    `
  }

  const getExpensesPdfHtml = () => {
    const includeBranch = user?.accountType !== 'individual'
    const rows = visibleExpenses.map((expense) => `
      <tr>
        <td>${expense.category}</td>
        ${includeBranch ? `<td>${expense.branch}</td>` : ''}
        <td>${expense.description}</td>
        <td>${expense.paymentMethod}</td>
        <td>${expense.date}</td>
        <td>${formatNaira(expense.amount)}</td>
      </tr>
    `).join('')
    return `
      <html>
        <head>
          <title>Expense Report</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 24px; color: #111827; }
            h1 { margin: 0 0 8px; }
            p { margin: 4px 0 16px; color: #4b5563; }
            table { width: 100%; border-collapse: collapse; margin-top: 16px; }
            th, td { border: 1px solid #d1d5db; padding: 8px; font-size: 12px; text-align: left; }
            th { background: #f3f4f6; }
          </style>
        </head>
        <body>
          <h1>Expense Report</h1>
          <p>Generated: ${new Date().toLocaleString()}</p>
          <p>Total Expenses: ${formatNaira(totalExpensesAmount)} | Records: ${visibleExpenses.length}</p>
          <table>
            <thead>
              <tr>
                <th>Category</th>
                ${includeBranch ? '<th>Branch</th>' : ''}
                <th>Description</th>
                <th>Payment</th>
                <th>Date</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>${rows || '<tr><td colspan="6">No expense data available</td></tr>'}</tbody>
          </table>
        </body>
      </html>
    `
  }

  const openPrintDialog = (html: string) => {
    const printWindow = window.open('', '_blank', 'noopener,noreferrer,width=1024,height=768')
    if (!printWindow) return
    printWindow.document.open()
    printWindow.document.write(html)
    printWindow.document.close()
    printWindow.focus()
    setTimeout(() => printWindow.print(), 250)
  }

  const handleExportPdf = () => {
    if (!selectedReport) return
    if (selectedReport === 'Sales Report') {
      openPrintDialog(getSalesPdfHtml())
      return
    }
    if (selectedReport === 'Expense Report') {
      openPrintDialog(getExpensesPdfHtml())
      return
    }
  }

  const handleExportExcel = () => {
    if (!selectedReport) return
    if (selectedReport === 'Sales Report') {
      exportSalesCsv()
      return
    }
    if (selectedReport === 'Expense Report') {
      exportExpenseCsv()
      return
    }
  }

  const isStructuredReport = selectedReport === 'Sales Report' || selectedReport === 'Expense Report'

  return (
    <div className="space-y-6 p-8">
      {selectedReport && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-card rounded-lg max-w-xl w-full p-6">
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
                <p className="text-sm text-muted-foreground">
                  {new Date().toLocaleDateString('en-NG', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>

              <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-4">
                <p className="text-sm font-semibold text-foreground mb-2">Data Range:</p>
                <p className="text-sm text-muted-foreground">All available records in your current account scope</p>
              </div>

              {selectedReport === 'Sales Report' && (
                <div className="rounded-lg border border-border p-4">
                  <p className="text-sm font-semibold text-foreground mb-2">Sales Summary</p>
                  <p className="text-sm text-muted-foreground">Orders: {totalOrders}</p>
                  <p className="text-sm text-muted-foreground">Revenue: {formatNaira(totalRevenue)}</p>
                </div>
              )}

              {selectedReport === 'Expense Report' && (
                <div className="rounded-lg border border-border p-4">
                  <p className="text-sm font-semibold text-foreground mb-2">Expense Summary</p>
                  <p className="text-sm text-muted-foreground">Records: {visibleExpenses.length}</p>
                  <p className="text-sm text-muted-foreground">Total: {formatNaira(totalExpensesAmount)}</p>
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setSelectedReport(null)}
                className="flex-1"
              >
                Close
              </Button>
              <Button
                onClick={handleExportPdf}
                disabled={!isStructuredReport}
                className="flex-1 bg-blue-600 hover:bg-blue-700 gap-2"
              >
                <Download size={16} />
                Export PDF
              </Button>
              <Button
                onClick={handleExportExcel}
                disabled={!isStructuredReport}
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 gap-2"
              >
                <Download size={16} />
                Export Excel
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Reports & Analytics</h1>
        <p className="mt-1 text-muted-foreground">View detailed business analytics and reports</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatsCard
          title="Total Revenue"
          value={formatNaira(totalRevenue)}
          icon={DollarSign}
          color="green"
          subtitle="From sales records"
        />
        <StatsCard
          title="Total Orders"
          value={totalOrders.toLocaleString('en-NG')}
          icon={TrendingUp}
          color="blue"
          subtitle="Sales count"
        />
        <StatsCard
          title="Profit Margin"
          value={`${profitMargin}%`}
          icon={BarChart3}
          color="emerald"
          subtitle="Revenue vs expenses"
        />
        <StatsCard
          title="Items Sold"
          value={totalItemsSold.toLocaleString('en-NG')}
          icon={Package}
          color="purple"
          subtitle="Total units"
        />
      </div>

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

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SalesOverviewChart />
        </div>
        <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
          <h3 className="text-lg font-semibold text-foreground mb-6">Top Selling Products</h3>
          <div className="space-y-4">
            {topProducts.length === 0 ? (
              <p className="text-sm text-muted-foreground">No sales data available.</p>
            ) : (
              topProducts.map((product) => (
                <div key={product.name} className="flex items-start justify-between pb-3 border-b border-border last:border-0">
                  <div>
                    <p className="font-medium text-foreground">{product.name}</p>
                    <p className="text-xs text-muted-foreground">{product.sales} sold</p>
                  </div>
                  <p className="font-semibold text-green-600">{formatNaira(product.revenue)}</p>
                </div>
              ))
            )}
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
