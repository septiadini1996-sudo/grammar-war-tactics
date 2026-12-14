export const ruleSlowedSubject = { name: 'Slowed Subject', apply: (c) => c.subject.slow > 0 ? { damage: -2, score: -5 } : {} };
