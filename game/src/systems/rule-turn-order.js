export const ruleTurnOrder = { name: 'Turn Order', apply: (c) => c.subject.alive ? { score: 2 } : { score: -20 } };
