import React from 'react';
import { FileText, UserPlus, ShoppingBag, RefreshCw, BarChart2 } from 'lucide-react';

const activities = [
  { id: 1, title: 'New report generated', subtitle: 'Q2 Revenue Report', time: '2 min ago', icon: FileText, color: 'text-purple-400 bg-purple-500/10' },
  { id: 2, title: 'New user joined', subtitle: 'Sarah Johnson', time: '12 min ago', icon: UserPlus, color: 'text-emerald-400 bg-emerald-500/10' },
  { id: 3, title: 'Order #ORD-2143 completed', subtitle: 'Total amount ₹24,590', time: '42 min ago', icon: ShoppingBag, color: 'text-blue-400 bg-blue-500/10' },
  { id: 4, title: 'Revenue updated', subtitle: 'May 2025 data imported', time: '1 hr ago', icon: RefreshCw, color: 'text-amber-400 bg-amber-500/10' },
  { id: 5, title: 'Monthly analytics generated', subtitle: 'May 2025 overview', time: '2 hr ago', icon: BarChart2, color: 'text-indigo-400 bg-indigo-500/10' },
];

const RecentActivity = () => {
  return (
    <div className="bg-[#12131b]/90 border border-slate-800/80 rounded-2xl p-6 h-auto lg:h-full flex flex-col">
      {/* Header Container */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-base font-bold text-white tracking-tight">Recent Activity</h2>
        <button className="text-xs text-purple-400 hover:text-purple-300 font-semibold transition-colors">
          View All
        </button>
      </div>

      {/* Activity List Container */}
      <div className="space-y-6 flex-1">
        {activities.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={item.id} className="relative flex items-start gap-4 group">
              {/* Connecting Line */}
              {index !== activities.length - 1 && (
                <span className="absolute left-5 top-10 bottom-[-24px] w-[1px] bg-slate-800/80" />
              )}

              {/* Icon Badge */}
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.color} border border-white/5`}>
                <Icon size={18} />
              </div>

              {/* Item Content */}
              <div className="flex-1 flex flex-col sm:flex-row sm:items-start justify-between min-w-0 pt-0.5 gap-1 sm:gap-4">
                <div>
                  <h4 className="text-xs font-bold text-white tracking-tight leading-none group-hover:text-purple-400 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-1.5">{item.subtitle}</p>
                </div>
                <span className="text-[10px] text-slate-500 whitespace-nowrap">{item.time}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecentActivity;