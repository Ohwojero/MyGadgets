'use client'

import { ProtectedRoute } from '@/components/ProtectedRoute'
import { BranchList } from '@/components/branches/BranchList'

function BranchesContent() {
  return (
    <div className="space-y-6 p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Branch Management</h1>
        <p className="mt-1 text-muted-foreground">Manage all your store branches</p>
      </div>
      <BranchList />
    </div>
  )
}

export default function BranchesPage() {
  return (
    <ProtectedRoute requiredRoles={['super_admin']}>
      <BranchesContent />
    </ProtectedRoute>
  )
}
