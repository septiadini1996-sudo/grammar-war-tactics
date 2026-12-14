// A textbook sentence: ordered adjectives, clear voice, full stop or mark.
export const ruleSynergyClearSentence = {
  name: 'Textbook Sentence',
  apply: (c) => {
    const textbook = c.adjectiveOrdered && c.adjectives.length >= 2 && c.distance <= 3;
    return textbook ? { score: 10, damage: 1 } : {};
  },
};
