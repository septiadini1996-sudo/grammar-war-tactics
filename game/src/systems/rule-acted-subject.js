export const ruleActedSubject = { name: 'Acted Subject', apply: (c) => c.subject.acted ? { score: -5 } : { score: 2 } };
