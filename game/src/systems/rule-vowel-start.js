export const ruleVowelStart = { name: 'Vowel Start', apply: (c) => /^[AEIOU]/.test(c.subject.word) ? { score: 2 } : {} };
