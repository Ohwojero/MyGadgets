'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/contexts/AuthContext'
import { useInventory } from '@/contexts/InventoryContext'
import { api } from '@/lib/api'
import { Plus, X } from 'lucide-react'

interface TransferItem {
  id: string
  itemType: 'phone' | 'accessory'
  itemId: string
  itemName: string
  quantity: number
}

export function TransferForm({ onTransferCreated }: { onTransferCreated?: () => void }) {
  const { user } = useAuth()
  const { phones, accessories, branchNameById } = useInventory()
  const [branches, setBranches] = useState<any[]>([])
  const [fromBranchId, setFromBranchId] = useState('')
  const [toBranchId, setToBranchId] = useState('')
  const [notes, setNotes] = useState('')
  const [items, setItems] = useState<TransferItem[]>([])
  const [isAddItemOpen, setIsAddItemOpen] = useState(false)
  const [selectedItemType, setSelectedItemType] = useState<'phone' | 'accessory'>('phone')
  const [selectedItemId, setSelectedItemId] = useState('')
  const [itemQuantity, setItemQuantity] = useState('1')

  useEffect(() => {
    const fetchBranches = async () => {
      try {
        const data = await api.get<any[]>('/branches')
        console.log('Branches fetched:', data)
        setBranches(data || [])
      } catch (err) {
        console.error('Failed to fetch branches:', err)
        setBranches([])
      }
    }
    fetchBranches()
  }, [])

  const availableItems = selectedItemType === 'phone' 
    ? phones.filter(p => !fromBranchId || p.branchId === fromBranchId)
    : accessories.filter(a => !fromBranchId || a.branchId === fromBranchId)

  const handleAddItem = () => {
    const item = availableItems.find(i => i.id === selectedItemId)
    if (!item) return

    const qty = parseInt(itemQuantity)
    if (qty > item.quantity) {
      alert(`Only ${item.quantity} available`)
      return
    }

    setItems([...items, {
      id: Date.now().toString(),
      itemType: selectedItemType,
      itemId: item.id,
      itemName: item.name,
      quantity: qty
    }])
    setSelectedItemId('')
    setItemQuantity('1')
    setIsAddItemOpen(false)
  }

  const handleSubmit = async () => {
    if (!fromBranchId || !toBranchId || items.length === 0) {
      alert('Please select source branch, destination branch and add items')
      return
    }

    try {
      const payload = {
        fromBranchId,
        toBranchId,
        notes,
        items: items.map(i => ({
          itemType: i.itemType,
          itemId: i.itemId,
          quantity: i.quantity
        }))
      }
      console.log('Creating transfer with payload:', payload)
      const result = await api.post('/transfers', payload)
      console.log('Transfer created:', result)
      alert('Transfer created successfully')
      setFromBranchId('')
      setToBranchId('')
      setNotes('')
      setItems([])
      onTransferCreated?.()  
    } catch (error: any) {
      console.error('Transfer error:', error)
      alert(`Failed to create transfer: ${error.response?.data?.message || error.message}`)
    }
  }

  return (
    <div className="space-y-6">
      {isAddItemOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-card rounded-lg max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Add Item</h3>
              <button
                onClick={() => setIsAddItemOpen(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Item Type</label>
                <select
                  value={selectedItemType}
                  onChange={(e) => setSelectedItemType(e.target.value as 'phone' | 'accessory')}
                  className="w-full mt-1 px-3 py-2 rounded-lg border border-border"
                >
                  <option value="phone">Phone</option>
                  <option value="accessory">Accessory</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Item</label>
                <select
                  value={selectedItemId}
                  onChange={(e) => setSelectedItemId(e.target.value)}
                  className="w-full mt-1 px-3 py-2 rounded-lg border border-border"
                >
                  <option value="">Select item</option>
                  {availableItems.map(item => (
                    <option key={item.id} value={item.id}>{item.name} (Qty: {item.quantity})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Quantity</label>
                <Input
                  type="number"
                  min="1"
                  value={itemQuantity}
                  onChange={(e) => setItemQuantity(e.target.value)}
                  className="mt-1"
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setIsAddItemOpen(false)} className="flex-1">Cancel</Button>
                <Button onClick={handleAddItem} className="flex-1">Add</Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
        <h3 className="text-lg font-semibold mb-4">Transfer Details</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm font-medium">From Branch *</label>
            <select
              value={fromBranchId}
              onChange={(e) => setFromBranchId(e.target.value)}
              className="w-full mt-1 px-3 py-2 rounded-lg border border-border"
              required
            >
              <option value="">Select source branch</option>
              {branches.map(b => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium">To Branch</label>
            <select
              value={toBranchId}
              onChange={(e) => setToBranchId(e.target.value)}
              className="w-full mt-1 px-3 py-2 rounded-lg border border-border"
            >
              <option value="">Select branch ({branches.length} available)</option>
              {branches.map(b => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="mt-4">
          <label className="text-sm font-medium">Notes</label>
          <Input
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Optional notes"
            className="mt-1"
          />
        </div>
      </div>

      <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Items</h3>
          <Button size="sm" onClick={() => setIsAddItemOpen(true)}>
            <Plus size={16} className="mr-2" />
            Add Item
          </Button>
        </div>
        {items.length === 0 ? (
          <p className="text-muted-foreground">No items added</p>
        ) : (
          <div className="space-y-2">
            {items.map(item => (
              <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">{item.itemName}</p>
                  <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setItems(items.filter(i => i.id !== item.id))}
                >
                  <X size={16} />
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>

      <Button onClick={handleSubmit} className="w-full">Create Transfer</Button>
    </div>
  )
}
