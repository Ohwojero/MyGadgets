'use client'

import { useState, useEffect } from 'react'
import { api } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, Trash2, Power, PowerOff } from 'lucide-react'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { useToast } from '@/hooks/use-toast'

interface Account {
  id: string
  email: string
  name: string
  role: string
  accountType: 'individual' | 'organisation'
  isActive: boolean
  createdAt: string
}

function AccountsContent() {
  const [accounts, setAccounts] = useState<Account[]>([])
  const [filteredAccounts, setFilteredAccounts] = useState<Account[]>([])
  const [filter, setFilter] = useState<'all' | 'active' | 'inactive'>('all')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    fetchAccounts()
  }, [])

  useEffect(() => {
    filterAccounts()
  }, [accounts, filter, search])

  const fetchAccounts = async () => {
    try {
      setLoading(true)
      const data = await api.get<Account[]>('/users')
      setAccounts(data)
    } catch (error) {
      console.error('Failed to fetch accounts:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterAccounts = () => {
    let filtered = accounts

    if (filter === 'active') {
      filtered = filtered.filter(acc => acc.isActive)
    } else if (filter === 'inactive') {
      filtered = filtered.filter(acc => !acc.isActive)
    }

    if (search) {
      filtered = filtered.filter(acc =>
        acc.name.toLowerCase().includes(search.toLowerCase()) ||
        acc.email.toLowerCase().includes(search.toLowerCase())
      )
    }

    setFilteredAccounts(filtered)
  }

  const toggleAccountStatus = async (id: string, currentStatus: boolean) => {
    try {
      await api.patch(`/users/${id}`, { isActive: !currentStatus })
      setAccounts(accounts.map(acc =>
        acc.id === id ? { ...acc, isActive: !currentStatus } : acc
      ))
      
      // Set flag for reactivated accounts
      if (!currentStatus) {
        const account = accounts.find(acc => acc.id === id)
        if (account) {
          localStorage.setItem(`reactivated_${account.email}`, 'true')
        }
      }
      
      toast({
        title: 'Success',
        description: `Account ${!currentStatus ? 'activated' : 'suspended'} successfully`,
      })
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error?.message || 'Failed to update account status',
      })
    }
  }

  const deleteAccount = async (id: string) => {
    if (!confirm('Are you sure you want to delete this account? This action cannot be undone.')) {
      return
    }

    try {
      await api.del(`/users/${id}`)
      setAccounts(accounts.filter(acc => acc.id !== id))
      toast({
        title: 'Success',
        description: 'Account deleted successfully',
      })
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error?.message || 'Failed to delete account',
      })
    }
  }

  const stats = {
    total: accounts.length,
    active: accounts.filter(a => a.isActive).length,
    inactive: accounts.filter(a => !a.isActive).length,
    individual: accounts.filter(a => a.accountType === 'individual').length,
    organisation: accounts.filter(a => a.accountType === 'organisation').length,
  }

  return (
    <div className="space-y-6 p-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Account Management</h1>
        <p className="text-muted-foreground mt-1">Manage all platform accounts</p>
      </div>

      <div className="grid gap-4 md:grid-cols-5">
        <div className="rounded-lg border border-border bg-white dark:bg-card p-4">
          <p className="text-sm text-muted-foreground">Total Accounts</p>
          <p className="text-2xl font-bold text-foreground">{stats.total}</p>
        </div>
        <div className="rounded-lg border border-border bg-white dark:bg-card p-4">
          <p className="text-sm text-muted-foreground">Active</p>
          <p className="text-2xl font-bold text-green-600">{stats.active}</p>
        </div>
        <div className="rounded-lg border border-border bg-white dark:bg-card p-4">
          <p className="text-sm text-muted-foreground">Inactive</p>
          <p className="text-2xl font-bold text-red-600">{stats.inactive}</p>
        </div>
        <div className="rounded-lg border border-border bg-white dark:bg-card p-4">
          <p className="text-sm text-muted-foreground">Individual</p>
          <p className="text-2xl font-bold text-orange-600">{stats.individual}</p>
        </div>
        <div className="rounded-lg border border-border bg-white dark:bg-card p-4">
          <p className="text-sm text-muted-foreground">Organisation</p>
          <p className="text-2xl font-bold text-blue-600">{stats.organisation}</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            onClick={() => setFilter('all')}
          >
            All
          </Button>
          <Button
            variant={filter === 'active' ? 'default' : 'outline'}
            onClick={() => setFilter('active')}
          >
            Active
          </Button>
          <Button
            variant={filter === 'inactive' ? 'default' : 'outline'}
            onClick={() => setFilter('inactive')}
          >
            Inactive
          </Button>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-white dark:bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Account</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Type</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Status</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-muted-foreground">
                    Loading accounts...
                  </td>
                </tr>
              ) : filteredAccounts.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-muted-foreground">
                    No accounts found
                  </td>
                </tr>
              ) : (
                filteredAccounts.map((account) => (
                  <tr key={account.id} className="border-b border-border hover:bg-muted/50">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-foreground">{account.name}</p>
                        <p className="text-sm text-muted-foreground">{account.email}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${
                        account.accountType === 'individual'
                          ? 'bg-orange-100 dark:bg-orange-950/40 text-orange-600'
                          : 'bg-blue-100 dark:bg-blue-950/40 text-blue-600'
                      }`}>
                        {account.accountType === 'individual' ? 'Individual' : 'Organisation'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${
                        account.isActive
                          ? 'bg-green-100 dark:bg-green-950/40 text-green-600'
                          : 'bg-red-100 dark:bg-red-950/40 text-red-600'
                      }`}>
                        {account.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => toggleAccountStatus(account.id, account.isActive)}
                          className="gap-1"
                        >
                          {account.isActive ? (
                            <>
                              <PowerOff size={14} />
                              Suspend
                            </>
                          ) : (
                            <>
                              <Power size={14} />
                              Activate
                            </>
                          )}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => deleteAccount(account.id)}
                          className="gap-1 text-red-600 hover:text-red-700"
                        >
                          <Trash2 size={14} />
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default function AccountsPage() {
  return (
    <ProtectedRoute>
      <AccountsContent />
    </ProtectedRoute>
  )
}
