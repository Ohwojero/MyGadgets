'use client'

import { useAuth } from '@/contexts/AuthContext'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { StatsCard } from '@/components/cards/StatsCard'
import { TrendingUp, TrendingDown, DollarSign, Users, Package, ShoppingCart } from 'lucide-react'
import { SuperAdminDashboard } from '@/components/dashboards/SuperAdminDashboard'
import { BranchManagerDashboard } from '@/components/dashboards/BranchManagerDashboard'
import { SalesStaffDashboard } from '@/components/dashboards/SalesStaffDashboard'
import { TechnicianDashboard } from '@/components/dashboards/TechnicianDashboard'
import { IndividualDashboard } from '@/components/dashboards/IndividualDashboard'
import { OwnerDashboard } from '@/components/dashboards/OwnerDashboard'

function DashboardContent() {
  const { user } = useAuth()

  if (!user) return null

  return (
    <div className="space-y-6 p-8">
      {user.role === 'platform_owner' && <OwnerDashboard />}
      {user.accountType === 'individual' && user.role === 'super_admin' && (
        <IndividualDashboard />
      )}
      {user.accountType === 'organisation' && user.role === 'super_admin' && (
        <SuperAdminDashboard />
      )}
      {user.accountType === 'organisation' && user.role === 'branch_manager' && (
        <BranchManagerDashboard />
      )}
      {user.role === 'sales_staff' && <SalesStaffDashboard />}
      {user.role === 'technician' && <TechnicianDashboard />}
    </div>
  )
}

export default function Dashboard() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  )
}
