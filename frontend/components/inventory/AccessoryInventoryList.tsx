'use client'

import { useState } from 'react'
import { Plus, Package, X, AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useInventory, InventoryAccessory } from '@/contexts/InventoryContext'
import { useAuth } from '@/contexts/AuthContext'

const getStockLevel = (quantity: number): 'low' | 'medium' | 'high' => {
  if (quantity <= 3) return 'low'
  if (quantity <= 10) return 'medium'
  return 'high'
}

const stockColors = {
  low: 'from-red-50 to-red-100 dark:from-red-950/30 dark:to-red-900/30 border-red-200 dark:border-red-800',
  medium: 'from-yellow-50 to-yellow-100 dark:from-yellow-950/30 dark:to-yellow-900/30 border-yellow-200 dark:border-yellow-800',
  high: 'from-green-50 to-green-100 dark:from-green-950/30 dark:to-green-900/30 border-green-200 dark:border-green-800',
}

interface NewAccessoryFormData {
  name: string
  category: string
  sku: string
  branchId: string
  staffName: string
  costPrice: string
  sellingPrice: string
  quantity: string
}

const initialFormData: NewAccessoryFormData = {
  name: '',
  category: '',
  sku: '',
  branchId: '',
  staffName: '',
  costPrice: '',
  sellingPrice: '',
  quantity: '',
}

export function AccessoryInventoryList() {
  const { user } = useAuth()
  const { accessories, addAccessory, branches, branchNameById } = useInventory()
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [formData, setFormData] = useState<NewAccessoryFormData>(initialFormData)
  const isOrganisationSuperAdmin = user?.accountType === 'organisation' && user?.role === 'super_admin'
  const isOrganisationBranchUser =
    user?.accountType === 'organisation' &&
    (user?.role === 'branch_manager' || user?.role === 'sales_staff')
  const canAddAccessories = user?.role !== 'sales_staff'
  const defaultBranchId = user?.branchId ?? ''
  const branchOptions = isOrganisationSuperAdmin ? branches : branches.filter((b) => b.id === defaultBranchId)

  const lowStockCount = accessories.filter((item) => item.stock === 'low').length
  const totalUnits = accessories.reduce((sum, item) => sum + item.quantity, 0)
  const categoryCount = new Set(
    accessories
      .map((item) => item.category.trim())
      .filter((category) => category.length > 0)
  ).size

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const costPrice = parseFloat(formData.costPrice)
    const sellingPrice = parseFloat(formData.sellingPrice)
    const quantity = parseInt(formData.quantity)

    const newAccessory: InventoryAccessory = {
      id: Date.now().toString(),
      name: formData.name,
      category: formData.category,
      sku: formData.sku,
      location: branchNameById[formData.branchId] ?? 'Own Store',
      addedBy: formData.staffName.trim(),
      costPrice,
      sellingPrice,
      quantity,
      stock: getStockLevel(quantity),
      branchId: formData.branchId || undefined,
    }

    addAccessory(newAccessory)
    setFormData({ ...initialFormData, branchId: defaultBranchId })
    setIsAddModalOpen(false)
  }

  const openModal = () => {
    setFormData({ ...initialFormData, branchId: defaultBranchId })
    setIsAddModalOpen(true)
  }
  const closeModal = () => {
    setIsAddModalOpen(false)
    setFormData({ ...initialFormData, branchId: defaultBranchId })
  }

  return (
    <div className="space-y-6 px-6 pt-0 pb-6">
      {isAddModalOpen && canAddAccessories && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-card rounded-lg max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-foreground">Add New Accessory</h3>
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
                  <label className="text-sm font-medium text-foreground block mb-1">Accessory Name *</label>
                  <Input
                    name="name"
                    placeholder="e.g., USB-C Charger 25W"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1">Category *</label>
                  <Input
                    name="category"
                    placeholder="e.g., Charger, Cable, Screen Guard"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1">SKU *</label>
                  <Input
                    name="sku"
                    placeholder="e.g., CHG-25W-USB-C"
                    value={formData.sku}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1">Staff Name *</label>
                  <Input
                    name="staffName"
                    placeholder="Enter staff name"
                    value={formData.staffName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1">
                    {user?.accountType === 'individual' ? 'Store *' : isOrganisationSuperAdmin ? 'Store / Branch *' : 'Branch *'}
                  </label>
                  {user?.accountType === 'individual' ? (
                    <Input
                      value="Own Store"
                      disabled
                      className="bg-gray-100 dark:bg-gray-800"
                    />
                  ) : (
                    <select
                      name="branchId"
                      value={formData.branchId}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 rounded-lg border border-border bg-white dark:bg-card text-foreground"
                      required
                    >
                      {branchOptions.map((branch) => (
                        <option key={branch.id} value={branch.id}>
                          {branch.name}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-1">Cost Price (₦) *</label>
                  <Input
                    name="costPrice"
                    type="number"
                    placeholder="e.g., 3500"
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
                    placeholder="e.g., 5500"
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
                    placeholder="e.g., 20"
                    value={formData.quantity}
                    onChange={handleInputChange}
                    min="0"
                    required
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button type="button" variant="outline" onClick={closeModal} className="flex-1">
                  Cancel
                </Button>
                <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700">
                  Add Accessory
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {canAddAccessories && (
        <div className="flex items-center justify-end mt-4">
          <Button onClick={openModal} className="gap-2 bg-blue-600 hover:bg-blue-700">
            <Plus size={18} />
            <span>Add Accessory</span>
          </Button>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-lg border border-border bg-white dark:bg-card p-4">
          <p className="text-xs text-muted-foreground">Total Items</p>
          <p className="text-2xl font-semibold text-foreground">{accessories.length}</p>
        </div>
        <div className="rounded-lg border border-border bg-white dark:bg-card p-4">
          <p className="text-xs text-muted-foreground">Total Units</p>
          <p className="text-2xl font-semibold text-foreground">{totalUnits}</p>
        </div>
        <div className="rounded-lg border border-border bg-white dark:bg-card p-4">
          <p className="text-xs text-muted-foreground">Categories</p>
          <p className="text-2xl font-semibold text-foreground">{categoryCount}</p>
        </div>
        <div className="rounded-lg border border-border bg-white dark:bg-card p-4">
          <p className="text-xs text-muted-foreground">Low Stock</p>
          <p className="text-2xl font-semibold text-foreground">{lowStockCount}</p>
          {lowStockCount > 0 && (
            <p className="mt-1 flex items-center gap-1 text-xs text-orange-600 dark:text-orange-400">
              <AlertTriangle size={14} />
              Needs attention
            </p>
          )}
        </div>
      </div>

      <div className="rounded-lg border border-border bg-white dark:bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Accessory</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Category</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">SKU</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Staff Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Location</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">Cost Price</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">Selling Price</th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">Stock</th>
              </tr>
            </thead>
            <tbody>
              {accessories.map((item) => (
                <tr key={item.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-start gap-3">
                      <div className="rounded-lg bg-blue-100 dark:bg-blue-900/30 p-2">
                        <Package size={18} className="text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.category}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-foreground">{item.category}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-mono text-sm text-muted-foreground">{item.sku}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-muted-foreground">{item.addedBy || 'N/A'}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-foreground">{item.location}</p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <p className="font-medium text-foreground">₦{item.costPrice.toLocaleString('en-NG')}</p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <p className="font-medium text-foreground">₦{item.sellingPrice.toLocaleString('en-NG')}</p>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-block rounded-lg px-3 py-1 font-semibold text-sm bg-gradient-to-r ${stockColors[item.stock]} border`}>
                      {item.quantity} units
                    </span>
                  </td>
                </tr>
              ))}
              {accessories.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-6 py-10 text-center text-sm text-muted-foreground">
                    No accessories available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
