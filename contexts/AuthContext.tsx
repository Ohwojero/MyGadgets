'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { User, AuthContextType } from '@/types'

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock user data for development
const MOCK_USERS: Record<string, { password: string; user: User }> = {
  // Organization accounts
  'admin@test.com': {
    password: 'admin123',
    user: {
      id: '1',
      email: 'admin@test.com',
      name: 'Admin User',
      role: 'super_admin',
      accountType: 'organisation',
      storeOwnerId: 'store-1',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  },
  'manager@test.com': {
    password: 'manager123',
    user: {
      id: '2',
      email: 'manager@test.com',
      name: 'Branch Manager',
      role: 'branch_manager',
      accountType: 'organisation',
      branchId: 'branch-1',
      storeOwnerId: 'store-1',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  },
  'sales@test.com': {
    password: 'sales123',
    user: {
      id: '3',
      email: 'sales@test.com',
      name: 'Sales Staff',
      role: 'sales_staff',
      accountType: 'organisation',
      branchId: 'branch-1',
      storeOwnerId: 'store-1',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  },
  'technician@test.com': {
    password: 'tech123',
    user: {
      id: '4',
      email: 'technician@test.com',
      name: 'Repair Technician',
      role: 'technician',
      accountType: 'organisation',
      branchId: 'branch-1',
      storeOwnerId: 'store-1',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  },
  // Individual account
  'individual@test.com': {
    password: 'ind123',
    user: {
      id: '5',
      email: 'individual@test.com',
      name: 'Shop Owner',
      role: 'super_admin',
      accountType: 'individual',
      storeOwnerId: 'ind-store-1',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  },
  'staff@test.com': {
    password: 'staff123',
    user: {
      id: '6',
      email: 'staff@test.com',
      name: 'Shop Staff',
      role: 'sales_staff',
      accountType: 'individual',
      storeOwnerId: 'ind-store-1',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  },
  // Platform Owner
  'owner@inventech.com': {
    password: 'owner123',
    user: {
      id: '7',
      email: 'owner@inventech.com',
      name: 'InvenTech Owner',
      role: 'platform_owner',
      accountType: 'organisation',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  },
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  // Load user from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('auth_user')
    if (stored) {
      try {
        setUser(JSON.parse(stored))
      } catch {
        localStorage.removeItem('auth_user')
      }
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    setLoading(true)
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    const mockUser = MOCK_USERS[email]
    if (!mockUser || mockUser.password !== password) {
      throw new Error('Invalid email or password')
    }

    setUser(mockUser.user)
    localStorage.setItem('auth_user', JSON.stringify(mockUser.user))
    setLoading(false)
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('auth_user')
  }

  const value: AuthContextType = {
    user,
    loading,
    login,
    logout,
    isAuthenticated: user !== null,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
