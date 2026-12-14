export const ruleShieldObject = { name: 'Shield Object', apply: (c) => c.object.shield > 0 ? { damage: -2 } : {} };
