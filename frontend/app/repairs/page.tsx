'use client'

import { useState } from 'react'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { RepairsList } from '@/components/repairs/RepairsList'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

function RepairsContent() {
  const [activeTab, setActiveTab] = useState('jobs')

  return (
    <div className="space-y-6 p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Repair Management</h1>
        <p className="mt-1 text-muted-foreground">Track and manage device repair jobs</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="jobs">Repair Jobs</TabsTrigger>
          <TabsTrigger value="new">New Job</TabsTrigger>
        </TabsList>

        <TabsContent value="jobs" className="mt-6">
          <RepairsList />
        </TabsContent>

        <TabsContent value="new" className="mt-6">
          <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
            <h3 className="text-lg font-semibold text-foreground mb-6">Create New Repair Job</h3>
            <p className="text-muted-foreground">Repair job form will be implemented here</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default function RepairsPage() {
  return (
    <ProtectedRoute requiredRoles={['super_admin', 'branch_manager', 'technician']}>
      <RepairsContent />
    </ProtectedRoute>
  )
}
