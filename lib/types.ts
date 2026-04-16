import { ReactNode } from "react";

export interface Tab {
  id: string;
  label: string;
  icon: ReactNode;
}

export interface Rule {
  id: string;
  title: string;
  subtitle: string;
  icon: ReactNode;
  rule: string;
  example: string;
}

export interface AlphabetItem {
  letter: string;
  rune: string;
  sound: string;
}

export interface VocabularyItem {
  orc: string;
  pt: string;
  cat: string;
}

export interface Commandment {
  orc: string;
  pt: string;
}
