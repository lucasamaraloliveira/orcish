"use client";

import React, { useState } from 'react';
import { toRunes } from '../../lib/orcish-utils';

export const TrainingTab = () => {
  const [userText, setUserText] = useState('');
  const [exerciseResult, setExerciseResult] = useState<string | null>(null);

  const checkExercise = () => {
    const cleanText = userText.trim().toLowerCase();
    if (cleanText === 'zun grak krol grol grol' || cleanText === 'zun, grak krol grol grol') {
      setExerciseResult('Correto! Os ancestrais orgulham-se.');
    } else {
      setExerciseResult('Errado. Volte para a forja e estude a sintaxe.');
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 max-w-xl mx-auto py-2 sm:py-4 px-2 sm:px-0">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-8 text-center shadow-2xl">
        <span className="bg-orange-600 text-white px-2 py-0.5 rounded text-[10px] font-bold uppercase">Prova de Sangue</span>
        <p className="text-base sm:text-lg mt-4 font-bold">"Antes, eu matei inimigos (vários)."</p>
        
        <div className="mt-6 space-y-4 text-left">
          <input
            type="text"
            value={userText}
            onChange={(e) => setUserText(e.target.value)}
            placeholder="Digita em Orcish..."
            className="w-full bg-slate-950 border-2 border-slate-800 rounded-xl px-4 py-3 sm:py-4 text-center focus:border-orange-600 focus:outline-none transition-all font-mono text-base sm:text-lg text-orange-400 placeholder:opacity-30"
          />
          
          <button
            onClick={checkExercise}
            className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg active:scale-95"
          >
            VALIDAR TRADUÇÃO
          </button>

          {exerciseResult && (
            <div className={`p-3 rounded-lg text-sm font-bold border space-y-2 ${
              exerciseResult.includes('Correto') ? 'bg-green-950/30 border-green-600 text-green-400' : 'bg-red-950/30 border-red-600 text-red-400'
            }`}>
              <div>{exerciseResult}</div>
              {exerciseResult.includes('Correto') && (
                <div className="text-2xl font-serif border-t border-green-900/30 pt-2 tracking-widest">
                  {toRunes('Zun grak krol grol grol')}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
