import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  CreditCard, 
  Package, 
  Users, 
  ArrowUpRight, 
  ArrowDownRight,
  Activity,
  Zap
} from 'lucide-react';
import { DashboardStats } from '../types';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface DashboardProps {
  stats: DashboardStats;
}

const StatCard = ({ label, value, icon: Icon, trend, color, prefix = '$' }: any) => (
  <div className="glass-card p-6 flex flex-col gap-4 relative overflow-hidden group">
    <div className={`absolute top-0 right-0 w-24 h-24 blur-3xl -mr-8 -mt-8 opacity-20`} style={{ backgroundColor: color }} />
    <div className="flex justify-between items-start">
      <div className="p-3 rounded-xl bg-white/5 border border-white/10">
        <Icon size={24} style={{ color }} />
      </div>
      {trend && (
        <span className={`flex items-center text-xs font-bold py-1 px-2 rounded-full ${trend > 0 ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
          {trend > 0 ? <ArrowUpRight size={14} className="mr-1" /> : <ArrowDownRight size={14} className="mr-1" />}
          {Math.abs(trend)}%
        </span>
      )}
    </div>
    <div>
      <p className="text-gray-400 text-sm font-medium">{label}</p>
      <h3 className="text-3xl font-bold mt-1 tracking-tight">
        {prefix}{value.toLocaleString()}
      </h3>
    </div>
  </div>
);

export default function Dashboard({ stats }: DashboardProps) {
  const lineData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Revenue',
        data: [12000, 19000, 15000, 25000, 22000, 30000],
        borderColor: '#8B5CF6',
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Expenses',
        data: [8000, 12000, 11000, 18000, 15000, 20000],
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4,
      }
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        titleFont: { size: 14, weight: 'bold' },
        bodyFont: { size: 13 },
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
      },
    },
    scales: {
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)', drawBorder: false },
        ticks: { color: '#666', font: { size: 11 } },
      },
      x: {
        grid: { display: false },
        ticks: { color: '#666', font: { size: 11 } },
      },
    },
  };

  const doughnutData = {
    labels: ['Operations', 'Inventory', 'Salary', 'Taxes', 'Others'],
    datasets: [{
      data: [30, 25, 20, 15, 10],
      backgroundColor: [
        '#8B5CF6',
        '#3B82F6',
        '#10B981',
        '#F59E0B',
        '#6366F1'
      ],
      borderWidth: 0,
      hoverOffset: 15,
    }]
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tighter">Business Dashboard</h1>
          <p className="text-gray-400 mt-2">Real-time overview of your enterprise performance.</p>
        </div>
        <div className="flex gap-2">
          <button className="glass-card px-4 py-2 text-sm font-medium flex items-center gap-2 hover:border-purple-500/30">
            <Zap size={16} className="text-yellow-400" /> AI Insights Prompt
          </button>
          <button className="bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg shadow-purple-600/20 transition-all flex items-center gap-2">
            <DollarSign size={16} /> New Sale
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Total Revenue" 
          value={stats.totalRevenue} 
          icon={TrendingUp} 
          trend={12.5} 
          color="#8B5CF6" 
        />
        <StatCard 
          label="Total Profit" 
          value={stats.totalProfit} 
          icon={TrendingUp} 
          trend={8.2} 
          color="#10B981" 
        />
        <StatCard 
          label="Pending Payments" 
          value={stats.pendingCollections} 
          icon={CreditCard} 
          trend={-2.4} 
          color="#F59E0B" 
        />
        <StatCard 
          label="Growth Score" 
          value={stats.businessGrowth} 
          icon={Activity} 
          color="#3B82F6" 
          prefix=""
          suffix="%"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-6 min-h-[400px] flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold">Financial Performance</h3>
              <p className="text-xs text-gray-500">Revenue vs Expenditures (Last 6 Months)</p>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 text-xs">
                <div className="w-2.5 h-2.5 rounded-full bg-purple-500" />
                <span className="text-gray-400">Revenue</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                <span className="text-gray-400">Expenses</span>
              </div>
            </div>
          </div>
          <div className="flex-1">
            <Line data={lineData} options={chartOptions} />
          </div>
        </div>

        <div className="glass-panel p-6 flex flex-col">
          <h3 className="text-lg font-bold mb-6">Expense Distribution</h3>
          <div className="flex-1 relative flex items-center justify-center">
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-gray-500 text-xs uppercase font-bold">Total Exp</span>
              <span className="text-2xl font-bold">${stats.totalExpenses.toLocaleString()}</span>
            </div>
            <Doughnut 
              data={doughnutData} 
              options={{ 
                cutout: '75%', 
                plugins: { legend: { display: false } },
                maintainAspectRatio: false 
              }} 
            />
          </div>
          <div className="mt-8 space-y-3">
             {doughnutData.labels.map((label, i) => (
               <div key={label} className="flex items-center justify-between text-sm">
                 <div className="flex items-center gap-2 text-gray-400">
                   <div className="w-2 h-2 rounded-full" style={{ backgroundColor: doughnutData.datasets[0].backgroundColor[i] }} />
                   {label}
                 </div>
                 <span className="font-medium">{doughnutData.datasets[0].data[i]}%</span>
               </div>
             ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Users size={20} className="text-blue-400" /> Recent Customers
            </h3>
            <button className="text-xs text-purple-400 hover:underline">View All</button>
          </div>
          <div className="space-y-4">
             {[1, 2, 3].map((_, i) => (
               <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/5 transition-all cursor-pointer">
                 <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center text-xs font-bold text-gray-300">
                   {['JD', 'SM', 'RK'][i]}
                 </div>
                 <div className="flex-1">
                   <p className="text-sm font-semibold">{['Jack Dorsey', 'Steven Miller', 'Rachel King'][i]}</p>
                   <p className="text-xs text-gray-500">{['jack@twitter.com', 'steve@ms.com', 'rachel@meta.com'][i]}</p>
                 </div>
                 <div className="text-right">
                   <p className="text-sm font-bold">${[12500, 8400, 15000][i].toLocaleString()}</p>
                   <p className="text-[10px] text-green-400 font-bold uppercase">Active</p>
                 </div>
               </div>
             ))}
          </div>
        </div>

        <div className="glass-panel p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Package size={20} className="text-orange-400" /> Inventory Alerts
            </h3>
            <button className="text-xs text-purple-400 hover:underline">Restock All</button>
          </div>
          <div className="space-y-4">
             {[1, 2, 3].map((_, i) => (
               <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-white/[0.02] border border-white/5 group">
                 <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500">
                   <Package size={24} />
                 </div>
                 <div className="flex-1">
                   <p className="text-sm font-semibold">{['iPhone 15 Pro', 'Wireless Keyboard', 'USB-C Hub'][i]}</p>
                   <div className="flex items-center gap-2 mt-1">
                     <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                       <div 
                        className="h-full bg-orange-500 rounded-full" 
                        style={{ width: `${[15, 8, 30][i]}%` }} 
                       />
                     </div>
                     <span className="text-[10px] font-bold text-orange-400 uppercase tracking-tighter">Low Stock</span>
                   </div>
                 </div>
                 <div className="text-right">
                   <p className="text-xs text-gray-500">Stock Left</p>
                   <p className="text-sm font-bold text-white">{[3, 12, 5][i]}</p>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
}
