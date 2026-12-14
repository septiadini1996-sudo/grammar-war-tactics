export const ruleAmpersandAnd = { name: 'Ampersand And', apply: (c) => c.punctuation.mark === '&' ? { shield: 1, heal: 1, score: 5 } : {} };
