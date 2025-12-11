
// Simpele woordenlijst voor testfase
export const MOCK_DICTIONARY = new Set([
  'DIX',
  'APPEL',
  'PEER',
  'KAT',
  'HOND',
  'HUIS',
  'BOOM',
  'ROOS',
  'VIS',
  'VUUR'
]);

// Dit is de "Dixionary" van de huidige sessie (woorden die spelers hebben goedgekeurd)
export const SESSION_DICTIONARY = new Set<string>();

export const isValidWord = (word: string): boolean => {
  const upperWord = word.toUpperCase();
  return MOCK_DICTIONARY.has(upperWord) || SESSION_DICTIONARY.has(upperWord);
};

export const addToSessionDictionary = (word: string) => {
  SESSION_DICTIONARY.add(word.toUpperCase());
};


