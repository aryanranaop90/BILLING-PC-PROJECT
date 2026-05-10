import { Transaction, Product, Customer, Employee, Sale } from './types';

export const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: '1', date: '2024-05-01', type: 'income', category: 'Sales', amount: 5000, description: 'Client A Project Payment', status: 'completed' },
  { id: '2', date: '2024-05-02', type: 'expense', category: 'Rent', amount: 1200, description: 'Office Rent May', status: 'completed' },
  { id: '3', date: '2024-05-03', type: 'expense', category: 'Internet', amount: 150, description: 'ISP Monthly Bill', status: 'completed' },
  { id: '4', date: '2024-05-04', type: 'income', category: 'Sales', amount: 3200, description: 'Hardware Sales', status: 'completed' },
];

export const INITIAL_PRODUCTS: Product[] = [
  { id: 'p1', name: 'MacBook Pro M3', sku: 'LAP-MBP-01', category: 'Electronics', stock: 15, minStock: 5, purchasePrice: 1800, sellingPrice: 2499 },
  { id: 'p2', name: 'Dell XPS 15', sku: 'LAP-DELL-02', category: 'Electronics', stock: 4, minStock: 5, purchasePrice: 1400, sellingPrice: 1999 },
];

export const INITIAL_CUSTOMERS: Customer[] = [
  { id: 'c1', name: 'John Smith', email: 'john@example.com', phone: '+1 234 567 890', company: 'Smith Co', totalSpent: 15000 },
  { id: 'c2', name: 'Sarah Wilson', email: 'sarah@techhub.io', phone: '+1 987 654 321', company: 'TechHub', totalSpent: 8500 },
];

export const INITIAL_EMPLOYEES: Employee[] = [
  { id: 'e1', name: 'Alex Johnson', role: 'Software Engineer', department: 'IT', salary: 8500, joiningDate: '2023-01-15', status: 'active' },
  { id: 'e2', name: 'Maria Garcia', role: 'Accountant', department: 'Finance', salary: 6200, joiningDate: '2023-03-20', status: 'active' },
];

export const UI_COLORS = {
  primary: '#8B5CF6', // Purple
  secondary: '#3B82F6', // Blue
  success: '#10B981', // Green
  danger: '#EF4444', // Red
  warning: '#F59E0B', // Orange
  background: '#050505',
  surface: 'rgba(255, 255, 255, 0.05)',
  border: 'rgba(255, 255, 255, 0.1)',
};
