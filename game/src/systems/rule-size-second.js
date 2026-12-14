export const ruleSizeSecond = { name: 'Size Second', apply: (c) => c.adjectives.some((a) => a.slot === 2) ? { score: 3 } : {} };
