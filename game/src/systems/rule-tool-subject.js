export const ruleToolSubject = { name: 'Tool Subject', apply: (c) => c.subject.kind === 'tool' ? { score: 4 } : {} };
