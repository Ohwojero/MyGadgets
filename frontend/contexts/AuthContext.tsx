'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { User, AuthContextType } from '@/types'
import { api, clearTokens, setTokens } from '@/lib/api'

const AuthContext = createContext<AuthContextType | undefined>(undefined)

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
    const response = await api.post<{
      accessToken: string
      refreshToken: string
      user: User
    }>('/auth/login', { email, password })

    setTokens(response.accessToken, response.refreshToken)
    setUser(response.user)
    localStorage.setItem('auth_user', JSON.stringify(response.user))
    
    // Check if this account was recently reactivated
    if (localStorage.getItem(`reactivated_${email}`)) {
      localStorage.setItem('account_reactivated', 'true')
      localStorage.removeItem(`reactivated_${email}`)
    }
    
    setLoading(false)
  }

  const logout = () => {
    const refreshToken = localStorage.getItem('auth_refresh_token')
    if (refreshToken) {
      api.post('/auth/logout', { refreshToken }).catch(() => undefined)
    }
    setUser(null)
    localStorage.removeItem('auth_user')
    clearTokens()
  }

  const value: AuthContextType = {
    user,
    loading,
    login,
    logout,
    isAuthenticated: user !== null,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
