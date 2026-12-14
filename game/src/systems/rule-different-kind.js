export const ruleDifferentKind = { name: 'Different Kind', apply: (c) => c.subject.kind !== c.object.kind ? { score: 2 } : {} };
