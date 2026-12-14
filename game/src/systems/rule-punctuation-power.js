export const rulePunctuationPower = { name: 'Punctuation Power', apply: (c) => ({ score: c.punctuation.bonus * 3, damage: c.punctuation.bonus }) };
