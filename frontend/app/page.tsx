'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Smartphone, Zap, Building2, X, ArrowRight, Check } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  const router = useRouter()
  const { isAuthenticated } = useAuth()
  const [isSignupModalOpen, setIsSignupModalOpen] = useState(false)
  const [signupStep, setSignupStep] = useState<'account-type' | 'details'>('account-type')
  const [accountType, setAccountType] = useState<'individual' | 'organisation' | null>(null)
  const [hasSignedUp, setHasSignedUp] = useState(false)
  const [formData, setFormData] = useState({
    businessName: '',
    email: '',
    password: '',
    confirmPassword: '',
    ownerName: '',
  })

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard')
    }
  }, [isAuthenticated, router])

  const handleSelectAccountType = (type: 'individual' | 'organisation') => {
    setAccountType(type)
    setSignupStep('details')
  }

  const handleBackToType = () => {
    setSignupStep('account-type')
    setAccountType(null)
  }

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault()

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match')
      return
    }

    // Simulate signup success
    alert('Account created successfully!')
    setHasSignedUp(true)
    setIsSignupModalOpen(false)
    setSignupStep('account-type')
    setAccountType(null)
    setFormData({
      businessName: '',
      email: '',
      password: '',
      confirmPassword: '',
      ownerName: '',
    })
  }

  const openSignupModal = () => {
    setHasSignedUp(false)
    setIsSignupModalOpen(true)
    setSignupStep('account-type')
    setAccountType(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 flex items-center justify-center px-4 py-12">
      {/* Sign Up Modal */}
      {isSignupModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-card rounded-lg max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-foreground">
                {signupStep === 'account-type' ? 'Create Your Account' : `Create ${accountType === 'individual' ? 'Individual' : 'Organisation'} Account`}
              </h2>
              <button
                onClick={() => setIsSignupModalOpen(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X size={24} />
              </button>
            </div>

            {signupStep === 'account-type' ? (
              <>
                <p className="text-center text-muted-foreground mb-6">Choose the account type that fits your business</p>
                <div className="grid md:grid-cols-2 gap-4">
                  {/* Individual Card */}
                  <button
                    onClick={() => handleSelectAccountType('individual')}
                    className="border-2 border-border rounded-lg p-4 hover:border-orange-500 hover:shadow-lg transition-all text-left bg-white dark:bg-card"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Zap className="h-6 w-6 text-orange-500" />
                      <h3 className="text-lg font-bold text-foreground">Individual</h3>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">Perfect for single shop owners</p>
                    <ul className="space-y-1 text-sm mb-3">
                      <li className="flex items-center gap-1 text-foreground">
                        <Check className="h-3 w-3 text-green-600" /> Single Location
                      </li>
                      <li className="flex items-center gap-1 text-foreground">
                        <Check className="h-3 w-3 text-green-600" /> Owner + Staff
                      </li>
                      <li className="flex items-center gap-1 text-foreground">
                        <Check className="h-3 w-3 text-green-600" /> Sales & Inventory
                      </li>
                    </ul>
                    <p className="text-sm font-bold text-orange-600">₦2,999/month</p>
                  </button>

                  {/* Organisation Card */}
                  <button
                    onClick={() => handleSelectAccountType('organisation')}
                    className="border-2 border-border rounded-lg p-4 hover:border-blue-500 hover:shadow-lg transition-all text-left bg-white dark:bg-card relative"
                  >
                    <div className="absolute top-3 right-3 bg-blue-600 text-white px-2 py-0.5 rounded-full text-xs font-semibold">Popular</div>
                    <div className="flex items-center gap-2 mb-2">
                      <Building2 className="h-6 w-6 text-blue-600" />
                      <h3 className="text-lg font-bold text-foreground">Organisation</h3>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">For multi-branch businesses</p>
                    <ul className="space-y-1 text-sm mb-3">
                      <li className="flex items-center gap-1 text-foreground">
                        <Check className="h-3 w-3 text-green-600" /> Multiple Branches
                      </li>
                      <li className="flex items-center gap-1 text-foreground">
                        <Check className="h-3 w-3 text-green-600" /> Full Role System
                      </li>
                      <li className="flex items-center gap-1 text-foreground">
                        <Check className="h-3 w-3 text-green-600" /> Stock Transfers
                      </li>
                    </ul>
                    <p className="text-sm font-bold text-blue-600">₦9,999/month</p>
                  </button>
                </div>
              </>
            ) : (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleBackToType}
                  className="mb-4"
                >
                  ← Back to Plan Selection
                </Button>
                <p className="text-muted-foreground mb-4">Fill in your details to get started</p>

                <form onSubmit={handleSignup} className="space-y-4">
                  <div>
                    <Label className="text-sm font-semibold text-foreground block mb-1">
                      {accountType === 'individual' ? 'Shop Owner Name' : 'Business Name'}
                    </Label>
                    <Input
                      placeholder={accountType === 'individual' ? 'Your name' : 'Your business name'}
                      value={accountType === 'individual' ? formData.ownerName : formData.businessName}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          [accountType === 'individual' ? 'ownerName' : 'businessName']: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <div>
                    <Label className="text-sm font-semibold text-foreground block mb-1">Email Address</Label>
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <Label className="text-sm font-semibold text-foreground block mb-1">Password</Label>
                    <Input
                      type="password"
                      placeholder="Enter a strong password"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <Label className="text-sm font-semibold text-foreground block mb-1">Confirm Password</Label>
                    <Input
                      type="password"
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white gap-2">
                    Create Account
                    <ArrowRight size={16} />
                  </Button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      <div className="max-w-4xl w-full">
        {/* Header with Logo */}
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Smartphone className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">InvenTech</h1>
          </div>
          <Button variant="outline" onClick={openSignupModal}>
            Sign Up
          </Button>
        </div>

        {/* Main Content */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Inventory Management Made Simple</h2>
          <p className="text-xl text-muted-foreground mb-8">Start managing your electronics inventory efficiently today</p>
          <Button
            onClick={hasSignedUp ? () => router.push('/login') : openSignupModal}
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            {hasSignedUp ? 'Login' : 'Get Started'}
          </Button>
        </div>

        {/* Cards Section */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Individual Card */}
          <div className="border-2 border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-orange-100 dark:bg-orange-950 rounded-lg">
                <Zap className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Individual</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">Perfect for single shop owners</p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2 text-sm text-foreground">
                <span className="text-green-600">✓</span> Single Location
              </li>
              <li className="flex items-center gap-2 text-sm text-foreground">
                <span className="text-green-600">✓</span> Owner + Staff
              </li>
              <li className="flex items-center gap-2 text-sm text-foreground">
                <span className="text-green-600">✓</span> Sales & Inventory
              </li>
            </ul>
            <p className="text-lg font-bold text-orange-600 mb-4">₦2,999/month</p>
            <Button
              onClick={openSignupModal}
              variant="outline"
              className="w-full border-orange-600 text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-950/20"
            >
              {hasSignedUp ? 'Login →' : 'Create Account →'}
            </Button>
          </div>

          {/* Organisation Card */}
          <div className="border-2 border-blue-400 rounded-lg p-6 hover:shadow-lg transition-shadow relative">
            <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">Most Popular</div>
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-blue-100 dark:bg-blue-950 rounded-lg">
                <Building2 className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Organisation</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">For multi-branch businesses</p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2 text-sm text-foreground">
                <span className="text-green-600">✓</span> Multiple Branches
              </li>
              <li className="flex items-center gap-2 text-sm text-foreground">
                <span className="text-green-600">✓</span> Full Role System
              </li>
              <li className="flex items-center gap-2 text-sm text-foreground">
                <span className="text-green-600">✓</span> Stock Transfers
              </li>
            </ul>
            <p className="text-lg font-bold text-blue-600 mb-4">₦9,999/month</p>
            <Button
              onClick={openSignupModal}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              {hasSignedUp ? 'Login →' : 'Create Account →'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
