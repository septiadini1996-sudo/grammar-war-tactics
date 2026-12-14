export const ruleHealVerb = { name: 'Heal Verb', apply: (c) => c.verb.effect === 'heal' ? { heal: c.verb.power, damage: -99 } : {} };
