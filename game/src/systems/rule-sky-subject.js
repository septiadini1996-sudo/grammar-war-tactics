export const ruleSkySubject = { name: 'Sky Subject', apply: (c) => c.subject.kind === 'sky' ? { score: 4, damage: 1 } : {} };
