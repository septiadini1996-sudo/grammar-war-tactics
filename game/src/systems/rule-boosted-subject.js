export const ruleBoostedSubject = { name: 'Boosted Subject', apply: (c) => c.subject.boost > 0 ? { damage: 2, score: 5 } : {} };
