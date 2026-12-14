export const ruleHighGround = { name: 'High Ground', apply: (c) => c.subjectTile === 'hill' ? { damage: 2, score: 5 } : {} };
