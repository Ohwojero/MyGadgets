'use client'

import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from 'react'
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
}

interface InventoryContextType {
  phones: InventoryPhone[]
  recentActivities: InventoryActivity[]
  addPhone: (phone: InventoryPhone) => void
  updatePhoneQuantity: (id: string, quantity: number) => void
  getPhoneById: (id: string) => InventoryPhone | undefined
  recordSale: (sale: SaleRecordInput) => void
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
    phoneId: string
    quantity: number
  }>
  staffName: string
  branchName: string
  customerName: string
  totalAmount: number
}

const initialPhones: InventoryPhone[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    brand: 'Apple',
    model: 'A3094',
    location: 'Main Branch',
    color: 'Space Black',
    imei: '357651234567890',
    condition: 'new',
    warranty: 'valid',
    costPrice: 95000,
    sellingPrice: 119999,
    quantity: 12,
    stock: 'high',
  },
  {
    id: '2',
    name: 'Samsung Galaxy S24',
    brand: 'Samsung',
    model: 'SM-S918B',
    location: 'Main Branch',
    color: 'Onyx Black',
    imei: '357651234567891',
    condition: 'new',
    warranty: 'valid',
    costPrice: 72000,
    sellingPrice: 89999,
    quantity: 8,
    stock: 'medium',
  },
  {
    id: '3',
    name: 'Google Pixel 8',
    brand: 'Google',
    model: 'GPixel8',
    location: 'West Branch',
    color: 'Obsidian',
    imei: '357651234567892',
    condition: 'new',
    warranty: 'valid',
    costPrice: 52000,
    sellingPrice: 64999,
    quantity: 4,
    stock: 'low',
  },
  {
    id: '4',
    name: 'OnePlus 12',
    brand: 'OnePlus',
    model: 'PJD110',
    location: 'South Branch',
    color: 'Volcanic Gray',
    imei: '357651234567893',
    condition: 'new',
    warranty: 'valid',
    costPrice: 48000,
    sellingPrice: 57999,
    quantity: 15,
    stock: 'high',
  },
  {
    id: '5',
    name: 'iPhone 14 Pro',
    brand: 'Apple',
    model: 'A2895',
    location: 'Own Store',
    color: 'Silver',
    imei: '357651234567894',
    condition: 'refurbished',
    warranty: 'expired',
    costPrice: 65000,
    sellingPrice: 79999,
    quantity: 2,
    stock: 'low',
  },
]

const INVENTORY_STORAGE_PREFIX = 'inventech_inventory'
const INVENTORY_ACTIVITY_STORAGE_PREFIX = 'inventech_inventory_activity'
const BRANCH_NAME_BY_ID: Record<string, string> = {
  'branch-1': 'Main Branch',
  'branch-2': 'West Branch',
  'branch-3': 'South Branch',
  'branch-4': 'North Branch',
  'branch-5': 'East Branch',
}

const cloneInitialPhones = (): InventoryPhone[] => initialPhones.map((phone) => ({ ...phone }))
const normalizePhones = (phones: InventoryPhone[]): InventoryPhone[] =>
  phones.map((phone) => ({
    ...phone,
    location: phone.location?.trim() || 'Own Store',
  }))

const getScopeStorageKey = (scopeKey: string) => `${INVENTORY_STORAGE_PREFIX}:${scopeKey}`
const getActivityScopeStorageKey = (scopeKey: string) => `${INVENTORY_ACTIVITY_STORAGE_PREFIX}:${scopeKey}`
const getStoredBranchName = () => {
  if (typeof window === 'undefined') return null

  const stored = localStorage.getItem('selectedBranch')
  if (!stored) return null

  try {
    const parsed = JSON.parse(stored)
    return typeof parsed?.name === 'string' ? parsed.name : null
  } catch {
    return null
  }
}

const InventoryContext = createContext<InventoryContextType | undefined>(undefined)

export function InventoryProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const [phonesByScope, setPhonesByScope] = useState<Record<string, InventoryPhone[]>>({})
  const [activitiesByScope, setActivitiesByScope] = useState<Record<string, InventoryActivity[]>>({})
  const [loadedScopes, setLoadedScopes] = useState<Record<string, boolean>>({})
  const [loadedActivityScopes, setLoadedActivityScopes] = useState<Record<string, boolean>>({})
  const [activeBranchName, setActiveBranchName] = useState<string | null>(null)

  const scopeKey = useMemo(() => {
    if (!user) return 'anonymous'

    return `${user.accountType}:${user.storeOwnerId ?? user.id}`
  }, [user])

  const scopedPhones = phonesByScope[scopeKey] ?? cloneInitialPhones()
  const scopedActivities = activitiesByScope[scopeKey] ?? []

  const visiblePhones = useMemo(() => {
    if (!user) return scopedPhones
    if (user.accountType !== 'organisation') return scopedPhones
    if (user.role === 'super_admin') return scopedPhones
    if (user.role === 'platform_owner') return scopedPhones
    if (!activeBranchName) return []

    return scopedPhones.filter(
      (phone) => phone.location === activeBranchName || phone.location === 'Own Store'
    )
  }, [activeBranchName, scopedPhones, user])

  useEffect(() => {
    if (!user) {
      setActiveBranchName(null)
      return
    }

    const fromStorage = getStoredBranchName()
    const fromUserBranchId = user.branchId ? BRANCH_NAME_BY_ID[user.branchId] : null
    setActiveBranchName(fromStorage ?? fromUserBranchId ?? null)
  }, [user])

  useEffect(() => {
    if (loadedActivityScopes[scopeKey]) return

    const storageKey = getActivityScopeStorageKey(scopeKey)
    const stored = localStorage.getItem(storageKey)

    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed)) {
          setActivitiesByScope((prev) => ({ ...prev, [scopeKey]: parsed as InventoryActivity[] }))
        } else {
          setActivitiesByScope((prev) => ({ ...prev, [scopeKey]: [] }))
        }
      } catch {
        setActivitiesByScope((prev) => ({ ...prev, [scopeKey]: [] }))
      }
    } else {
      setActivitiesByScope((prev) => ({ ...prev, [scopeKey]: [] }))
    }

    setLoadedActivityScopes((prev) => ({ ...prev, [scopeKey]: true }))
  }, [loadedActivityScopes, scopeKey])

  useEffect(() => {
    if (loadedScopes[scopeKey]) return

    const storageKey = getScopeStorageKey(scopeKey)
    const stored = localStorage.getItem(storageKey)

    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed)) {
          const hasLocationData = parsed.some(
            (phone) => typeof phone?.location === 'string' && phone.location.trim().length > 0
          )

          setPhonesByScope((prev) => ({
            ...prev,
            [scopeKey]: hasLocationData ? normalizePhones(parsed as InventoryPhone[]) : cloneInitialPhones(),
          }))
        } else {
          setPhonesByScope((prev) => ({ ...prev, [scopeKey]: cloneInitialPhones() }))
        }
      } catch {
        setPhonesByScope((prev) => ({ ...prev, [scopeKey]: cloneInitialPhones() }))
      }
    } else {
      setPhonesByScope((prev) => ({ ...prev, [scopeKey]: cloneInitialPhones() }))
    }

    setLoadedScopes((prev) => ({ ...prev, [scopeKey]: true }))
  }, [loadedScopes, scopeKey])

  useEffect(() => {
    if (!loadedScopes[scopeKey]) return

    localStorage.setItem(getScopeStorageKey(scopeKey), JSON.stringify(scopedPhones))
  }, [loadedScopes, scopeKey, scopedPhones])

  useEffect(() => {
    if (!loadedActivityScopes[scopeKey]) return

    localStorage.setItem(getActivityScopeStorageKey(scopeKey), JSON.stringify(scopedActivities))
  }, [loadedActivityScopes, scopeKey, scopedActivities])

  const addPhone = (phone: InventoryPhone) => {
    setPhonesByScope((prev) => {
      const currentPhones = prev[scopeKey] ?? cloneInitialPhones()
      return {
        ...prev,
        [scopeKey]: [phone, ...currentPhones],
      }
    })
  }

  const updatePhoneQuantity = (id: string, quantity: number) => {
    setPhonesByScope((prev) => {
      const currentPhones = prev[scopeKey] ?? cloneInitialPhones()

      return {
        ...prev,
        [scopeKey]: currentPhones.map((p) => {
          if (p.id === id) {
            const newQuantity = p.quantity + quantity
            let stock: 'low' | 'medium' | 'high' = 'low'
            if (newQuantity > 10) stock = 'high'
            else if (newQuantity > 3) stock = 'medium'
            return { ...p, quantity: newQuantity, stock }
          }
          return p
        }),
      }
    })
  }

  const getPhoneById = (id: string) => {
    return visiblePhones.find((p) => p.id === id)
  }

  const recordSale = (sale: SaleRecordInput) => {
    setPhonesByScope((prev) => ({
      ...prev,
      [scopeKey]: (prev[scopeKey] ?? cloneInitialPhones()).map((phone) => {
        const soldItem = sale.items.find((item) => item.phoneId === phone.id)
        if (!soldItem) return phone

        const nextQuantity = Math.max(0, phone.quantity - soldItem.quantity)
        let stock: 'low' | 'medium' | 'high' = 'low'
        if (nextQuantity > 10) stock = 'high'
        else if (nextQuantity > 3) stock = 'medium'

        return {
          ...phone,
          quantity: nextQuantity,
          stock,
        }
      }),
    }))

    const saleActivity: InventoryActivity = {
      id: `sale-${Date.now()}`,
      type: 'sale',
      title: 'New Sale Created',
      description: `${sale.staffName} made a sale at ${sale.branchName} for ${sale.customerName}`,
      timestamp: new Date().toISOString(),
      amount: `₦${Math.round(sale.totalAmount).toLocaleString('en-NG')}`,
    }

    setActivitiesByScope((prev) => {
      const current = prev[scopeKey] ?? []
      return {
        ...prev,
        [scopeKey]: [saleActivity, ...current].slice(0, 20),
      }
    })
  }

  return (
    <InventoryContext.Provider
      value={{ phones: visiblePhones, recentActivities: scopedActivities, addPhone, updatePhoneQuantity, getPhoneById, recordSale }}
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
