export const ruleAdjectiveOrder = { name: 'Adjective Order', apply: (c) => ({ score: c.adjectiveOrdered ? 15 : -10 }) };
