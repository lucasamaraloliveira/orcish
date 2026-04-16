import React from 'react';
import { Scroll } from 'lucide-react';

export const Header = () => {
  return (
    <header className="relative py-8 sm:py-16 px-6 overflow-hidden border-b border-slate-900 bg-slate-950">
      {/* Visual background effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,#ea580c15,transparent_50%)] pointer-events-none" />
      
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center justify-center p-3 mb-6 rounded-full bg-orange-900/10 border border-orange-500/20 shadow-[0_0_20px_rgba(234,88,12,0.1)]">
          <Scroll className="w-6 h-6 sm:w-10 sm:h-10 text-orange-500 animate-pulse" />
        </div>
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-b from-orange-400 via-orange-600 to-red-700 leading-tight">
          Academia de <br className="sm:hidden" /> Guerra Orcish
        </h1>
        <div className="max-w-2xl mx-auto">
          <p className="text-sm sm:text-base lg:text-lg text-slate-400 font-medium italic leading-relaxed tracking-wide">
            <span className="text-orange-500/50 block sm:inline font-serif text-2xl sm:text-base leading-none sm:leading-normal mr-1">"</span>
            A língua é o fio da lâmina. Sem fio, a lâmina é apenas ferro inútil.
            <span className="text-orange-500/50 block sm:inline font-serif text-2xl sm:text-base leading-none sm:leading-normal ml-1">"</span>
          </p>
        </div>
      </div>
    </header>
  );
};
