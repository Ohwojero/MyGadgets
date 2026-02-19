'use client'

import { Button } from '@/components/ui/button'

interface TransfersListProps {
  mode?: 'list' | 'form'
}

export function TransfersList({ mode = 'list' }: TransfersListProps) {
  return (
    <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
      <h3 className="text-lg font-semibold text-foreground mb-2">
        Stock Transfers
      </h3>
      <p className="text-sm text-muted-foreground mb-4">
        Transfers are not available yet. Backend endpoints are required to enable this feature.
      </p>
      {mode === 'list' && (
        <Button variant="outline" disabled>
          Create Transfer
        </Button>
      )}
    </div>
  )
}
