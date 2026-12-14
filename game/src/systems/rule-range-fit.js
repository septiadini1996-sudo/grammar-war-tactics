export const ruleRangeFit = { name: 'Range Fit', apply: (c) => c.distance <= c.subject.range ? { score: 10 } : { score: -25, damage: -99 } };
