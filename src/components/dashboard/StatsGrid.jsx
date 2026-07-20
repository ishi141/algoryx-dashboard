import React from 'react';
import { Users, IndianRupee, ShoppingBag, TrendingUp, ArrowUp } from 'lucide-react';

const stats = [
  {
    title: 'Total Users',
    value: '24.5K',
    change: '12%',
    period: 'vs last 30 days',
    icon: Users,
    sparkPath: 'M 0,22 C 30,12 60,26 90,14 C 120,24 150,8 180,18',
  },
  {
    title: 'Revenue',
    value: '₹8.4M',
    change: '18%',
    period: 'vs last 30 days',
    icon: IndianRupee,
    sparkPath: 'M 0,25 C 30,18 60,22 90,10 C 120,18 150,5 180,12',
  },
  {
    title: 'Orders',
    value: '12.8K',
    change: '8%',
    period: 'vs last 30 days',
    icon: ShoppingBag,
    sparkPath: 'M 0,18 C 30,24 60,14 90,22 C 120,10 150,20 180,8',
  },
  {
    title: 'Growth',
    value: '24%',
    change: '5%',
    period: 'vs last 30 days',
    icon: TrendingUp,
    sparkPath: 'M 0,26 C 30,16 60,20 90,12 C 120,18 150,6 180,10',
  },
];

const StatsGrid = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {stats.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <div
            key={idx}
            className="bg-[#12131b] border border-slate-800/80 rounded-2xl p-5 flex flex-col justify-between hover:border-slate-700/80 transition-all shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-400">{stat.title}</span>
                <div className="w-10 h-10 rounded-xl bg-purple-950/60 border border-purple-800/40 text-purple-400 flex items-center justify-center">
                  <Icon size={18} />
                </div>
              </div>
              <div className="mt-3 text-3xl font-bold text-white tracking-tight">
                {stat.value}
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-800/40 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded-md bg-purple-950/90 text-purple-300 border border-purple-800/50">
                  <ArrowUp size={12} className="mr-0.5" />
                  {stat.change}
                </span>
                <span className="text-xs text-slate-500 truncate max-w-[80px]">{stat.period}</span>
              </div>

              <svg className="w-20 h-8 overflow-visible" viewBox="0 0 180 30">
                <path
                  d={stat.sparkPath}
                  fill="none"
                  stroke="#c084fc"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatsGrid;