import React from 'react';
import { User, Mail, Shield, Calendar, CheckCircle2, Clock, FolderKanban } from 'lucide-react';

const Profile = () => {
  return (
    <div className="p-8 space-y-6 bg-[#0d0e12] min-h-screen text-slate-200">
      {/* Profile Header */}
      <div className="bg-[#12131b] border border-slate-800/80 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-6">
        <div className="w-20 h-20 rounded-2xl bg-purple-600/30 border border-purple-500/40 text-purple-300 font-bold text-2xl flex items-center justify-center shadow-lg shadow-purple-600/20">
          U
        </div>
        <div className="space-y-1 text-center sm:text-left flex-1">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <h2 className="text-xl font-bold text-white">User Admin</h2>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-purple-500/10 text-purple-400 border border-purple-500/20 font-semibold">Lead Developer</span>
          </div>
          <p className="text-xs text-slate-400">Senior Platform Engineer & System Architect at Algoryx Systems.</p>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-slate-400 pt-2">
            <span className="flex items-center gap-1.5"><Mail size={13} className="text-purple-400" /> user@algoryx.io</span>
            <span className="flex items-center gap-1.5"><Shield size={13} className="text-purple-400" /> System Superadmin</span>
            <span className="flex items-center gap-1.5"><Calendar size={13} className="text-purple-400" /> Joined March 2025</span>
          </div>
        </div>
      </div>

      {/* Projects Overview Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Ongoing Projects */}
        <div className="bg-[#12131b] border border-slate-800/80 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <Clock size={16} className="text-amber-400" /> Active / Ongoing Projects
            </h3>
            <span className="text-[10px] text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-full font-mono">2 Active</span>
          </div>
          <div className="space-y-3">
            <div className="bg-[#0d0e12] p-4 rounded-xl border border-slate-800/80 space-y-2">
              <div className="flex justify-between text-xs font-semibold text-white">
                <span>Algoryx Cloud Gateway v2</span>
                <span className="text-purple-400">75%</span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div className="bg-purple-600 h-full rounded-full w-[75%]" />
              </div>
              <p className="text-[11px] text-slate-400">Migrating microservices telemetry to WebSockets.</p>
            </div>
            <div className="bg-[#0d0e12] p-4 rounded-xl border border-slate-800/80 space-y-2">
              <div className="flex justify-between text-xs font-semibold text-white">
                <span>Automated Billing Module</span>
                <span className="text-purple-400">40%</span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div className="bg-purple-600 h-full rounded-full w-[40%]" />
              </div>
              <p className="text-[11px] text-slate-400">Integrating Stripe webhooks with real-time notifications.</p>
            </div>
          </div>
        </div>

        {/* Completed Projects */}
        <div className="bg-[#12131b] border border-slate-800/80 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-400" /> Completed Projects
            </h3>
            <span className="text-[10px] text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full font-mono">3 Finished</span>
          </div>
          <div className="space-y-2.5">
            {[
              { name: 'Dark Theme UI Design System', date: 'Finished May 2026' },
              { name: 'JWT Multi-tenant Auth Core', date: 'Finished Feb 2026' },
              { name: 'PostgreSQL Database Optimization', date: 'Finished Nov 2025' },
            ].map((proj) => (
              <div key={proj.name} className="flex items-center justify-between p-3 rounded-xl bg-[#0d0e12] border border-slate-800/80 text-xs">
                <span className="font-medium text-white">{proj.name}</span>
                <span className="text-[11px] text-slate-400">{proj.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;