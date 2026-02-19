'use client'

import { useEffect, useState } from 'react'
import { Mail, Plus, Edit2, Trash2, Calendar, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { RoleBadge } from '@/components/badges/RoleBadge'
import { StatusBadge } from '@/components/badges/StatusBadge'
import { UserRole } from '@/types'
import { useAuth } from '@/contexts/AuthContext'
import { useInventory } from '@/contexts/InventoryContext'
import { api } from '@/lib/api'

interface StaffItem {
  id: string
  name: string
  email: string
  role: UserRole
  branchId?: string | null
  joinDate: string
  status: 'active' | 'inactive'
}

export function StaffList() {
  const { user } = useAuth()
  const { branches, branchNameById } = useInventory()
  const [isAddStaffModalOpen, setIsAddStaffModalOpen] = useState(false)
  const [staffList, setStaffList] = useState<StaffItem[]>([])
  const [editingStaffId, setEditingStaffId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'sales_staff' as UserRole,
    branchId: '',
    password: '',
    confirmPassword: '',
  })
  const canManageAllRoles = user?.role === 'super_admin'
  const roleOptions: Array<{ value: UserRole; label: string }> = canManageAllRoles
    ? [
        { value: 'sales_staff', label: 'Sales Staff' },
        { value: 'technician', label: 'Technician' },
        { value: 'branch_manager', label: 'Branch Manager' },
      ]
    : [{ value: 'sales_staff', label: 'Sales Staff' }]

  useEffect(() => {
    api
      .get<any[]>('/users')
      .then((data) => {
        const mapped = data.map((item) => ({
          id: item.id,
          name: item.name,
          email: item.email,
          role: item.role,
          branchId: item.branchId ?? null,
          joinDate: new Date(item.createdAt ?? Date.now()).toISOString().slice(0, 10),
          status: (item.isActive ? 'active' : 'inactive') as 'active' | 'inactive',
        }))
        setStaffList(mapped)
      })
      .catch(() => undefined)
  }, [])

  const handleAddStaff = async (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match')
      return
    }
    if (!formData.name.trim() || !formData.email.trim()) {
      alert('Please fill in all required fields')
      return
    }

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      role: formData.role,
      accountType: user?.accountType ?? 'organisation',
      branchId: formData.branchId || undefined,
      password: formData.password,
    }

    const request = editingStaffId
      ? api.patch<any>(`/users/${editingStaffId}`, payload)
      : api.post<any>('/users', payload)

    const saved = await request
    const nextItem: StaffItem = {
      id: saved.id,
      name: saved.name,
      email: saved.email,
      role: saved.role,
      branchId: saved.branchId ?? null,
      joinDate: new Date(saved.createdAt ?? Date.now()).toISOString().slice(0, 10),
      status: (saved.isActive ? 'active' : 'inactive') as 'active' | 'inactive',
    }

    setStaffList((prev) =>
      editingStaffId ? prev.map((staff) => (staff.id === nextItem.id ? nextItem : staff)) : [nextItem, ...prev],
    )

    setFormData({
      name: '',
      email: '',
      role: 'sales_staff',
      branchId: '',
      password: '',
      confirmPassword: '',
    })
    setEditingStaffId(null)
    setIsAddStaffModalOpen(false)
  }

  const handleEditStaff = (staff: StaffItem) => {
    setEditingStaffId(staff.id)
    setFormData({
      name: staff.name,
      email: staff.email,
      role: staff.role,
      branchId: staff.branchId ?? '',
      password: '',
      confirmPassword: '',
    })
    setIsAddStaffModalOpen(true)
  }

  const handleDeleteStaff = (staffId: string) => {
    const confirmed = window.confirm('Delete this staff member?')
    if (!confirmed) return
    api
      .del(`/users/${staffId}`)
      .then(() => setStaffList((prev) => prev.filter((staff) => staff.id !== staffId)))
      .catch(() => undefined)
  }

  return (
    <div className="space-y-6">
      {isAddStaffModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-card rounded-lg max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">
                {editingStaffId ? 'Edit Staff' : 'Add New Staff'}
              </h3>
              <button
                onClick={() => {
                  setIsAddStaffModalOpen(false)
                  setEditingStaffId(null)
                }}
                className="text-muted-foreground hover:text-foreground"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddStaff} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground block mb-1">Name</label>
                <Input
                  placeholder="Staff name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-1">Email</label>
                <Input
                  type="email"
                  placeholder="staff@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-1">Role</label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value as UserRole })}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-white dark:bg-card text-foreground"
                  required
                >
                  {roleOptions.map((role) => (
                    <option key={role.value} value={role.value}>
                      {role.label}
                    </option>
                  ))}
                </select>
              </div>
              {user?.accountType !== 'individual' && (
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1">Branch</label>
                  <select
                    value={formData.branchId}
                    onChange={(e) => setFormData({ ...formData, branchId: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-border bg-white dark:bg-card text-foreground"
                  >
                    <option value="">No Branch</option>
                    {branches.map((branch) => (
                      <option key={branch.id} value={branch.id}>
                        {branch.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <div>
                <label className="text-sm font-medium text-foreground block mb-1">Password</label>
                <Input
                  type="password"
                  placeholder="Enter password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required={!editingStaffId}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-1">Confirm Password</label>
                <Input
                  type="password"
                  placeholder="Confirm password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  required={!editingStaffId}
                />
              </div>

              <div className="flex gap-2 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsAddStaffModalOpen(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                >
                  {editingStaffId ? 'Save Changes' : 'Add Staff'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">All Staff ({staffList.length})</h2>
        <Button onClick={() => setIsAddStaffModalOpen(true)} className="gap-2 bg-blue-600 hover:bg-blue-700">
          <Plus size={18} />
          <span>Add New Staff</span>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {staffList.map((staff) => (
          <div
            key={staff.id}
            className="rounded-lg border border-border bg-white dark:bg-card p-6"
          >
            <div className="mb-4 flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-foreground">{staff.name}</h3>
                <RoleBadge role={staff.role} size="sm" />
              </div>
              <StatusBadge status={staff.status} size="sm" />
            </div>

            <div className="mb-4 space-y-2 border-t border-border pt-4">
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-muted-foreground" />
                <span className="text-sm text-foreground">{staff.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={14} className="text-muted-foreground" />
                <span className="text-sm text-foreground">{staff.joinDate}</span>
              </div>
            </div>

            <div className="border-t border-border pt-4">
              <p className="text-xs font-medium text-muted-foreground mb-2">BRANCH</p>
              <p className="text-sm font-semibold text-foreground mb-4">
                {staff.branchId ? branchNameById[staff.branchId] ?? 'Unknown' : '—'}
              </p>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 gap-2"
                  onClick={() => handleEditStaff(staff)}
                >
                  <Edit2 size={14} />
                  <span>Edit</span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20"
                  onClick={() => handleDeleteStaff(staff.id)}
                >
                  <Trash2 size={14} />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
