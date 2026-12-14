export const ruleApostrophePossession = { name: 'Apostrophe Possession', apply: (c) => c.punctuation.mark === "'" ? { shield: 2, score: 5 } : {} };
