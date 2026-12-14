export const ruleShieldVerb = { name: 'Shield Verb', apply: (c) => c.verb.effect === 'shield' ? { shield: c.verb.power, damage: -99 } : {} };
