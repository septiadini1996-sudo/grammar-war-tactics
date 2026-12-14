export const ruleQuotationCopy = { name: 'Quotation Copy', apply: (c) => c.punctuation.mark === '"' ? { damage: 1, score: 6 } : {} };
