'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { api } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Users, Package, ShoppingCart, DollarSign, MapPin } from 'lucide-react'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { formatNaira } from '@/lib/formatters'

interface BranchDetails {
  id: string
  name: string
  city?: string
  address?: string
  manager?: {
    id: string
    name: string
    email: string
  }
  stats: {
    totalStaff: number
    totalInventory: number
    totalSales: number
    totalRevenue: number
  }
  staff: Array<{
    id: string
    name: string
    email: string
    role: string
  }>
  recentSales: Array<{
    id: string
    saleNumber: string
    total: number
    createdAt: string
    createdBy: string
  }>
}

function BranchDetailsContent() {
  const params = useParams()
  const router = useRouter()
  const [branch, setBranch] = useState<BranchDetails | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchBranchDetails()
  }, [params.id])

  const fetchBranchDetails = async () => {
    try {
      setLoading(true)
      const branchData = await api.get(`/branches/${params.id}`)
      const allUsers = await api.get('/users')
      const branchStaff = allUsers.filter((user: any) => user.branchId === params.id)
      
      // Fetch inventory and sales for this branch
      const [phones, accessories, sales] = await Promise.all([
        api.get('/inventory/phones'),
        api.get('/inventory/accessories'),
        api.get('/sales'),
      ])

      const branchPhones = phones.filter((p: any) => p.branchId === params.id)
      const branchAccessories = accessories.filter((a: any) => a.branchId === params.id)
      const branchSales = sales.filter((s: any) => s.branchId === params.id)

      const stats = {
        totalStaff: branchStaff.length,
        totalInventory: branchPhones.length + branchAccessories.length,
        totalSales: branchSales.length,
        totalRevenue: branchSales.reduce((sum: number, s: any) => sum + Number(s.total || 0), 0),
      }

      setBranch({
        ...branchData,
        staff: branchStaff,
        stats,
        recentSales: branchSales.slice(0, 10).map((s: any) => ({
          id: s.id,
          saleNumber: s.saleNumber,
          total: Number(s.total),
          createdAt: s.createdAt,
          createdBy: s.managerName || s.salesStaffName || s.createdByUser?.name || 'Unknown',
        })),
      })
    } catch (error) {
      console.error('Failed to fetch branch details:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/10 mb-4">
            <div className="h-8 w-8 rounded-full border-2 border-blue-500/30 border-t-blue-500 animate-spin" />
          </div>
          <p className="text-sm text-muted-foreground">Loading branch details...</p>
        </div>
      </div>
    )
  }

  if (!branch) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Branch not found</p>
      </div>
    )
  }

  return (
    <div className="space-y-6 p-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" onClick={() => router.back()}>
          <ArrowLeft size={18} />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-foreground">{branch.name}</h1>
          <div className="flex items-center gap-2 text-muted-foreground mt-1">
            <MapPin size={16} />
            <span>{branch.city || 'No city'} • {branch.address || 'No address'}</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-950">
              <Users className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Staff</p>
              <p className="text-2xl font-bold text-foreground">{branch.stats.totalStaff}</p>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-green-100 dark:bg-green-950">
              <Package className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Inventory Items</p>
              <p className="text-2xl font-bold text-foreground">{branch.stats.totalInventory}</p>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-purple-100 dark:bg-purple-950">
              <ShoppingCart className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Sales</p>
              <p className="text-2xl font-bold text-foreground">{branch.stats.totalSales}</p>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-orange-100 dark:bg-orange-950">
              <DollarSign className="h-5 w-5 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Revenue</p>
              <p className="text-2xl font-bold text-foreground">{formatNaira(branch.stats.totalRevenue)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Sales */}
      <div className="rounded-lg border border-border bg-white dark:bg-card overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground">Recent Sales</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Sale #</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Created By</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">Amount</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Date</th>
              </tr>
            </thead>
            <tbody>
              {branch.recentSales.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-muted-foreground">
                    No sales recorded yet
                  </td>
                </tr>
              ) : (
                branch.recentSales.map((sale) => (
                  <tr key={sale.id} className="border-b border-border hover:bg-muted/50">
                    <td className="px-6 py-4 font-medium text-foreground">{sale.saleNumber}</td>
                    <td className="px-6 py-4 text-foreground">{sale.createdBy}</td>
                    <td className="px-6 py-4 text-right font-semibold text-foreground">{formatNaira(sale.total)}</td>
                    <td className="px-6 py-4 text-muted-foreground">{new Date(sale.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default function BranchDetailsPage() {
  return (
    <ProtectedRoute requiredRoles={['super_admin']}>
      <BranchDetailsContent />
    </ProtectedRoute>
  )
}
