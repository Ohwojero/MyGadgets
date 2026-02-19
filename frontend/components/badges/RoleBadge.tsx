import { UserRole } from '@/types'

interface RoleBadgeProps {
  role: UserRole
  size?: 'sm' | 'md' | 'lg'
}

const roleStyles: Record<UserRole, { bg: string; text: string; label: string }> = {
  super_admin: {
    bg: 'bg-red-100 dark:bg-red-900/30',
    text: 'text-red-700 dark:text-red-300',
    label: 'Super Admin',
  },
  branch_manager: {
    bg: 'bg-blue-100 dark:bg-blue-900/30',
    text: 'text-blue-700 dark:text-blue-300',
    label: 'Branch Manager',
  },
  sales_staff: {
    bg: 'bg-green-100 dark:bg-green-900/30',
    text: 'text-green-700 dark:text-green-300',
    label: 'Sales Staff',
  },
  technician: {
    bg: 'bg-purple-100 dark:bg-purple-900/30',
    text: 'text-purple-700 dark:text-purple-300',
    label: 'Technician',
  },
  platform_owner: {
    bg: 'bg-indigo-100 dark:bg-indigo-900/30',
    text: 'text-indigo-700 dark:text-indigo-300',
    label: 'Platform Owner',
  },
}

const sizeStyles = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-3 py-1 text-sm',
  lg: 'px-4 py-2 text-base',
}

export function RoleBadge({ role, size = 'md' }: RoleBadgeProps) {
  const style = roleStyles[role]

  return (
    <span className={`inline-block rounded-full font-semibold ${style.bg} ${style.text} ${sizeStyles[size]}`}>
      {style.label}
    </span>
  )
}
