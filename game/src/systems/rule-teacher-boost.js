export const ruleTeacherBoost = { name: 'Teacher Boost', apply: (c) => c.subject.word === 'Teacher' ? { score: 8, heal: 1 } : {} };
