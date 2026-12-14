export const ruleConsonantStart = { name: 'Consonant Start', apply: (c) => /^[^AEIOU]/.test(c.subject.word) ? { damage: 1 } : {} };
