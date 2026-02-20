// User Roles
export type UserRole = 'super_admin' | 'branch_manager' | 'sales_staff' | 'technician' | 'platform_owner'

// User Types
export type AccountType = 'individual' | 'organisation'

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  accountType: AccountType
  storeId?: string
  branchId?: string | null
  storeOwnerId?: string
  isActive?: boolean
  createdAt?: string | Date
  updatedAt?: string | Date
}

export interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  isAuthenticated: boolean
}

// Store/Branch Types
export interface Branch {
  id: string
  name: string
  address: string
  city: string
  state: string
  zipCode: string
  phone: string
  managerId: string
  storeOwnerId: string
  status: 'active' | 'inactive'
  createdAt: Date
  updatedAt: Date
}

// Staff Types
export interface StaffMember {
  id: string
  name: string
  email: string
  phone: string
  role: UserRole
  branchId: string
  storeOwnerId: string
  status: 'active' | 'inactive'
  joinDate: Date
  createdAt: Date
  updatedAt: Date
}

// Phone Product Types
export interface Phone {
  id: string
  name: string
  brand: string
  model: string
  color: string
  storage: string
  ram: string
  imei: string
  condition: 'new' | 'refurbished' | 'used'
  warrantyStatus: 'valid' | 'expired' | 'none'
  warrantyEndDate?: Date
  costPrice: number
  sellingPrice: number
  quantity: number
  branchId: string
  storeOwnerId: string
  createdAt: Date
  updatedAt: Date
}

// Accessory Types
export interface Accessory {
  id: string
  name: string
  category: string
  sku: string
  costPrice: number
  sellingPrice: number
  quantity: number
  minStockLevel: number
  branchId: string
  storeOwnerId: string
  createdAt: Date
  updatedAt: Date
}

// Sale Types
export interface SaleItem {
  id: string
  phoneId?: string
  accessoryId?: string
  quantity: number
  unitPrice: number
  totalPrice: number
}

export interface Sale {
  id: string
  saleNumber: string
  branchId: string
  storeOwnerId: string
  salesStaffId: string
  items: SaleItem[]
  subtotal: number
  tax: number
  total: number
  paymentMethod: 'cash' | 'pos' | 'transfer'
  customerName?: string
  customerPhone?: string
  notes?: string
  status: 'completed' | 'pending' | 'cancelled'
  createdAt: Date
  updatedAt: Date
}

// Stock Transfer Types
export interface StockTransfer {
  id: string
  transferNumber: string
  fromBranchId: string
  toBranchId: string
  storeOwnerId: string
  items: {
    phoneId?: string
    accessoryId?: string
    quantity: number
    serialNumbers?: string[]
  }[]
  status: 'pending' | 'approved' | 'rejected'
  requestedBy: string
  approvedBy?: string
  rejectionReason?: string
  createdAt: Date
  updatedAt: Date
}

// Repair Types
export interface RepairJob {
  id: string
  repairNumber: string
  branchId: string
  storeOwnerId: string
  customerName: string
  customerPhone: string
  phoneModel: string
  imei: string
  problemDescription: string
  assignedTechnicianId: string
  status: 'pending' | 'in_progress' | 'completed' | 'collected'
  spareParts: {
    partId: string
    partName: string
    quantity: number
    cost: number
  }[]
  repairCost: number
  dateReceived: Date
  dateCompleted?: Date
  dateCollected?: Date
  createdAt: Date
  updatedAt: Date
}

// Expense Types
export interface Expense {
  id: string
  branchId: string
  storeOwnerId: string
  category: 'rent' | 'electricity' | 'salary' | 'internet' | 'miscellaneous'
  amount: number
  description: string
  date: Date
  createdAt: Date
  updatedAt: Date
}

// Report Types
export interface DailySalesReport {
  date: Date
  totalSales: number
  totalTransactions: number
  averageTransactionValue: number
  branchWiseBreakdown: {
    branchId: string
    branchName: string
    sales: number
    transactions: number
  }[]
}

export interface ProfitReport {
  period: 'daily' | 'weekly' | 'monthly'
  startDate: Date
  endDate: Date
  totalRevenue: number
  totalCost: number
  totalProfit: number
  profitMargin: number
  branchWiseData: {
    branchId: string
    branchName: string
    revenue: number
    cost: number
    profit: number
    margin: number
  }[]
}
