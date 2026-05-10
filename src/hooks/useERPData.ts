import { useState, useMemo, useEffect } from 'react';
import { Transaction, Sale, Product, Customer, Employee, DashboardStats } from '../types';
import { INITIAL_TRANSACTIONS, INITIAL_PRODUCTS, INITIAL_CUSTOMERS, INITIAL_EMPLOYEES } from '../constants';
import { rtdb } from '../lib/firebase';
import { ref, onValue, push, set } from 'firebase/database';

export function useERPData() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Real-time synchronization
    const dataRefs = [
      { path: 'transactions', setter: setTransactions, initial: INITIAL_TRANSACTIONS },
      { path: 'products', setter: setProducts, initial: INITIAL_PRODUCTS },
      { path: 'customers', setter: setCustomers, initial: INITIAL_CUSTOMERS },
      { path: 'employees', setter: setEmployees, initial: INITIAL_EMPLOYEES },
    ];

    const subscriptions = dataRefs.map(({ path, setter, initial }) => {
      const dbRef = ref(rtdb, path);
      return onValue(dbRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
          const list = Object.keys(data).map(key => ({ ...data[key], id: key }));
          setter(list);
        } else {
          // If DB is empty, use initial constants (first run)
          setter(initial);
        }
        setLoading(false);
      });
    });

    return () => subscriptions.forEach(unsub => unsub());
  }, []);

  const stats: DashboardStats = useMemo(() => {
    const totalRevenue = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalExpenses = transactions
      .filter(t => t.type === 'expense' || t.type === 'salary' || t.type === 'tax')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const inventoryValue = products.reduce((sum, p) => sum + (p.stock * p.purchasePrice), 0);
    const totalProfit = totalRevenue - totalExpenses;

    return {
      totalRevenue,
      totalProfit: Math.max(0, totalProfit),
      totalExpenses,
      totalLoss: Math.max(0, totalExpenses - totalRevenue),
      pendingCollections: 4500, // Sync with your real logic
      inventoryValue,
      businessGrowth: 15.4, 
    };
  }, [transactions, products]);

  const addTransaction = async (t: Omit<Transaction, 'id'>) => {
    const newRef = push(ref(rtdb, 'transactions'));
    await set(newRef, { ...t, date: new Date().toISOString().split('T')[0] });
  };

  return {
    transactions,
    sales,
    products,
    customers,
    employees,
    stats,
    loading,
    addTransaction,
  };
}
