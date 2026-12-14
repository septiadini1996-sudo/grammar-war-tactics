export const rulePushVerb = { name: 'Push Verb', apply: (c) => c.verb.effect === 'push' ? { push: 1, damage: 3 } : {} };
