import React from 'react';
import {
  AreaChart, Area, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip
} from 'recharts';
import { TrendingUp, Users, Target, ArrowUpRight } from 'lucide-react';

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
    <div className="p-8 space-y-6 bg-[#0d0e12] min-h-screen text-slate-200">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">System Analytics</h1>
        <p className="text-xs text-slate-400 mt-1">Real-time performance metrics and traffic distribution.</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#12131b] border border-slate-800/80 p-5 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium">Avg. Session Duration</span>
            <div className="text-xl font-bold text-white mt-1">4m 32s</div>
          </div>
          <div className="p-3 bg-purple-600/20 text-purple-400 rounded-xl border border-purple-500/30">
            <TrendingUp size={20} />
          </div>
        </div>
        <div className="bg-[#12131b] border border-slate-800/80 p-5 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium">Conversion Rate</span>
            <div className="text-xl font-bold text-white mt-1">3.84%</div>
          </div>
          <div className="p-3 bg-blue-600/20 text-blue-400 rounded-xl border border-blue-500/30">
            <Target size={20} />
          </div>
        </div>
        <div className="bg-[#12131b] border border-slate-800/80 p-5 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium">Active Users Right Now</span>
            <div className="text-xl font-bold text-white mt-1">1,429</div>
          </div>
          <div className="p-3 bg-emerald-600/20 text-emerald-400 rounded-xl border border-emerald-500/30">
            <Users size={20} />
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Line Chart */}
        <div className="lg:col-span-2 bg-[#12131b] border border-slate-800/80 rounded-2xl p-6 space-y-4">
          <h3 className="text-sm font-semibold text-white">Revenue vs Conversion Growth</h3>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={lineData}>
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
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-slate-400">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;