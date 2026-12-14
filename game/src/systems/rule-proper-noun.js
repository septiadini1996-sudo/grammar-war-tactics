export const ruleProperNoun = { name: 'Proper Noun', apply: (c) => c.subject.kind === 'royal' || c.subject.kind === 'hero' ? { score: 2 } : {} };
