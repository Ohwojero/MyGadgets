'use client'

import { useState } from 'react'
import { Wrench, Phone, User, Calendar, AlertCircle, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { StatusBadge } from '@/components/badges/StatusBadge'

interface RepairJob {
  id: string
  repairNumber: string
  customer: string
  phone: string
  imei: string
  problem: string
  technician: string
  status: 'pending' | 'in_progress' | 'completed' | 'collected'
  dateReceived: string
  estimatedCost: number
  spareParts: number
}

const mockRepairs: RepairJob[] = [
  {
    id: '1',
    repairNumber: 'REP-001',
    customer: 'Chinedu Okafor',
    phone: 'iPhone 14 Pro',
    imei: '357651234567890',
    problem: 'Screen cracked, battery low',
    technician: 'Tunde Adeyemi',
    status: 'in_progress',
    dateReceived: '2024-02-09',
    estimatedCost: 65000,
    spareParts: 2,
  },
  {
    id: '2',
    repairNumber: 'REP-002',
    customer: 'Amara Okoro',
    phone: 'Samsung Galaxy S23',
    imei: '357651234567891',
    problem: 'Phone not charging',
    technician: 'Tunde Adeyemi',
    status: 'completed',
    dateReceived: '2024-02-07',
    estimatedCost: 25000,
    spareParts: 1,
  },
  {
    id: '3',
    repairNumber: 'REP-003',
    customer: 'Oluwaseun Adekunle',
    phone: 'OnePlus 12',
    imei: '357651234567892',
    problem: 'Water damage',
    technician: 'Tunde Adeyemi',
    status: 'pending',
    dateReceived: '2024-02-11',
    estimatedCost: 45000,
    spareParts: 3,
  },
  {
    id: '4',
    repairNumber: 'REP-004',
    customer: 'Zainab Hassan',
    phone: 'Google Pixel 8',
    imei: '357651234567893',
    problem: 'Camera malfunction',
    technician: 'Tunde Adeyemi',
    status: 'collected',
    dateReceived: '2024-02-04',
    estimatedCost: 38000,
    spareParts: 1,
  },
  {
    id: '5',
    repairNumber: 'REP-005',
    customer: 'Emeka Nwosu',
    phone: 'iPhone 15 Pro',
    imei: '357651234567894',
    problem: 'Software issue, stuck on boot',
    technician: 'Tunde Adeyemi',
    status: 'in_progress',
    dateReceived: '2024-02-10',
    estimatedCost: 15000,
    spareParts: 0,
  },
]

const statusCardColors = {
  pending: 'from-orange-50 to-orange-100 dark:from-orange-950/30 dark:to-orange-900/30 border-orange-200 dark:border-orange-800',
  in_progress: 'from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/30 border-blue-200 dark:border-blue-800',
  completed: 'from-green-50 to-green-100 dark:from-green-950/30 dark:to-green-900/30 border-green-200 dark:border-green-800',
  collected: 'from-indigo-50 to-indigo-100 dark:from-indigo-950/30 dark:to-indigo-900/30 border-indigo-200 dark:border-indigo-800',
}

export function RepairsList() {
  const [selectedRepair, setSelectedRepair] = useState<RepairJob | null>(null)

  return (
    <>
      {/* Details Modal */}
      {selectedRepair && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-card rounded-lg max-w-lg w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground">{selectedRepair.repairNumber}</h2>
                <p className="text-sm text-muted-foreground mt-1">Repair Details</p>
              </div>
              <button
                onClick={() => setSelectedRepair(null)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-6">
              {/* Customer Section */}
              <div className="rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 p-4">
                <h3 className="text-sm font-semibold text-foreground mb-3">CUSTOMER INFORMATION</h3>
                <div className="space-y-2 text-sm">
                  <p><span className="text-muted-foreground">Name:</span> {selectedRepair.customer}</p>
                  <p><span className="text-muted-foreground">Phone:</span> {selectedRepair.phone}</p>
                </div>
              </div>

              {/* Device Section */}
              <div className="rounded-lg bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 p-4">
                <h3 className="text-sm font-semibold text-foreground mb-3">DEVICE INFORMATION</h3>
                <div className="space-y-2 text-sm">
                  <p><span className="text-muted-foreground">Model:</span> {selectedRepair.phone}</p>
                  <p className="font-mono"><span className="text-muted-foreground">IMEI:</span> {selectedRepair.imei}</p>
                </div>
              </div>

              {/* Problem & Status */}
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">PROBLEM DESCRIPTION</p>
                  <p className="text-sm text-foreground bg-muted/50 p-3 rounded">{selectedRepair.problem}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">STATUS</p>
                  <StatusBadge status={selectedRepair.status} />
                </div>
              </div>

              {/* Service Details */}
              <div className="rounded-lg bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 p-4">
                <h3 className="text-sm font-semibold text-foreground mb-3">SERVICE DETAILS</h3>
                <div className="space-y-2 text-sm">
                  <p><span className="text-muted-foreground">Technician:</span> {selectedRepair.technician}</p>
                  <p><span className="text-muted-foreground">Date Received:</span> {selectedRepair.dateReceived}</p>
                  <p><span className="text-muted-foreground">Estimated Cost:</span> ₦{selectedRepair.estimatedCost.toLocaleString('en-NG')}</p>
                  <p><span className="text-muted-foreground">Spare Parts:</span> {selectedRepair.spareParts} items</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t border-border">
                <Button
                  variant="outline"
                  onClick={() => setSelectedRepair(null)}
                  className="flex-1"
                >
                  Close
                </Button>
                <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
                  Edit Repair
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

    <div className="space-y-4">
      {mockRepairs.map((repair) => (
        <div
          key={repair.id}
          className={`rounded-lg border bg-gradient-to-r p-6 ${statusCardColors[repair.status]}`}
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <p className="font-mono font-semibold text-foreground">{repair.repairNumber}</p>
                <StatusBadge status={repair.status} size="sm" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-white/50 dark:bg-black/20 p-2 mt-0.5">
                    <User size={16} className="text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">CUSTOMER</p>
                    <p className="font-semibold text-foreground">{repair.customer}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-white/50 dark:bg-black/20 p-2 mt-0.5">
                    <Phone size={16} className="text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">DEVICE</p>
                    <p className="font-semibold text-foreground">{repair.phone}</p>
                    <p className="text-xs text-muted-foreground font-mono mt-1">{repair.imei}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-white/50 dark:bg-black/20 p-2 mt-0.5">
                    <Wrench size={16} className="text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">TECHNICIAN</p>
                    <p className="font-semibold text-foreground">{repair.technician}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg bg-white/30 dark:bg-black/30 p-3 mb-4">
                <p className="text-xs font-medium text-muted-foreground mb-1">PROBLEM DESCRIPTION</p>
                <p className="text-sm text-foreground">{repair.problem}</p>
              </div>

              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Calendar size={12} />
                    DATE RECEIVED
                  </p>
                  <p className="font-semibold text-foreground mt-1">{repair.dateReceived}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">ESTIMATED COST</p>
                  <p className="font-semibold text-foreground mt-1">₦{repair.estimatedCost.toLocaleString('en-NG')}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">SPARE PARTS</p>
                  <p className="font-semibold text-foreground mt-1">{repair.spareParts} items</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2 ml-4">
              {repair.status === 'pending' && (
                <Button
                  variant="outline"
                  className="border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950/20"
                >
                  Start Repair
                </Button>
              )}
              {repair.status === 'in_progress' && (
                <Button
                  variant="outline"
                  className="border-green-200 dark:border-green-800 text-green-700 dark:text-green-300 hover:bg-green-50 dark:hover:bg-green-950/20"
                >
                  Mark Complete
                </Button>
              )}
              {repair.status === 'completed' && (
                <Button
                  variant="outline"
                  className="border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/20"
                >
                  Mark Collected
                </Button>
              )}
              <Button variant="ghost" size="sm" onClick={() => setSelectedRepair(repair)}>
                View Details
              </Button>
            </div>
          </div>
        </div>
        ))}
      </div>
    </>
  )
}
