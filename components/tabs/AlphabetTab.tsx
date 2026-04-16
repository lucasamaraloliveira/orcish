import React from 'react';
import { alphabet } from '../../lib/orcish-data';

export const AlphabetTab = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 px-2 sm:px-0">
      <h2 className="text-lg sm:text-xl font-bold border-l-4 border-orange-600 pl-4 mb-6">Alfabeto de Ferro (Runas Fonéticas)</h2>
      <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3">
        {alphabet.map((item, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-800 rounded-xl p-3 sm:p-4 text-center group hover:bg-orange-950/20 hover:border-orange-700 transition-all flex flex-col justify-center">
            <div className="text-4xl font-serif text-orange-500 mb-1 group-hover:scale-110 transition-transform">{item.rune}</div>
            <div className="text-xs font-bold text-slate-100">{item.letter}</div>
            <div className="text-[10px] text-slate-500 italic mt-1">{item.sound}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
