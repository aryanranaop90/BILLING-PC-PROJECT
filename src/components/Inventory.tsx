import { useState } from 'react';
import { Package, Search, Plus, AlertCircle, MoreVertical } from 'lucide-react';
import { Product } from '../types';

interface InventoryProps {
  products: Product[];
}

export default function Inventory({ products }: InventoryProps) {
  const [search, setSearch] = useState('');

  const filtered = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.sku.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Inventory Control</h1>
          <p className="text-gray-400 mt-1">Manage stock levels, pricing, and product tracking.</p>
        </div>
        <button className="bg-purple-600 hover:bg-purple-500 text-white px-5 py-2.5 rounded-xl font-bold transition-all flex items-center gap-2 shadow-lg shadow-purple-600/20">
          <Plus size={20} /> Add Product
        </button>
      </div>

      <div className="glass-panel p-4 flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input 
            type="text" 
            placeholder="Search by product name or SKU..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-12 pr-4 focus:outline-none focus:border-purple-500/50 transition-all text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map(product => (
          <div key={product.id} className="glass-card p-6 flex flex-col group border-white/5 hover:border-purple-500/30">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400">
                <Package size={24} />
              </div>
              <button className="text-gray-600 group-hover:text-white transition-colors">
                <MoreVertical size={20} />
              </button>
            </div>
            
            <div className="space-y-1 mb-6">
              <h3 className="font-bold text-lg leading-tight">{product.name}</h3>
              <p className="text-xs font-mono text-gray-500">{product.sku}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="space-y-1">
                <p className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Stock</p>
                <p className={`text-sm font-bold ${product.stock <= product.minStock ? 'text-red-400' : 'text-green-400'}`}>
                  {product.stock} Units
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Category</p>
                <p className="text-sm font-bold text-blue-400">{product.category}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/5 mt-auto flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Sale Price</p>
                <p className="text-lg font-black text-white">${product.sellingPrice.toLocaleString()}</p>
              </div>
              {product.stock <= product.minStock && (
                <div className="flex items-center gap-1 text-red-400 animate-pulse">
                  <AlertCircle size={14} />
                  <span className="text-[10px] font-bold uppercase">Restock</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
