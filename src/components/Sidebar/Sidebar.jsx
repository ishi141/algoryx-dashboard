import React from 'react';
import { 
  LayoutDashboard, 
  Folder, 
  BarChart3, 
  Bell, 
  User, 
  Users, 
  ShoppingBag, 
  FileText, 
  Settings,
  LogOut
} from 'lucide-react';
import { motion } from 'framer-motion';

// Option 2: Import logo asset directly from src/assets/
import logoImg from '../../assets/logo.png'; // Adjust path if logo is SVG or located elsewhere in assets

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Projects', icon: Folder },
  { label: 'Analytics', icon: BarChart3 },
  { label: 'Notifications', icon: Bell },
  { label: 'Profile', icon: User },
  { label: 'Users', icon: Users },
  { label: 'Orders', icon: ShoppingBag },
  { label: 'Reports', icon: FileText },
  { label: 'Settings', icon: Settings },
];

const Sidebar = ({ activeTab, setActiveTab }) => {
  return (
    <aside className="w-64 h-screen bg-[#0d0e12] border-r border-slate-800/80 flex flex-col justify-between p-4 sticky top-0 select-none z-50">
      <div className="space-y-6">
        {/* Brand Header with Imported Logo */}
        <div className="flex items-center gap-3 px-2 py-1">
          <img 
            src={logoImg} 
            alt="Algoryx Systems Logo" 
            className="w-8 h-8 rounded-xl object-contain shrink-0"
          />
          <div className="min-w-0">
            <h1 className="font-bold text-white text-sm tracking-tight truncate">
              ALGORYX SYSTEMS
            </h1>
            <p className="text-[10px] text-slate-400 font-medium truncate">
              Software Intelligence
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.label;

            return (
              <button
                key={item.label}
                onClick={() => setActiveTab(item.label)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 relative ${
                  isActive
                    ? 'text-white bg-purple-600/10 border border-purple-500/30 shadow-md shadow-purple-950/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {/* Active Indicator Glow */}
                {isActive && (
                  <motion.div
                    layoutId="activeGlow"
                    className="absolute left-0 w-1 h-5 bg-purple-500 rounded-r-full"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                
                <Icon 
                  size={18} 
                  className={`shrink-0 ${isActive ? 'text-purple-400' : 'text-slate-400'}`} 
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Profile / Logout */}
      <div className="border-t border-slate-800/80 pt-4 px-2">
        <button className="w-full flex items-center gap-3 text-slate-400 hover:text-red-400 px-3 py-2 rounded-xl text-xs font-semibold transition-colors duration-150">
          <LogOut size={18} className="shrink-0" />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;