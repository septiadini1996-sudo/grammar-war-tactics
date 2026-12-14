export const ruleHyphenJoin = { name: 'Hyphen Join', apply: (c) => c.punctuation.mark === '-' ? { boost: 1, score: 4 } : {} };
