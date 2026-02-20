'use client'

import { useState, useEffect } from 'react'
import { TransferForm } from './TransferForm'
import { api } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/contexts/AuthContext'
import { CheckCircle, XCircle, Clock } from 'lucide-react'

interface TransfersListProps {
  mode?: 'list' | 'form'
}

export function TransfersList({ mode = 'list' }: TransfersListProps) {
  const { user } = useAuth()
  const [transfers, setTransfers] = useState<any[]>([])
  const [branches, setBranches] = useState<any[]>([])

  const fetchTransfers = () => {
    api.get('/transfers').then(setTransfers).catch(() => setTransfers([]))
  }

  useEffect(() => {
    if (mode === 'list') {
      fetchTransfers()
      api.get('/branches').then(setBranches).catch(() => setBranches([]))
    }
  }, [mode])

  const getBranchName = (branchId: string) => {
    return branches.find(b => b.id === branchId)?.name || 'Unknown'
  }

  const handleApprove = async (transferId: string) => {
    try {
      await api.patch(`/transfers/${transferId}/status`, { status: 'approved' })
      alert('Transfer approved successfully')
      fetchTransfers()
    } catch (error: any) {
      alert(`Failed to approve: ${error.response?.data?.message || error.message}`)
    }
  }

  const handleReject = async (transferId: string) => {
    try {
      await api.patch(`/transfers/${transferId}/status`, { status: 'rejected' })
      alert('Transfer rejected')
      fetchTransfers()
    } catch (error: any) {
      alert(`Failed to reject: ${error.response?.data?.message || error.message}`)
    }
  }

  if (mode === 'form') {
    return <TransferForm onTransferCreated={fetchTransfers} />
  }

  return (
    <div className="rounded-lg border border-border bg-white dark:bg-card overflow-hidden">
      <div className="px-6 py-4 border-b border-border">
        <h3 className="text-lg font-semibold text-foreground">Transfer Requests</h3>
      </div>
      {transfers.length === 0 ? (
        <div className="p-6 text-center text-muted-foreground">No transfer requests</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-6 py-3 text-left text-sm font-semibold">From</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">To</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Items</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Date</th>
                <th className="px-6 py-3 text-center text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {transfers.map(t => (
                <tr key={t.id} className="border-b border-border hover:bg-muted/50">
                  <td className="px-6 py-4">{getBranchName(t.fromBranchId)}</td>
                  <td className="px-6 py-4">{getBranchName(t.toBranchId)}</td>
                  <td className="px-6 py-4">{t.items?.length || 0} items</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                      t.status === 'approved' ? 'bg-green-100 text-green-700' :
                      t.status === 'rejected' ? 'bg-red-100 text-red-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {t.status === 'approved' && <CheckCircle size={14} />}
                      {t.status === 'rejected' && <XCircle size={14} />}
                      {t.status === 'pending' && <Clock size={14} />}
                      {t.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    {new Date(t.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    {t.status === 'pending' && t.toBranchId === user?.branchId && (
                      <div className="flex gap-2 justify-center">
                        <Button
                          size="sm"
                          onClick={() => handleApprove(t.id)}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleReject(t.id)}
                          className="border-red-600 text-red-600 hover:bg-red-50"
                        >
                          Reject
                        </Button>
                      </div>
                    )}
                    {t.status !== 'pending' && (
                      <span className="text-sm text-muted-foreground text-center block">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
