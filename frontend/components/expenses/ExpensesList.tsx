'use client'

import { Home, Zap, Users, Wifi, Package, Edit2, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/contexts/AuthContext'
import { formatNaira } from '@/lib/formatters'

export interface ExpenseRecord {
  id: string
  branch: string
  category: 'rent' | 'electricity' | 'salary' | 'internet' | 'miscellaneous'
  amount: number
  description: string
  date: string
  paymentMethod: string
}

const categoryInfo = {
  rent: {
    icon: Home,
    label: 'Rent',
    color: 'from-red-50 to-red-100 dark:from-red-950/30 dark:to-red-900/30 border-red-200 dark:border-red-800 text-red-900 dark:text-red-100',
  },
  electricity: {
    icon: Zap,
    label: 'Electricity',
    color: 'from-yellow-50 to-yellow-100 dark:from-yellow-950/30 dark:to-yellow-900/30 border-yellow-200 dark:border-yellow-800 text-yellow-900 dark:text-yellow-100',
  },
  salary: {
    icon: Users,
    label: 'Salary',
    color: 'from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/30 border-blue-200 dark:border-blue-800 text-blue-900 dark:text-blue-100',
  },
  internet: {
    icon: Wifi,
    label: 'Internet',
    color: 'from-purple-50 to-purple-100 dark:from-purple-950/30 dark:to-purple-900/30 border-purple-200 dark:border-purple-800 text-purple-900 dark:text-purple-100',
  },
  miscellaneous: {
    icon: Package,
    label: 'Miscellaneous',
    color: 'from-orange-50 to-orange-100 dark:from-orange-950/30 dark:to-orange-900/30 border-orange-200 dark:border-orange-800 text-orange-900 dark:text-orange-100',
  },
}

interface ExpensesListProps {
  expenses?: ExpenseRecord[]
  onEditExpense?: (expense: ExpenseRecord) => void
  onDeleteExpense?: (expenseId: string) => void
  canDeleteExpense?: boolean
}

export function ExpensesList({
  expenses = [],
  onEditExpense,
  onDeleteExpense,
  canDeleteExpense = true,
}: ExpensesListProps) {
  const { user } = useAuth()
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0)
  const showBranchColumn = user?.accountType !== 'individual'

  return (
    <div className="rounded-lg border border-border bg-white dark:bg-card overflow-hidden">
      <div className="px-6 py-4 border-b border-border bg-muted/50">
        <p className="text-sm font-semibold text-foreground">
          Total Expenses: {formatNaira(totalExpenses)}
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Category</th>
              {showBranchColumn && (
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Branch</th>
              )}
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Description</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Payment Method</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Date</th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">Amount</th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense) => {
              const category = categoryInfo[expense.category]
              const Icon = category.icon

              return (
                <tr key={expense.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`rounded-lg bg-gradient-to-br ${category.color} border p-2`}>
                        <Icon size={18} />
                      </div>
                      <span className="font-medium text-foreground">{category.label}</span>
                    </div>
                  </td>
                  {showBranchColumn && (
                    <td className="px-6 py-4">
                      <p className="text-sm text-foreground">{expense.branch}</p>
                    </td>
                  )}
                  <td className="px-6 py-4">
                    <p className="text-sm text-muted-foreground">{expense.description}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-foreground">{expense.paymentMethod}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-muted-foreground">{expense.date}</p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <p className="font-semibold text-foreground">{formatNaira(expense.amount)}</p>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEditExpense?.(expense)}
                        className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-950/20"
                      >
                        <Edit2 size={16} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDeleteExpense?.(expense.id)}
                        disabled={!canDeleteExpense}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20"
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
