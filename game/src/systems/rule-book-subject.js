export const ruleBookSubject = { name: 'Book Subject', apply: (c) => c.subject.word === 'Book' ? { score: 6 } : {} };
