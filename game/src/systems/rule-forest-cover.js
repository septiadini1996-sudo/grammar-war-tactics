export const ruleForestCover = { name: 'Forest Cover', apply: (c) => c.objectTile === 'forest' ? { damage: -2, score: 3 } : {} };
