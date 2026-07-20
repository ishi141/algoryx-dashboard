import React from 'react';
import { FileText, Download, BarChart2 } from 'lucide-react';

const reports = [
  { id: 1, title: 'Q2 Financial Growth Summary', type: 'PDF Report', size: '4.2 MB', generated: 'Jul 01, 2026' },
  { id: 2, title: 'Monthly Active User Retention', type: 'CSV Data', size: '1.8 MB', generated: 'Jul 15, 2026' },
  { id: 3, title: 'Platform Security Audit Log', type: 'PDF Report', size: '8.5 MB', generated: 'Jun 30, 2026' },
];

const Reports = () => {
  return (
    <div className="p-4 sm:p-8 space-y-6 bg-[#0d0e12] min-h-screen text-slate-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">System Reports</h1>
          <p className="text-xs text-slate-400 mt-1">Download generated performance, telemetry, and financial exports.</p>
        </div>
        <button className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg shadow-purple-600/30 transition-all w-full sm:w-auto">
          <BarChart2 size={16} /> Generate New Report
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {reports.map((rep) => (
          <div key={rep.id} className="bg-[#12131b] border border-slate-800/80 rounded-2xl p-5 space-y-4 hover:border-purple-500/50 transition-all">
            <div className="flex items-start justify-between gap-2">
              <div className="p-2.5 rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30 shrink-0">
                <FileText size={20} />
              </div>
              <span className="text-[10px] text-slate-400 font-mono bg-[#0d0e12] px-2 py-1 rounded-md border border-slate-800 shrink-0">
                {rep.size}
              </span>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white truncate">{rep.title}</h3>
              <p className="text-xs text-slate-400 mt-0.5">{rep.type} • Gen. {rep.generated}</p>
            </div>
            <button className="w-full flex items-center justify-center gap-2 bg-[#0d0e12] hover:bg-purple-600 hover:text-white border border-slate-800 text-xs font-semibold py-2 rounded-xl text-slate-300 transition-all">
              <Download size={14} /> Download File
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reports;