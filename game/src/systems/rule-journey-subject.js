export const ruleJourneySubject = { name: 'Journey Subject', apply: (c) => c.subject.kind === 'journey' ? { boost: 1 } : {} };
