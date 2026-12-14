export const ruleFullStopClear = { name: 'Full Stop Clear', apply: (c) => c.punctuation.mark === '.' ? { score: 6 } : {} };
