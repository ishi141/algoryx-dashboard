import React from 'react';
import HeroWave from './HeroWave';

const Hero = () => {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-[#12131b] border border-slate-800/80 p-8 min-h-[220px] flex items-center justify-between">
      {/* Background Glow shifted to right */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Text Content */}
      <div className="relative z-10 max-w-xl space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold text-purple-400 tracking-wider uppercase">
          <span>WELCOME BACK</span>
          <span role="img" aria-label="wave">👋</span>
        </div>
        <h2 className="text-4xl font-extrabold text-white tracking-tight leading-tight">
          Build. Ship. <span className="text-purple-400">Scale.</span>
        </h2>
        <p className="text-slate-400 text-sm leading-relaxed pt-1">
          Monitor users, revenue, reports and platform performance from one <span className="text-slate-200 font-medium">modern workspace</span>.
        </p>
      </div>

      {/* Wave Component */}
      <HeroWave />
    </div>
  );
};

export default Hero;