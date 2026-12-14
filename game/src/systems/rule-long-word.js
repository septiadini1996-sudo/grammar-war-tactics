export const ruleLongWord = { name: 'Long Word', apply: (c) => c.subject.word.length >= 7 ? { score: 3 } : {} };
