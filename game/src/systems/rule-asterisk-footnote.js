export const ruleAsteriskFootnote = { name: 'Asterisk Footnote', apply: (c) => c.punctuation.mark === '*' ? { heal: 2, score: 5 } : {} };
