export const ruleSameKind = { name: 'Same Kind', apply: (c) => c.subject.kind === c.object.kind ? { score: 3 } : {} };
