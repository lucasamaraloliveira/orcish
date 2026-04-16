import React from 'react';
import { Shield, Sword, Users, Clock, Flag } from 'lucide-react';
import { Rule } from './types';

export const rules: Rule[] = [
  { id: 'svo', title: '1. A Linha de Batalha', subtitle: 'Ordem da Frase', icon: <Sword />, rule: 'Sujeito - Verbo - Objeto.', example: 'Grak krag Grol.' },
  { id: 'plural', title: '2. O Avanço da Horda', subtitle: 'Plurais', icon: <Users />, rule: 'Repita a palavra.', example: 'Grol Grol.' },
  { id: 'posse', title: '3. O Estandarte de Guerra', subtitle: 'Posse', icon: <Flag />, rule: 'Possuidor + Objeto.', example: 'Grak Kro\'gar.' },
  { id: 'tempo', title: '4. O Foco no Agora', subtitle: 'Tempo Verbal', icon: <Clock />, rule: 'Zun/Vor no início.', example: 'Vor, Grak trom.' },
  { id: 'negacao', title: '5. O Escudo', subtitle: 'Negação', icon: <Shield />, rule: 'Nok antes do verbo.', example: 'Grak nok gruk.' },
];
