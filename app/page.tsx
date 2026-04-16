"use client";

import React, { useState } from 'react';
import { Header } from '@/components/Header';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { MandatesTab } from '@/components/tabs/MandatesTab';
import { RulesTab } from '@/components/tabs/RulesTab';
import { AlphabetTab } from '@/components/tabs/AlphabetTab';
import { DictionaryTab } from '@/components/tabs/DictionaryTab';
import { TrainingTab } from '@/components/tabs/TrainingTab';

import { TranslatorTab } from '@/components/tabs/TranslatorTab';

export default function Home() {
  const [activeTab, setActiveTab] = useState('translator');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-orange-600">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />

      <Header />
      
      <main className="max-w-5xl mx-auto py-8 px-4 sm:px-6">
        {activeTab === 'translator' && <TranslatorTab />}
        {activeTab === 'mandates' && <MandatesTab />}
        {activeTab === 'rules' && <RulesTab />}
        {activeTab === 'alphabet' && <AlphabetTab />}
        {activeTab === 'dict' && <DictionaryTab />}
        {activeTab === 'training' && <TrainingTab />}
      </main>

      <Footer />
    </div>
  );
}
