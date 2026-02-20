'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ShoppingCart, ArrowRight, Building2, Zap } from 'lucide-react'
import Link from 'next/link'
import { api } from '@/lib/api'

export default function Home() {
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

    try {
      await api.post('/auth/register', payload)
      alert('✅ Account created successfully!')
      router.push('/login')
    } catch (error: any) {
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
          <Link href="/login">
            <Button variant="outline">Sign In</Button>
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
                className="rounded-xl border-2 border-orange-500 p-8 text-left hover:border-orange-600 hover:shadow-xl hover:shadow-orange-500/20 transition-all bg-gradient-to-br from-orange-50 to-white dark:from-orange-950/20 dark:to-card group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full -mr-16 -mt-16"></div>
                <div className="flex items-center gap-3 mb-4 relative">
                  <div className="p-3 bg-orange-100 dark:bg-orange-950 rounded-lg">
                    <Zap className="h-6 w-6 text-orange-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">Individual</h3>
                </div>
                <p className="text-muted-foreground mb-6 relative">Perfect for single shop owners</p>
                <ul className="space-y-3 mb-8 text-sm relative">
                  <li className="flex items-center gap-2 text-foreground">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 dark:bg-green-950 flex items-center justify-center">
                      <Check className="h-3 w-3 text-green-600" />
                    </div>
                    <span>Single Location</span>
                  </li>
                  <li className="flex items-center gap-2 text-foreground">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 dark:bg-green-950 flex items-center justify-center">
                      <Check className="h-3 w-3 text-green-600" />
                    </div>
                    <span>Owner + Staff</span>
                  </li>
                  <li className="flex items-center gap-2 text-foreground">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 dark:bg-green-950 flex items-center justify-center">
                      <Check className="h-3 w-3 text-green-600" />
                    </div>
                    <span>Sales & Inventory</span>
                  </li>
                  <li className="flex items-center gap-2 text-foreground">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 dark:bg-green-950 flex items-center justify-center">
                      <Check className="h-3 w-3 text-green-600" />
                    </div>
                    <span className="font-semibold text-orange-600">₦2,999/month</span>
                  </li>
                </ul>
                <div className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-orange-100 dark:bg-orange-950/40 text-orange-600 font-semibold group-hover:gap-3 transition-all relative">
                  <span>Get Started</span>
                  <ArrowRight className="h-5 w-5" />
                </div>
              </button>

              {/* Organisation Plan Card */}
              <button
                onClick={() => handleSelectAccountType('organisation')}
                className="rounded-xl border-2 border-blue-500 p-8 text-left hover:border-blue-600 hover:shadow-xl hover:shadow-blue-500/20 transition-all bg-gradient-to-br from-blue-50 to-white dark:from-blue-950/20 dark:to-card group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full -mr-16 -mt-16"></div>
                <div className="absolute top-2 right-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                  Most Popular
                </div>
                <div className="flex items-center gap-3 mb-4 relative">
                  <div className="p-3 bg-blue-100 dark:bg-blue-950 rounded-lg">
                    <Building2 className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">Organisation</h3>
                </div>
                <p className="text-muted-foreground mb-6 relative">For multi-branch businesses</p>
                <ul className="space-y-3 mb-8 text-sm relative">
                  <li className="flex items-center gap-2 text-foreground">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 dark:bg-green-950 flex items-center justify-center">
                      <Check className="h-3 w-3 text-green-600" />
                    </div>
                    <span>Multiple Branches</span>
                  </li>
                  <li className="flex items-center gap-2 text-foreground">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 dark:bg-green-950 flex items-center justify-center">
                      <Check className="h-3 w-3 text-green-600" />
                    </div>
                    <span>Full Role System</span>
                  </li>
                  <li className="flex items-center gap-2 text-foreground">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 dark:bg-green-950 flex items-center justify-center">
                      <Check className="h-3 w-3 text-green-600" />
                    </div>
                    <span>Stock Transfers</span>
                  </li>
                  <li className="flex items-center gap-2 text-foreground">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 dark:bg-green-950 flex items-center justify-center">
                      <Check className="h-3 w-3 text-green-600" />
                    </div>
                    <span className="font-semibold text-blue-600">₦9,999/month</span>
                  </li>
                </ul>
                <div className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-blue-100 dark:bg-blue-950/40 text-blue-600 font-semibold group-hover:gap-3 transition-all relative">
                  <span>Get Started</span>
                  <ArrowRight className="h-5 w-5" />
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

              <Button type="submit" disabled={loading} className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white gap-2">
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
