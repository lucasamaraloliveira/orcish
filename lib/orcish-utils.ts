import { alphabet } from './orcish-data';

export const toRunes = (text: string) => {
  return text.toUpperCase().split('').map(char => {
    const entry = alphabet.find(a => a.letter === char);
    if (char === ' ') return '   ';
    if (char === ',' || char === '.' || char === '\'') return char;
    return entry ? entry.rune : char;
  }).join('');
};
