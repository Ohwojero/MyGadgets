'use client'

import { ProtectedRoute } from '@/components/ProtectedRoute'
import { AccessoryInventoryList } from '@/components/inventory/AccessoryInventoryList'

export default function AccessoriesInventoryPage() {
  return (
    <div className="p-0">
      <ProtectedRoute requiredRoles={['super_admin', 'branch_manager', 'sales_staff']}>
        <AccessoryInventoryList />
      </ProtectedRoute>
    </div>
  )
}
