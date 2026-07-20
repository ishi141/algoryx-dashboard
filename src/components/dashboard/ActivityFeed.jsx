import React from 'react';
import { FileText, UserPlus, ShoppingBag, IndianRupee, BarChart2 } from 'lucide-react';

const activities = [
  {
    id: 1,
    title: 'New report generated',
    subtitle: 'Q2 Revenue Report',
    time: '2 min ago',
    icon: FileText,
    iconBg: 'bg-purple-950/60 border-purple-800/50 text-purple-400',
  },
  {
    id: 2,
    title: 'New user joined',
    subtitle: 'Sarah Johnson',
    time: '12 min ago',
    icon: UserPlus,
    iconBg: 'bg-emerald-950/60 border-emerald-800/50 text-emerald-400',
  },
  {
    id: 3,
    title: 'Order #ORD-2143 completed',
    subtitle: 'Total amount ₹24,590',
    time: '42 min ago',
    icon: ShoppingBag,
    iconBg: 'bg-blue-950/60 border-blue-800/50 text-blue-400',
  },
  {
    id: 4,
    title: 'Revenue updated',
    subtitle: 'May 2025 data imported',
    time: '1 hr ago',
    icon: IndianRupee,
    iconBg: 'bg-amber-950/60 border-amber-800/50 text-amber-400',
  },
  {
    id: 5,
    title: 'Monthly analytics generated',
    subtitle: 'May 2025 overview',
    time: '2 hr ago',
    icon: BarChart2,
    iconBg: 'bg-indigo-950/60 border-indigo-800/50 text-indigo-400',
  },
];

const ActivityFeed = () => {
  return (
    <div className="bg-[#12131b] border border-slate-800/70 rounded-2xl p-6 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-white tracking-tight">Recent Activity</h3>
          <button className="text-xs font-semibold text-purple-400 hover:text-purple-300 transition-colors">
            View All
          </button>
        </div>

        <div className="relative space-y-6">
          {/* Vertical Timeline Line */}
          <div className="absolute left-[19px] top-3 bottom-3 w-[2px] bg-slate-800/80 -z-0" />

          {activities.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.id} className="relative z-10 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center border ${item.iconBg} flex-shrink-0`}
                  >
                    <Icon size={16} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-200 leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-400 mt-0.5">{item.subtitle}</p>
                  </div>
                </div>
                <span className="text-xs text-slate-500 whitespace-nowrap pt-0.5">
                  {item.time}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ActivityFeed;