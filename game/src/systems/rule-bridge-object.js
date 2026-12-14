export const ruleBridgeObject = { name: 'Bridge Object', apply: (c) => c.object.word === 'Bridge' ? { damage: 1, score: 2 } : {} };
