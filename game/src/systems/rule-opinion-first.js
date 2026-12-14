export const ruleOpinionFirst = { name: 'Opinion First', apply: (c) => c.adjectives[0]?.slot === 1 ? { score: 3 } : {} };
