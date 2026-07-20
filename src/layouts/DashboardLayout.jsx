import React, { useState } from 'react';
import { Menu, X, LayoutDashboard, Folder, BarChart3, Users, Settings, Bell, FileText, User } from 'lucide-react';
import logo from '../assets/logo.png'; // Verify this path matches your folder structure

const DashboardLayout = ({ children, activeTab, setActiveTab }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { name: 'Analytics', icon: <BarChart3 size={18} /> },
    { name: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { name: 'Notifications', icon: <Bell size={18} /> },
    { name: 'Orders', icon: <FileText size={18} /> },
    { name: 'Profile', icon: <User size={18} /> },
    { name: 'Projects', icon: <Folder size={18} /> },
    { name: 'Reports', icon: <FileText size={18} /> },
    { name: 'Settings', icon: <Settings size={18} /> },

    { name: 'Users', icon: <Users size={18} /> },
  ];

  return (
    <div className="flex min-h-screen bg-[#0d0e12]">
      {/* Sidebar Drawer */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0d0e12] border-r border-slate-800 transition-transform duration-300 ease-in-out lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={logo} alt="Logo" className="h-8 w-8 object-contain" />
            <span className="text-white font-bold text-lg">ALGORYX SYSTEMS</span>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-slate-400">
            <X size={20} />
          </button>
        </div>

        <nav className="px-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => { setActiveTab(item.name); setIsSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm rounded-lg transition-colors ${activeTab === item.name ? 'bg-purple-600/20 text-purple-400' : 'text-slate-400 hover:bg-slate-800'}`}
            >
              {item.icon}
              {item.name}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 w-full lg:ml-64 transition-all duration-300">
        {/* Fixed Header */}
        <header className="lg:hidden flex items-center p-4 border-b border-slate-800 bg-[#0d0e12]">
          <button onClick={() => setIsSidebarOpen(true)} className="text-white mr-4">
            <Menu size={24} />
          </button>
          <div className="flex items-center gap-2">
            <img src={logo} alt="Logo" className="h-8 w-8 object-contain" />
            <span className="text-white font-bold text-lg tracking-tight">
              ALGORYX SYSTEMS
            </span>
          </div>
        </header>
        
        {children}
      </main>

      {/* Backdrop */}
      {isSidebarOpen && (
        <div onClick={() => setIsSidebarOpen(false)} className="fixed inset-0 z-40 bg-black/60 lg:hidden" />
      )}
    </div>
  );
};

export default DashboardLayout;