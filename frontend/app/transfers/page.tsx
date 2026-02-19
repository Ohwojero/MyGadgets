'use client'

import { useState } from 'react'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { TransfersList } from '@/components/transfers/TransfersList'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

function TransfersContent() {
  const [activeTab, setActiveTab] = useState('requests')

  return (
    <div className="space-y-6 p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Stock Transfers</h1>
        <p className="mt-1 text-muted-foreground">Manage stock transfers between branches</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="requests">Transfer Requests</TabsTrigger>
          <TabsTrigger value="new">New Transfer</TabsTrigger>
        </TabsList>

        <TabsContent value="requests" className="mt-6">
          <TransfersList mode="list" />
        </TabsContent>

        <TabsContent value="new" className="mt-6">
          <TransfersList mode="form" />
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default function TransfersPage() {
  return (
    <ProtectedRoute requiredRoles={['super_admin', 'branch_manager']}>
      <TransfersContent />
    </ProtectedRoute>
  )
}
