
import React from 'react';
import { AlignLeft, Box, Layout, Type } from 'lucide-react';

export const Navigation: React.FC = () => {
  return (
    <nav className="fixed left-0 top-0 bottom-0 w-16 md:w-24 bg-specimen-paper border-r border-specimen-gray z-[100] flex flex-col items-center py-12 justify-between">
        <div className="flex flex-col items-center gap-8">
            <div className="w-10 h-10 border-2 border-specimen-ink flex items-center justify-center font-display font-black text-xl">A</div>
            <div className="h-32 w-[1px] bg-specimen-gray"></div>
        </div>

        <div className="flex flex-col gap-12">
            <a href="#landmarks" className="group relative">
                <Layout size={20} className="text-specimen-ink opacity-20 group-hover:opacity-100 group-hover:text-specimen-blueprint transition-all" />
                <span className="absolute left-16 top-1/2 -translate-y-1/2 font-mono text-[9px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-specimen-paper px-2">/ LANDMARKS</span>
            </a>
            <a href="#experiences" className="group relative">
                <Type size={20} className="text-specimen-ink opacity-20 group-hover:opacity-100 group-hover:text-specimen-blueprint transition-all" />
                <span className="absolute left-16 top-1/2 -translate-y-1/2 font-mono text-[9px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-specimen-paper px-2">/ SPECIMEN</span>
            </a>
            <a href="#connect" className="group relative">
                <AlignLeft size={20} className="text-specimen-ink opacity-20 group-hover:opacity-100 group-hover:text-specimen-blueprint transition-all" />
                <span className="absolute left-16 top-1/2 -translate-y-1/2 font-mono text-[9px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-specimen-paper px-2">/ CONNECT</span>
            </a>
        </div>

        <div className="flex flex-col items-center gap-4">
            <div className="text-vertical font-mono text-[8px] opacity-20 uppercase tracking-[0.4em]">
                COORD_82.09
            </div>
            <div className="w-8 h-8 rounded-full border border-specimen-gray flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-specimen-blueprint rounded-full animate-pulse"></div>
            </div>
        </div>
    </nav>
  );
};
