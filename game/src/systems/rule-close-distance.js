export const ruleCloseDistance = { name: 'Close Distance', apply: (c) => c.distance <= 2 ? { damage: 1 } : {} };
