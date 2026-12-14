export const ruleSlashChoice = { name: 'Slash Choice', apply: (c) => c.punctuation.mark === '/' ? { heal: 1, damage: 1, score: 5 } : {} };
