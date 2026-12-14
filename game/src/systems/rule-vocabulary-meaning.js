export const ruleVocabularyMeaning = { name: 'Vocabulary Meaning', apply: (c) => c.subject.meaning && c.object.meaning ? { score: 4 } : {} };
