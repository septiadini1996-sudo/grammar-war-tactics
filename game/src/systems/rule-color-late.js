export const ruleColorLate = { name: 'Color Late', apply: (c) => c.adjectives.some((a) => a.slot === 4) ? { score: 3 } : {} };
