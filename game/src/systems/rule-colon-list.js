export const ruleColonList = { name: 'Colon List', apply: (c) => c.punctuation.mark === ':' ? { damage: 1, heal: 1, score: 7 } : {} };
