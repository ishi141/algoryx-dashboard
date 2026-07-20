import React from 'react';

const HeroWave = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
      <svg
        className="w-full h-full"
        viewBox="0 0 1000 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          {/* Main Glowing Wave Gradient */}
          <linearGradient id="mainWaveGrad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0" />
            <stop offset="40%" stopColor="#8b5cf6" stopOpacity="0.25" />
            <stop offset="65%" stopColor="#a855f7" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#e879f9" stopOpacity="1" />
          </linearGradient>

          {/* Dashed Secondary Line Gradient */}
          <linearGradient id="dashedWaveGrad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0" />
            <stop offset="45%" stopColor="#7c3aed" stopOpacity="0.2" />
            <stop offset="75%" stopColor="#9333ea" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#d946ef" stopOpacity="0.7" />
          </linearGradient>

          {/* Soft Blur Glow */}
          <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 1. Outer Glow Effect Trace */}
        <path
          d="M 380,165 C 480,165 560,172 700,158 C 830,145 910,75 1000,50"
          stroke="url(#mainWaveGrad)"
          strokeWidth="6"
          opacity="0.4"
          filter="url(#softGlow)"
          fill="none"
        />

        {/* 2. Primary Solid Wave */}
        <path
          d="M 380,165 C 480,165 560,172 700,158 C 830,145 910,75 1000,50"
          stroke="url(#mainWaveGrad)"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />

        {/* 3. Parallel Dashed Accent Line (Just below main wave) */}
        <path
          d="M 400,178 C 500,178 580,185 715,170 C 840,157 915,88 1000,63"
          stroke="url(#dashedWaveGrad)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          strokeLinecap="round"
          fill="none"
        />

        {/* 4. Upper Faint Secondary Line */}
        <path
          d="M 450,150 C 530,150 610,156 730,142 C 850,128 920,62 1000,40"
          stroke="url(#mainWaveGrad)"
          strokeWidth="1"
          opacity="0.25"
          fill="none"
        />
      </svg>
    </div>
  );
};

export default HeroWave;