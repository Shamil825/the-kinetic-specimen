
import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const ProjectSpread: React.FC<{
    title: string;
    category: string;
    image: string;
    index: number;
}> = ({ title, category, image, index }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) setIsVisible(true);
        }, { threshold: 0.3 });
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={ref} className="min-h-screen flex flex-col md:flex-row items-center justify-between py-24 border-b border-specimen-gray group">
            <div className="w-full md:w-1/2 pr-12">
                <div className="flex items-center gap-6 mb-12">
                    <span className="font-mono text-xs text-specimen-blueprint font-bold">0{index + 1}</span>
                    <div className="h-[1px] flex-grow bg-specimen-gray group-hover:bg-specimen-blueprint transition-colors duration-700"></div>
                </div>
                
                <h3 className="font-display font-black text-7xl md:text-[10rem] leading-[0.8] uppercase tracking-tighter mb-12">
                    {title}
                </h3>

                <div className="flex items-end justify-between">
                    <div>
                        <p className="font-mono text-[10px] uppercase tracking-widest opacity-40 mb-4">Functional_Context</p>
                        <p className="font-sans text-xl text-specimen-ink/60 max-w-sm leading-relaxed">
                            A high-performance study of {category} built on radical structural principles.
                        </p>
                    </div>
                    <button className="w-20 h-20 rounded-full border border-specimen-ink flex items-center justify-center group-hover:bg-specimen-blueprint group-hover:text-white transition-all duration-500">
                        <ArrowUpRight size={32} />
                    </button>
                </div>
            </div>

            <div className="w-full md:w-1/2 mt-12 md:mt-0 relative overflow-hidden aspect-[16/10]">
                <div className={`absolute inset-0 bg-specimen-blueprint z-10 transition-transform duration-1000 ease-in-out ${isVisible ? 'translate-x-full' : 'translate-x-0'}`}></div>
                <img 
                    src={image} 
                    alt={title} 
                    className="w-full h-full object-cover grayscale brightness-110 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                />
                
                {/* Decorative Specs */}
                <div className="absolute top-4 left-4 font-mono text-[8px] text-white mix-blend-difference bg-black/20 p-2 uppercase">
                    IMG_COORD_X_{index}_04
                </div>
            </div>
        </div>
    );
};

export const Landmarks: React.FC = () => {
    const projects = [
        { title: "Grid", category: "CSS Systems", image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1200" },
        { title: "Flow", category: "Motion UX", image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200" },
        { title: "Core", category: "React Architecture", image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1200" }
    ];

    return (
        <section id="landmarks" className="px-12 md:px-24">
            <div className="py-24 border-b border-specimen-ink">
                <span className="font-mono text-[10px] text-specimen-blueprint font-bold uppercase tracking-[0.5em] mb-8 block">PROJECT_MANIFESTO</span>
                <h2 className="font-display font-black text-6xl md:text-9xl leading-[0.9] uppercase tracking-tighter">
                    Built to<br/>scale.
                </h2>
            </div>
            
            {projects.map((p, i) => (
                <ProjectSpread key={i} {...p} index={i} />
            ))}
        </section>
    );
};
