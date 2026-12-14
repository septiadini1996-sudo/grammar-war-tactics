export const ruleNatureSubject = { name: 'Nature Subject', apply: (c) => c.subject.kind === 'nature' ? { damage: 1 } : {} };
