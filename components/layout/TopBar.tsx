'use client'

import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { RoleBadge } from '@/components/badges/RoleBadge'
import { Button } from '@/components/ui/button'
import { LogOut, User, Menu } from 'lucide-react'

interface TopBarProps {
  onMenuClick: () => void
}

export function TopBar({ onMenuClick }: TopBarProps) {
  const { user, logout } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  return (
    <header className="border-b border-border bg-white/50 dark:bg-card/50 backdrop-blur px-4 md:px-8 py-4 z-40">
      <div className="flex items-center justify-between gap-2 md:gap-4">
        {/* Mobile/Left Section */}
        <div className="flex items-center gap-2 md:gap-4 flex-1 md:flex-none">
          <Button
            variant="ghost"
            size="icon"
            onClick={onMenuClick}
            className="md:hidden flex-shrink-0"
          >
            <Menu size={20} />
          </Button>
          <div className="hidden md:block">
            <h2 className="text-lg font-semibold text-foreground">
              Welcome back, {user?.name}
            </h2>
            <p className="text-sm text-muted-foreground">
              {new Date().toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2 md:gap-6">
          <div className="hidden sm:flex items-center gap-3">
            <div className="flex flex-col items-end gap-1">
              <span className="text-sm font-medium text-foreground hidden md:block">{user?.email}</span>
              {user && <RoleBadge role={user.role} size="sm" />}
            </div>
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center flex-shrink-0">
              <User className="h-5 w-5 text-white" />
            </div>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="gap-2 text-muted-foreground hover:text-foreground hidden sm:flex"
          >
            <LogOut size={16} />
            <span>Logout</span>
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={handleLogout}
            className="sm:hidden flex-shrink-0"
          >
            <LogOut size={16} />
          </Button>
        </div>
      </div>
    </header>
  )
}
