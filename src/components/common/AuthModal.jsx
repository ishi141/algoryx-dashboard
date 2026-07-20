import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lock, Mail, User } from 'lucide-react';

const AuthModal = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Animated Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Animated Modal Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2 }}
            className="bg-[#12131b] border border-slate-800 rounded-2xl w-full max-w-md p-6 space-y-6 relative shadow-2xl z-10"
          >
            <button onClick={onClose} className="absolute right-4 top-4 text-slate-400 hover:text-white transition-colors">
              <X size={18} />
            </button>

            <div className="text-center space-y-1">
              <h2 className="text-xl font-bold text-white">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
              <p className="text-xs text-slate-400">Access the Algoryx Intelligence Workspace</p>
            </div>

            <form onSubmit={(e) => e.preventDefault()} className="space-y-4 text-xs">
              {!isLogin && (
                <div>
                  <label className="text-slate-400 font-medium">Full Name</label>
                  <div className="relative mt-1">
                    <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input type="text" placeholder="John Doe" className="w-full bg-[#0d0e12] text-white pl-10 pr-4 py-2.5 rounded-xl border border-slate-800/80 focus:outline-none focus:border-purple-500 transition-all" />
                  </div>
                </div>
              )}

              <div>
                <label className="text-slate-400 font-medium">Email Address</label>
                <div className="relative mt-1">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="email" placeholder="admin@algoryx.io" className="w-full bg-[#0d0e12] text-white pl-10 pr-4 py-2.5 rounded-xl border border-slate-800/80 focus:outline-none focus:border-purple-500 transition-all" />
                </div>
              </div>

              <div>
                <label className="text-slate-400 font-medium">Password</label>
                <div className="relative mt-1">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="password" placeholder="••••••••" className="w-full bg-[#0d0e12] text-white pl-10 pr-4 py-2.5 rounded-xl border border-slate-800/80 focus:outline-none focus:border-purple-500 transition-all" />
                </div>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-purple-600 hover:bg-purple-500 text-white font-semibold py-2.5 rounded-xl shadow-lg shadow-purple-600/30 transition-all mt-2"
              >
                {isLogin ? 'Sign In' : 'Create Workspace Account'}
              </motion.button>
            </form>

            <div className="text-center text-xs text-slate-400">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button onClick={() => setIsLogin(!isLogin)} className="text-purple-400 hover:underline font-semibold">
                {isLogin ? 'Sign Up' : 'Log In'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AuthModal;