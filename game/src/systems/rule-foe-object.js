export const ruleFoeObject = { name: 'Foe Object', apply: (c) => c.object.kind === 'foe' ? { score: 4 } : {} };
