export const ruleFireVerb = { name: 'Fire Verb', apply: (c) => c.subject.word === 'Fire' && c.verb.verb === 'burns' ? { damage: 3 } : {} };
