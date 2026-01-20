
import React from 'react';

export const Background: React.FC<{ progress: number }> = ({ progress }) => {
  return (
    <div className="fixed inset-0 -z-50 pointer-events-none grid-blueprint">
        {/* Horizontal Moving Margin */}
        <div 
            className="absolute left-[64px] md:left-[96px] top-0 bottom-0 w-[1px] bg-specimen-blueprint opacity-20"
        ></div>

        {/* Dynamic Structural Grid Elements */}
        <div 
            className="absolute top-[20%] right-0 w-[50%] h-[1px] bg-specimen-blueprint opacity-10"
            style={{ transform: `scaleX(${progress})`, transformOrigin: 'right' }}
        ></div>
        
        <div 
            className="absolute top-[60%] left-0 w-[30%] h-[1px] bg-specimen-blueprint opacity-10"
            style={{ transform: `scaleX(${progress * 2})`, transformOrigin: 'left' }}
        ></div>

        {/* Subtle Ambient Depth */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-specimen-gray opacity-20"></div>
    </div>
  );
};
