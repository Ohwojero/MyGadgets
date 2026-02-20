'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { cn } from '@/lib/utils'
import {
  BarChart3,
  Home,
  Users,
  Package,
  ShoppingCart,
  Repeat2,
  Wrench,
  FileText,
  DollarSign,
  Settings,
  Smartphone,
} from 'lucide-react'

interface MenuItem {
  label: string
  href: string
  icon: React.ComponentType<{ size: number; className?: string }>
  roles: string[]
  accountTypes?: ('individual' | 'organisation')[]
  children?: MenuItem[]
}

const menuItems: MenuItem[] = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: Home,
    roles: ['super_admin', 'branch_manager', 'sales_staff', 'technician', 'platform_owner'],
  },
  {
    label: 'Platform Analytics',
    href: '/admin',
    icon: BarChart3,
    roles: ['platform_owner'],
  },
  {
    label: 'Accounts',
    href: '/accounts',
    icon: Users,
    roles: ['platform_owner'],
  },
  {
    label: 'Branches',
    href: '/branches',
    icon: Package,
    roles: ['super_admin'],
    accountTypes: ['organisation'],
  },
  {
    label: 'Staff Management',
    href: '/staff',
    icon: Users,
    roles: ['super_admin', 'branch_manager'],
  },
  {
    label: 'Inventory',
    href: '/inventory/phones',
    icon: Smartphone,
    roles: ['super_admin', 'branch_manager'],
  },
  {
    label: 'Accessories',
    href: '/inventory/accessories',
    icon: Package,
    roles: ['super_admin', 'branch_manager', 'sales_staff'],
  },
  {
    label: 'Sales',
    href: '/sales',
    icon: ShoppingCart,
    roles: ['super_admin', 'branch_manager', 'sales_staff'],
  },
  {
    label: 'Stock Transfer',
    href: '/transfers',
    icon: Repeat2,
    roles: ['super_admin', 'branch_manager'],
    accountTypes: ['organisation'],
  },
  {
    label: 'Repairs',
    href: '/repairs',
    icon: Wrench,
    roles: ['super_admin', 'branch_manager', 'technician'],
  },
  {
    label: 'Reports',
    href: '/reports',
    icon: BarChart3,
    roles: ['super_admin', 'branch_manager'],
  },
  {
    label: 'Expenses',
    href: '/expenses',
    icon: DollarSign,
    roles: ['super_admin', 'branch_manager', 'sales_staff'],
  },
  {
    label: 'Settings',
    href: '/settings',
    icon: Settings,
    roles: ['super_admin'],
  },
]

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname()
  const { user } = useAuth()

  const visibleItems = menuItems.filter((item) => {
    if (!user) return false
    
    const roleMatch = item.roles.includes(user.role)
    const accountTypeMatch = !item.accountTypes || item.accountTypes.includes(user.accountType)
    
    return roleMatch && accountTypeMatch
  })

  return (
    <aside
      className={cn(
        'fixed left-0 top-20 z-40 h-[calc(100vh-80px)] w-64 border-r border-border bg-sidebar transition-transform duration-300 ease-in-out md:relative md:top-0 md:h-screen md:translate-x-0',
        isOpen ? 'translate-x-0' : '-translate-x-full'
      )}
    >
      <div className="hidden md:flex h-20 flex-col items-start justify-center border-b border-sidebar-border px-6 gap-2">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 p-2">
            <Smartphone className="h-5 w-5 text-white" />
          </div>
          <h1 className="text-lg font-bold text-sidebar-foreground">InvenTech</h1>
        </div>
        {user && user.role !== 'platform_owner' && (
          <div className={cn(
            "px-2.5 py-1 rounded-full text-xs font-semibold ml-9",
            user.accountType === 'individual' 
              ? "bg-orange-100 dark:bg-orange-950/40 text-orange-600"
              : "bg-blue-100 dark:bg-blue-950/40 text-blue-600"
          )}>
            {user.accountType === 'individual' ? 'Individual' : 'Organisation'}
          </div>
        )}
      </div>

      <nav className="space-y-1 px-3 py-4 md:py-6">
        {visibleItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
          const Icon = item.icon

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                'flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent/50'
              )}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
