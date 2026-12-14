export const ruleArcherRange = { name: 'Archer Range', apply: (c) => c.subject.word === 'Archer' && c.distance >= 3 ? { damage: 2 } : {} };
