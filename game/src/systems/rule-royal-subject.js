export const ruleRoyalSubject = { name: 'Royal Subject', apply: (c) => c.subject.kind === 'royal' ? { score: 6, shield: 1 } : {} };
