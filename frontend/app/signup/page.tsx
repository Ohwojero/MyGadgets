'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ShoppingCart, ArrowRight, Building2, Zap } from 'lucide-react'
import Link from 'next/link'
import { api } from '@/lib/api'

export default function SignupPage() {
  const router = useRouter()
  const [step, setStep] = useState<'account-type' | 'details'>('account-type')
  const [accountType, setAccountType] = useState<'individual' | 'organisation' | null>(null)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    businessName: '',
    email: '',
    password: '',
    confirmPassword: '',
    ownerName: '',
  })

  const handleSelectAccountType = (type: 'individual' | 'organisation') => {
    setAccountType(type)
    setStep('details')
  }

  const handleBackToType = () => {
    setStep('account-type')
    setAccountType(null)
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    
    alert('Form submitted - check console')
    console.log('=== FORM SUBMITTED ===')
    console.log('Account Type:', accountType)
    console.log('Form Data:', formData)

    if (formData.password !== formData.confirmPassword) {
      alert('❌ Passwords do not match')
      return
    }

    setLoading(true)

    const payload = {
      email: formData.email,
      name: accountType === 'individual' ? formData.ownerName : formData.businessName,
      password: formData.password,
      role: 'super_admin',
      accountType: accountType === 'individual' ? 'individual' : 'organisation',
      storeName: accountType === 'individual' ? formData.ownerName : formData.businessName,
    }
    
    console.log('Payload:', payload)
    console.log('Making request to:', 'http://localhost:4000/api/auth/register')

    try {
      const response = await api.post('/auth/register', payload)
      console.log('Response:', response)
      alert('✅ Account created successfully!')
      router.push('/login')
    } catch (error: any) {
      console.error('Error:', error)
      alert('❌ ' + (error?.message || 'Failed to create account'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border bg-white/80 dark:bg-card/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80">
            <div className="rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 p-2">
              <ShoppingCart className="h-5 w-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-foreground">InvenTech</h1>
          </Link>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {step === 'account-type' ? (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-foreground mb-2">Create Your Account</h2>
              <p className="text-muted-foreground">Choose the account type that fits your business</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Individual Plan Card */}
              <button
                onClick={() => handleSelectAccountType('individual')}
                className="rounded-lg border-2 border-border p-8 text-left hover:border-orange-500 hover:shadow-lg transition-all bg-white dark:bg-card group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Zap className="h-8 w-8 text-orange-500" />
                  <h3 className="text-2xl font-bold text-foreground">Individual</h3>
                </div>
                <p className="text-muted-foreground mb-6">Perfect for single shop owners</p>
                <ul className="space-y-3 mb-8 text-sm">
                  <li className="flex items-center gap-2 text-foreground">
                    <Check className="h-4 w-4 text-green-600" />
                    Single Location
                  </li>
                  <li className="flex items-center gap-2 text-foreground">
                    <Check className="h-4 w-4 text-green-600" />
                    Owner + Staff
                  </li>
                  <li className="flex items-center gap-2 text-foreground">
                    <Check className="h-4 w-4 text-green-600" />
                    Sales & Inventory
                  </li>
                  <li className="flex items-center gap-2 text-foreground">
                    <Check className="h-4 w-4 text-green-600" />
                    ₦2,999/month
                  </li>
                </ul>
                <div className="flex items-center gap-2 text-orange-600 group-hover:translate-x-1 transition-transform">
                  <span>Get Started</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </button>

              {/* Organisation Plan Card */}
              <button
                onClick={() => handleSelectAccountType('organisation')}
                className="rounded-lg border-2 border-border p-8 text-left hover:border-blue-500 hover:shadow-lg transition-all bg-white dark:bg-card group relative"
              >
                <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  Most Popular
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <Building2 className="h-8 w-8 text-blue-600" />
                  <h3 className="text-2xl font-bold text-foreground">Organisation</h3>
                </div>
                <p className="text-muted-foreground mb-6">For multi-branch businesses</p>
                <ul className="space-y-3 mb-8 text-sm">
                  <li className="flex items-center gap-2 text-foreground">
                    <Check className="h-4 w-4 text-green-600" />
                    Multiple Branches
                  </li>
                  <li className="flex items-center gap-2 text-foreground">
                    <Check className="h-4 w-4 text-green-600" />
                    Full Role System
                  </li>
                  <li className="flex items-center gap-2 text-foreground">
                    <Check className="h-4 w-4 text-green-600" />
                    Stock Transfers
                  </li>
                  <li className="flex items-center gap-2 text-foreground">
                    <Check className="h-4 w-4 text-green-600" />
                    ₦9,999/month
                  </li>
                </ul>
                <div className="flex items-center gap-2 text-blue-600 group-hover:translate-x-1 transition-transform">
                  <span>Get Started</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </button>
            </div>

            <div className="text-center">
              <p className="text-muted-foreground">
                Already have an account?{' '}
                <Link href="/login" className="text-blue-600 hover:underline font-semibold">
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleBackToType}
                className="mb-6"
              >
                ← Back to Plan Selection
              </Button>
              <h2 className="text-3xl font-bold text-foreground mb-2">
                Create {accountType === 'individual' ? 'Individual' : 'Organisation'} Account
              </h2>
              <p className="text-muted-foreground">Fill in your details to get started</p>
            </div>

            <form onSubmit={handleSignup} className="space-y-6 bg-white dark:bg-card rounded-lg p-8 border border-border">
              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">
                  {accountType === 'individual' ? 'Shop Owner Name' : 'Business Name'}
                </label>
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
                <label className="text-sm font-semibold text-foreground block mb-2">Email Address</label>
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">Password</label>
                <Input
                  type="password"
                  placeholder="Enter a strong password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">Confirm Password</label>
                <Input
                  type="password"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  required
                />
              </div>

              <Button 
                type="submit" 
                disabled={loading} 
                className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white gap-2"
                onClick={(e) => {
                  console.log('Button clicked!')
                  alert('Button clicked!')
                }}
              >
                {loading ? 'Creating Account...' : 'Create Account'}
                <ArrowRight size={18} />
              </Button>

              <p className="text-sm text-muted-foreground text-center">
                By creating an account, you agree to our Terms of Service and Privacy Policy
              </p>
            </form>

            <div className="text-center text-muted-foreground">
              Already have an account?{' '}
              <Link href="/login" className="text-blue-600 hover:underline font-semibold">
                Sign In
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function Check({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  )
}
