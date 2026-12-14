export const ruleMoveVerb = { name: 'Move Verb', apply: (c) => c.verb.effect === 'move' ? { boost: 1, score: 5, damage: -99 } : {} };
