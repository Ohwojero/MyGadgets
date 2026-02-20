'use client'

import { useEffect, useMemo, useState } from 'react'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { SalesForm } from '@/components/sales/SalesForm'
import { SalesHistory } from '@/components/sales/SalesHistory'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/contexts/AuthContext'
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
  cartItems?: Array<{
    name: string
    price: number
    costPrice?: number
    quantity: number
    total: number
    phoneId?: string
    accessoryId?: string
  }>
  subtotal?: number
  tax?: number
}

function SalesContent() {
  const { user } = useAuth()
  const { branchNameById } = useInventory()
  const [activeTab, setActiveTab] = useState('create')
  const [createdSales, setCreatedSales] = useState<CreatedSale[]>([])

  const activeBranchName = useMemo(() => {
    if (!user) return null

    const stored = localStorage.getItem('selectedBranch')
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        if (typeof parsed?.name === 'string') return parsed.name
      } catch {
        // fall through to branch id mapping
      }
    }

    if (user.branchId) return branchNameById[user.branchId] ?? null

    return null
  }, [branchNameById, user])

  const fetchSales = async () => {
    if (!user) {
      setCreatedSales([])
      return
    }
    const data = await api.get<any[]>('/sales')
    console.log('Sales API response:', data)
    console.log('First sale:', data[0])
    const mapped = data.map((sale) => {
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
        staff: sale.createdByUser?.name ?? user.name ?? 'Staff',
        branchName: sale.branchId ? branchNameById[sale.branchId] ?? 'Own Store' : 'Own Store',
        managerName: sale.managerName || null,
        salesStaffName: sale.salesStaffName || null,
        status: sale.status ?? 'completed',
        cartItems: sale.items?.map((item: any) => ({
          name: item.itemName,
          price: Number(item.unitPrice),
          quantity: item.quantity,
          total: Number(item.totalPrice),
          phoneId: item.phoneId,
          accessoryId: item.accessoryId,
        })),
        subtotal: Number(sale.subtotal ?? 0),
        tax: Number(sale.tax ?? 0),
      }
    })
    console.log('Mapped sales:', mapped[0])
    setCreatedSales(mapped)
  }

  useEffect(() => {
    fetchSales().catch(() => undefined)
  }, [branchNameById, user])

  const visibleSales = useMemo(() => {
    if (!user) return createdSales
    if (user.role === 'super_admin' || user.role === 'platform_owner' || user.role === 'branch_manager') {
      return createdSales
    }
    if (user.role === 'sales_staff') {
      const staffName = user.name?.trim()
      if (!staffName) return []
      return createdSales.filter((sale) =>
        sale.salesStaffName
          ? sale.salesStaffName === staffName
          : sale.staff === staffName
      )
    }
    return createdSales
  }, [createdSales, user])

  const handleSaleCreated = (saleData: CreatedSale) => {
    setCreatedSales((prev) => [saleData, ...prev])
    setActiveTab('history')
  }

  return (
    <div className="space-y-6 p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Sales Management</h1>
        <p className="mt-1 text-muted-foreground">Create new sales or view sales history</p>
      </div>

      <div className="flex gap-3">
        <Button
          variant={activeTab === 'create' ? 'default' : 'outline'}
          onClick={() => setActiveTab('create')}
          className={activeTab === 'create' ? 'bg-blue-600 hover:bg-blue-700' : ''}
        >
          Create Sale
        </Button>
        <Button
          variant={activeTab === 'history' ? 'default' : 'outline'}
          onClick={() => setActiveTab('history')}
          className={activeTab === 'history' ? 'bg-blue-600 hover:bg-blue-700' : ''}
        >
          View Sales
        </Button>
        {user?.role !== 'sales_staff' && (
          <Button variant="outline" onClick={() => window.location.assign('/reports')}>
            View Report
          </Button>
        )}
      </div>

      <div className="mt-6">
        {activeTab === 'create' && (
          <SalesForm onSaleCreated={handleSaleCreated} />
        )}

        {activeTab === 'history' && (
          <SalesHistory createdSales={visibleSales} />
        )}
      </div>
    </div>
  )
}

export default function SalesPage() {
  return (
    <ProtectedRoute requiredRoles={['super_admin', 'branch_manager', 'sales_staff']}>
      <SalesContent />
    </ProtectedRoute>
  )
}
