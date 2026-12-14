export const ruleExclamationRisk = { name: 'Exclamation Risk', apply: (c) => c.punctuation.mark === '!' ? { damage: 2, score: 5 } : {} };
