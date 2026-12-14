export const ruleClearVerb = { name: 'Clear Verb', apply: (c) => c.verb ? { score: 20 } : { score: -20 } };
