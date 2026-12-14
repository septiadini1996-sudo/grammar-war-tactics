export const ruleAnimalSubject = { name: 'Animal Subject', apply: (c) => c.subject.kind === 'animal' ? { damage: 1 } : {} };
