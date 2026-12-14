export const ruleMaterialLast = { name: 'Material Last', apply: (c) => c.adjectives.some((a) => a.slot === 5) ? { shield: 1, score: 3 } : {} };
