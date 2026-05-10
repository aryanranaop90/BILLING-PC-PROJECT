import { useState, useMemo } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreHorizontal, 
  Download, 
  TrendingUp, 
  Package, 
  User, 
  Calendar,
  ChevronDown
} from 'lucide-react';
import { Transaction } from '../types';

interface TransactionListProps {
  transactions: Transaction[];
  onAdd: (t: Omit<Transaction, 'id'>) => void;
}

export default function TransactionList({ transactions, onAdd }: TransactionListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'income' | 'expense'>('all');

  const filtered = useMemo(() => {
    return transactions.filter(t => {
      const matchSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          t.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchType = filterType === 'all' || t.type === filterType;
      return matchSearch && matchType;
    });
  }, [transactions, searchTerm, filterType]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Financial Transactions</h1>
          <p className="text-gray-400 mt-1">Detailed history of all business inflows and outflows.</p>
        </div>
        <button 
          onClick={() => {}}
          className="bg-purple-600 hover:bg-purple-500 text-white px-5 py-2.5 rounded-xl font-bold transition-all flex items-center gap-2 shadow-lg shadow-purple-600/20"
        >
          <Plus size={20} /> Record Transaction
        </button>
      </div>

      <div className="glass-panel p-4 flex flex-wrap items-center gap-4">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input 
            type="text" 
            placeholder="Search by description or category..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-12 pr-4 focus:outline-none focus:border-purple-500/50 transition-all text-sm"
          />
        </div>
        
        <div className="flex items-center bg-white/5 border border-white/10 rounded-xl p-1">
          <button 
            onClick={() => setFilterType('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filterType === 'all' ? 'bg-white/10 text-white shadow-sm' : 'text-gray-500 hover:text-gray-300'}`}
          >
            All
          </button>
          <button 
            onClick={() => setFilterType('income')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filterType === 'income' ? 'bg-green-500/10 text-green-400 shadow-sm' : 'text-gray-500 hover:text-gray-300'}`}
          >
            Income
          </button>
          <button 
            onClick={() => setFilterType('expense')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filterType === 'expense' ? 'bg-red-500/10 text-red-400 shadow-sm' : 'text-gray-500 hover:text-gray-300'}`}
          >
            Expense
          </button>
        </div>

        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-all text-sm font-medium">
          <Filter size={18} /> More Filters
        </button>

        <button className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-all">
          <Download size={18} />
        </button>
      </div>

      <div className="glass-panel overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5 bg-white/[0.02]">
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Date</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Description</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Category</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">Status</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500 text-right">Amount</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((t) => (
              <tr key={t.id} className="border-b border-white/5 hover:bg-white/[0.03] transition-all group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Calendar size={14} className="text-gray-500" />
                    <span className="text-sm font-medium">{t.date}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="max-w-xs overflow-hidden text-ellipsis whitespace-nowrap">
                    <span className="text-sm font-semibold">{t.description}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs font-bold px-2 py-1 rounded-full bg-white/5 border border-white/5 text-gray-400">
                    {t.category}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${t.status === 'completed' ? 'bg-green-500' : 'bg-yellow-500 animate-pulse'}`} />
                    <span className={`text-xs font-bold uppercase ${t.status === 'completed' ? 'text-green-500' : 'text-yellow-500'}`}>
                      {t.status}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className={`text-sm font-bold ${t.type === 'income' ? 'text-green-400' : 'text-red-400'}`}>
                    {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString()}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-center">
                    <button className="p-2 rounded-lg hover:bg-white/10 text-gray-500 hover:text-white transition-all">
                      <MoreHorizontal size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {filtered.length === 0 && (
          <div className="py-20 flex flex-col items-center justify-center text-gray-500">
            <History size={48} className="opacity-20 mb-4" />
            <p className="text-lg font-medium">No transactions found</p>
            <p className="text-sm opacity-60">Try adjusting your filters or search keywords</p>
          </div>
        )}

        <div className="px-6 py-4 bg-white/[0.01] border-t border-white/5 flex items-center justify-between text-xs text-gray-500 font-medium">
          <p>Showing {filtered.length} of {transactions.length} entries</p>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 rounded-lg border border-white/10 hover:bg-white/5 disabled:opacity-30">Previous</button>
            <button className="px-3 py-1.5 rounded-lg border border-white/10 bg-purple-600/20 text-purple-400 border-purple-500/30">1</button>
            <button className="px-3 py-1.5 rounded-lg border border-white/10 hover:bg-white/5">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
