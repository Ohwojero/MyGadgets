'use client'

import { useState } from 'react'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts'
import { StatsCard } from '@/components/cards/StatsCard'
import { Users, DollarSign, Store, TrendingUp, Activity, Clock, Plus, Download, Search, AlertTriangle, ArrowUp, ArrowDown, Package, ShoppingCart, X, Eye, Edit, Trash2, UserPlus, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog'
import { formatNaira } from '@/lib/formatters'

// Mock data for all shops
const allShopsData = [
  { id: 'store-1', name: 'Electronics Hub', type: 'Organisation', location: 'Lagos', monthlyRevenue: 4500000, status: 'active', staff: 12, joinDate: '2024-01-15', expenses: 1800000 },
  { id: 'store-2', name: 'Tech Store Pro', type: 'Organisation', location: 'Abuja', monthlyRevenue: 2800000, status: 'active', staff: 8, joinDate: '2024-02-01', expenses: 1120000 },
  { id: 'store-3', name: 'Mobile City', type: 'Individual', location: 'Port Harcourt', monthlyRevenue: 1200000, status: 'active', staff: 3, joinDate: '2024-02-15', expenses: 480000 },
  { id: 'store-4', name: 'Phone Paradise', type: 'Individual', location: 'Ibadan', monthlyRevenue: 900000, status: 'active', staff: 2, joinDate: '2024-03-01', expenses: 360000 },
  { id: 'store-5', name: 'Device Paradise', type: 'Organisation', location: 'Kano', monthlyRevenue: 3200000, status: 'inactive', staff: 10, joinDate: '2024-01-20', expenses: 1280000 },
]

const revenueData = [
  { month: 'Jan', revenue: 8500000, expenses: 3400000, profit: 5100000, transactions: 1250 },
  { month: 'Feb', revenue: 9200000, expenses: 3680000, profit: 5520000, transactions: 1380 },
  { month: 'Mar', revenue: 12100000, expenses: 4840000, profit: 7260000, transactions: 1850 },
  { month: 'Apr', revenue: 14800000, expenses: 5920000, profit: 8880000, transactions: 2100 },
]

const shopTypeDistribution = [
  { name: 'Organisation', value: 3, color: '#3b82f6' },
  { name: 'Individual', value: 2, color: '#10b981' },
]

const recentActivity = [
  { id: 1, shop: 'Electronics Hub', action: 'New sale created', time: '10 mins ago', value: '₦850,000' },
  { id: 2, shop: 'Mobile City', action: 'New staff member added', time: '2 hours ago', value: '1 member' },
  { id: 3, shop: 'Tech Store Pro', action: 'Repair job completed', time: '4 hours ago', value: '₦45,000' },
  { id: 4, shop: 'Phone Paradise', action: 'Stock transfer', time: '1 day ago', value: '12 units' },
  { id: 5, shop: 'Device Paradise', action: 'Account inactive (payment pending)', time: '2 days ago', value: 'Alert' },
]

const regionalData = [
  { region: 'Lagos', shops: 2, revenue: 8500000, share: 28 },
  { region: 'Abuja', shops: 1, revenue: 2800000, share: 9 },
  { region: 'Port Harcourt', shops: 1, revenue: 1200000, share: 4 },
  { region: 'Ibadan', shops: 1, revenue: 900000, share: 3 },
  { region: 'Kano', shops: 1, revenue: 3200000, share: 11 },
]

const revenueByCategory = [
  { name: 'Smartphones', value: 45, color: '#3b82f6' },
  { name: 'Accessories', value: 25, color: '#10b981' },
  { name: 'Tablets', value: 15, color: '#f59e0b' },
  { name: 'Smartwatches', value: 10, color: '#8b5cf6' },
  { name: 'Other', value: 5, color: '#6b7280' },
]

const topProducts = [
  { id: 1, name: 'iPhone 15 Pro', sales: 245, revenue: 122500000 },
  { id: 2, name: 'Samsung S24 Ultra', sales: 180, revenue: 90000000 },
  { id: 3, name: 'AirPods Pro', sales: 320, revenue: 32000000 },
  { id: 4, name: 'iPad Air', sales: 95, revenue: 28500000 },
  { id: 5, name: 'Apple Watch Series 9', sales: 150, revenue: 22500000 },
]

const alerts = [
  { id: 1, type: 'warning', shop: 'Device Paradise', message: 'Payment pending - Account inactive', time: '2 days ago' },
  { id: 2, type: 'danger', shop: 'Phone Paradise', message: 'Low revenue performance (-2.1% growth)', time: '1 day ago' },
  { id: 3, type: 'info', shop: 'Mobile City', message: 'New shop joined platform', time: '5 days ago' },
]

export function OwnerDashboard() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedShop, setSelectedShop] = useState<typeof allShopsData[0] | null>(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)
  
  const totalRevenue = allShopsData.reduce((sum, shop) => sum + shop.monthlyRevenue, 0)
  const totalExpenses = allShopsData.reduce((sum, shop) => sum + shop.expenses, 0)
  const totalProfit = totalRevenue - totalExpenses
  const profitMargin = Math.round((totalProfit / totalRevenue) * 100)
  const activeShops = allShopsData.filter((shop) => shop.status === 'active').length
  const totalStaff = allShopsData.reduce((sum, shop) => sum + shop.staff, 0)
  const avgRevenuePerShop = Math.round(totalRevenue / allShopsData.length)
  const totalTransactions = revenueData.reduce((sum, m) => sum + m.transactions, 0)
  const avgOrderValue = Math.round(totalRevenue / totalTransactions)

  const filteredShops = allShopsData.filter(shop => 
    shop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    shop.location.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-8">
      {/* Header with Quick Actions */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-foreground">InvenTech Platform Dashboard</h1>
          <p className="mt-2 text-muted-foreground">Monitor all shops and platform performance</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" className="gap-2">
            <Download size={16} />
            Export Report
          </Button>
        </div>
      </div>

      {/* Search/Filter */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input 
            placeholder="Search shops by name or location..." 
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Key Metrics - Revenue & Profit */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Revenue"
          value={formatNaira(totalRevenue)}
          icon={DollarSign}
          color="green"
          trend={{ value: 18, isPositive: true }}
          subtitle="This month"
        />
        <StatsCard
          title="Total Profit"
          value={formatNaira(totalProfit)}
          icon={TrendingUp}
          color="blue"
          trend={{ value: 22, isPositive: true }}
          subtitle="This month"
        />
        <StatsCard
          title="Profit Margin"
          value={`${profitMargin}%`}
          icon={Activity}
          color="emerald"
          trend={{ value: 4, isPositive: true }}
          subtitle="Year to date"
        />
        <StatsCard
          title="Total Expenses"
          value={formatNaira(totalExpenses)}
          icon={DollarSign}
          color="red"
          subtitle="This month"
        />
      </div>

      {/* Key Metrics - Shops & Staff */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Active Shops"
          value={activeShops.toString()}
          icon={Store}
          color="blue"
          trend={{ value: 2, isPositive: true }}
          subtitle={`of ${allShopsData.length} total`}
        />
        <StatsCard
          title="Total Staff"
          value={totalStaff.toString()}
          icon={Users}
          color="purple"
          trend={{ value: 5, isPositive: true }}
          subtitle="Across all shops"
        />
        <StatsCard
          title="Total Transactions"
          value={totalTransactions.toLocaleString()}
          icon={ShoppingCart}
          color="orange"
          trend={{ value: 15, isPositive: true }}
          subtitle="This month"
        />
        <StatsCard
          title="Avg Order Value"
          value={formatNaira(avgOrderValue)}
          icon={TrendingUp}
          color="cyan"
          trend={{ value: 7, isPositive: true }}
          subtitle="Per transaction"
        />
      </div>

      {/* Alerts Section */}
      <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <AlertTriangle size={20} className="text-yellow-500" />
            Alerts & Notifications
          </h3>
          <Button variant="outline" size="sm">View All</Button>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {alerts.map((alert) => (
            <div key={alert.id} className={`rounded-lg p-4 ${
              alert.type === 'warning' ? 'bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-800' :
              alert.type === 'danger' ? 'bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800' :
              'bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800'
            }`}>
              <div className="flex items-start gap-3">
                <AlertTriangle size={18} className={
                  alert.type === 'warning' ? 'text-yellow-600' :
                  alert.type === 'danger' ? 'text-red-600' : 'text-blue-600'
                } />
                <div>
                  <p className="font-medium text-foreground text-sm">{alert.shop}</p>
                  <p className="text-xs text-muted-foreground mt-1">{alert.message}</p>
                  <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                    <Clock size={12} />
                    {alert.time}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Revenue vs Profit Trend */}
        <div className="lg:col-span-2 rounded-lg border border-border bg-white dark:bg-card p-6">
          <h3 className="mb-6 text-lg font-semibold text-foreground">Revenue vs Profit Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={(value) => `₦${(value / 1000000).toFixed(0)}M`} />
              <Tooltip 
                formatter={(value: number) => formatNaira(value)}
                labelFormatter={(label) => `Month: ${label}`}
              />
              <Legend />
              <Area type="monotone" dataKey="revenue" stackId="1" stroke="hsl(var(--chart-1))" fill="hsl(var(--chart-1))" fillOpacity={0.6} name="Revenue" />
              <Area type="monotone" dataKey="profit" stackId="2" stroke="hsl(var(--chart-2))" fill="hsl(var(--chart-2))" fillOpacity={0.6} name="Profit" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Account Type Distribution */}
        <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
          <h3 className="mb-6 text-lg font-semibold text-foreground">Shop Types</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={shopTypeDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {shopTypeDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Regional Analysis & Category Performance */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Regional Analysis */}
        <div className="rounded-lg border border-border bg-white dark:bg-card overflow-hidden">
          <div className="px-6 py-4 border-b border-border">
            <h3 className="text-lg font-semibold text-foreground">Regional Analysis</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Region</th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">Shops</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">Revenue</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">Share</th>
                </tr>
              </thead>
              <tbody>
                {regionalData.map((region) => (
                  <tr key={region.region} className="border-b border-border hover:bg-muted/50">
                    <td className="px-6 py-3 font-medium text-foreground">{region.region}</td>
                    <td className="px-6 py-3 text-center text-foreground">{region.shops}</td>
                    <td className="px-6 py-3 text-right font-semibold text-foreground">{formatNaira(region.revenue)}</td>
                    <td className="px-6 py-3 text-right text-muted-foreground">{region.share}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Category Performance */}
        <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
          <h3 className="mb-6 text-lg font-semibold text-foreground">Revenue by Category</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={revenueByCategory}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {revenueByCategory.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `${value}%`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Products */}
      <div className="rounded-lg border border-border bg-white dark:bg-card overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground">Top Products</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Product</th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">Sales</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((product) => (
                <tr key={product.id} className="border-b border-border hover:bg-muted/50">
                  <td className="px-6 py-3 font-medium text-foreground">{product.name}</td>
                  <td className="px-6 py-3 text-center text-foreground">{product.sales}</td>
                  <td className="px-6 py-3 text-right font-semibold text-foreground">{formatNaira(product.revenue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="rounded-lg border border-border bg-white dark:bg-card p-6">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Recent Platform Activity</h3>
          <Button variant="outline" size="sm">View All</Button>
        </div>
        <div className="space-y-3">
          {recentActivity.map((activity) => (
            <div key={activity.id} className="flex items-center justify-between rounded-lg bg-muted/50 p-4">
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-blue-100 dark:bg-blue-950 p-2">
                  <Activity size={20} className="text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{activity.shop}</p>
                  <p className="text-sm text-muted-foreground">{activity.action}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-foreground">{activity.value}</p>
                <p className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock size={12} />
                  {activity.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* All Shops Table */}
      <div className="rounded-lg border border-border bg-white dark:bg-card overflow-hidden">
        <div className="px-6 py-4 border-b border-border flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">All Shops ({filteredShops.length})</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Shop Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Type</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Location</th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">Staff</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">Revenue</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">Expenses</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">Profit</th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Join Date</th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredShops.map((shop) => {
                const profit = shop.monthlyRevenue - shop.expenses
                return (
                  <tr key={shop.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-medium text-foreground">{shop.name}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        shop.type === 'Organisation'
                          ? 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300'
                          : 'bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300'
                      }`}>
                        {shop.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-foreground">{shop.location}</td>
                    <td className="px-6 py-4 text-center font-medium text-foreground">{shop.staff}</td>
                    <td className="px-6 py-4 text-right font-semibold text-green-600">{formatNaira(shop.monthlyRevenue)}</td>
                    <td className="px-6 py-4 text-right text-red-600">{formatNaira(shop.expenses)}</td>
                    <td className="px-6 py-4 text-right font-semibold text-blue-600">{formatNaira(profit)}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        shop.status === 'active'
                          ? 'bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300'
                          : 'bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300'
                      }`}>
                        {shop.status === 'active' ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{shop.joinDate}</td>
                    <td className="px-6 py-4 text-center">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="gap-2"
                        onClick={() => {
                          setSelectedShop(shop)
                          setIsDetailsOpen(true)
                        }}
                      >
                        View Details
                      </Button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Shop Details Dialog */}
      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle className="text-xl">Shop Details</DialogTitle>
            <DialogDescription>
              Detailed information about the selected shop
            </DialogDescription>
          </DialogHeader>
          {selectedShop && (
            <div className="grid gap-6 py-4">
              {/* Shop Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-foreground">{selectedShop.name}</h3>
                  <p className="text-muted-foreground">{selectedShop.location}</p>
                </div>
                <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${
                  selectedShop.status === 'active'
                    ? 'bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300'
                    : 'bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300'
                }`}>
                  {selectedShop.status === 'active' ? 'Active' : 'Inactive'}
                </span>
              </div>

              {/* Shop Info Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-lg bg-muted/50 p-4">
                  <p className="text-sm text-muted-foreground">Shop Type</p>
                  <p className="text-lg font-semibold text-foreground">{selectedShop.type}</p>
                </div>
                <div className="rounded-lg bg-muted/50 p-4">
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="text-lg font-semibold text-foreground">{selectedShop.location}</p>
                </div>
                <div className="rounded-lg bg-muted/50 p-4">
                  <p className="text-sm text-muted-foreground">Staff Count</p>
                  <p className="text-lg font-semibold text-foreground">{selectedShop.staff}</p>
                </div>
                <div className="rounded-lg bg-muted/50 p-4">
                  <p className="text-sm text-muted-foreground">Join Date</p>
                  <p className="text-lg font-semibold text-foreground">{selectedShop.joinDate}</p>
                </div>
              </div>

              {/* Financial Details */}
              <div className="rounded-lg border border-border p-4">
                <h4 className="font-semibold text-foreground mb-4">Financial Summary</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Monthly Revenue</p>
                    <p className="text-xl font-bold text-green-600">{formatNaira(selectedShop.monthlyRevenue)}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Expenses</p>
                    <p className="text-xl font-bold text-red-600">{formatNaira(selectedShop.expenses)}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Profit</p>
                    <p className="text-xl font-bold text-blue-600">{formatNaira(selectedShop.monthlyRevenue - selectedShop.expenses)}</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 justify-end">
                <Button variant="outline" onClick={() => setIsDetailsOpen(false)}>
                  Close
                </Button>
                <Button className="gap-2">
                  <Eye size={16} />
                  View Full Profile
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
