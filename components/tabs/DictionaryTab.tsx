import React from 'react';
import { vocabulary } from '../../lib/orcish-data';
import { toRunes } from '../../lib/orcish-utils';

export const DictionaryTab = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 px-2 sm:px-0">
      <h2 className="text-lg sm:text-xl font-bold border-l-4 border-orange-600 pl-4 mb-6">Léxico da Horda</h2>
      <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
        {vocabulary.sort((a,b) => a.orc.localeCompare(b.orc)).map((v, idx) => (
          <div key={idx} className="bg-slate-900/30 border border-slate-800 p-3 rounded-lg flex justify-between items-center group">
            <div>
              <div className="text-[10px] font-serif text-orange-500/40 group-hover:text-orange-500 transition-colors">{toRunes(v.orc)}</div>
              <span className="font-bold text-orange-400 font-mono">{v.orc}</span>
              <span className="mx-2 text-slate-700">|</span>
              <span className="text-sm text-slate-300">{v.pt}</span>
            </div>
            <span className="text-[8px] px-1 bg-slate-800 text-slate-500 rounded uppercase font-bold">{v.cat}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
