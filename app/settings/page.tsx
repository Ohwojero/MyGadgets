'use client'

import { ProtectedRoute } from '@/components/ProtectedRoute'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { User, Lock, Bell, Shield, Save } from 'lucide-react'

function SettingsContent() {
  const { user } = useAuth()

  return (
    <div className="space-y-6 p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="mt-1 text-muted-foreground">Manage your account and preferences</p>
      </div>

      <div className="grid gap-6 max-w-2xl">
        {/* Profile Section */}
        <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="rounded-lg bg-blue-100 dark:bg-blue-900/30 p-3">
              <User size={24} className="text-blue-600 dark:text-blue-400" />
            </div>
            <h2 className="text-xl font-semibold text-foreground">Profile Settings</h2>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground">Full Name</label>
                <Input value={user?.name} readOnly className="mt-1" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Email</label>
                <Input value={user?.email} readOnly className="mt-1" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Role</label>
              <Input
                value={user?.role.replace('_', ' ').toUpperCase()}
                readOnly
                className="mt-1"
              />
            </div>
            <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
              <Save size={16} />
              Update Profile
            </Button>
          </div>
        </div>

        {/* Security Section */}
        <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="rounded-lg bg-red-100 dark:bg-red-900/30 p-3">
              <Lock size={24} className="text-red-600 dark:text-red-400" />
            </div>
            <h2 className="text-xl font-semibold text-foreground">Security</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground">Current Password</label>
              <Input type="password" placeholder="Enter current password" className="mt-1" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground">New Password</label>
                <Input type="password" placeholder="Enter new password" className="mt-1" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Confirm Password</label>
                <Input type="password" placeholder="Confirm new password" className="mt-1" />
              </div>
            </div>
            <Button className="gap-2 bg-red-600 hover:bg-red-700">
              <Lock size={16} />
              Change Password
            </Button>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="rounded-lg bg-orange-100 dark:bg-orange-900/30 p-3">
              <Bell size={24} className="text-orange-600 dark:text-orange-400" />
            </div>
            <h2 className="text-xl font-semibold text-foreground">Notifications</h2>
          </div>

          <div className="space-y-4">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4" />
              <span className="text-foreground">Email notifications for sales</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4" />
              <span className="text-foreground">Low stock alerts</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4" />
              <span className="text-foreground">Transfer approvals</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" className="w-4 h-4" />
              <span className="text-foreground">Daily summary report</span>
            </label>
            <Button className="gap-2 bg-orange-600 hover:bg-orange-700">
              <Bell size={16} />
              Save Preferences
            </Button>
          </div>
        </div>

        {/* Privacy Section */}
        <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="rounded-lg bg-purple-100 dark:bg-purple-900/30 p-3">
              <Shield size={24} className="text-purple-600 dark:text-purple-400" />
            </div>
            <h2 className="text-xl font-semibold text-foreground">Privacy & Data</h2>
          </div>

          <div className="space-y-4">
            <p className="text-sm text-muted-foreground mb-4">
              Control how your data is used in the system
            </p>
            <Button variant="outline" className="w-full">
              Download My Data
            </Button>
            <Button variant="outline" className="w-full text-red-600 hover:text-red-700">
              Delete Account
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function SettingsPage() {
  return (
    <ProtectedRoute>
      <SettingsContent />
    </ProtectedRoute>
  )
}
