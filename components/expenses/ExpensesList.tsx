'use client'

import { Home, Zap, Users, Wifi, Package, Edit2, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Expense {
  id: string
  branch: string
  category: 'rent' | 'electricity' | 'salary' | 'internet' | 'miscellaneous'
  amount: number
  description: string
  date: string
  paymentMethod: string
}

const mockExpenses: Expense[] = [
  {
    id: '1',
    branch: 'Main Branch',
    category: 'rent',
    amount: 50000,
    description: 'Monthly rent - Feb 2024',
    date: '2024-02-01',
    paymentMethod: 'Bank Transfer',
  },
  {
    id: '2',
    branch: 'Main Branch',
    category: 'electricity',
    amount: 18500,
    description: 'Electricity bill - Feb 2024',
    date: '2024-02-05',
    paymentMethod: 'Online',
  },
  {
    id: '3',
    branch: 'West Branch',
    category: 'salary',
    amount: 42500,
    description: 'Staff salary - February',
    date: '2024-02-07',
    paymentMethod: 'Bank Transfer',
  },
  {
    id: '4',
    branch: 'Main Branch',
    category: 'internet',
    amount: 3500,
    description: 'Internet and WiFi - Feb 2024',
    date: '2024-02-08',
    paymentMethod: 'Auto Pay',
  },
  {
    id: '5',
    branch: 'South Branch',
    category: 'miscellaneous',
    amount: 5200,
    description: 'Store supplies and maintenance',
    date: '2024-02-09',
    paymentMethod: 'Cash',
  },
  {
    id: '6',
    branch: 'North Branch',
    category: 'rent',
    amount: 45000,
    description: 'Monthly rent - Feb 2024',
    date: '2024-02-01',
    paymentMethod: 'Bank Transfer',
  },
]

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

export function ExpensesList() {
  const totalExpenses = mockExpenses.reduce((sum, exp) => sum + exp.amount, 0)

  return (
    <div className="rounded-lg border border-border bg-white dark:bg-card overflow-hidden">
      <div className="px-6 py-4 border-b border-border bg-muted/50">
        <p className="text-sm font-semibold text-foreground">
          Total Expenses: ₦{totalExpenses.toLocaleString('en-NG')}
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Category</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Branch</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Description</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Payment Method</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Date</th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">Amount</th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockExpenses.map((expense) => {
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
                  <td className="px-6 py-4">
                    <p className="text-sm text-foreground">{expense.branch}</p>
                  </td>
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
                    <p className="font-semibold text-foreground">₦{expense.amount.toLocaleString('en-NG')}</p>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-950/20"
                      >
                        <Edit2 size={16} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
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
