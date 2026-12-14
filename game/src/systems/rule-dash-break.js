export const ruleDashBreak = { name: 'Dash Break', apply: (c) => c.punctuation.mark === '—' ? { damage: 2, score: 6 } : {} };
