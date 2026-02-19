'use client'

import { useState } from 'react'
import { Eye, Download, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { StatusBadge } from '@/components/badges/StatusBadge'
import { formatNaira } from '@/lib/formatters'
import { useAuth } from '@/contexts/AuthContext'

interface CartItem {
  name: string
  price: number
  quantity: number
  total: number
}

interface SaleRecord {
  id: string
  saleNumber: string
  customer: string
  phone?: string
  items: number
  amount: number
  paymentMethod: 'cash' | 'pos' | 'transfer'
  date: string
  time: string
  staff: string
  branchName?: string
  managerName?: string
  salesStaffName?: string
  status: 'completed' | 'pending' | 'cancelled'
  cartItems?: CartItem[]
  subtotal?: number
  tax?: number
}

interface SalesHistoryProps {
  createdSales?: SaleRecord[]
}

const paymentMethodColors = {
  cash: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300',
  pos: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
  transfer: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300',
}

const paymentMethodLabels = {
  cash: 'Cash',
  pos: 'Card/POS',
  transfer: 'Bank Transfer',
}

const toStatusBadge = (status: SaleRecord['status']) =>
  status === 'cancelled' ? 'rejected' : status

export function SalesHistory({ createdSales = [] }: SalesHistoryProps) {
  const { user } = useAuth()
  const [selectedSale, setSelectedSale] = useState<SaleRecord | null>(null)
  const showBranchColumn = user?.accountType !== 'individual'

  const allSales = [...createdSales]

  const handleDownloadReceipt = (sale: SaleRecord) => {
    const receiptContent = `
INVOICE RECEIPT
=======================================
Sale Number: ${sale.saleNumber}
Date: ${sale.date} ${sale.time}
Customer: ${sale.customer}
Phone: ${sale.phone || 'N/A'}

ITEMS:
${sale.cartItems ? sale.cartItems.map((item) => `${item.name} x${item.quantity} - ${formatNaira(item.total)}`).join('\n') : ''}

SUBTOTAL: ${formatNaira(sale.subtotal || sale.amount)}
TAX (7.5%): ${formatNaira(sale.tax || 0)}
TOTAL: ${formatNaira(sale.amount)}

Payment Method: ${paymentMethodLabels[sale.paymentMethod]}
Staff: ${sale.staff}
Branch: ${sale.branchName || 'N/A'}
Manager: ${sale.managerName || 'N/A'}
Sales Staff: ${sale.salesStaffName || 'N/A'}
Status: ${sale.status}
=======================================
Thank you for your purchase!
    `.trim()

    const element = document.createElement('a')
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(receiptContent))
    element.setAttribute('download', `${sale.saleNumber}_receipt.txt`)
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="rounded-lg border border-border bg-white dark:bg-card overflow-hidden">
      {/* Sale Details Modal */}
      {selectedSale && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-card rounded-lg max-w-lg w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground">{selectedSale.saleNumber}</h2>
                <p className="text-sm text-muted-foreground mt-1">Sale Receipt</p>
              </div>
              <button
                onClick={() => setSelectedSale(null)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-6">
              {/* Customer Info */}
              <div className="rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 p-4">
                <h3 className="text-sm font-semibold text-foreground mb-3">CUSTOMER INFORMATION</h3>
                <div className="space-y-2 text-sm">
                  <p><span className="text-muted-foreground">Name:</span> {selectedSale.customer}</p>
                  <p><span className="text-muted-foreground">Phone:</span> {selectedSale.phone || 'N/A'}</p>
                  <p><span className="text-muted-foreground">Date:</span> {selectedSale.date} {selectedSale.time}</p>
                </div>
              </div>

              {/* Items */}
              <div className="rounded-lg bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 p-4">
                <h3 className="text-sm font-semibold text-foreground mb-3">ITEMS PURCHASED</h3>
                <div className="space-y-2 text-sm">
                  {selectedSale.cartItems && selectedSale.cartItems.length > 0 ? (
                    selectedSale.cartItems.map((item, idx) => (
                      <div key={idx} className="flex justify-between">
                        <span>{item.name} x{item.quantity}</span>
                        <span className="font-medium">{formatNaira(item.total)}</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-muted-foreground">No items details available</p>
                  )}
                </div>
              </div>

              {/* Summary */}
              <div className="rounded-lg bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 p-4 space-y-2 text-sm">
                {selectedSale.subtotal && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal:</span>
                    <span className="font-medium">{formatNaira(selectedSale.subtotal)}</span>
                  </div>
                )}
                {selectedSale.tax && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax (7.5%):</span>
                    <span className="font-medium">{formatNaira(selectedSale.tax)}</span>
                  </div>
                )}
                <div className="border-t border-purple-200 dark:border-purple-700 pt-2 flex justify-between">
                  <span className="font-semibold">Total:</span>
                  <span className="font-bold text-lg">{formatNaira(selectedSale.amount)}</span>
                </div>
              </div>

              {/* Payment Info */}
              <div className="rounded-lg bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800 p-4">
                <h3 className="text-sm font-semibold text-foreground mb-3">PAYMENT DETAILS</h3>
                <div className="space-y-2 text-sm">
                  <p><span className="text-muted-foreground">Method:</span> {paymentMethodLabels[selectedSale.paymentMethod]}</p>
                  <p><span className="text-muted-foreground">Staff:</span> {selectedSale.staff}</p>
                  <p><span className="text-muted-foreground">Branch:</span> {selectedSale.branchName || 'N/A'}</p>
                  <p><span className="text-muted-foreground">Manager:</span> {selectedSale.managerName || 'N/A'}</p>
                  <p><span className="text-muted-foreground">Sales Staff:</span> {selectedSale.salesStaffName || 'N/A'}</p>
                  <p><span className="text-muted-foreground">Status:</span> <StatusBadge status={toStatusBadge(selectedSale.status)} /></p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t border-border">
                <Button
                  variant="outline"
                  onClick={() => setSelectedSale(null)}
                  className="flex-1"
                >
                  Close
                </Button>
                <Button
                  onClick={() => {
                    handleDownloadReceipt(selectedSale)
                    setSelectedSale(null)
                  }}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 gap-2"
                >
                  <Download size={16} />
                  Download Receipt
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Sale #</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Customer</th>
              {showBranchColumn && (
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Branch</th>
              )}
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Manager</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Sales Staff</th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">Items</th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">Amount</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Payment</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Date & Time</th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">Status</th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {allSales.map((sale) => (
              <tr key={sale.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                <td className="px-6 py-4">
                  <p className="font-mono font-semibold text-foreground">{sale.saleNumber}</p>
                </td>
                <td className="px-6 py-4">
                  <p className="font-medium text-foreground">{sale.customer}</p>
                </td>
                {showBranchColumn && (
                  <td className="px-6 py-4">
                    <p className="text-sm text-muted-foreground">{sale.branchName || 'N/A'}</p>
                  </td>
                )}
                <td className="px-6 py-4">
                  <p className="text-sm text-muted-foreground">{sale.managerName || 'N/A'}</p>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm text-muted-foreground">{sale.salesStaffName || 'N/A'}</p>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className="inline-block rounded-lg bg-blue-100 dark:bg-blue-900/30 px-3 py-1 text-sm font-semibold text-blue-700 dark:text-blue-300">
                    {sale.items}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <p className="font-semibold text-foreground">₦{sale.amount.toLocaleString('en-NG')}</p>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                      paymentMethodColors[sale.paymentMethod]
                    }`}
                  >
                    {paymentMethodLabels[sale.paymentMethod]}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm text-foreground">{sale.date}</p>
                  <p className="text-xs text-muted-foreground">{sale.time}</p>
                </td>
                <td className="px-6 py-4 text-center">
                  <StatusBadge status={toStatusBadge(sale.status)} size="sm" />
                </td>
                <td className="px-6 py-4 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedSale(sale)}
                      className="gap-2"
                      title="View Receipt"
                    >
                      <Eye size={16} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDownloadReceipt(sale)}
                      className="gap-2"
                      title="Download Receipt"
                    >
                      <Download size={16} />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
