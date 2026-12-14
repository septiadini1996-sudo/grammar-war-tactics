export const ruleDamageVerb = { name: 'Damage Verb', apply: (c) => c.verb.effect === 'damage' ? { score: 5 } : {} };
