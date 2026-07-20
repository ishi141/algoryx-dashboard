import React from 'react';
import {
  AreaChart, Area, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip
} from 'recharts';
import { TrendingUp, Users, Target } from 'lucide-react';

const lineData = [
  { month: 'Jan', revenue: 45000, conversion: 3200 },
  { month: 'Feb', revenue: 52000, conversion: 4100 },
  { month: 'Mar', revenue: 48000, conversion: 3900 },
  { month: 'Apr', revenue: 61000, conversion: 5200 },
  { month: 'May', revenue: 55000, conversion: 4800 },
  { month: 'Jun', revenue: 78000, conversion: 6400 },
];

const pieData = [
  { name: 'Direct', value: 400, color: '#a855f7' },
  { name: 'Organic Search', value: 300, color: '#3b82f6' },
  { name: 'Referral', value: 200, color: '#10b981' },
  { name: 'Social', value: 100, color: '#f59e0b' },
];

const Analytics = () => {
  return (
    <div className="p-4 sm:p-8 space-y-6 bg-[#0d0e12] min-h-screen text-slate-200">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">System Analytics</h1>
        <p className="text-xs text-slate-400 mt-1">Real-time performance metrics and traffic distribution.</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {[
          { title: 'Avg. Session Duration', val: '4m 32s', icon: TrendingUp, color: 'purple' },
          { title: 'Conversion Rate', val: '3.84%', icon: Target, color: 'blue' },
          { title: 'Active Users', val: '1,429', icon: Users, color: 'emerald' },
        ].map((stat, i) => (
          <div key={i} className="bg-[#12131b] border border-slate-800/80 p-5 rounded-2xl flex items-center justify-between">
            <div>
              <span className="text-xs text-slate-400 font-medium">{stat.title}</span>
              <div className="text-xl font-bold text-white mt-1">{stat.val}</div>
            </div>
            <div className={`p-3 bg-${stat.color}-600/20 text-${stat.color}-400 rounded-xl border border-${stat.color}-500/30`}>
              <stat.icon size={20} />
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Line Chart */}
        <div className="lg:col-span-2 bg-[#12131b] border border-slate-800/80 rounded-2xl p-6 space-y-4">
          <h3 className="text-sm font-semibold text-white">Revenue vs Conversion Growth</h3>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={lineData} margin={{ left: -20 }}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#64748b" fontSize={11} axisLine={false} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#181a24', borderColor: '#334155', borderRadius: '12px' }} />
                <Area type="natural" dataKey="revenue" stroke="#c084fc" strokeWidth={2.5} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="bg-[#12131b] border border-slate-800/80 rounded-2xl p-6 space-y-4 flex flex-col justify-between">
          <h3 className="text-sm font-semibold text-white">Traffic Sources</h3>
          <div className="h-[200px] w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} innerRadius={55} outerRadius={80} paddingAngle={5} dataKey="value">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#181a24', borderColor: '#334155', borderRadius: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {pieData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-slate-400 truncate">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;