export const ruleSlowVerb = { name: 'Slow Verb', apply: (c) => c.verb.effect === 'slow' ? { slow: 1, damage: 2 } : {} };
