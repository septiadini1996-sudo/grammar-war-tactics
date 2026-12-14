export const ruleChildObject = { name: 'Child Object', apply: (c) => c.object.word === 'Child' && c.verb.effect === 'heal' ? { heal: 2, score: 5 } : {} };
