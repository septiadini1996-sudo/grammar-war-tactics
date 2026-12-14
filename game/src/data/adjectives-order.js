// Twenty-four adjectives, four in each English order slot. A sentence
// may carry three; correct slot order scores, wrong order warns.
export const ADJECTIVES = [
  { word: 'Brave', slot: 1, label: 'opinion', bonus: 2 },
  { word: 'Lovely', slot: 1, label: 'opinion', bonus: 2 },
  { word: 'Silent', slot: 1, label: 'opinion', bonus: 2 },
  { word: 'Fearless', slot: 1, label: 'opinion', bonus: 3 },
  { word: 'Huge', slot: 2, label: 'size', bonus: 3 },
  { word: 'Tiny', slot: 2, label: 'size', bonus: 1 },
  { word: 'Massive', slot: 2, label: 'size', bonus: 4 },
  { word: 'Little', slot: 2, label: 'size', bonus: 1 },
  { word: 'Ancient', slot: 3, label: 'age', bonus: 3 },
  { word: 'Young', slot: 3, label: 'age', bonus: 1 },
  { word: 'Weathered', slot: 3, label: 'age', bonus: 2 },
  { word: 'Primeval', slot: 3, label: 'age', bonus: 4 },
  { word: 'Golden', slot: 4, label: 'color', bonus: 3 },
  { word: 'Crimson', slot: 4, label: 'color', bonus: 3 },
  { word: 'Azure', slot: 4, label: 'color', bonus: 2 },
  { word: 'Emerald', slot: 4, label: 'color', bonus: 2 },
  { word: 'Iron', slot: 5, label: 'material', bonus: 4 },
  { word: 'Wooden', slot: 5, label: 'material', bonus: 2 },
  { word: 'Silver', slot: 5, label: 'material', bonus: 3 },
  { word: 'Crystal', slot: 5, label: 'material', bonus: 4 },
  { word: 'Royal', slot: 6, label: 'purpose', bonus: 3 },
  { word: 'Sacred', slot: 6, label: 'purpose', bonus: 3 },
  { word: 'Warlike', slot: 6, label: 'purpose', bonus: 4 },
  { word: 'Healing', slot: 6, label: 'purpose', bonus: 2 },
];
export const ADJECTIVE_ORDER = 'opinion → size → age → color → material → purpose';
