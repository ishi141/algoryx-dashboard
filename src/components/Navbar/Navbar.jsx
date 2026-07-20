import React from 'react';
import { Search, Bell, Plus, Menu } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = ({ activeTab, onOpenAuth, onOpenMobileMenu }) => {
  return (
    <header className="h-16 border-b border-slate-800/80 bg-[#0d0e12]/80 backdrop-blur-md px-4 sm:px-6 md:px-8 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-3 flex-1 min-w-0 pr-3">
        {/* Mobile Menu Toggle */}
        <button
          onClick={onOpenMobileMenu}
          className="md:hidden p-2 text-slate-400 hover:text-white rounded-xl bg-[#12131b] border border-slate-800/80 shrink-0"
        >
          <Menu size={18} />
        </button>

        {/* Search Bar */}
        <div className="relative w-full max-w-[18rem]">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search anything..."
            className="w-full bg-[#12131b] text-xs text-white placeholder-slate-500 rounded-xl pl-9 pr-4 py-2 border border-slate-800/80 focus:outline-none focus:border-purple-500/80 transition-all"
          />
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3 shrink-0">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="p-2 bg-[#12131b] hover:bg-slate-800 text-slate-300 rounded-xl border border-slate-800/80 relative transition-colors"
        >
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onOpenAuth}
          className="flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold px-3.5 py-2 rounded-xl shadow-lg shadow-purple-600/25 border border-purple-500/30 transition-all"
        >
          <Plus size={15} />
          <span className="hidden sm:inline">New Action</span>
        </motion.button>
      </div>
    </header>
  );
};

export default Navbar;