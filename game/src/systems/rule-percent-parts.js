export const rulePercentParts = { name: 'Percent Parts', apply: (c) => c.punctuation.mark === '%' ? { score: 8 } : {} };
