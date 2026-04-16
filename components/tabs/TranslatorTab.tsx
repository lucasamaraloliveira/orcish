"use client";

import React, { useState } from 'react';
import { Languages, ArrowRight, Volume2, Sparkles } from 'lucide-react';
import { translateToOrcish } from '../../lib/orcish-translator';
import { toRunes } from '../../lib/orcish-utils';

export const TranslatorTab = () => {
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  
  const handleTranslate = () => {
    if (!inputText.trim()) return;
    const result = translateToOrcish(inputText);
    setTranslatedText(result);
  };

  const speak = (text: string) => {
    if (!window.speechSynthesis) return;
    
    // Cancela falas anteriores
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Tenta encontrar uma voz masculina e profunda
    const voices = window.speechSynthesis.getVoices();
    const maleVoice = voices.find(v => v.name.includes('Google') && v.name.includes('Male')) || voices[0];
    
    if (maleVoice) utterance.voice = maleVoice;
    
    utterance.pitch = 0.5; // Voz muito grossa
    utterance.rate = 0.7;  // Fala lenta e imponente
    utterance.volume = 1;

    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 max-w-2xl mx-auto py-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        {/* Decorative background icon */}
        <Languages className="absolute -right-8 -bottom-8 w-48 h-48 text-orange-600/5 rotate-12" />

        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-orange-600 rounded-lg">
            <Languages className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold">Tradutor da Horda</h2>
            <p className="text-xs text-slate-500 uppercase tracking-tighter">V4 AI Engine (Rule Based)</p>
          </div>
        </div>

        <div className="space-y-6 relative z-10">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-500 uppercase ml-2">Português / Humano</label>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Digite aqui sua frase... (Ex: Eu não mato o clã)"
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-slate-200 outline-none focus:border-orange-600 transition-all min-h-[100px] resize-none"
            />
          </div>

          <button
            onClick={handleTranslate}
            className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-3 shadow-lg group transition-all"
          >
            <span>FORJAR TRADUÇÃO</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          {translatedText && (
            <div className="space-y-4 animate-in zoom-in-95 duration-300 pt-4 border-t border-slate-800">
              <div className="space-y-1">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] font-bold text-orange-500 uppercase ml-2">Resultado em Orcish</span>
                  <button 
                    onClick={() => speak(translatedText)}
                    className="p-2 hover:bg-slate-800 rounded-full text-orange-500 transition-colors flex items-center gap-2 group"
                  >
                    <span className="text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">OUVIR VOZ</span>
                    <Volume2 className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="bg-orange-600/5 border border-orange-500/20 rounded-2xl p-5 group transition-all hover:bg-orange-600/10">
                  <div className="text-3xl sm:text-4xl font-serif text-orange-500 tracking-widest break-all mb-4 leading-normal">
                    {toRunes(translatedText)}
                  </div>
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-3 h-3 text-orange-500/50" />
                    <span className="text-lg font-mono font-bold text-slate-100">{translatedText}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 bg-slate-900/40 border border-slate-800/50 rounded-2xl p-4">
        <p className="text-[10px] text-slate-500 leading-relaxed italic text-center">
          Dica: O tradutor aplica automaticamente as leis de SVO, Negação e Tempo. 
          Palavras desconhecidas são mantidas no original para posterior forja.
        </p>
      </div>
    </div>
  );
};
