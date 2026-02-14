'use client'

import { useState } from 'react'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { SalesForm } from '@/components/sales/SalesForm'
import { SalesHistory } from '@/components/sales/SalesHistory'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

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
  cartItems?: Array<{ name: string; price: number; quantity: number; total: number }>
  subtotal?: number
  tax?: number
}

function SalesContent() {
  const [activeTab, setActiveTab] = useState('create')
  const [createdSales, setCreatedSales] = useState<CreatedSale[]>([])

  const handleSaleCreated = (saleData: CreatedSale) => {
    const updatedSales = [saleData, ...createdSales]
    setCreatedSales(updatedSales)
    setActiveTab('history')
  }

  return (
    <div className="space-y-6 p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Sales Management</h1>
        <p className="mt-1 text-muted-foreground">Create new sales or view sales history</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="create">Create Sale</TabsTrigger>
          <TabsTrigger value="history">Sales History</TabsTrigger>
        </TabsList>

        <TabsContent value="create" className="mt-6">
          <SalesForm onSaleCreated={handleSaleCreated} />
        </TabsContent>

        <TabsContent value="history" className="mt-6">
          <SalesHistory createdSales={createdSales} />
        </TabsContent>
      </Tabs>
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
