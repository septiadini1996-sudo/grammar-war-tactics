export const ruleHealthySubject = { name: 'Healthy Subject', apply: (c) => c.subject.hp === c.subject.maxHp ? { score: 2 } : {} };
