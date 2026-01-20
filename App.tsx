
import React, { useEffect, useState } from 'react';
import { Background } from './components/Background';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Landmarks } from './components/Landmarks';
import { Experiences } from './components/Experiences';
import { Contact } from './components/Contact';
import { Cursor } from './components/Cursor';

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = winScroll / height;
      setScrollProgress(scrolled);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-specimen-paper selection:bg-specimen-blueprint selection:text-white">
      <Cursor />
      <Background progress={scrollProgress} />
      <Navigation />
      
      <main className="relative z-10 pl-16 md:pl-24">
        <Hero />
        <Landmarks />
        <Experiences />
        <Contact />
      </main>

      <div className="fixed bottom-8 left-8 z-[100] flex items-center gap-4">
        <div className="h-[1px] w-12 bg-specimen-ink"></div>
        <span className="font-mono text-[9px] font-bold uppercase tracking-widest">
            Aaron_Specimen_V.09
        </span>
      </div>

      <div className="fixed bottom-8 right-8 z-[100] font-mono text-[9px] font-bold uppercase tracking-widest flex items-center gap-4">
        <span>Progress: {Math.round(scrollProgress * 100)}%</span>
        <div className="w-24 h-1 bg-specimen-gray">
            <div 
                className="h-full bg-specimen-blueprint transition-all duration-100" 
                style={{ width: `${scrollProgress * 100}%` }}
            ></div>
        </div>
      </div>
    </div>
  );
}

export default App;
