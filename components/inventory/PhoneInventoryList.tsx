'use client'

import { useEffect, useState } from 'react'
import { Smartphone, Plus, TrendingUp, AlertTriangle, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { StatusBadge } from '@/components/badges/StatusBadge'
import { useInventory, InventoryPhone } from '@/contexts/InventoryContext'
import { useAuth } from '@/contexts/AuthContext'

const getStockLevel = (quantity: number): 'low' | 'medium' | 'high' => {
  if (quantity <= 3) return 'low'
  if (quantity <= 10) return 'medium'
  return 'high'
}

const conditionColors = {
  new: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300',
  refurbished: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
  used: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300',
}

const stockColors = {
  low: 'from-red-50 to-red-100 dark:from-red-950/30 dark:to-red-900/30 border-red-200 dark:border-red-800',
  medium: 'from-yellow-50 to-yellow-100 dark:from-yellow-950/30 dark:to-yellow-900/30 border-yellow-200 dark:border-yellow-800',
  high: 'from-green-50 to-green-100 dark:from-green-950/30 dark:to-green-900/30 border-green-200 dark:border-green-800',
}

const BRANCH_NAME_BY_ID: Record<string, string> = {
  'branch-1': 'Main Branch',
  'branch-2': 'West Branch',
  'branch-3': 'South Branch',
  'branch-4': 'North Branch',
  'branch-5': 'East Branch',
}

interface NewPhoneFormData {
  name: string
  brand: string
  model: string
  location: string
  color: string
  imei: string
  condition: 'new' | 'refurbished' | 'used'
  warranty: 'valid' | 'expired' | 'none'
  costPrice: string
  sellingPrice: string
  quantity: string
}

const initialFormData: NewPhoneFormData = {
  name: '',
  brand: '',
  model: '',
  location: 'Own Store',
  color: '',
  imei: '',
  condition: 'new',
  warranty: 'valid',
  costPrice: '',
  sellingPrice: '',
  quantity: '',
}

export function PhoneInventoryList() {
  const { user } = useAuth()
  const { phones, addPhone } = useInventory()
  const [isAddPhoneModalOpen, setIsAddPhoneModalOpen] = useState(false)
  const [formData, setFormData] = useState<NewPhoneFormData>(initialFormData)
  const [activeBranchName, setActiveBranchName] = useState<string | null>(null)
  const isOrganisationSuperAdmin = user?.accountType === 'organisation' && user?.role === 'super_admin'
  const isOrganisationBranchUser =
    user?.accountType === 'organisation' &&
    (user?.role === 'branch_manager' || user?.role === 'sales_staff')
  const inferredBranchName = activeBranchName || (user?.branchId ? BRANCH_NAME_BY_ID[user.branchId] : null)
  const defaultLocation = isOrganisationBranchUser ? inferredBranchName || 'Own Store' : 'Own Store'
  const locationOptions = isOrganisationSuperAdmin
    ? ['Own Store', 'Main Branch', 'West Branch', 'South Branch', 'North Branch', 'East Branch']
    : [defaultLocation]

  useEffect(() => {
    if (!user || user.accountType !== 'organisation') {
      setActiveBranchName(null)
      return
    }

    const stored = localStorage.getItem('selectedBranch')
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        if (typeof parsed?.name === 'string') {
          setActiveBranchName(parsed.name)
          return
        }
      } catch {
        // Use fallback below.
      }
    }

    if (user.branchId && BRANCH_NAME_BY_ID[user.branchId]) {
      setActiveBranchName(BRANCH_NAME_BY_ID[user.branchId])
      return
    }

    setActiveBranchName(null)
  }, [user])

  const lowStockPhones = phones.filter((p) => p.stock === 'low').length

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const costPrice = parseFloat(formData.costPrice)
    const sellingPrice = parseFloat(formData.sellingPrice)
    const quantity = parseInt(formData.quantity)

    const newPhone: InventoryPhone = {
      id: Date.now().toString(),
      name: formData.name,
      brand: formData.brand,
      model: formData.model,
      location: formData.location,
      color: formData.color,
      imei: formData.imei,
      condition: formData.condition as 'new' | 'refurbished' | 'used',
      warranty: formData.warranty as 'valid' | 'expired' | 'none',
      costPrice,
      sellingPrice,
      quantity,
      stock: getStockLevel(quantity),
    }

    addPhone(newPhone)
    setFormData({ ...initialFormData, location: defaultLocation })
    setIsAddPhoneModalOpen(false)
  }

  const openModal = () => {
    setFormData({ ...initialFormData, location: defaultLocation })
    setIsAddPhoneModalOpen(true)
  }
  const closeModal = () => {
    setIsAddPhoneModalOpen(false)
    setFormData({ ...initialFormData, location: defaultLocation })
  }

  return (
    <div className="space-y-6">
      {/* Add Phone Modal */}
      {isAddPhoneModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-card rounded-lg max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-foreground">Add New Phone</h3>
              <button
                onClick={closeModal}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1">Phone Name *</label>
                  <Input
                    name="name"
                    placeholder="e.g., iPhone 15 Pro Max"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1">Brand *</label>
                  <select
                    name="brand"
                    value={formData.brand}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 rounded-lg border border-border bg-white dark:bg-card text-foreground"
                    required
                  >
                    <option value="">Select brand</option>
                    <option value="Apple">Apple</option>
                    <option value="Samsung">Samsung</option>
                    <option value="Google">Google</option>
                    <option value="OnePlus">OnePlus</option>
                    <option value="Xiaomi">Xiaomi</option>
                    <option value="Huawei">Huawei</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1">Model *</label>
                  <Input
                    name="model"
                    placeholder="e.g., A3094"
                    value={formData.model}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1">
                    {isOrganisationSuperAdmin ? 'Store / Branch *' : isOrganisationBranchUser ? 'Branch *' : 'Store *'}
                  </label>
                  <select
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 rounded-lg border border-border bg-white dark:bg-card text-foreground"
                    required
                  >
                    {locationOptions.map((location) => (
                      <option key={location} value={location}>
                        {location}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1">Color *</label>
                  <Input
                    name="color"
                    placeholder="e.g., Space Black"
                    value={formData.color}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="text-sm font-medium text-foreground block mb-1">IMEI *</label>
                  <Input
                    name="imei"
                    placeholder="15-digit IMEI number"
                    value={formData.imei}
                    onChange={handleInputChange}
                    maxLength={15}
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1">Condition *</label>
                  <select
                    name="condition"
                    value={formData.condition}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 rounded-lg border border-border bg-white dark:bg-card text-foreground"
                    required
                  >
                    <option value="new">New</option>
                    <option value="refurbished">Refurbished</option>
                    <option value="used">Used</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1">Warranty *</label>
                  <select
                    name="warranty"
                    value={formData.warranty}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 rounded-lg border border-border bg-white dark:bg-card text-foreground"
                    required
                  >
                    <option value="valid">Valid</option>
                    <option value="expired">Expired</option>
                    <option value="none">None</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1">Cost Price (₦) *</label>
                  <Input
                    name="costPrice"
                    type="number"
                    placeholder="e.g., 95000"
                    value={formData.costPrice}
                    onChange={handleInputChange}
                    min="0"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1">Selling Price (₦) *</label>
                  <Input
                    name="sellingPrice"
                    type="number"
                    placeholder="e.g., 119999"
                    value={formData.sellingPrice}
                    onChange={handleInputChange}
                    min="0"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1">Quantity *</label>
                  <Input
                    name="quantity"
                    type="number"
                    placeholder="e.g., 10"
                    value={formData.quantity}
                    onChange={handleInputChange}
                    min="0"
                    required
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={closeModal}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700">
                  Add Phone
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-foreground">All Phones ({phones.length})</h2>
          {lowStockPhones > 0 && (
            <p className="mt-1 flex items-center gap-2 text-sm text-orange-600 dark:text-orange-400">
              <AlertTriangle size={16} />
              {lowStockPhones} items running low on stock
            </p>
          )}
        </div>
        <Button onClick={openModal} className="gap-2 bg-blue-600 hover:bg-blue-700">
          <Plus size={18} />
          <span>Add Phone</span>
        </Button>
      </div>

      <div className="rounded-lg border border-border bg-white dark:bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Phone Model</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Location</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">IMEI</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Condition</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Warranty</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">Cost Price</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">Selling Price</th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">Profit</th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">Stock</th>
              </tr>
            </thead>
            <tbody>
              {phones.map((phone) => {
                const profit = phone.sellingPrice - phone.costPrice
                const profitMargin = ((profit / phone.costPrice) * 100).toFixed(1)
                return (
                  <tr key={phone.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-start gap-3">
                        <div className="rounded-lg bg-blue-100 dark:bg-blue-900/30 p-2">
                          <Smartphone size={18} className="text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{phone.name}</p>
                          <p className="text-xs text-muted-foreground">{phone.color}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-foreground">{phone.location || 'Own Store'}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-mono text-sm text-muted-foreground">{phone.imei}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${conditionColors[phone.condition]}`}>
                        {phone.condition.charAt(0).toUpperCase() + phone.condition.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={phone.warranty === 'valid' ? 'approved' : 'rejected'} size="sm" />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <p className="font-medium text-foreground">₦{phone.costPrice.toLocaleString('en-NG')}</p>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <p className="font-medium text-foreground">₦{phone.sellingPrice.toLocaleString('en-NG')}</p>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <TrendingUp size={14} className="text-green-600" />
                        <p className="font-semibold text-green-600">₦{profit.toLocaleString('en-NG')} ({profitMargin}%)</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-block rounded-lg px-3 py-1 font-semibold text-sm bg-gradient-to-r ${stockColors[phone.stock]} border`}>
                        {phone.quantity} units
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
