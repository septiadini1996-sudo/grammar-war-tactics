export const ruleInkCost = { name: 'Ink Cost', apply: (c) => c.punctuation.cost > 10 ? { score: 4 } : { score: 1 } };
