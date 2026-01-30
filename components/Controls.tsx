
import React from 'react';

export const Controls: React.FC = () => {
  return (
    <div className="absolute bottom-10 left-10 z-20 pointer-events-none opacity-40">
      <div className="flex flex-col items-center gap-2">
        <div className="flex gap-2">
          <div className="w-14 h-14 border-2 border-white text-white rounded-xl flex items-center justify-center font-black text-xl">W</div>
        </div>
        <div className="flex gap-2">
          <div className="w-14 h-14 border-2 border-white text-white rounded-xl flex items-center justify-center font-black text-xl">A</div>
          <div className="w-14 h-14 border-2 border-white text-white rounded-xl flex items-center justify-center font-black text-xl">S</div>
          <div className="w-14 h-14 border-2 border-white text-white rounded-xl flex items-center justify-center font-black text-xl">D</div>
        </div>
        <p className="text-xs text-white font-bold uppercase tracking-widest mt-2">Steer • Accel • Brake</p>
      </div>
    </div>
  );
};
