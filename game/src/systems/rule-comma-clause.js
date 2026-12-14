export const ruleCommaClause = { name: 'Comma Clause', apply: (c) => c.punctuation.mark === ',' ? { heal: 2, score: 6 } : {} };
