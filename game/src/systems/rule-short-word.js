export const ruleShortWord = { name: 'Short Word', apply: (c) => c.subject.word.length <= 4 ? { boost: 1 } : {} };
