'use client'

import { ProtectedRoute } from '@/components/ProtectedRoute'
import { ExpensesList } from '@/components/expenses/ExpensesList'
import { StatsCard } from '@/components/cards/StatsCard'
import { DollarSign, Home, Zap, Wifi, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

function ExpensesContent() {
  return (
    <div className="space-y-6 p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Expense Management</h1>
          <p className="mt-1 text-muted-foreground">Track and manage branch expenses</p>
        </div>
        <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
          <Plus size={18} />
          <span>Add Expense</span>
        </Button>
      </div>

      {/* Monthly Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatsCard
          title="Total Expenses"
          value="₦2,345,000"
          icon={DollarSign}
          color="red"
          subtitle="This month"
        />
        <StatsCard
          title="Rent & Utilities"
          value="₦1,200,000"
          icon={Home}
          color="orange"
          subtitle="Fixed costs"
        />
        <StatsCard
          title="Salary Expense"
          value="₦850,000"
          icon={Plus}
          color="blue"
          subtitle="Staff costs"
        />
        <StatsCard
          title="Miscellaneous"
          value="₦295,000"
          icon={Wifi}
          color="purple"
          subtitle="Other costs"
        />
      </div>

      <ExpensesList />
    </div>
  )
}

export default function ExpensesPage() {
  return (
    <ProtectedRoute requiredRoles={['super_admin', 'branch_manager']}>
      <ExpensesContent />
    </ProtectedRoute>
  )
}
