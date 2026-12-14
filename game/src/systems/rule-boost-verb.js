export const ruleBoostVerb = { name: 'Boost Verb', apply: (c) => c.verb.effect === 'boost' ? { boost: 1, score: 8, damage: -99 } : {} };
