'use client'

import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from 'react'
import { api } from '@/lib/api'
import { useAuth } from '@/contexts/AuthContext'

export interface InventoryPhone {
  id: string
  name: string
  brand: string
  model: string
  location: string
  color: string
  imei: string
  condition: 'new' | 'refurbished' | 'used'
  warranty: 'valid' | 'expired' | 'none'
  costPrice: number
  sellingPrice: number
  quantity: number
  stock: 'low' | 'medium' | 'high'
  branchId?: string | null
}

export interface InventoryAccessory {
  id: string
  name: string
  category: string
  sku: string
  location: string
  addedBy?: string
  costPrice: number
  sellingPrice: number
  quantity: number
  stock: 'low' | 'medium' | 'high'
  branchId?: string | null
}

export interface InventoryActivity {
  id: string
  type: 'sale'
  title: string
  description: string
  timestamp: string
  amount?: string
}

export interface SaleRecordInput {
  items: Array<{
    phoneId?: string
    accessoryId?: string
    quantity: number
  }>
  staffName: string
  branchName: string
  customerName: string
  totalAmount: number
}

interface BranchSummary {
  id: string
  name: string
  city?: string | null
  address?: string | null
}

interface InventoryContextType {
  phones: InventoryPhone[]
  accessories: InventoryAccessory[]
  recentActivities: InventoryActivity[]
  branches: BranchSummary[]
  branchNameById: Record<string, string>
  addPhone: (phone: InventoryPhone) => Promise<void>
  addAccessory: (accessory: InventoryAccessory) => Promise<void>
  updatePhoneQuantity: (id: string, quantity: number) => void
  getPhoneById: (id: string) => InventoryPhone | undefined
  recordSale: (sale: SaleRecordInput) => void
  refreshInventory: () => Promise<void>
}

const InventoryContext = createContext<InventoryContextType | undefined>(undefined)

const getStockLevel = (quantity: number): 'low' | 'medium' | 'high' => {
  if (quantity <= 3) return 'low'
  if (quantity <= 10) return 'medium'
  return 'high'
}

export function InventoryProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const [phones, setPhones] = useState<InventoryPhone[]>([])
  const [accessories, setAccessories] = useState<InventoryAccessory[]>([])
  const [recentActivities, setRecentActivities] = useState<InventoryActivity[]>([])
  const [branches, setBranches] = useState<BranchSummary[]>([])

  const branchNameById = useMemo(() => {
    return branches.reduce<Record<string, string>>((acc, branch) => {
      acc[branch.id] = branch.name
      return acc
    }, {})
  }, [branches])

  const mapPhone = (phone: any): InventoryPhone => ({
    id: phone.id,
    name: phone.name,
    brand: phone.brand,
    model: phone.model,
    color: phone.color ?? '',
    imei: phone.imei ?? '',
    location: phone.branchId ? branchNameById[phone.branchId] ?? 'Own Store' : 'Own Store',
    condition: 'new',
    warranty: 'none',
    costPrice: Number(phone.costPrice),
    sellingPrice: Number(phone.sellingPrice),
    quantity: Number(phone.quantity ?? 0),
    stock: getStockLevel(Number(phone.quantity ?? 0)),
    branchId: phone.branchId ?? null,
  })

  const mapAccessory = (item: any): InventoryAccessory => ({
    id: item.id,
    name: item.name,
    category: item.category,
    sku: item.sku ?? '',
    location: item.branchId ? branchNameById[item.branchId] ?? 'Own Store' : 'Own Store',
    costPrice: Number(item.costPrice),
    sellingPrice: Number(item.sellingPrice),
    quantity: Number(item.quantity ?? 0),
    stock: getStockLevel(Number(item.quantity ?? 0)),
    branchId: item.branchId ?? null,
  })

  const refreshInventory = async () => {
    if (!user) {
      setPhones([])
      setAccessories([])
      setBranches([])
      return
    }

    const [branchList, phoneList, accessoryList] = await Promise.all([
      api.get<BranchSummary[]>('/branches'),
      api.get<any[]>('/inventory/phones'),
      api.get<any[]>('/inventory/accessories'),
    ])

    setBranches(branchList)
    setPhones(phoneList.map(mapPhone))
    setAccessories(accessoryList.map(mapAccessory))
  }

  useEffect(() => {
    refreshInventory().catch(() => undefined)
  }, [user])

  const addPhone = async (phone: InventoryPhone) => {
    const payload = {
      name: phone.name,
      brand: phone.brand,
      model: phone.model,
      color: phone.color || undefined,
      imei: phone.imei || undefined,
      costPrice: phone.costPrice,
      sellingPrice: phone.sellingPrice,
      quantity: phone.quantity,
      branchId: phone.branchId ?? undefined,
    }

    const created = await api.post<any>('/inventory/phones', payload)
    setPhones((prev) => [mapPhone(created), ...prev])
  }

  const addAccessory = async (accessory: InventoryAccessory) => {
    const payload = {
      name: accessory.name,
      category: accessory.category,
      sku: accessory.sku || undefined,
      costPrice: accessory.costPrice,
      sellingPrice: accessory.sellingPrice,
      quantity: accessory.quantity,
      branchId: accessory.branchId ?? undefined,
    }

    const created = await api.post<any>('/inventory/accessories', payload)
    setAccessories((prev) => [mapAccessory(created), ...prev])
  }

  const updatePhoneQuantity = (id: string, quantity: number) => {
    setPhones((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p
        const newQuantity = p.quantity + quantity
        return { ...p, quantity: newQuantity, stock: getStockLevel(newQuantity) }
      }),
    )
  }

  const getPhoneById = (id: string) => phones.find((p) => p.id === id)

  const recordSale = (sale: SaleRecordInput) => {
    const saleActivity: InventoryActivity = {
      id: `sale-${Date.now()}`,
      type: 'sale',
      title: 'New Sale Created',
      description: `${sale.staffName} made a sale at ${sale.branchName} for ${sale.customerName}`,
      timestamp: new Date().toISOString(),
      amount: `₦${Math.round(sale.totalAmount).toLocaleString('en-NG')}`,
    }
    setRecentActivities((prev) => [saleActivity, ...prev].slice(0, 20))
    refreshInventory().catch(() => undefined)
  }

  return (
    <InventoryContext.Provider
      value={{
        phones,
        accessories,
        recentActivities,
        branches,
        branchNameById,
        addPhone,
        addAccessory,
        updatePhoneQuantity,
        getPhoneById,
        recordSale,
        refreshInventory,
      }}
    >
      {children}
    </InventoryContext.Provider>
  )
}

export function useInventory() {
  const context = useContext(InventoryContext)
  if (context === undefined) {
    throw new Error('useInventory must be used within an InventoryProvider')
  }
  return context
}
