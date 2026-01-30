
import React from 'react';
import { RaceSummary } from '../types';

interface GameOverScreenProps {
  score: number;
  distance: number;
  topSpeed: number;
  summary: RaceSummary | null;
  isAnalyzing: boolean;
  onRestart: () => void;
}

export const GameOverScreen: React.FC<GameOverScreenProps> = ({ 
  score, 
  distance, 
  topSpeed, 
  summary, 
  isAnalyzing, 
  onRestart 
}) => {
  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/95 backdrop-blur-md px-6">
      <div className="max-w-2xl w-full text-center">
        <h2 className="text-7xl md:text-9xl font-orbitron font-black text-red-500 mb-2 tracking-tighter uppercase drop-shadow-[0_0_30px_rgba(239,68,68,0.3)]">Wrecked</h2>
        <p className="text-neutral-500 font-black uppercase tracking-[0.5em] mb-12">Race Telemetry Terminated</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col items-center">
            <p className="text-[11px] text-neutral-500 font-bold uppercase tracking-widest mb-2">Final Score</p>
            <p className="text-4xl font-orbitron font-black text-white">{score.toLocaleString()}</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col items-center">
            <p className="text-[11px] text-neutral-500 font-bold uppercase tracking-widest mb-2">Distance</p>
            <p className="text-4xl font-orbitron font-black text-white">{Math.floor(distance)}m</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col items-center">
            <p className="text-[11px] text-neutral-500 font-bold uppercase tracking-widest mb-2">Top Speed</p>
            <p className="text-4xl font-orbitron font-black text-cyan-400">{Math.floor(topSpeed)}</p>
          </div>
        </div>

        <div className="bg-neutral-900 border border-white/10 p-8 rounded-3xl text-left mb-10 shadow-2xl">
          <div className="flex justify-between items-center mb-4">
            <p className="text-[10px] text-cyan-500 font-black uppercase tracking-widest">Post-Race Analysis</p>
            <p className="text-[10px] text-neutral-600 font-black uppercase tracking-widest">Score = Distance × 10</p>
          </div>
          {isAnalyzing ? (
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-cyan-500 rounded-full animate-ping"></div>
              <span className="text-neutral-400 text-sm font-medium animate-pulse uppercase tracking-widest">Processing performance data...</span>
            </div>
          ) : summary ? (
            <>
              <h3 className="text-white text-2xl font-orbitron font-black mb-3 text-cyan-400">{summary.rank}</h3>
              <p className="text-neutral-400 text-lg italic leading-relaxed font-medium">"{summary.commentary}"</p>
            </>
          ) : null}
        </div>

        <button 
          onClick={onRestart}
          className="group relative w-full py-6 bg-white text-black font-black text-2xl rounded-2xl hover:scale-[1.02] transition-all active:scale-95 overflow-hidden"
        >
          <div className="absolute inset-0 bg-cyan-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          <span className="relative z-10 uppercase tracking-widest group-hover:text-white">Restart Engine</span>
        </button>
      </div>
    </div>
  );
};
