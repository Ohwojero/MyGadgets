'use client'

import { AlertCircle, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function SuspendedAccountModal() {
  const whatsappNumber = '09020266783'
  const whatsappLink = `https://wa.me/234${whatsappNumber.slice(1)}`

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="max-w-md w-full mx-4 bg-white dark:bg-card rounded-xl shadow-2xl border-2 border-red-500 p-8">
        <div className="flex flex-col items-center text-center space-y-6">
          {/* Icon */}
          <div className="w-20 h-20 rounded-full bg-red-100 dark:bg-red-950 flex items-center justify-center">
            <AlertCircle className="w-12 h-12 text-red-600" />
          </div>

          {/* Title */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-2">
              Account Suspended
            </h2>
            <p className="text-muted-foreground">
              Your subscription payment is overdue
            </p>
          </div>

          {/* Message */}
          <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg p-4 w-full">
            <p className="text-sm text-foreground mb-2">
              Your account has been suspended due to non-payment of monthly subscription.
            </p>
            <p className="text-sm text-foreground font-semibold">
              Please contact customer support to make payment and reactivate your account.
            </p>
          </div>

          {/* Contact Button */}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full"
          >
            <Button className="w-full h-12 bg-green-600 hover:bg-green-700 text-white gap-2">
              <MessageCircle size={20} />
              Contact Support on WhatsApp
            </Button>
          </a>

          {/* Phone Number */}
          <div className="text-sm text-muted-foreground">
            <p>WhatsApp: <span className="font-semibold text-foreground">{whatsappNumber}</span></p>
          </div>
        </div>
      </div>
    </div>
  )
}
