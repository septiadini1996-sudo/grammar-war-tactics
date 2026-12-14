export const ruleWoundedObject = { name: 'Wounded Object', apply: (c) => c.object.hp < c.object.maxHp / 2 ? { damage: 1, score: 3 } : {} };
