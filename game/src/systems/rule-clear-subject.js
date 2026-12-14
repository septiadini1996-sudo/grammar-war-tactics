export const ruleClearSubject = { name: 'Clear Subject', apply: (c) => c.subject ? { score: 20 } : { score: -20 } };
