import React from 'react';
import { Shield, Sword, Flag } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="mt-12 border-t border-slate-900 py-8 px-6 text-center opacity-50">
      <div className="flex justify-center gap-4 mb-4">
         <Sword className="w-4 h-4" />
         <Shield className="w-4 h-4" />
         <Flag className="w-4 h-4" />
      </div>
      <p className="text-[10px] font-mono uppercase tracking-widest">
        Propriedade da Horda • Sem Trégua para a Confusão
      </p>
    </footer>
  );
};
