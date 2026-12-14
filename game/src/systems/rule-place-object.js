export const rulePlaceObject = { name: 'Place Object', apply: (c) => c.object.kind === 'place' ? { damage: 1, score: 3 } : {} };
