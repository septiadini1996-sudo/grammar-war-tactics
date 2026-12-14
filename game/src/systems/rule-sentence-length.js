export const ruleSentenceLength = { name: 'Sentence Length', apply: (c) => ({ score: 3 + c.adjectives.length }) };
