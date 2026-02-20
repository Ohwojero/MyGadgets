'use client'

import { useEffect, useState } from 'react'
import { MapPin, Plus, X, Eye, Edit, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { StatusBadge } from '@/components/badges/StatusBadge'
import { api } from '@/lib/api'
import { useRouter } from 'next/navigation'
import { useToast } from '@/hooks/use-toast'

interface BranchItem {
  id: string
  name: string
  city?: string | null
  address?: string | null
  status: 'active' | 'inactive'
}

export function BranchList() {
  const router = useRouter()
  const { toast } = useToast()
  const [branches, setBranches] = useState<BranchItem[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingBranch, setEditingBranch] = useState<BranchItem | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    city: '',
    address: '',
  })

  useEffect(() => {
    fetchBranches()
  }, [])

  const fetchBranches = () => {
    api
      .get<BranchItem[]>('/branches')
      .then((data) => {
        console.log('Fetched branches:', data)
        setBranches(
          data.map((branch) => ({
            ...branch,
            status: 'active',
          })),
        )
      })
      .catch((error) => {
        console.error('Failed to fetch branches:', error)
      })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const payload = {
      name: formData.name.trim(),
      city: formData.city.trim() || undefined,
      address: formData.address.trim() || undefined,
    }
    if (!payload.name) return

    try {
      if (editingBranch) {
        await api.patch(`/branches/${editingBranch.id}`, payload)
        toast({ title: 'Branch updated successfully' })
      } else {
        await api.post<BranchItem>('/branches', payload)
        toast({ title: 'Branch created successfully' })
      }
      fetchBranches()
      setFormData({ name: '', city: '', address: '' })
      setIsModalOpen(false)
      setEditingBranch(null)
    } catch (error) {
      toast({ title: 'Error', description: 'Operation failed', variant: 'destructive' })
    }
  }

  const handleEdit = (branch: BranchItem) => {
    setEditingBranch(branch)
    setFormData({
      name: branch.name,
      city: branch.city || '',
      address: branch.address || '',
    })
    setIsModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this branch? This cannot be undone.')) return
    try {
      await api.del(`/branches/${id}`)
      toast({ title: 'Branch deleted successfully' })
      fetchBranches()
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to delete branch', variant: 'destructive' })
    }
  }

  const openAddModal = () => {
    setEditingBranch(null)
    setFormData({ name: '', city: '', address: '' })
    setIsModalOpen(true)
  }

  return (
    <div className="space-y-6">
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-card rounded-lg max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">{editingBranch ? 'Edit Branch' : 'Add New Branch'}</h3>
              <button
                onClick={() => {
                  setIsModalOpen(false)
                  setEditingBranch(null)
                }}
                className="text-muted-foreground hover:text-foreground"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground block mb-1">Branch Name</label>
                <Input
                  placeholder="e.g., Ikoyi Branch"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-1">City</label>
                <Input
                  placeholder="e.g., Lagos"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-1">Address</label>
                <Input
                  placeholder="Street address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </div>

              <div className="flex gap-2 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsModalOpen(false)
                    setEditingBranch(null)
                  }}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700">
                  {editingBranch ? 'Update Branch' : 'Create Branch'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">All Branches ({branches.length})</h2>
        <Button onClick={openAddModal} className="gap-2 bg-blue-600 hover:bg-blue-700">
          <Plus size={18} />
          <span>Add New Branch</span>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {branches.map((branch) => (
          <div
            key={branch.id}
            className="rounded-lg border border-border bg-white dark:bg-card p-6"
          >
            <div className="mb-4 flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-foreground">{branch.name}</h3>
                <div className="mt-2 flex items-center gap-2 text-muted-foreground">
                  <MapPin size={16} />
                  <span className="text-sm">{branch.city || '—'}</span>
                </div>
              </div>
              <StatusBadge status={branch.status} size="sm" />
            </div>
            <p className="text-sm text-muted-foreground mb-4">{branch.address || 'No address provided'}</p>
            <div className="flex gap-2">
              <Button 
                onClick={() => router.push(`/branches/${branch.id}`)}
                variant="outline" 
                className="flex-1 gap-2"
              >
                <Eye size={16} />
                View
              </Button>
              <Button 
                onClick={() => handleEdit(branch)}
                variant="outline" 
                className="gap-2"
              >
                <Edit size={16} />
              </Button>
              <Button 
                onClick={() => handleDelete(branch.id)}
                variant="outline" 
                className="gap-2 text-red-600 hover:text-red-700"
              >
                <Trash2 size={16} />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
