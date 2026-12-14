// Ink economy: cheap, clear punctuation keeps the campaign supplied.
export const ruleSynergyInkEconomy = {
  name: 'Ink Economy',
  apply: (c) => (c.punctuation.cost === 0 ? { score: 4, shield: 1 } : {}),
};
