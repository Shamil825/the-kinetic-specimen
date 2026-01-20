
import React, { useEffect, useState } from 'react';

export const Cursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      
      const target = e.target as HTMLElement;
      setIsHovering(
          target.tagName === 'A' || 
          target.tagName === 'BUTTON' || 
          target.closest('a') !== null || 
          target.closest('button') !== null ||
          target.classList.contains('cursor-pointer')
      );
    };

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[99999]">
        {/* Full Screen Crosshairs */}
        <div className="absolute top-0 bottom-0 w-[1px] bg-specimen-ink/5" style={{ left: pos.x }}></div>
        <div className="absolute left-0 right-0 h-[1px] bg-specimen-ink/5" style={{ top: pos.y }}></div>

        {/* Cursor Head */}
        <div 
            className="fixed top-0 left-0 flex items-center justify-center transition-transform duration-100 ease-out"
            style={{ 
                transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
            }}
        >
            <div className={`
                relative w-12 h-12 border-2 transition-all duration-500 rounded-full flex items-center justify-center
                ${isHovering ? 'w-24 h-24 border-specimen-blueprint scale-110' : 'border-specimen-ink scale-100'}
            `}>
                <div className={`w-1.5 h-1.5 rounded-full ${isHovering ? 'bg-specimen-blueprint' : 'bg-specimen-ink'}`}></div>
                
                {/* Degree Indicators */}
                {!isHovering && (
                    <div className="absolute inset-[-4px] border border-dashed border-specimen-ink/20 rounded-full animate-spin" style={{ animationDuration: '8s' }}></div>
                )}
            </div>

            {/* Technical Tooltip */}
            <div className="absolute top-16 left-16 flex flex-col font-mono text-[8px] font-bold text-specimen-blueprint tracking-widest whitespace-nowrap bg-white/80 p-2 border border-specimen-gray shadow-sm">
                <span>X_COORD: {Math.round(pos.x)}</span>
                <span>Y_COORD: {Math.round(pos.y)}</span>
                {isHovering && <span className="text-specimen-ink mt-1">STATE: INTERACTIVE_LINK</span>}
            </div>
        </div>
    </div>
  );
};
