export const ruleSingerSubject = { name: 'Singer Subject', apply: (c) => c.subject.word === 'Singer' ? { heal: 1, score: 3 } : {} };
