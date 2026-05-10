export interface CompanySettings {
  name: string;
  currency: string;
  logoUrl?: string;
  taxRate: number;
}

export interface Transaction {
  id: string;
  date: string;
  type: 'income' | 'expense' | 'purchase' | 'salary' | 'tax' | 'bill';
  category: string;
  amount: number;
  description: string;
  status: 'completed' | 'pending';
}

export interface Sale {
  id: string;
  date: string;
  customerId: string;
  items: SaleItem[];
  totalAmount: number;
  discount: number;
  taxAmount: number;
  paymentStatus: 'paid' | 'pending' | 'partially_paid';
}

export interface SaleItem {
  id: string;
  productId: string;
  name: string;
  quantity: number;
  unitPrice: number;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  stock: number;
  minStock: number;
  purchasePrice: number;
  sellingPrice: number;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  totalSpent: number;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  salary: number;
  joiningDate: string;
  status: 'active' | 'on_leave' | 'terminated';
}

export interface DashboardStats {
  totalRevenue: number;
  totalProfit: number;
  totalExpenses: number;
  totalLoss: number;
  pendingCollections: number;
  inventoryValue: number;
  businessGrowth: number;
}
