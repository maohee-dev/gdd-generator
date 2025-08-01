
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center mb-8 md:mb-12">
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter relative inline-block">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-500 via-cyan-400 to-yellow-300">
          MEMETIC SURGE
        </span>
      </h1>
      <p className="mt-2 text-lg text-slate-400">GDD Generator</p>
      <p className="mt-4 max-w-2xl mx-auto text-cyan-200/80">
        Describe your game's core concept. Our AI will forge it into a complete Game Design Document, ready for the viral apocalypse.
      </p>
    </header>
  );
};
