'use client'

import { useAuth } from '@/contexts/AuthContext'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { PlatformAnalyticsDashboard } from '@/components/dashboards/PlatformAnalyticsDashboard'
import { redirect } from 'next/navigation'

function AdminContent() {
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated || user?.role !== 'platform_owner') {
    redirect('/dashboard')
  }

  return <PlatformAnalyticsDashboard />
}

export default function AdminPage() {
  return (
    <ProtectedRoute requiredRoles={['platform_owner']}>
      <AdminContent />
    </ProtectedRoute>
  )
}
