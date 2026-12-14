export const ruleShadowObject = { name: 'Shadow Object', apply: (c) => c.object.word === 'Shadow' && c.subject.word === 'Lantern' ? { damage: 3 } : {} };
