'use client'

import { Check, ShoppingCart, Zap, Building2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border bg-white/80 dark:bg-card/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 p-2">
              <ShoppingCart className="h-5 w-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-foreground">InvenTech</h1>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="outline">Sign In</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-5xl font-bold text-foreground mb-6">
          Inventory Management Made Simple
        </h2>
        <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
          Whether you're running a single phone shop or managing multiple branches, InvenTech has the perfect plan for your business.
        </p>
      </section>

      {/* Pricing Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h3 className="text-3xl font-bold text-foreground text-center mb-12">
          Simple, Transparent Pricing
        </h3>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Individual Plan */}
          <div className="rounded-lg border border-border bg-white dark:bg-card p-8 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="h-6 w-6 text-orange-500" />
              <h4 className="text-2xl font-bold text-foreground">Individual</h4>
            </div>
            <p className="text-muted-foreground mb-6">Perfect for single shop owners</p>

            <div className="mb-6">
              <span className="text-5xl font-bold text-foreground">₦2,999</span>
              <span className="text-muted-foreground">/month</span>
            </div>

            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-600" />
                <span className="text-foreground">Single Location</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-600" />
                <span className="text-foreground">Owner + Staff Management</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-600" />
                <span className="text-foreground">Sales & POS System</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-600" />
                <span className="text-foreground">Inventory Tracking</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-600" />
                <span className="text-foreground">Repair Management</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-600" />
                <span className="text-foreground">Reports & Analytics</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-600" />
                <span className="text-foreground">Expense Tracking</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="h-5 w-5" />
                <span className="text-muted-foreground line-through">Multiple Branches</span>
              </li>
            </ul>

            <Link href="/signup?type=individual">
              <Button className="w-full bg-orange-600 hover:bg-orange-700">
                Create Account
              </Button>
            </Link>
          </div>

          {/* Organization Plan */}
          <div className="rounded-lg border-2 border-blue-600 bg-white dark:bg-card p-8 shadow-lg relative">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                Most Popular
              </span>
            </div>

            <div className="flex items-center gap-2 mb-4">
              <Building2 className="h-6 w-6 text-blue-600" />
              <h4 className="text-2xl font-bold text-foreground">Organization</h4>
            </div>
            <p className="text-muted-foreground mb-6">For growing businesses with multiple locations</p>

            <div className="mb-6">
              <span className="text-5xl font-bold text-foreground">₦9,999</span>
              <span className="text-muted-foreground">/month</span>
            </div>

            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-600" />
                <span className="text-foreground">Multiple Branches</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-600" />
                <span className="text-foreground">Super Admin + Branch Manager</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-600" />
                <span className="text-foreground">Sales Staff + Technicians</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-600" />
                <span className="text-foreground">Sales & POS System</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-600" />
                <span className="text-foreground">Inventory Management</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-600" />
                <span className="text-foreground">Stock Transfers</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-600" />
                <span className="text-foreground">Advanced Reports & Analytics</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-600" />
                <span className="text-foreground">Complete Repair Management</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-600" />
                <span className="text-foreground">Multi-Branch Expense Tracking</span>
              </li>
            </ul>

            <Link href="/signup?type=organisation">
              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                Create Account
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white dark:bg-card/50 py-16 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-foreground text-center mb-12">
            Why Choose InvenTech?
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6">
              <div className="h-12 w-12 rounded-lg bg-blue-100 dark:bg-blue-900 flex items-center justify-center mb-4">
                <ShoppingCart className="h-6 w-6 text-blue-600" />
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-2">Easy to Use</h4>
              <p className="text-muted-foreground">Intuitive interface designed for busy shop owners and staff</p>
            </div>

            <div className="p-6">
              <div className="h-12 w-12 rounded-lg bg-green-100 dark:bg-green-900 flex items-center justify-center mb-4">
                <Check className="h-6 w-6 text-green-600" />
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-2">Real-time Tracking</h4>
              <p className="text-muted-foreground">Track inventory, sales, and profits in real-time across all locations</p>
            </div>

            <div className="p-6">
              <div className="h-12 w-12 rounded-lg bg-purple-100 dark:bg-purple-900 flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-purple-600" />
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-2">Affordable</h4>
              <p className="text-muted-foreground">Plans for businesses of all sizes with no hidden fees</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
          <p>&copy; 2024 InvenTech. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
