
import React from 'react';

interface HUDProps {
  speed: number;
  score: number;
  distance: number;
}

export const HUD: React.FC<HUDProps> = ({ speed, score, distance }) => {
  const displaySpeed = Math.floor(speed);
  
  return (
    <div className="absolute inset-y-0 right-0 w-[20%] min-w-[220px] max-w-[320px] pointer-events-none z-10 flex flex-col justify-center p-8 bg-neutral-950/90 backdrop-blur-xl border-l border-white/10 shadow-[-20px_0_50px_rgba(0,0,0,0.5)]">
      <div className="flex flex-col items-end gap-14">
        
        {/* Speed Section */}
        <div className="flex flex-col items-end w-full">
          <p className="text-[10px] text-cyan-500 font-black uppercase tracking-[0.5em] mb-3">Telemetry / Velocity</p>
          <div className="flex flex-col items-end">
            <span className="text-7xl md:text-8xl font-orbitron font-black text-white drop-shadow-[0_0_20px_rgba(34,211,238,0.6)] leading-none tracking-tighter">
              {displaySpeed}
            </span>
            <span className="text-xs font-black text-neutral-500 uppercase tracking-[0.3em] mt-3">Kilometers Per Hour</span>
          </div>
        </div>

        <div className="w-full h-[1px] bg-white/10 shadow-inner"></div>

        {/* Stats Section */}
        <div className="flex flex-col gap-12 w-full">
          <div className="flex flex-col items-end w-full">
            <span className="text-[10px] text-neutral-500 font-black uppercase tracking-[0.4em] mb-2">Total Score</span>
            <span className="text-4xl md:text-5xl font-orbitron font-black text-white leading-none">
              {score.toLocaleString()}
            </span>
          </div>
          
          <div className="flex flex-col items-end w-full">
            <span className="text-[10px] text-neutral-500 font-black uppercase tracking-[0.4em] mb-2">Distance</span>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl md:text-5xl font-orbitron font-black text-white leading-none">
                {Math.floor(distance)}
              </span>
              <span className="text-[10px] font-black text-neutral-600 uppercase tracking-widest">Meters</span>
            </div>
          </div>
        </div>

        {/* Scoring Legend */}
        <div className="mt-6 pt-12 border-t border-white/5 w-full flex flex-col items-end">
          <p className="text-[9px] text-neutral-700 font-black uppercase tracking-[0.3em] mb-3">Processing Logic</p>
          <div className="bg-cyan-500/10 border border-cyan-500/30 px-4 py-3 rounded-xl">
            <p className="text-[11px] text-cyan-400 font-black uppercase tracking-[0.4em] whitespace-nowrap animate-pulse">
              SCORE = DIST × 10
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
