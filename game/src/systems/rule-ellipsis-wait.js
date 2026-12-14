export const ruleEllipsisWait = { name: 'Ellipsis Wait', apply: (c) => c.punctuation.mark === '...' ? { boost: 1, score: 5 } : {} };
