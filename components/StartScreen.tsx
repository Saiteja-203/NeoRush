
import React from 'react';

interface StartScreenProps {
  onStart: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-neutral-950 px-6">
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-cyan-500/20 blur-[150px] rounded-full"></div>
      </div>
      
      <h1 className="text-7xl md:text-9xl font-orbitron font-black text-white mb-4 tracking-tighter text-center italic">
        NEON <span className="text-cyan-400">RUSH</span>
      </h1>
      <p className="text-neutral-500 text-xl font-bold mb-16 uppercase tracking-[0.6em] text-center">
        The Pure Speed Protocol
      </p>
      
      <button 
        onClick={onStart}
        className="group relative px-20 py-6 bg-white text-black font-black text-3xl rounded-3xl overflow-hidden hover:scale-105 transition-transform active:scale-95 shadow-[0_20px_50px_rgba(255,255,255,0.1)]"
      >
        <div className="absolute inset-0 bg-cyan-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
        <span className="relative z-10 uppercase tracking-[0.2em] group-hover:text-white transition-colors">Launch</span>
      </button>
      
      <div className="mt-20 flex gap-16 text-neutral-500 text-xs uppercase font-black tracking-[0.4em]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-2 border-white/20 rounded-xl flex items-center justify-center text-white text-lg">W</div>
          <span>Accelerate</span>
        </div>
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-2 border-white/20 rounded-xl flex items-center justify-center text-white text-lg">S</div>
          <span>Brake</span>
        </div>
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-2 border-white/20 rounded-xl flex items-center justify-center text-white text-lg">A/D</div>
          <span>Steer</span>
        </div>
      </div>

      <div className="mt-12 text-cyan-500/40 text-[10px] font-black uppercase tracking-[0.6em]">
        Score = Distance Traveled × 10
      </div>
    </div>
  );
};
