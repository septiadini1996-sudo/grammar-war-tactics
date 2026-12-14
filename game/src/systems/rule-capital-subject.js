export const ruleCapitalSubject = { name: 'Capital Subject', apply: (c) => /^[A-Z]/.test(c.subject.word) ? { score: 3 } : {} };
