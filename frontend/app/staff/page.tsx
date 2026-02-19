'use client'

import { ProtectedRoute } from '@/components/ProtectedRoute'
import { StaffList } from '@/components/staff/StaffList'

function StaffContent() {
  return (
    <div className="space-y-6 p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Staff Management</h1>
        <p className="mt-1 text-muted-foreground">Manage staff members and their roles</p>
      </div>
      <StaffList />
    </div>
  )
}

export default function StaffPage() {
  return (
    <ProtectedRoute requiredRoles={['super_admin', 'branch_manager']}>
      <StaffContent />
    </ProtectedRoute>
  )
}
