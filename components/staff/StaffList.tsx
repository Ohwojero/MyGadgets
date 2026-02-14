'use client'

import { useState } from 'react'
import { Mail, Phone, Plus, Edit2, Trash2, Calendar, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { RoleBadge } from '@/components/badges/RoleBadge'
import { StatusBadge } from '@/components/badges/StatusBadge'
import { UserRole } from '@/types'

interface StaffItem {
  id: string
  name: string
  email: string
  phone: string
  role: UserRole
  branch: string
  joinDate: string
  status: 'active' | 'inactive'
  color: 'blue' | 'green' | 'orange' | 'purple' | 'indigo' | 'cyan' | 'emerald' | 'red'
}

const mockStaff: StaffItem[] = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@company.com',
    phone: '+91 9876543210',
    role: 'branch_manager',
    branch: 'Main Branch',
    joinDate: '2023-01-15',
    status: 'active',
    color: 'blue',
  },
  {
    id: '2',
    name: 'Priya Singh',
    email: 'priya.singh@company.com',
    phone: '+91 9876543211',
    role: 'branch_manager',
    branch: 'West Branch',
    joinDate: '2023-03-20',
    status: 'active',
    color: 'green',
  },
  {
    id: '3',
    name: 'Amit Patel',
    email: 'amit.patel@company.com',
    phone: '+91 9876543212',
    role: 'sales_staff',
    branch: 'Main Branch',
    joinDate: '2023-06-10',
    status: 'active',
    color: 'purple',
  },
  {
    id: '4',
    name: 'Neha Sharma',
    email: 'neha.sharma@company.com',
    phone: '+91 9876543213',
    role: 'sales_staff',
    branch: 'West Branch',
    joinDate: '2023-07-05',
    status: 'active',
    color: 'orange',
  },
  {
    id: '5',
    name: 'Arjun Desai',
    email: 'arjun.desai@company.com',
    phone: '+91 9876543214',
    role: 'technician',
    branch: 'Main Branch',
    joinDate: '2023-05-12',
    status: 'active',
    color: 'indigo',
  },
  {
    id: '6',
    name: 'Vikram Singh',
    email: 'vikram.singh@company.com',
    phone: '+91 9876543215',
    role: 'sales_staff',
    branch: 'South Branch',
    joinDate: '2023-08-18',
    status: 'active',
    color: 'cyan',
  },
]

const colorStyles = {
  blue: 'from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/30 border-blue-200 dark:border-blue-800',
  green: 'from-green-50 to-green-100 dark:from-green-950/30 dark:to-green-900/30 border-green-200 dark:border-green-800',
  orange: 'from-orange-50 to-orange-100 dark:from-orange-950/30 dark:to-orange-900/30 border-orange-200 dark:border-orange-800',
  purple: 'from-purple-50 to-purple-100 dark:from-purple-950/30 dark:to-purple-900/30 border-purple-200 dark:border-purple-800',
  indigo: 'from-indigo-50 to-indigo-100 dark:from-indigo-950/30 dark:to-indigo-900/30 border-indigo-200 dark:border-indigo-800',
  cyan: 'from-cyan-50 to-cyan-100 dark:from-cyan-950/30 dark:to-cyan-900/30 border-cyan-200 dark:border-cyan-800',
  emerald: 'from-emerald-50 to-emerald-100 dark:from-emerald-950/30 dark:to-emerald-900/30 border-emerald-200 dark:border-emerald-800',
  red: 'from-red-50 to-red-100 dark:from-red-950/30 dark:to-red-900/30 border-red-200 dark:border-red-800',
}

export function StaffList() {
  const [isAddStaffModalOpen, setIsAddStaffModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'sales_staff' as UserRole,
    branch: 'Main Branch',
    password: '',
    confirmPassword: '',
  })

  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match')
      return
    }
    console.log('Adding staff:', formData)
    setFormData({
      name: '',
      email: '',
      phone: '',
      role: 'sales_staff',
      branch: 'Main Branch',
      password: '',
      confirmPassword: '',
    })
    setIsAddStaffModalOpen(false)
  }

  return (
    <div className="space-y-6">
      {/* Add Staff Modal */}
      {isAddStaffModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-card rounded-lg max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Add New Staff</h3>
              <button
                onClick={() => setIsAddStaffModalOpen(false)}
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
                <label className="text-sm font-medium text-foreground block mb-1">Phone</label>
                <Input
                  placeholder="+234 8012345678"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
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
                  <option value="sales_staff">Sales Staff</option>
                  <option value="technician">Technician</option>
                  <option value="branch_manager">Branch Manager</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-1">Password</label>
                <Input
                  type="password"
                  placeholder="Enter password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-1">Confirm Password</label>
                <Input
                  type="password"
                  placeholder="Confirm password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  required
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
                  Add Staff
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">All Staff ({mockStaff.length})</h2>
        <Button onClick={() => setIsAddStaffModalOpen(true)} className="gap-2 bg-blue-600 hover:bg-blue-700">
          <Plus size={18} />
          <span>Add New Staff</span>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {mockStaff.map((staff) => (
          <div
            key={staff.id}
            className={`rounded-lg border bg-gradient-to-br p-6 ${colorStyles[staff.color]}`}
          >
            <div className="mb-4 flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-foreground">{staff.name}</h3>
                <RoleBadge role={staff.role} size="sm" />
              </div>
              <StatusBadge status={staff.status} size="sm" />
            </div>

            <div className="mb-4 space-y-2 border-t border-white/20 dark:border-black/20 pt-4">
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-muted-foreground" />
                <span className="text-sm text-foreground">{staff.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-muted-foreground" />
                <span className="text-sm text-foreground">{staff.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={14} className="text-muted-foreground" />
                <span className="text-sm text-foreground">{staff.joinDate}</span>
              </div>
            </div>

            <div className="border-t border-white/20 dark:border-black/20 pt-4">
              <p className="text-xs font-medium text-muted-foreground mb-2">BRANCH</p>
              <p className="text-sm font-semibold text-foreground mb-4">{staff.branch}</p>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 gap-2"
                >
                  <Edit2 size={14} />
                  <span>Edit</span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20"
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
