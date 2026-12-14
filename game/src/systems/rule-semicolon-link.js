export const ruleSemicolonLink = { name: 'Semicolon Link', apply: (c) => c.punctuation.mark === ';' ? { shield: 3, score: 7 } : {} };
