'use client'

import { useState } from 'react'
import { MapPin, Users, DollarSign, Phone, Plus, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { StatusBadge } from '@/components/badges/StatusBadge'
import { formatNaira } from '@/lib/formatters'

interface BranchItem {
  id: string
  name: string
  city: string
  address: string
  phone: string
  manager: string
  staff: number
  revenue: string
  status: 'active' | 'inactive'
  color: 'blue' | 'green' | 'orange' | 'purple' | 'indigo' | 'cyan' | 'emerald' | 'red'
}

const mockBranches: BranchItem[] = [
  {
    id: '1',
    name: 'Main Branch',
    city: 'Lagos',
    address: '123 Business Park, Ikoyi',
    phone: '+234 8012345678',
    manager: 'Chioma Okafor',
    staff: 12,
    revenue: '₦4,500,000',
    status: 'active',
    color: 'blue',
  },
  {
    id: '2',
    name: 'West Branch',
    city: 'Lagos',
    address: '456 Commerce Street, Lekki',
    phone: '+234 8012345679',
    manager: 'Tunde Adeyemi',
    staff: 8,
    revenue: '₦2,800,000',
    status: 'active',
    color: 'green',
  },
  {
    id: '3',
    name: 'South Branch',
    city: 'Ibadan',
    address: '789 Tech Plaza, Oyo',
    phone: '+234 8012345680',
    manager: 'Bola Ajayi',
    staff: 10,
    revenue: '₦3,600,000',
    status: 'active',
    color: 'purple',
  },
  {
    id: '4',
    name: 'North Branch',
    city: 'Abuja',
    address: '321 Mall Complex, Wuse II',
    phone: '+234 8012345681',
    manager: 'Zainab Hassan',
    staff: 9,
    revenue: '₦3,150,000',
    status: 'active',
    color: 'orange',
  },
  {
    id: '5',
    name: 'East Branch',
    city: 'Port Harcourt',
    address: '654 Tech Hub, GRA',
    phone: '+234 8012345682',
    manager: 'Emeka Nwosu',
    staff: 11,
    revenue: '₦4,200,000',
    status: 'active',
    color: 'indigo',
  },
]

const colorStyles = {
  blue: 'from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/30 border-blue-200 dark:border-blue-800 text-blue-900 dark:text-blue-100',
  green: 'from-green-50 to-green-100 dark:from-green-950/30 dark:to-green-900/30 border-green-200 dark:border-green-800 text-green-900 dark:text-green-100',
  orange: 'from-orange-50 to-orange-100 dark:from-orange-950/30 dark:to-orange-900/30 border-orange-200 dark:border-orange-800 text-orange-900 dark:text-orange-100',
  purple: 'from-purple-50 to-purple-100 dark:from-purple-950/30 dark:to-purple-900/30 border-purple-200 dark:border-purple-800 text-purple-900 dark:text-purple-100',
  indigo: 'from-indigo-50 to-indigo-100 dark:from-indigo-950/30 dark:to-indigo-900/30 border-indigo-200 dark:border-indigo-800 text-indigo-900 dark:text-indigo-100',
  cyan: 'from-cyan-50 to-cyan-100 dark:from-cyan-950/30 dark:to-cyan-900/30 border-cyan-200 dark:border-cyan-800 text-cyan-900 dark:text-cyan-100',
  emerald: 'from-emerald-50 to-emerald-100 dark:from-emerald-950/30 dark:to-emerald-900/30 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-100',
  red: 'from-red-50 to-red-100 dark:from-red-950/30 dark:to-red-900/30 border-red-200 dark:border-red-800 text-red-900 dark:text-red-100',
}

export function BranchList() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    city: '',
    address: '',
    phone: '',
    manager: '',
    staff: '',
  })

  const handleAddBranch = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Adding branch:', formData)
    setFormData({ name: '', city: '', address: '', phone: '', manager: '', staff: '' })
    setIsModalOpen(false)
  }

  return (
    <div className="space-y-6">
      {/* Modal */}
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
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-1">Address</label>
                <Input
                  placeholder="Street address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-1">Manager Name</label>
                <Input
                  placeholder="Manager name"
                  value={formData.manager}
                  onChange={(e) => setFormData({ ...formData, manager: e.target.value })}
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
                <label className="text-sm font-medium text-foreground block mb-1">Initial Staff Count</label>
                <Input
                  placeholder="0"
                  type="number"
                  value={formData.staff}
                  onChange={(e) => setFormData({ ...formData, staff: e.target.value })}
                  required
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
                <Button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                >
                  Create Branch
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">All Branches ({mockBranches.length})</h2>
        <Button
          onClick={() => setIsModalOpen(true)}
          className="gap-2 bg-blue-600 hover:bg-blue-700"
        >
          <Plus size={18} />
          <span>Add New Branch</span>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {mockBranches.map((branch) => (
          <div
            key={branch.id}
            className={`rounded-lg border bg-gradient-to-br p-6 cursor-pointer transition-all hover:shadow-lg ${colorStyles[branch.color]}`}
          >
            <div className="mb-4 flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-lg font-bold">{branch.name}</h3>
                <div className="mt-2 flex items-center gap-2">
                  <MapPin size={16} />
                  <span className="text-sm">{branch.city}</span>
                </div>
              </div>
              <StatusBadge status={branch.status} size="sm" />
            </div>

            <div className="mb-4 space-y-2 border-t border-white/20 dark:border-black/20 pt-4">
              <p className="text-sm">{branch.address}</p>
              <div className="flex items-center gap-2">
                <Phone size={14} />
                <span className="text-sm">{branch.phone}</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 border-t border-white/20 dark:border-black/20 pt-4">
              <div>
                <p className="text-xs font-medium opacity-75">Manager</p>
                <p className="mt-1 font-semibold text-sm">{branch.manager}</p>
              </div>
              <div>
                <p className="text-xs font-medium opacity-75">Staff</p>
                <p className="mt-1 font-semibold text-sm flex items-center gap-1">
                  <Users size={14} />
                  {branch.staff}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium opacity-75">Revenue</p>
                <p className="mt-1 font-semibold text-sm flex items-center gap-1">
                  <DollarSign size={14} />
                  {branch.revenue}
                </p>
              </div>
            </div>

            <Button
              variant="outline"
              className="mt-4 w-full"
            >
              View Details
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}
