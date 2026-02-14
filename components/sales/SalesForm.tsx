'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ShoppingCart, Plus, X, DollarSign } from 'lucide-react'
import { formatNaira } from '@/lib/formatters'
import { useInventory } from '@/contexts/InventoryContext'
import { useAuth } from '@/contexts/AuthContext'

interface CartItem {
  id: string
  phoneId: string
  name: string
  price: number
  quantity: number
  total: number
}

interface SalesFormProps {
  onSaleCreated?: (saleData: any) => void
}

export function SalesForm({ onSaleCreated }: SalesFormProps) {
  const { user } = useAuth()
  const { phones, recordSale } = useInventory()
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [isAddItemModalOpen, setIsAddItemModalOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState('')
  const [itemQuantity, setItemQuantity] = useState('1')
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'pos' | 'transfer'>('cash')
  const [cartItems, setCartItems] = useState<CartItem[]>([])

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedProduct || !itemQuantity) return

    const product = phones.find((p) => p.id === selectedProduct)
    if (!product) return

const quantity = parseInt(itemQuantity)
    if (quantity > product.quantity) {
      alert(`Only ${product.quantity} unit(s) available for ${product.name}`)
      return
    }
    const total = product.sellingPrice * quantity

    const newItem: CartItem = {
      id: Date.now().toString(),
      phoneId: product.id,
      name: product.name,
      price: product.sellingPrice,
      quantity,
      total,
    }

    setCartItems([...cartItems, newItem])
    setSelectedProduct('')
    setItemQuantity('1')
    setIsAddItemModalOpen(false)
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.total, 0)
  const tax = Math.round(subtotal * 0.075)
  const total = subtotal + tax

  const removeItem = (id: string) => {
    setCartItems(cartItems.filter((item) => item.id !== id))
  }

  const handleCompleteSale = () => {
    if (!customerName.trim() || !customerPhone.trim()) {
      alert('Please enter customer name and phone number')
      return
    }

    if (cartItems.length === 0) {
      alert('Please add items to the cart')
      return
    }

    const saleNumber = `SALE-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`
    const now = new Date()
    const date = now.toISOString().split('T')[0]
    const time = now.toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' })
    const selectedBranch = (() => {
      const fallbackById: Record<string, string> = {
        'branch-1': 'Main Branch',
        'branch-2': 'West Branch',
        'branch-3': 'South Branch',
        'branch-4': 'North Branch',
        'branch-5': 'East Branch',
      }

      const stored = localStorage.getItem('selectedBranch')
      if (stored) {
        try {
          const parsed = JSON.parse(stored)
          if (typeof parsed?.name === 'string') return parsed.name
        } catch {
          // use fallback below
        }
      }

      if (user?.branchId && fallbackById[user.branchId]) return fallbackById[user.branchId]
      return 'Own Store'
    })()

    const newSale = {
      id: Date.now().toString(),
      saleNumber,
      customer: customerName,
      phone: customerPhone,
      items: cartItems.length,
      amount: total,
      paymentMethod,
      date,
      time,
      staff: user?.name || 'Current User',
      status: 'completed' as const,
      cartItems,
      subtotal,
      tax,
    }

    if (onSaleCreated) {
      onSaleCreated(newSale)
    }

    recordSale({
      items: cartItems.map((item) => ({ phoneId: item.phoneId, quantity: item.quantity })),
      staffName: user?.name || 'Unknown Staff',
      branchName: selectedBranch,
      customerName: customerName,
      totalAmount: total,
    })

    // Reset form
    setCustomerName('')
    setCustomerPhone('')
    setCartItems([])
    setPaymentMethod('cash')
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
                  {phones.map((product) => (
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
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-medium text-foreground">{formatNaira(subtotal)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Tax (7.5%)</span>
            <span className="font-medium text-foreground">{formatNaira(tax)}</span>
          </div>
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
