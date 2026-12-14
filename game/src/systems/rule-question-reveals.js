export const ruleQuestionReveals = { name: 'Question Reveals', apply: (c) => c.punctuation.mark === '?' ? { score: 12 } : {} };
