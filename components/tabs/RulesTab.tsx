import React from 'react';
import { rules } from '../../lib/orcish-rules';
import { toRunes } from '../../lib/orcish-utils';

export const RulesTab = () => {
  return (
    <div className="grid gap-6 animate-in fade-in slide-in-from-bottom-4 px-2 sm:px-0">
      <h2 className="text-lg sm:text-xl font-bold border-l-4 border-orange-600 pl-4 mb-2">As 5 Leis da Sintaxe</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {rules.map((rule) => (
          <div key={rule.id} className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 hover:border-orange-500/30 transition-all">
            <div className="flex items-center gap-3 mb-3 text-orange-500">
              {rule.icon}
              <h3 className="font-bold text-sm uppercase">{rule.title}</h3>
            </div>
            <p className="text-orange-400 font-bold text-xs mb-2">{rule.rule}</p>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <div className="text-orange-500/50 text-[10px] mb-1 font-serif">{toRunes(rule.example)}</div>
              <div className="font-mono text-xs"><span className="text-slate-500">Ex:</span> {rule.example}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
