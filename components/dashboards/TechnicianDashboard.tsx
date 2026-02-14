'use client'

import { StatsCard } from '@/components/cards/StatsCard'
import { Wrench, Clock, CheckCircle, AlertCircle } from 'lucide-react'
import { RecentActivityWidget } from '@/components/widgets/RecentActivityWidget'

export function TechnicianDashboard() {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Repair Dashboard</h1>
        <p className="mt-1 text-muted-foreground">Your repair jobs and assignments</p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatsCard
          title="Total Jobs"
          value="28"
          icon={Wrench}
          color="blue"
          subtitle="Completed"
        />
        <StatsCard
          title="In Progress"
          value="5"
          icon={Clock}
          color="orange"
          subtitle="Currently assigned"
        />
        <StatsCard
          title="Completed Today"
          value="3"
          icon={CheckCircle}
          color="green"
          subtitle="Repair jobs"
        />
        <StatsCard
          title="Pending Approval"
          value="2"
          icon={AlertCircle}
          color="red"
          subtitle="Awaiting review"
        />
      </div>

      {/* Activities */}
      <RecentActivityWidget />
    </>
  )
}
