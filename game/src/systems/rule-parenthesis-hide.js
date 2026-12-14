export const ruleParenthesisHide = { name: 'Parenthesis Hide', apply: (c) => c.punctuation.mark === '()' ? { shield: 2, score: 5 } : {} };
