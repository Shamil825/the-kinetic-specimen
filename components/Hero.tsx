
import React, { useEffect, useState } from 'react';

const VariableLetter: React.FC<{ char: string; index: number; scroll: number }> = ({ char, index, scroll }) => {
  const weight = 100 + (scroll * 800);
  const drift = (index - 2) * (1 - scroll) * 200;
  
  return (
    <span 
      className="inline-block font-display font-black text-[22vw] leading-none tracking-tighter"
      style={{ 
        fontVariationSettings: `"wght" ${Math.max(100, Math.min(900, weight))}`,
        transform: `translateX(${drift}px) rotate(${(1 - scroll) * index * 10}deg)`,
        opacity: scroll + 0.1
      }}
    >
      {char}
    </span>
  );
};

export const Hero: React.FC = () => {
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      const progress = Math.min(1, scrollPos / 600);
      setScroll(progress);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-[150vh] flex flex-col items-start justify-start pt-[20vh] px-12 md:px-24">
        <div className="mb-12">
            <span className="font-mono text-[10px] text-specimen-blueprint font-bold uppercase tracking-[0.5em] mb-4 block">
                [SYSTEM_ESTABLISHMENT_09]
            </span>
            <div className="h-[2px] w-24 bg-specimen-blueprint"></div>
        </div>

        <div className="flex flex-wrap items-center">
            {"AARON".split("").map((char, i) => (
                <VariableLetter key={i} char={char} index={i} scroll={scroll} />
            ))}
        </div>

        <div className="mt-24 max-w-2xl">
            <h2 className="font-display font-light text-4xl md:text-6xl text-specimen-ink/80 leading-[1.1] mb-12">
                Engineering structural <span className="font-bold text-specimen-blueprint italic">clarity</span> through radical typographic systems.
            </h2>
            
            <div className="flex items-center gap-12 font-mono text-[10px] uppercase tracking-widest opacity-40">
                <div className="flex flex-col">
                    <span>Precision_Engine</span>
                    <span>1:1_Ratio</span>
                </div>
                <div className="flex flex-col">
                    <span>Variable_State</span>
                    <span>Adaptive_Core</span>
                </div>
            </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute right-12 top-[40vh] text-vertical font-mono text-[9px] uppercase tracking-widest opacity-20">
            --- ASSEMBLY_IN_PROGRESS ---
        </div>
    </section>
  );
};
