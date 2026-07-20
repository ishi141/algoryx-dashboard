import React from 'react';
import { Bell, CheckCircle, AlertTriangle, Info, ShieldAlert } from 'lucide-react';

const notifications = [
  { id: 1, title: 'New System Update Available', desc: 'Algoryx OS v2.4 contains critical security patches.', time: '10 min ago', type: 'info' },
  { id: 2, title: 'Database Backup Completed', desc: 'Daily automated snapshot was saved to cloud cluster.', time: '1 hour ago', type: 'success' },
  { id: 3, title: 'High CPU Usage Alert', desc: 'Server node #04 exceeded 92% utilization.', time: '3 hours ago', type: 'warning' },
  { id: 4, title: 'Failed Login Attempt', desc: 'IP 192.168.1.45 failed 2FA verification.', time: 'Yesterday', type: 'alert' },
];

const getIcon = (type) => {
  switch (type) {
    case 'info': return <Info size={18} />;
    case 'success': return <CheckCircle size={18} />;
    case 'warning': return <AlertTriangle size={18} />;
    case 'alert': return <ShieldAlert size={18} />;
    default: return <Bell size={18} />;
  }
};

const getIconStyle = (type) => {
  switch (type) {
    case 'info': return 'bg-blue-600/20 text-blue-400 border-blue-500/30';
    case 'success': return 'bg-emerald-600/20 text-emerald-400 border-emerald-500/30';
    case 'warning': return 'bg-amber-600/20 text-amber-400 border-amber-500/30';
    case 'alert': return 'bg-red-600/20 text-red-400 border-red-500/30';
    default: return 'bg-purple-600/20 text-purple-400 border-purple-500/30';
  }
};

const Notifications = () => {
  return (
    <div className="p-4 sm:p-8 space-y-6 bg-[#0d0e12] min-h-screen text-slate-200">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Notifications Center</h1>
          <p className="text-xs text-slate-400 mt-1">Review activity alerts, security events, and system updates.</p>
        </div>
        <button className="text-xs text-purple-400 hover:text-purple-300 font-semibold bg-[#12131b] border border-slate-800 px-3 py-2 rounded-xl w-full sm:w-auto">
          Mark All as Read
        </button>
      </div>

      <div className="bg-[#12131b] border border-slate-800/80 rounded-2xl divide-y divide-slate-800/60 overflow-hidden">
        {notifications.map((item) => (
          <div key={item.id} className="p-4 flex items-start gap-4 hover:bg-[#181a26] transition-colors">
            <div className={`p-2.5 rounded-xl border mt-0.5 shrink-0 ${getIconStyle(item.type)}`}>
              {getIcon(item.type)}
            </div>
            <div className="flex-1 space-y-0.5 min-w-0">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-4">
                <h4 className="text-xs font-semibold text-white truncate">{item.title}</h4>
                <span className="text-[10px] text-slate-500 shrink-0">{item.time}</span>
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