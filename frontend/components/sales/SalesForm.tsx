'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ShoppingCart, Plus, X, DollarSign } from 'lucide-react'
import { formatNaira } from '@/lib/formatters'
import { useInventory } from '@/contexts/InventoryContext'
import { useAuth } from '@/contexts/AuthContext'
import { api } from '@/lib/api'

interface CartItem {
  id: string
  phoneId?: string
  accessoryId?: string
  name: string
  price: number
  costPrice: number
  quantity: number
  total: number
}

interface SalesFormProps {
  onSaleCreated?: (saleData: any) => void
}

export function SalesForm({ onSaleCreated }: SalesFormProps) {
  const { user } = useAuth()
  const { phones, accessories, recordSale, branchNameById } = useInventory()
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [selectedOwner, setSelectedOwner] = useState('')
  const [selectedManager, setSelectedManager] = useState('')
  const [selectedSalesStaff, setSelectedSalesStaff] = useState('')
  const [owners, setOwners] = useState<Array<{ id: string; name: string; storeName: string }>>([])
  const [managers, setManagers] = useState<Array<{ id: string; name: string }>>([])
  const [salesStaff, setSalesStaff] = useState<Array<{ id: string; name: string }>>([])
  const [isAddItemModalOpen, setIsAddItemModalOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState('')
  const [itemQuantity, setItemQuantity] = useState('1')
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'pos' | 'transfer'>('cash')
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const selectedBranchName = (() => {
    if (typeof window === 'undefined') return null
    const stored = localStorage.getItem('selectedBranch')
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        if (typeof parsed?.name === 'string') return parsed.name
      } catch {
        // fall through
      }
    }
    if (user?.branchId) return branchNameById[user.branchId] ?? null
    return null
  })()
  const availableProducts = (() => {
    if (user?.role === 'branch_manager' || user?.role === 'sales_staff') {
      const userBranchName = user.branchId ? branchNameById[user.branchId] : null
      if (userBranchName) {
        return [
          ...phones.filter((p) => p.location === userBranchName || p.branchId === user.branchId),
          ...accessories.filter((a) => a.location === userBranchName || a.branchId === user.branchId),
        ]
      }
      return [
        ...phones.filter((p) => p.branchId === user.branchId),
        ...accessories.filter((a) => a.branchId === user.branchId),
      ]
    }
    return [...phones, ...accessories]
  })()

  // Fetch managers and sales staff
  useEffect(() => {
    const fetchStaff = async () => {
      try {
        const users = await api.get<any[]>('/users')
        const stores = await api.get<any[]>('/stores')
        const branchUsers = user?.branchId ? users.filter(u => u.branchId === user.branchId) : users
        
        const ownerList = users.filter(u => u.role === 'super_admin').map(u => {
          const store = stores.find(s => s.id === u.storeId)
          return { id: u.id, name: u.name, storeName: store?.name || 'Store' }
        })
        const managerList = users.filter(u => u.role === 'branch_manager').map(u => ({ id: u.id, name: u.name }))
        
        setOwners(ownerList)
        setManagers(managerList)
        setSalesStaff(branchUsers.filter(u => u.role === 'sales_staff').map(u => ({ id: u.id, name: u.name })))
        
        // Auto-select current user
        if (user?.role === 'super_admin') {
          const currentOwner = ownerList.find(o => o.id === user.id)
          if (currentOwner) setSelectedOwner(currentOwner.id)
        } else if (user?.role === 'branch_manager') {
          const currentManager = managerList.find(m => m.id === user.id)
          if (currentManager) setSelectedManager(currentManager.id)
        } else if (user?.role === 'sales_staff') {
          const currentStaff = branchUsers.find(s => s.id === user.id && s.role === 'sales_staff')
          if (currentStaff) setSelectedSalesStaff(currentStaff.id)
        }
      } catch (error) {
        console.error('Failed to fetch staff:', error)
      }
    }
    fetchStaff()
  }, [user])

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedProduct || !itemQuantity) return

    const product = availableProducts.find((p) => p.id === selectedProduct)
    if (!product) return

    const availableQty = 'quantity' in product ? product.quantity : 0
    const quantity = parseInt(itemQuantity)
    if (quantity > availableQty) {
      alert(`Only ${availableQty} unit(s) available for ${product.name}`)
      return
    }
    const total = product.sellingPrice * quantity

    const newItem: CartItem = {
      id: Date.now().toString(),
      phoneId: 'imei' in product ? product.id : undefined,
      accessoryId: 'sku' in product ? product.id : undefined,
      name: product.name,
      price: product.sellingPrice,
      costPrice: product.costPrice,
      quantity,
      total,
    }

    setCartItems([...cartItems, newItem])
    setSelectedProduct('')
    setItemQuantity('1')
    setIsAddItemModalOpen(false)
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.total, 0)
  const total = subtotal

  const removeItem = (id: string) => {
    setCartItems(cartItems.filter((item) => item.id !== id))
  }

  const handleCompleteSale = async () => {
    if (!customerName.trim() || !customerPhone.trim()) {
      alert('Please enter customer name and phone number')
      return
    }

    if (cartItems.length === 0) {
      alert('Please add items to the cart')
      return
    }

    try {
      const branchId =
        user?.accountType === 'organisation'
          ? user?.branchId ??
            Object.entries(branchNameById).find(([, name]) => name === selectedBranchName)?.[0]
          : undefined
      const payload = {
        branchId,
        customerName,
        customerPhone,
        paymentMethod,
        status: 'completed',
        managerId: selectedOwner || selectedManager || undefined,
        salesStaffId: selectedSalesStaff || undefined,
        items: cartItems.map((item) => ({
          phoneId: item.phoneId,
          accessoryId: item.accessoryId,
          itemName: item.name,
          quantity: item.quantity,
          unitPrice: item.price,
        })),
      }

      const created = await api.post<any>('/sales', payload)

      const now = new Date(created.createdAt ?? Date.now())
      const managerName = selectedManager ? managers.find(m => m.id === selectedManager)?.name : null
      const salesStaffName = selectedSalesStaff ? salesStaff.find(s => s.id === selectedSalesStaff)?.name : null
      const newSale = {
        id: created.id,
        saleNumber: created.saleNumber,
        customer: created.customerName ?? customerName,
        phone: created.customerPhone ?? customerPhone,
        items: created.items?.length ?? cartItems.length,
        amount: Number(created.total ?? total),
        paymentMethod: created.paymentMethod ?? paymentMethod,
        date: now.toISOString().split('T')[0],
        time: now.toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' }),
        staff: user?.name ?? 'Staff',
        branchName: selectedBranchName ?? 'Own Store',
        managerName,
        salesStaffName,
        status: created.status ?? 'completed',
        cartItems,
        subtotal: Number(created.subtotal ?? subtotal),
        tax: Number(created.tax ?? tax),
      }

      onSaleCreated?.(newSale)

      recordSale({
        items: cartItems.map((item) => ({
          phoneId: item.phoneId,
          accessoryId: item.accessoryId,
          quantity: item.quantity,
        })),
        staffName: user?.name ?? 'Staff',
        branchName: selectedBranchName ?? 'Own Store',
        customerName,
        totalAmount: total,
      })

      // Reset form
      setCustomerName('')
      setCustomerPhone('')
      setSelectedOwner('')
      setSelectedManager('')
      setSelectedSalesStaff('')
      setCartItems([])
      setPaymentMethod('cash')
      alert('Sale completed successfully!')
    } catch (error) {
      alert('Failed to complete sale. Please try again.')
      console.error('Sale error:', error)
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Add Item Modal */}
      {isAddItemModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-card rounded-lg max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Add Item to Cart</h3>
              <button
                onClick={() => setIsAddItemModalOpen(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddItem} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground block mb-1">Product</label>
                <select
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-white dark:bg-card text-foreground"
                  required
                >
                  <option value="">Select a product</option>
                  {availableProducts.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name} - {formatNaira(product.sellingPrice)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-1">Quantity</label>
                <Input
                  type="number"
                  min="1"
                  value={itemQuantity}
                  onChange={(e) => setItemQuantity(e.target.value)}
                  required
                />
              </div>

              <div className="flex gap-2 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsAddItemModalOpen(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700">
                  Add to Cart
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Left side - Cart */}
      <div className="lg:col-span-2 space-y-6">
        <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">Customer Information</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-sm font-medium text-foreground">Customer Name</label>
              <Input
                placeholder="Enter customer name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Phone Number</label>
              <Input
                placeholder="Enter customer phone"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="mt-1"
              />
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">Staff Information</h3>
          <div className="grid gap-4 md:grid-cols-3">
            {user?.role === 'super_admin' && (
              <div>
                <label className="text-sm font-medium text-foreground">Owner</label>
                <input
                  type="text"
                  value={owners.find(o => o.id === selectedOwner)?.name || user.name || ''}
                  readOnly
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-border bg-gray-100 dark:bg-gray-800 text-foreground"
                />
              </div>
            )}
            {user?.role === 'branch_manager' && (
              <div>
                <label className="text-sm font-medium text-foreground">Manager</label>
                <input
                  type="text"
                  value={managers.find(m => m.id === selectedManager)?.name || user.name || ''}
                  readOnly
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-border bg-gray-100 dark:bg-gray-800 text-foreground"
                />
              </div>
            )}
            {user?.role === 'sales_staff' && (
              <div>
                <label className="text-sm font-medium text-foreground">Sales Staff</label>
                <input
                  type="text"
                  value={salesStaff.find(s => s.id === selectedSalesStaff)?.name || user.name || ''}
                  readOnly
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-border bg-gray-100 dark:bg-gray-800 text-foreground"
                />
              </div>
            )}
          </div>
        </div>

        <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Cart Items</h3>
            <Button size="sm" onClick={() => setIsAddItemModalOpen(true)} className="gap-2">
              <Plus size={16} />
              Add Item
            </Button>
          </div>

          <div className="space-y-2">
            {cartItems.length === 0 ? (
              <div className="rounded-lg bg-muted/50 p-8 text-center">
                <ShoppingCart className="mx-auto mb-3 text-muted-foreground" size={32} />
                <p className="text-muted-foreground">Cart is empty</p>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-lg bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/30 border border-blue-200 dark:border-blue-800 p-4"
                >
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{item.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatNaira(item.price)} × {item.quantity}
                    </p>
                  </div>
                  <div className="text-right mr-4">
                    <p className="font-semibold text-foreground">{formatNaira(item.total)}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeItem(item.id)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20"
                  >
                    <X size={18} />
                  </Button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Right side - Summary */}
      <div className="rounded-lg border border-border bg-white dark:bg-card p-6 h-fit sticky top-20">
        <h3 className="mb-6 text-lg font-semibold text-foreground">Order Summary</h3>

        {/* Customer Info in Summary */}
        <div className="mb-6 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 p-4">
          <p className="text-xs font-semibold text-muted-foreground mb-3">CUSTOMER DETAILS</p>
          <div className="space-y-2">
            <div>
              <p className="text-xs text-muted-foreground">Name</p>
              <p className="font-semibold text-foreground">{customerName || 'Not provided'}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Phone</p>
              <p className="font-semibold text-foreground">{customerPhone || 'Not provided'}</p>
            </div>
          </div>
        </div>

        <div className="space-y-4 mb-6">
          <div className="border-t border-border pt-4">
            <div className="flex items-center justify-between">
              <span className="text-lg font-semibold text-foreground">Total</span>
              <span className="text-2xl font-bold text-green-600">{formatNaira(total)}</span>
            </div>
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <label className="text-sm font-medium text-foreground block">Payment Method</label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { key: 'cash', label: 'Cash' },
              { key: 'pos', label: 'POS' },
              { key: 'transfer', label: 'Transfer' },
            ].map((method) => (
              <Button
                key={method.key}
                onClick={() => setPaymentMethod(method.key as 'cash' | 'pos' | 'transfer')}
                variant={paymentMethod === method.key ? 'default' : 'outline'}
                className={paymentMethod === method.key ? 'bg-green-600 hover:bg-green-700' : 'border-green-200 dark:border-green-800'}
              >
                {method.label}
              </Button>
            ))}
          </div>
        </div>

        <Button
          onClick={handleCompleteSale}
          className="w-full h-12 bg-green-600 hover:bg-green-700 gap-2 text-white"
        >
          <DollarSign size={18} />
          Complete Sale
        </Button>
      </div>
    </div>
  )
}
