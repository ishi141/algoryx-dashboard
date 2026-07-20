import React from 'react';
import { Bell, CheckCircle, AlertTriangle, Info, ShieldAlert } from 'lucide-react';

const notifications = [
  { id: 1, title: 'New System Update Available', desc: 'Algoryx OS v2.4 contains critical security patches.', time: '10 min ago', type: 'info' },
  { id: 2, title: 'Database Backup Completed', desc: 'Daily automated snapshot was saved to cloud cluster.', time: '1 hour ago', type: 'success' },
  { id: 3, title: 'High CPU Usage Alert', desc: 'Server node #04 exceeded 92% utilization.', time: '3 hours ago', type: 'warning' },
  { id: 4, title: 'Failed Login Attempt', desc: 'IP 192.168.1.45 failed 2FA verification.', time: 'Yesterday', type: 'alert' },
];

const Notifications = () => {
  return (
    <div className="p-8 space-y-6 bg-[#0d0e12] min-h-screen text-slate-200">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Notifications Center</h1>
          <p className="text-xs text-slate-400 mt-1">Review activity alerts, security events, and system updates.</p>
        </div>
        <button className="text-xs text-purple-400 hover:text-purple-300 font-semibold bg-[#12131b] border border-slate-800 px-3 py-2 rounded-xl">
          Mark All as Read
        </button>
      </div>

      <div className="bg-[#12131b] border border-slate-800/80 rounded-2xl divide-y divide-slate-800/60 overflow-hidden">
        {notifications.map((item) => (
          <div key={item.id} className="p-4 flex items-start gap-4 hover:bg-[#181a26] transition-colors">
            <div className="p-2.5 rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30 mt-0.5">
              <Bell size={18} />
            </div>
            <div className="flex-1 space-y-0.5">
              <div className="flex justify-between items-center">
                <h4 className="text-xs font-semibold text-white">{item.title}</h4>
                <span className="text-[10px] text-slate-500">{item.time}</span>
              </div>
              <p className="text-xs text-slate-400">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;