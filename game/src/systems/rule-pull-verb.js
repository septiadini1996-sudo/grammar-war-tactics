export const rulePullVerb = { name: 'Pull Verb', apply: (c) => c.verb.effect === 'pull' ? { pull: 1, damage: 3 } : {} };
