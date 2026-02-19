'use client'

import { useEffect, useMemo, useState } from 'react'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { ExpensesList, ExpenseRecord } from '@/components/expenses/ExpensesList'
import { StatsCard } from '@/components/cards/StatsCard'
import { DollarSign, Home, Wifi, Plus, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/contexts/AuthContext'
import { useInventory } from '@/contexts/InventoryContext'
import { formatNaira } from '@/lib/formatters'
import { api } from '@/lib/api'

function ExpensesContent() {
  const { user } = useAuth()
  const { branches, branchNameById } = useInventory()
  const [expenses, setExpenses] = useState<ExpenseRecord[]>([])
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [editingExpenseId, setEditingExpenseId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    category: 'miscellaneous' as ExpenseRecord['category'],
    amount: '',
    description: '',
    paymentMethod: 'cash',
    date: new Date().toISOString().slice(0, 10),
    branchId: '',
  })

  useEffect(() => {
    if (!user) return
    api
      .get<any[]>('/expenses')
      .then((data) => {
        const mapped = data.map((expense) => ({
          id: expense.id,
          branch: expense.branchId ? branchNameById[expense.branchId] ?? 'Own Store' : 'Own Store',
          category: expense.category,
          amount: Number(expense.amount),
          description: expense.description,
          date: expense.date,
          paymentMethod: expense.paymentMethod,
        }))
        setExpenses(mapped)
      })
      .catch(() => undefined)
  }, [branchNameById, user])

  const visibleExpenses = useMemo(() => {
    if (!user) return expenses
    if (user.accountType === 'individual') return expenses.map((expense) => ({ ...expense, branch: 'Own Store' }))
    return expenses
  }, [expenses, user])

  const totals = useMemo(() => {
    const totalExpenses = visibleExpenses.reduce((sum, exp) => sum + exp.amount, 0)
    const rentAndUtilities = visibleExpenses
      .filter((exp) => exp.category === 'rent' || exp.category === 'electricity')
      .reduce((sum, exp) => sum + exp.amount, 0)
    const salaryExpense = visibleExpenses
      .filter((exp) => exp.category === 'salary')
      .reduce((sum, exp) => sum + exp.amount, 0)
    const miscellaneous = visibleExpenses
      .filter((exp) => exp.category === 'miscellaneous' || exp.category === 'internet')
      .reduce((sum, exp) => sum + exp.amount, 0)

    return { totalExpenses, rentAndUtilities, salaryExpense, miscellaneous }
  }, [visibleExpenses])

  const handleAddExpense = () => {
    const amount = Number(formData.amount)
    if (!formData.description.trim() || Number.isNaN(amount) || amount <= 0) return

    const payload = {
      category: formData.category,
      amount,
      description: formData.description.trim(),
      paymentMethod: formData.paymentMethod,
      date: formData.date,
      branchId: user?.accountType === 'individual' ? undefined : formData.branchId || undefined,
    }

    const request = editingExpenseId
      ? api.patch<any>(`/expenses/${editingExpenseId}`, payload)
      : api.post<any>('/expenses', payload)

    request
      .then((expense) => {
        const mapped: ExpenseRecord = {
          id: expense.id,
          branch: expense.branchId ? branchNameById[expense.branchId] ?? 'Own Store' : 'Own Store',
          category: expense.category,
          amount: Number(expense.amount),
          description: expense.description,
          date: expense.date,
          paymentMethod: expense.paymentMethod,
        }

        setExpenses((prev) =>
          editingExpenseId ? prev.map((item) => (item.id === mapped.id ? mapped : item)) : [mapped, ...prev],
        )
      })
      .finally(() => {
        setIsAddOpen(false)
        setEditingExpenseId(null)
        setFormData((prev) => ({
          ...prev,
          amount: '',
          description: '',
          paymentMethod: 'cash',
          date: new Date().toISOString().slice(0, 10),
        }))
      })
  }

  const handleEditExpense = (expense: ExpenseRecord) => {
    setEditingExpenseId(expense.id)
    setFormData({
      category: expense.category,
      amount: String(expense.amount),
      description: expense.description,
      paymentMethod: expense.paymentMethod as 'cash' | 'pos' | 'transfer',
      date: expense.date,
      branchId:
        branches.find((branch) => branch.name === expense.branch)?.id ?? '',
    })
    setIsAddOpen(true)
  }

  const handleDeleteExpense = (expenseId: string) => {
    if (user?.role === 'sales_staff') return
    api
      .del(`/expenses/${expenseId}`)
      .then(() => {
        setExpenses((prev) => prev.filter((expense) => expense.id !== expenseId))
      })
      .catch(() => undefined)
  }

  return (
    <div className="space-y-6 p-8">
      {isAddOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-card rounded-lg max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-foreground">{editingExpenseId ? 'Edit Expense' : 'Add Expense'}</h2>
              <button
                onClick={() => {
                  setIsAddOpen(false)
                  setEditingExpenseId(null)
                }}
                className="text-muted-foreground hover:text-foreground"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData((prev) => ({ ...prev, category: e.target.value as ExpenseRecord['category'] }))}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                >
                  <option value="rent">Rent</option>
                  <option value="electricity">Electricity</option>
                  <option value="salary">Salary</option>
                  <option value="internet">Internet</option>
                  <option value="miscellaneous">Miscellaneous</option>
                </select>
              </div>

              {user?.accountType !== 'individual' && user?.role !== 'branch_manager' && (
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Branch</label>
                  <select
                    value={formData.branchId}
                    onChange={(e) => setFormData((prev) => ({ ...prev, branchId: e.target.value }))}
                    className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                  >
                    <option value="">Select branch</option>
                    {branches.map((branch) => (
                      <option key={branch.id} value={branch.id}>{branch.name}</option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Amount</label>
                <input
                  type="number"
                  min="0"
                  value={formData.amount}
                  onChange={(e) => setFormData((prev) => ({ ...prev, amount: e.target.value }))}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                  placeholder="Enter amount"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Description</label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                  placeholder="Enter description"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Payment Method</label>
                <select
                  value={formData.paymentMethod}
                  onChange={(e) => setFormData((prev) => ({ ...prev, paymentMethod: e.target.value }))}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                >
                  <option value="cash">Cash</option>
                  <option value="pos">POS</option>
                  <option value="transfer">Transfer</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <Button
                variant="outline"
                onClick={() => {
                  setIsAddOpen(false)
                  setEditingExpenseId(null)
                }}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button onClick={handleAddExpense} className="flex-1 bg-blue-600 hover:bg-blue-700">
                {editingExpenseId ? 'Update Expense' : 'Save Expense'}
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Expense Management</h1>
          <p className="mt-1 text-muted-foreground">Track and manage branch expenses</p>
        </div>
        <Button onClick={() => setIsAddOpen(true)} className="gap-2 bg-blue-600 hover:bg-blue-700">
          <Plus size={18} />
          <span>Add Expense</span>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatsCard
          title="Total Expenses"
          value={formatNaira(totals.totalExpenses)}
          icon={DollarSign}
          color="red"
          subtitle="Current records"
        />
        <StatsCard
          title="Rent & Utilities"
          value={formatNaira(totals.rentAndUtilities)}
          icon={Home}
          color="orange"
          subtitle="Rent + electricity"
        />
        <StatsCard
          title="Salary Expense"
          value={formatNaira(totals.salaryExpense)}
          icon={Plus}
          color="blue"
          subtitle="Staff costs"
        />
        <StatsCard
          title="Miscellaneous"
          value={formatNaira(totals.miscellaneous)}
          icon={Wifi}
          color="purple"
          subtitle="Internet + other"
        />
      </div>

      <ExpensesList
        expenses={visibleExpenses}
        onEditExpense={handleEditExpense}
        onDeleteExpense={handleDeleteExpense}
        canDeleteExpense={user?.role !== 'sales_staff'}
      />
    </div>
  )
}

export default function ExpensesPage() {
  return (
    <ProtectedRoute requiredRoles={['super_admin', 'branch_manager', 'sales_staff']}>
      <ExpensesContent />
    </ProtectedRoute>
  )
}
