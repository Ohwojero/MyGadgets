'use client'

import { ProtectedRoute } from '@/components/ProtectedRoute'
import { PhoneInventoryList } from '@/components/inventory/PhoneInventoryList'

function InventoryContent() {
  return (
    <div className="space-y-6 p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Phone Inventory</h1>
        <p className="mt-1 text-muted-foreground">Manage phone stock across branches</p>
      </div>
      <PhoneInventoryList />
    </div>
  )
}

export default function InventoryPage() {
  return (
    <ProtectedRoute requiredRoles={['super_admin', 'branch_manager', 'sales_staff']}>
      <InventoryContent />
    </ProtectedRoute>
  )
}
