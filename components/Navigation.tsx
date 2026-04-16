import React, { useState } from 'react';
import { BookOpen, Hash, Zap, MessageSquare, Sword, Menu, X, Languages } from 'lucide-react';
import { Tab } from '../lib/types';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const tabs: Tab[] = [
  { id: 'translator', label: 'Tradutor', icon: <Languages className="w-4 h-4" /> },
  { id: 'rules', label: 'Táticas', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'alphabet', label: 'Alfabeto', icon: <Hash className="w-4 h-4" /> },
  { id: 'mandates', label: 'Mandamentos', icon: <Zap className="w-4 h-4" /> },
  { id: 'dict', label: 'Dicionário', icon: <MessageSquare className="w-4 h-4" /> },
  { id: 'training', label: 'Treino', icon: <Sword className="w-4 h-4" /> }
];

export const Navigation = ({ activeTab, setActiveTab }: NavigationProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleTabClick = (id: string) => {
    setActiveTab(id);
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-[100] bg-slate-950/95 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-5xl mx-auto px-4 h-14 sm:h-16 flex items-center justify-between sm:justify-center">
        {/* Mobile Title Left */}
        <span className="text-xs font-black uppercase text-orange-500 tracking-[0.2em] sm:hidden">Academia Orc</span>

        {/* Mobile Hamburger Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 text-slate-300 hover:text-orange-500 transition-colors relative z-[110] sm:hidden"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Desktop Navbar Links */}
        <div className="hidden sm:flex items-center gap-1">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg transition-all text-xs font-bold uppercase tracking-wider ${
                activeTab === tab.id 
                ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/20' 
                : 'text-slate-500 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <span className="opacity-70">{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`sm:hidden fixed inset-0 h-screen w-screen z-[105] transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ backgroundColor: '#020617' }}
      >
        <div className="flex flex-col p-6 pt-20 gap-3 h-full">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`flex items-center justify-between gap-4 p-5 rounded-xl transition-all text-sm font-bold uppercase tracking-widest border ${
                activeTab === tab.id 
                ? 'bg-orange-600 text-white border-orange-500 shadow-xl shadow-orange-600/10' 
                : 'bg-slate-900 text-slate-400 border-slate-800/50'
              }`}
            >
              <div className="flex items-center gap-4">
                <span className={activeTab === tab.id ? 'text-white' : 'text-orange-500'}>{tab.icon}</span>
                <span>{tab.label}</span>
              </div>
              {activeTab === tab.id && <Zap className="w-3 h-3 fill-current" />}
            </button>
          ))}
          
          <div className="mt-auto py-8 text-center border-t border-slate-900/50">
            <p className="text-[10px] text-slate-500 uppercase tracking-[0.3em] italic mb-2">Língua de Ferro • Vontade de Guerra</p>
            <div className="flex justify-center gap-3 opacity-20">
              <Sword className="w-3 h-3" />
              <Zap className="w-3 h-3" />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
