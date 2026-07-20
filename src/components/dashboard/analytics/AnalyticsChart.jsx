import React, { useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { Calendar } from 'lucide-react';

const datasets = {
  Revenue: {
    '7D': [
      { name: 'May 26', value: 48000 },
      { name: 'May 27', value: 52000 },
      { name: 'May 28', value: 49000 },
      { name: 'May 29', value: 56000 },
      { name: 'May 30', value: 58000 },
      { name: 'May 31', value: 61000 },
      { name: 'Jun 1', value: 62430 },
    ],
    '30D': [
      { name: 'May 2', value: 24000 },
      { name: 'May 7', value: 38000 },
      { name: 'May 12', value: 29000 }, // Gentle natural drop
      { name: 'May 17', value: 48000 },
      { name: 'May 22', value: 54000 },
      { name: 'May 27', value: 68000 },
      { name: 'Jun 1', value: 76000 },
    ],
    '90D': [
      { name: 'Mar', value: 120000 },
      { name: 'Apr', value: 185000 },
      { name: 'May', value: 240000 },
      { name: 'Jun', value: 310000 },
    ],
    '1Y': [
      { name: 'Q1', value: 450000 },
      { name: 'Q2', value: 680000 },
      { name: 'Q3', value: 890000 },
      { name: 'Q4', value: 1120000 },
    ],
  },
  Orders: {
    '7D': [
      { name: 'May 26', value: 220 },
      { name: 'May 27', value: 250 },
      { name: 'May 28', value: 230 },
      { name: 'May 29', value: 280 },
      { name: 'May 30', value: 300 },
      { name: 'May 31', value: 310 },
      { name: 'Jun 1', value: 325 },
    ],
    '30D': [
      { name: 'May 2', value: 450 },
      { name: 'May 7', value: 720 },
      { name: 'May 12', value: 580 },
      { name: 'May 17', value: 910 },
      { name: 'May 22', value: 1050 },
      { name: 'May 27', value: 1220 },
      { name: 'Jun 1', value: 1280 },
    ],
    '90D': [
      { name: 'Mar', value: 2800 },
      { name: 'Apr', value: 3900 },
      { name: 'May', value: 4800 },
      { name: 'Jun', value: 5600 },
    ],
    '1Y': [
      { name: 'Q1', value: 9200 },
      { name: 'Q2', value: 14100 },
      { name: 'Q3', value: 18400 },
      { name: 'Q4', value: 22500 },
    ],
  },
};

const CustomTooltip = ({ active, payload, metric }) => {
  if (active && payload && payload.length) {
    const isRevenue = metric === 'Revenue';
    const formattedVal = isRevenue
      ? `₹${payload[0].value.toLocaleString()}`
      : payload[0].value.toLocaleString();

    return (
      <div className="bg-[#181a24] border border-slate-700/80 rounded-xl px-4 py-2.5 shadow-2xl text-xs z-50">
        <p className="text-slate-400 font-medium mb-1">{payload[0].payload.name}</p>
        <p className="text-white font-semibold flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-purple-400 inline-block" />
          {metric} <span className="text-purple-300 ml-1">{formattedVal}</span>
        </p>
      </div>
    );
  }
  return null;
};

const AnalyticsChart = () => {
  const [metric, setMetric] = useState('Revenue');
  const [timeframe, setTimeframe] = useState('30D');

  const currentData = datasets[metric][timeframe] || [];
  const isRevenue = metric === 'Revenue';

  const formatYAxis = (val) => {
    if (val === 0) return '0';
    if (isRevenue) {
      return val >= 1000000 ? `${(val / 1000000).toFixed(1)}M` : `${val / 1000}K`;
    }
    return val >= 1000 ? `${(val / 1000).toFixed(1)}K` : `${val}`;
  };

  return (
    <div className="bg-[#12131b] border border-slate-800/80 rounded-2xl p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-white tracking-tight">
            {metric} Overview
          </h3>
          <div className="flex items-center gap-1 mt-2 bg-[#0b0c10] p-1 rounded-xl border border-slate-800/80 w-fit">
            <button
              onClick={() => setMetric('Revenue')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                metric === 'Revenue'
                  ? 'bg-purple-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Revenue
            </button>
            <button
              onClick={() => setMetric('Orders')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                metric === 'Orders'
                  ? 'bg-purple-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Orders
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1 bg-[#0b0c10] p-1 rounded-xl border border-slate-800/80">
          {['7D', '30D', '90D', '1Y'].map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                timeframe === tf
                  ? 'bg-purple-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tf}
            </button>
          ))}
          <button className="p-1.5 text-slate-400 hover:text-white border-l border-slate-800/80 ml-1">
            <Calendar size={14} />
          </button>
        </div>
      </div>

      <div className="h-[300px] w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={currentData}
            margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorMetric" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#a855f7" stopOpacity={0.5} />
                <stop offset="95%" stopColor="#a855f7" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1f212d" />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
              tickFormatter={formatYAxis}
            />
            <Tooltip
              content={<CustomTooltip metric={metric} />}
              cursor={{ stroke: '#64748b', strokeWidth: 1, strokeDasharray: '3 3' }}
            />
            <Area
              type="natural"
              dataKey="value"
              stroke="#c084fc"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorMetric)"
              dot={{ r: 0 }}
              activeDot={{ r: 6, fill: '#ffffff', stroke: '#a855f7', strokeWidth: 3 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AnalyticsChart;