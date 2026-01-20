
import React, { useState } from 'react';

const SpecimenItem: React.FC<{ label: string; desc: string; index: number }> = ({ label, desc, index }) => {
    const [weight, setWeight] = useState(100);

    return (
        <div 
            className="group border-b border-specimen-gray py-12 flex flex-col md:flex-row items-baseline justify-between transition-colors hover:bg-specimen-gray/20 px-8"
            onMouseEnter={() => setWeight(900)}
            onMouseLeave={() => setWeight(100)}
        >
            <div className="flex items-center gap-8 w-full md:w-1/3">
                <span className="font-mono text-xs text-specimen-blueprint font-bold">SPEC.0{index + 1}</span>
                <h3 
                    className="font-display text-5xl md:text-7xl uppercase tracking-tighter"
                    style={{ fontVariationSettings: `"wght" ${weight}` }}
                >
                    {label}
                </h3>
            </div>
            
            <p className="font-sans text-lg text-specimen-ink/40 w-full md:w-1/2 mt-4 md:mt-0 leading-relaxed group-hover:text-specimen-ink transition-colors">
                {desc}
            </p>

            <div className="hidden lg:flex items-center gap-2">
                <div className="w-12 h-1 bg-specimen-gray relative">
                    <div 
                        className="absolute inset-y-0 left-0 bg-specimen-blueprint transition-all duration-300"
                        style={{ width: `${(weight / 900) * 100}%` }}
                    ></div>
                </div>
                <span className="font-mono text-[8px] text-specimen-blueprint">WGHT_{weight}</span>
            </div>
        </div>
    );
};

export const Experiences: React.FC = () => {
  return (
    <section id="experiences" className="py-32">
        <div className="px-12 md:px-24 mb-24">
            <span className="font-mono text-[10px] text-specimen-blueprint font-bold uppercase tracking-[0.5em] mb-8 block">TECHNICAL_SPECIFICATION</span>
            <h2 className="font-display font-black text-6xl md:text-[12rem] leading-[0.8] uppercase tracking-tighter">
                CORE<br/>STACK.
            </h2>
        </div>

        <div className="border-t border-specimen-ink">
            <SpecimenItem 
                index={0}
                label="React"
                desc="Building complex reactive state machines and structural UI patterns."
            />
            <SpecimenItem 
                index={1}
                label="Motion"
                desc="Integrating physics-based animations that respect the user's intent and hardware."
            />
            <SpecimenItem 
                index={2}
                label="Logic"
                desc="Clean code architecture using Typescript for high-fidelity data integrity."
            />
            <SpecimenItem 
                index={3}
                label="Layout"
                desc="Advanced CSS Grid and Flexbox systems for mathematically precise presentation."
            />
        </div>

        <div className="px-12 md:px-24 py-12 flex justify-between items-center font-mono text-[9px] uppercase tracking-widest opacity-20">
            <span>--- END_OF_SPECIMEN_SHEET ---</span>
            <span>REF_A9_TECH</span>
        </div>
    </section>
  );
};
