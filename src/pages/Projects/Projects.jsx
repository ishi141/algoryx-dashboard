import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Users } from 'lucide-react';

const projectList = [
  { title: 'Algoryx Cloud Gateway', category: 'Backend Infrastructure', status: 'In Progress', progress: 75, team: 6 },
  { title: 'Automated Billing Module', category: 'Fintech & Payments', status: 'In Progress', progress: 40, team: 4 },
  { title: 'Dark Theme UI Design System', category: 'Frontend Design', status: 'Completed', progress: 100, team: 3 },
  { title: 'Security Compliance Audit', category: 'DevOps & Security', status: 'Planning', progress: 15, team: 2 },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } }
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } }
};

const Projects = () => {
  return (
    <div className="p-4 sm:p-8 space-y-6 bg-[#0d0e12] min-h-screen text-slate-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Project Management</h1>
          <p className="text-xs text-slate-400 mt-1">Track sprint progress, deliverables, and assigned team members.</p>
        </div>
        <motion.button 
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg shadow-purple-600/30 transition-all border border-purple-500/30 w-full sm:w-auto"
        >
          <Plus size={16} /> Create Project
        </motion.button>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {projectList.map((p) => (
          <motion.div
            key={p.title}
            variants={item}
            whileHover={{ y: -4 }}
            className="bg-[#12131b]/90 border border-slate-800/80 rounded-2xl p-5 space-y-4 hover:border-purple-500/40 hover:shadow-xl hover:shadow-purple-950/20 transition-all duration-200 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <span className="text-[10px] text-purple-400 font-mono uppercase bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20 truncate">
                  {p.category}
                </span>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                  p.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                }`}>
                  {p.status}
                </span>
              </div>
              <h3 className="text-sm font-bold text-white tracking-tight">{p.title}</h3>
            </div>

            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-[11px] text-slate-400 font-medium">
                <span>Progress</span>
                <span className="text-white font-mono">{p.progress}%</span>
              </div>
              <div className="w-full bg-slate-800/80 h-1.5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${p.progress}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="bg-gradient-to-r from-purple-600 to-indigo-500 h-full rounded-full" 
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-800/80 pt-3 mt-2">
              <span className="flex items-center gap-1.5"><Users size={13} className="text-purple-400" /> {p.team} assigned</span>
              <button className="text-purple-400 hover:text-purple-300 font-semibold transition-colors">View Board →</button>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Projects;