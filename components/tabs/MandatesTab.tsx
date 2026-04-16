import React from 'react';
import { commandments } from '../../lib/orcish-data';
import { toRunes } from '../../lib/orcish-utils';

export const MandatesTab = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 max-w-4xl mx-auto px-1 sm:px-4">
      <h2 className="text-lg sm:text-xl font-bold border-l-4 border-orange-600 pl-4 mb-6 sm:mb-8">Escritura de Ferro: Os 10 Mandamentos</h2>
      <div className="grid gap-4 sm:gap-6">
        {commandments.map((c, idx) => (
          <div key={idx} className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start sm:items-center bg-slate-900/40 border border-slate-800 p-4 sm:p-6 rounded-xl hover:bg-slate-900/60 transition-colors">
            <div className="text-2xl sm:text-3xl font-black text-slate-800 tabular-nums min-w-[2.5rem] sm:min-w-[3rem]">{(idx + 1).toString().padStart(2, '0')}</div>
            <div className="flex-1 w-full">
              <div className="text-xl sm:text-2xl mb-2 font-serif text-orange-500 tracking-widest break-all leading-relaxed">
                {toRunes(c.orc)}
              </div>
              <div className="flex flex-wrap items-center gap-x-4">
                <div className="text-sm font-bold text-slate-300 font-mono uppercase tracking-tight">{c.orc}</div>
                <span className="text-slate-700 hidden sm:inline">|</span>
                <div className="text-sm text-slate-500 italic">{c.pt}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
