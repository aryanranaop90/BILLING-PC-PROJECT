import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  TrendingUp, 
  Wallet, 
  History, 
  ArrowUpCircle, 
  ArrowDownCircle, 
  Users, 
  FileText, 
  Package, 
  BarChart3, 
  UserSquare, 
  CreditCard, 
  CalendarCheck, 
  Receipt, 
  Sparkles, 
  Bell, 
  Database, 
  Settings, 
  LogOut,
  ChevronLeft,
  Search,
  Maximize2,
  Clock,
  User
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  collapsed: boolean;
  setCollapsed: (c: boolean) => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'sales', label: 'Sales Management', icon: ShoppingCart },
  { id: 'profit-loss', label: 'Profit & Loss', icon: TrendingUp },
  { id: 'collections', label: 'Collections', icon: Wallet },
  { id: 'transactions', label: 'Transactions', icon: History },
  { id: 'income', label: 'Income', icon: ArrowUpCircle },
  { id: 'expenses', label: 'Expenses', icon: ArrowDownCircle },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'invoices', label: 'Invoices', icon: FileText },
  { id: 'inventory', label: 'Inventory', icon: Package },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
  { id: 'employees', label: 'Employees', icon: UserSquare },
  { id: 'payroll', label: 'Payroll', icon: CreditCard },
  { id: 'attendance', label: 'Attendance', icon: CalendarCheck },
  { id: 'tax-gst', label: 'Tax/GST', icon: Receipt },
  { id: 'ai-insights', label: 'AI Business Insights', icon: Sparkles },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'backup', label: 'Cloud Backup', icon: Database },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Layout({ children, activeTab, setActiveTab }: { children: React.ReactNode, activeTab: string, setActiveTab: (t: string) => void }) {
  const [collapsed, setCollapsed] = React.useState(false);
  const [showProfile, setShowProfile] = React.useState(false);
  const [time, setTime] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex h-screen w-full bg-[#050505] overflow-hidden font-sans">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: collapsed ? 80 : 260 }}
        className="glass-panel m-4 mr-0 border-r-0 rounded-r-none flex flex-col relative z-20"
      >
        <div className="p-6 flex items-center gap-3 overflow-hidden">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-blue-600 flex items-center justify-center shrink-0 shadow-lg neon-glow-purple">
            <TrendingUp size={24} className="text-white" />
          </div>
          {!collapsed && (
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-bold text-xl tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
            >
              NexusERP
            </motion.span>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-2 space-y-1 custom-scrollbar">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all group ${
                activeTab === item.id 
                ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30' 
                : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon size={20} className={activeTab === item.id ? 'text-purple-400' : 'group-hover:text-white transition-colors'} />
              {!collapsed && (
                <motion.span 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="font-medium whitespace-nowrap"
                >
                  {item.label}
                </motion.span>
              )}
              {!collapsed && activeTab === item.id && (
                <motion.div 
                  layoutId="active-indicator"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.8)]" 
                />
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <button className="w-full flex items-center gap-4 p-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all">
            <LogOut size={20} />
            {!collapsed && <span className="font-medium">Logout</span>}
          </button>
        </div>

        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-gray-500 hover:text-white transition-colors backdrop-blur-xl hover:bg-white/10"
        >
          <ChevronLeft size={16} className={collapsed ? "rotate-180" : ""} />
        </button>
      </motion.aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navigation */}
        <header className="h-20 glass-panel m-4 mb-2 flex items-center justify-between px-8 relative z-10">
          <div className="flex items-center gap-6 flex-1">
            <div className="relative max-w-md w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Global search..." 
                className="w-full bg-white/5 border border-white/10 rounded-full py-2.5 pl-12 pr-4 focus:outline-none focus:border-purple-500/50 transition-all text-sm"
              />
            </div>
            
            <div className="hidden md:flex items-center gap-4 text-sm font-medium text-gray-400">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/5">
                <Clock size={16} className="text-purple-400" />
                <span>{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/5">
                <CalendarCheck size={16} className="text-blue-400" />
                <span>{time.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center bg-white/5 border border-white/10 rounded-full p-1 gap-1">
              <button className="p-2 rounded-full text-gray-400 hover:text-white hover:bg-white/5 transition-all">
                <Bell size={18} />
              </button>
              <button className="p-2 rounded-full text-gray-400 hover:text-white hover:bg-white/5 transition-all">
                <Maximize2 size={18} />
              </button>
            </div>

            <div className="h-8 w-px bg-white/10 mx-2" />

            <div className="relative">
              <button 
                onClick={() => setShowProfile(!showProfile)}
                className="flex items-center gap-3 pl-2 pr-4 py-1.5 rounded-full hover:bg-white/5 transition-all group"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center p-0.5 border border-white/10">
                  <div className="w-full h-full rounded-full bg-[#050505] flex items-center justify-center overflow-hidden">
                    <User size={20} className="text-gray-300" />
                  </div>
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-sm font-semibold leading-tight">Admin User</p>
                  <p className="text-xs text-gray-400 leading-tight">Owner</p>
                </div>
              </button>

              <AnimatePresence>
                {showProfile && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-4 w-56 glass-panel p-2 shadow-2xl border-white/10 origin-top-right overflow-hidden"
                  >
                    <div className="p-3 border-b border-white/5">
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-tighter">Business profile</p>
                      <p className="text-sm font-medium mt-1">Nexus Global Corp</p>
                    </div>
                    <div className="py-2">
                       <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/5 transition-all text-sm flex items-center gap-2">
                         <UserSquare size={16} className="text-gray-400" /> Account Settings
                       </button>
                       <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/5 transition-all text-sm flex items-center gap-2">
                         <Database size={16} className="text-gray-400" /> Database Config
                       </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Workspace */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden px-4 pb-8 custom-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="max-w-screen-2xl mx-auto"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
