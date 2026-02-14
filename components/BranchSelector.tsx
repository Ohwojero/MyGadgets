'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { MapPin, Users } from 'lucide-react'

interface Branch {
  id: string
  name: string
  city: string
  staff: number
}

const branches: Branch[] = [
  {
    id: 'branch-1',
    name: 'Main Branch',
    city: 'Lagos',
    staff: 12,
  },
  {
    id: 'branch-2',
    name: 'West Branch',
    city: 'Lagos',
    staff: 8,
  },
  {
    id: 'branch-3',
    name: 'South Branch',
    city: 'Ibadan',
    staff: 10,
  },
  {
    id: 'branch-4',
    name: 'North Branch',
    city: 'Abuja',
    staff: 9,
  },
  {
    id: 'branch-5',
    name: 'East Branch',
    city: 'Port Harcourt',
    staff: 11,
  },
]

interface BranchSelectorProps {
  onSelectBranch: (branchId: string, branchName: string) => void
  isOpen: boolean
}

export function BranchSelector({ onSelectBranch, isOpen }: BranchSelectorProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-card rounded-lg max-w-2xl w-full p-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-2">Select Your Branch</h2>
          <p className="text-muted-foreground">Choose the branch you want to work with</p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {branches.map((branch) => (
            <button
              key={branch.id}
              onClick={() => onSelectBranch(branch.id, branch.name)}
              className="rounded-lg border-2 border-border p-6 text-left hover:border-blue-500 hover:shadow-lg transition-all bg-white dark:bg-card/50 group"
            >
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-blue-600 transition-colors">
                    {branch.name}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                    <MapPin size={14} />
                    {branch.city}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground border-t border-border pt-3">
                  <Users size={14} />
                  <span>{branch.staff} staff members</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-6 text-center text-sm text-muted-foreground">
          Select a branch to continue with your login
        </div>
      </div>
    </div>
  )
}
