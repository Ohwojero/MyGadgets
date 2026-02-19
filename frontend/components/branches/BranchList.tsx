'use client'

import { useEffect, useState } from 'react'
import { MapPin, Plus, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { StatusBadge } from '@/components/badges/StatusBadge'
import { api } from '@/lib/api'

interface BranchItem {
  id: string
  name: string
  city?: string | null
  address?: string | null
  status: 'active' | 'inactive'
}

export function BranchList() {
  const [branches, setBranches] = useState<BranchItem[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    city: '',
    address: '',
  })

  useEffect(() => {
    api
      .get<BranchItem[]>('/branches')
      .then((data) => {
        setBranches(
          data.map((branch) => ({
            ...branch,
            status: 'active',
          })),
        )
      })
      .catch(() => undefined)
  }, [])

  const handleAddBranch = async (e: React.FormEvent) => {
    e.preventDefault()

    const payload = {
      name: formData.name.trim(),
      city: formData.city.trim() || undefined,
      address: formData.address.trim() || undefined,
    }
    if (!payload.name) return

    const created = await api.post<BranchItem>('/branches', payload)
    setBranches((prev) => [
      { ...created, status: 'active' },
      ...prev,
    ])
    setFormData({ name: '', city: '', address: '' })
    setIsModalOpen(false)
  }

  return (
    <div className="space-y-6">
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-card rounded-lg max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Add New Branch</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddBranch} className="space-y-4">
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
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700">
                  Create Branch
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">All Branches ({branches.length})</h2>
        <Button onClick={() => setIsModalOpen(true)} className="gap-2 bg-blue-600 hover:bg-blue-700">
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
            <p className="text-sm text-muted-foreground">{branch.address || 'No address provided'}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
