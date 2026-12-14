export const ruleHeroSubject = { name: 'Hero Subject', apply: (c) => c.subject.kind === 'hero' ? { score: 3 } : {} };
