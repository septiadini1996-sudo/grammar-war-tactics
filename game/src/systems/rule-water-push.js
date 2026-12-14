export const ruleWaterPush = { name: 'Water Push', apply: (c) => c.objectTile === 'river' && c.verb.effect === 'push' ? { damage: 2 } : {} };
