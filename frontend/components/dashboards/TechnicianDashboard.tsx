'use client'

import { useEffect, useState } from 'react'
import { StatsCard } from '@/components/cards/StatsCard'
import { Wrench, Clock, CheckCircle, AlertCircle } from 'lucide-react'
import { api } from '@/lib/api'

export function TechnicianDashboard() {
  const [apiHealthy, setApiHealthy] = useState(false)
  const [checkedAt, setCheckedAt] = useState<string>('Not checked')

  useEffect(() => {
    api
      .get('/health')
      .then(() => {
        setApiHealthy(true)
        setCheckedAt(new Date().toLocaleString('en-NG'))
      })
      .catch(() => {
        setApiHealthy(false)
        setCheckedAt(new Date().toLocaleString('en-NG'))
      })
  }, [])

  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Repair Dashboard</h1>
        <p className="mt-1 text-muted-foreground">
          Backend connection is live. Repair job endpoints are still pending implementation.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatsCard
          title="API Status"
          value={apiHealthy ? 'Online' : 'Offline'}
          icon={CheckCircle}
          color={apiHealthy ? 'green' : 'red'}
          subtitle={checkedAt}
        />
        <StatsCard
          title="Repair Jobs"
          value="Pending API"
          icon={Wrench}
          color="blue"
          subtitle="Endpoint not available"
        />
        <StatsCard
          title="In Progress"
          value="Pending API"
          icon={Clock}
          color="orange"
          subtitle="Endpoint not available"
        />
        <StatsCard
          title="Alerts"
          value="Pending API"
          icon={AlertCircle}
          color="red"
          subtitle="Endpoint not available"
        />
      </div>

      <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
        <h3 className="text-lg font-semibold text-foreground mb-2">Repairs Integration Status</h3>
        <p className="text-sm text-muted-foreground">
          This frontend is connected to live backend services, but repair-specific REST endpoints are not yet present in the backend.
        </p>
      </div>
    </>
  )
}
