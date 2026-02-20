import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import './globals.css'
import { AuthProvider } from '@/contexts/AuthContext'
import { InventoryProvider } from '@/contexts/InventoryContext'
import { Toaster } from '@/components/ui/toaster'
import { LocalStorageCleanup } from '@/components/LocalStorageCleanup'

const _geist = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ZicGlobal - Multi-Branch Inventory Management',
  description: 'Advanced electronics inventory management system for multi-branch phone & gadget stores',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <LocalStorageCleanup />
        <AuthProvider>
          <InventoryProvider>
            {children}
            <Toaster />
          </InventoryProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
