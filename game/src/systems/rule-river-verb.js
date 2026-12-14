export const ruleRiverVerb = { name: 'River Verb', apply: (c) => c.subject.word === 'River' && c.verb.effect === 'push' ? { damage: 2 } : {} };
