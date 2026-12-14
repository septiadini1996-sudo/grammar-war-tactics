export const ruleKnightClose = { name: 'Knight Close', apply: (c) => c.subject.word === 'Knight' && c.distance <= 3 ? { damage: 1, score: 3 } : {} };
