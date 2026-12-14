export const ruleThirdPersonS = { name: 'Third Person S', apply: (c) => c.verb.verb.endsWith('s') ? { score: 5 } : {} };
