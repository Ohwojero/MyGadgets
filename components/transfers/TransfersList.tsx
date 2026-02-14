'use client'

import { useState } from 'react'
import { ArrowRight, Check, X, AlertCircle, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { StatusBadge } from '@/components/badges/StatusBadge'

interface Transfer {
  id: string
  transferNumber: string
  fromBranch: string
  toBranch: string
  items: number
  quantity: number
  requestedBy: string
  requestDate: string
  status: 'pending' | 'approved' | 'rejected'
  reason?: string
}

const mockTransfers: Transfer[] = [
  {
    id: '1',
    transferNumber: 'TRF-001',
    fromBranch: 'Main Branch',
    toBranch: 'West Branch',
    items: 3,
    quantity: 12,
    requestedBy: 'Rajesh Kumar',
    requestDate: '2024-02-11',
    status: 'pending',
  },
  {
    id: '2',
    transferNumber: 'TRF-002',
    fromBranch: 'Main Branch',
    toBranch: 'South Branch',
    items: 2,
    quantity: 8,
    requestedBy: 'Priya Singh',
    requestDate: '2024-02-10',
    status: 'approved',
  },
  {
    id: '3',
    transferNumber: 'TRF-003',
    fromBranch: 'West Branch',
    toBranch: 'North Branch',
    items: 4,
    quantity: 15,
    requestedBy: 'Amit Patel',
    requestDate: '2024-02-09',
    status: 'approved',
  },
  {
    id: '4',
    transferNumber: 'TRF-004',
    fromBranch: 'South Branch',
    toBranch: 'Main Branch',
    items: 1,
    quantity: 5,
    requestedBy: 'Neha Sharma',
    requestDate: '2024-02-08',
    status: 'rejected',
    reason: 'Insufficient stock at source branch',
  },
  {
    id: '5',
    transferNumber: 'TRF-005',
    fromBranch: 'North Branch',
    toBranch: 'East Branch',
    items: 5,
    quantity: 20,
    requestedBy: 'Vikram Singh',
    requestDate: '2024-02-07',
    status: 'pending',
  },
]

const statusIcons = {
  pending: AlertCircle,
  approved: Check,
  rejected: X,
}

const statusCardColors = {
  pending: 'from-orange-50 to-orange-100 dark:from-orange-950/30 dark:to-orange-900/30 border-orange-200 dark:border-orange-800',
  approved: 'from-green-50 to-green-100 dark:from-green-950/30 dark:to-green-900/30 border-green-200 dark:border-green-800',
  rejected: 'from-red-50 to-red-100 dark:from-red-950/30 dark:to-red-900/30 border-red-200 dark:border-red-800',
}

const branches = ['Main Branch', 'West Branch', 'South Branch', 'North Branch', 'East Branch']

export function TransfersList() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    fromBranch: '',
    toBranch: '',
    items: '',
    quantity: '',
  })

  const handleCreateTransfer = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Creating transfer:', formData)
    setFormData({ fromBranch: '', toBranch: '', items: '', quantity: '' })
    setIsModalOpen(false)
  }

  return (
    <div className="space-y-6">
      {/* New Transfer Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-card rounded-lg max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Create New Transfer</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateTransfer} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground block mb-1">From Branch</label>
                <select
                  value={formData.fromBranch}
                  onChange={(e) => setFormData({ ...formData, fromBranch: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-white dark:bg-card text-foreground"
                  required
                >
                  <option value="">Select branch</option>
                  {branches.map((branch) => (
                    <option key={branch} value={branch}>
                      {branch}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-1">To Branch</label>
                <select
                  value={formData.toBranch}
                  onChange={(e) => setFormData({ ...formData, toBranch: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-white dark:bg-card text-foreground"
                  required
                >
                  <option value="">Select branch</option>
                  {branches.filter((b) => b !== formData.fromBranch).map((branch) => (
                    <option key={branch} value={branch}>
                      {branch}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-1">Number of Items</label>
                <Input
                  type="number"
                  min="1"
                  placeholder="e.g., 3"
                  value={formData.items}
                  onChange={(e) => setFormData({ ...formData, items: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-1">Total Quantity</label>
                <Input
                  type="number"
                  min="1"
                  placeholder="e.g., 12"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  required
                />
              </div>

              <div className="flex gap-2 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700">
                  Create Transfer
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">Stock Transfers ({mockTransfers.length})</h2>
        <Button onClick={() => setIsModalOpen(true)} className="gap-2 bg-blue-600 hover:bg-blue-700">
          <Plus size={18} />
          <span>New Transfer</span>
        </Button>
      </div>

      <div className="space-y-4">
      {mockTransfers.map((transfer) => {
        const StatusIcon = statusIcons[transfer.status]

        return (
          <div
            key={transfer.id}
            className={`rounded-lg border bg-gradient-to-r p-6 ${statusCardColors[transfer.status]}`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <p className="font-mono font-semibold text-foreground">{transfer.transferNumber}</p>
                  <StatusBadge status={transfer.status} size="sm" />
                </div>

                <div className="mb-4 flex items-center gap-3">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{transfer.fromBranch}</p>
                    <p className="text-xs text-muted-foreground">From</p>
                  </div>

                  <div className="rounded-lg bg-white/50 dark:bg-black/20 p-2">
                    <ArrowRight size={18} className="text-muted-foreground" />
                  </div>

                  <div className="flex-1 text-right">
                    <p className="text-sm font-medium text-foreground">{transfer.toBranch}</p>
                    <p className="text-xs text-muted-foreground">To</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-muted-foreground">Items</p>
                    <p className="font-semibold text-foreground">{transfer.items}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Quantity</p>
                    <p className="font-semibold text-foreground">{transfer.quantity} units</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Requested By</p>
                    <p className="font-semibold text-foreground">{transfer.requestedBy}</p>
                  </div>
                </div>

                {transfer.reason && (
                  <div className="mt-3 rounded-lg bg-white/30 dark:bg-black/30 p-2">
                    <p className="text-xs font-medium text-foreground">Reason:</p>
                    <p className="text-xs text-muted-foreground">{transfer.reason}</p>
                  </div>
                )}

                <p className="mt-3 text-xs text-muted-foreground">
                  Requested on {transfer.requestDate}
                </p>
              </div>

              {transfer.status === 'pending' && (
                <div className="flex gap-2 ml-4">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-green-200 dark:border-green-800 text-green-700 dark:text-green-300 hover:bg-green-50 dark:hover:bg-green-950/20"
                  >
                    <Check size={16} className="mr-2" />
                    Approve
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/20"
                  >
                    <X size={16} className="mr-2" />
                    Reject
                  </Button>
                </div>
              )}
            </div>
          </div>
        )
      })}
      </div>
      
    </div>
  )
}
