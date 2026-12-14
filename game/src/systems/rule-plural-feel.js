export const rulePluralFeel = { name: 'Plural Feel', apply: (c) => c.object.word.endsWith('s') ? { score: 2 } : {} };
