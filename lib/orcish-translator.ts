import { vocabulary } from './orcish-data';

export const translateToOrcish = (text: string): string => {
  const words = text.toLowerCase().replace(/[.,!?;]/g, '').split(' ');
  const orcishSentences: string[] = [];

  // Lógica de mapeamento reverso (PT -> ORC)
  const findOrcWord = (ptWord: string) => {
    const entry = vocabulary.find(v => v.pt.toLowerCase() === ptWord.toLowerCase());
    return entry ? entry.orc : ptWord;
  };

  // Simplificação de tradução: Tenta identificar negadores e tempos
  let isNegative = false;
  let isFuture = false;
  let isPast = false;
  const translatedWords: string[] = [];

  words.forEach(word => {
    if (word === 'não') {
      isNegative = true;
      return;
    }
    if (word === 'vou' || word === 'amanhã' || word === 'depois') {
      isFuture = true;
      return;
    }
    if (word === 'ontem' || word === 'já' || word === 'antes') {
      isPast = true;
      return;
    }

    translatedWords.push(findOrcWord(word));
  });

  // Aplicando as Regras de Sintaxe
  let result = translatedWords.join(' ');

  // Regra 4: Tempo (Zun/Vor no início)
  if (isPast) result = `Zun, ${result}`;
  if (isFuture) result = `Vor, ${result}`;

  // Regra 5: O Escudo (Nok antes do verbo/sentença)
  if (isNegative) result = `Nok ${result}`;

  return result.charAt(0).toUpperCase() + result.slice(1);
};
