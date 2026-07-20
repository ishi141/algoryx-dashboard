import React, { useState } from 'react';
import { Sliders, SunMoon } from 'lucide-react';

const Settings = () => {
  const [theme, setTheme] = useState('Dark (Default)');

  return (
    <div className="p-4 sm:p-8 space-y-6 bg-[#0d0e12] min-h-screen text-slate-200">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Platform Settings</h1>
        <p className="text-xs text-slate-400 mt-1">Customize system interface, security preferences, and workspace rules.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* General Settings */}
        <div className="bg-[#12131b] border border-slate-800/80 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-3 text-white font-semibold text-sm border-b border-slate-800/80 pb-3">
            <Sliders size={18} className="text-purple-400" /> General Workspace
          </div>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-slate-400 font-medium">Workspace Name</label>
              <input type="text" defaultValue="Algoryx Systems" className="w-full mt-1 bg-[#0d0e12] text-xs text-white rounded-xl px-3.5 py-2.5 border border-slate-800/80 focus:outline-none focus:border-purple-500" />
            </div>
            <div>
              <label className="text-xs text-slate-400 font-medium">Support Contact Email</label>
              <input type="email" defaultValue="admin@algoryx.io" className="w-full mt-1 bg-[#0d0e12] text-xs text-white rounded-xl px-3.5 py-2.5 border border-slate-800/80 focus:outline-none focus:border-purple-500" />
            </div>
          </div>
        </div>

        {/* Appearance Settings */}
        <div className="bg-[#12131b] border border-slate-800/80 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-3 text-white font-semibold text-sm border-b border-slate-800/80 pb-3">
            <SunMoon size={18} className="text-purple-400" /> Appearance & Theme
          </div>
          <div className="space-y-3 text-xs">
            <label className="text-slate-400 font-medium">Theme Mode</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {['Dark (Default)', 'Light', 'System'].map((mode) => (
                <button
                  key={mode}
                  onClick={() => setTheme(mode)}
                  className={`p-3 rounded-xl border text-xs font-semibold transition-all ${
                    theme === mode ? 'bg-purple-600 text-white border-purple-500' : 'bg-[#0d0e12] border-slate-800 text-slate-400'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;