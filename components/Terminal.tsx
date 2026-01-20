
import React from 'react';

export const Terminal: React.FC<{ logs: string[] }> = ({ logs }) => {
  return (
    <div className="fixed bottom-8 left-8 z-[100] w-64 h-32 pointer-events-none">
        <div className="bg-archive-void/80 border border-archive-lime/20 p-4 font-mono text-[9px] overflow-hidden flex flex-col-reverse">
            {logs.map((log, i) => (
                <div key={i} className={`mb-1 transition-opacity duration-500`} style={{ opacity: 1 - (i * 0.1) }}>
                    <span className="text-archive-lime font-bold">{">"}</span> {log}
                </div>
            ))}
        </div>
        <div className="mt-2 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-archive-lime animate-flicker"></div>
            <span className="font-mono text-[8px] text-archive-lime/40 uppercase tracking-widest">Live_Kernel_Feed</span>
        </div>
    </div>
  );
};
