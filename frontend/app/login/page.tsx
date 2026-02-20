'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { BranchSelector } from '@/components/BranchSelector'
import { Smartphone, AlertCircle } from 'lucide-react'
import { api } from '@/lib/api'
import { useToast } from '@/hooks/use-toast'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showBranchSelector, setShowBranchSelector] = useState(false)
  const [branches, setBranches] = useState<Array<{ id: string; name: string; city: string; staff: number }>>([])
  const router = useRouter()
  const { login } = useAuth()
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await login(email, password)
      const responseUser = JSON.parse(localStorage.getItem('auth_user') || 'null')
      
      // Check if account was recently activated
      const wasRecentlyActivated = localStorage.getItem('account_reactivated')
      if (wasRecentlyActivated) {
        localStorage.removeItem('account_reactivated')
        toast({
          title: 'Welcome back!',
          description: 'Your account has been reactivated.',
        })
      }
      
      if (responseUser && (responseUser.role === 'branch_manager' || responseUser.role === 'sales_staff') && !responseUser.branchId) {
        const data = await api.get<Array<{ id: string; name: string; city?: string }>>('/branches')
        setBranches(data.map((branch) => ({ ...branch, city: branch.city ?? '', staff: 0 })))
        setShowBranchSelector(true)
      } else {
        router.push('/dashboard')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  const handleBranchSelect = (branchId: string, branchName: string) => {
    console.log('[v0] Selected branch:', branchId, branchName)
    localStorage.setItem('selectedBranch', JSON.stringify({ id: branchId, name: branchName }))
    router.push('/dashboard')
  }

  return (
    <>
      <BranchSelector isOpen={showBranchSelector} onSelectBranch={handleBranchSelect} branches={branches} />
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 px-4">
      <div className="w-full max-w-md space-y-8">
        {/* Logo */}
        <div className="flex flex-col items-center justify-center">
          <div className="rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 p-3 mb-4">
            <Smartphone className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">InvenTech</h1>
          <p className="mt-2 text-center text-sm text-muted-foreground">
            Multi-Branch Electronics Inventory Management System
          </p>
        </div>

        {/* Login Card */}
        <div className="rounded-lg border border-border bg-white/50 backdrop-blur dark:bg-card/50 p-8 shadow-lg">
          <h2 className="mb-6 text-2xl font-bold text-foreground">Welcome Back</h2>

          {error && (
            <div className="mb-4 flex items-start gap-3 rounded-lg bg-red-50 dark:bg-red-900/20 p-4 border border-red-200 dark:border-red-800">
              <AlertCircle className="h-5 w-5 flex-shrink-0 text-red-600 dark:text-red-400 mt-0.5" />
              <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Email Address</label>
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                required
                className="h-10"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Password</label>
              <Input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                required
                className="h-10"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-10 bg-blue-600 hover:bg-blue-700 text-white"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground">
          © 2024 InvenTech. All rights reserved.
        </p>
      </div>
      </div>
    </>
  )
}
