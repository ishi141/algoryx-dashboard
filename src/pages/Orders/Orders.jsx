import React from 'react';
import { ShoppingBag, ArrowUpRight } from 'lucide-react';

const ordersList = [
  { id: '#ORD-2143', customer: 'Pro Plan Subscription', amount: '₹24,500', date: 'Jul 20, 2026', status: 'Completed' },
  { id: '#ORD-2142', customer: 'Enterprise Workspace', amount: '₹1,12,000', date: 'Jul 19, 2026', status: 'Completed' },
  { id: '#ORD-2141', customer: 'Team Seat Add-on', amount: '₹4,200', date: 'Jul 18, 2026', status: 'Pending' },
  { id: '#ORD-2140', customer: 'API Usage Expansion', amount: '₹18,900', date: 'Jul 17, 2026', status: 'Completed' },
];

const Orders = () => {
  return (
    <div className="p-4 sm:p-8 space-y-6 bg-[#0d0e12] min-h-screen text-slate-200">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Orders & Subscriptions</h1>
        <p className="text-xs text-slate-400 mt-1">Track platform transactions and active billing events.</p>
      </div>

      {/* Table container with horizontal scroll for mobile */}
      <div className="bg-[#12131b] border border-slate-800/80 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[600px]">
            <thead className="bg-[#0b0c10] text-slate-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="px-6 py-3.5">Order ID</th>
                <th className="px-6 py-3.5">Item / Service</th>
                <th className="px-6 py-3.5">Amount</th>
                <th className="px-6 py-3.5">Date</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5 text-right">Invoice</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {ordersList.map((ord) => (
                <tr key={ord.id} className="hover:bg-[#181a26] transition-colors">
                  <td className="px-6 py-4 font-mono font-bold text-purple-400 whitespace-nowrap">{ord.id}</td>
                  <td className="px-6 py-4 font-medium text-white flex items-center gap-2 whitespace-nowrap">
                    <ShoppingBag size={14} className="text-slate-400 shrink-0" /> {ord.customer}
                  </td>
                  <td className="px-6 py-4 font-semibold text-white whitespace-nowrap">{ord.amount}</td>
                  <td className="px-6 py-4 text-slate-400 whitespace-nowrap">{ord.date}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-semibold whitespace-nowrap ${
                        ord.status === 'Completed'
                          ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                          : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      }`}
                    >
                      {ord.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="inline-flex items-center gap-1 text-purple-400 hover:text-purple-300 font-semibold whitespace-nowrap">
                      View <ArrowUpRight size={13} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Orders;