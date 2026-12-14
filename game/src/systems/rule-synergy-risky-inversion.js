// Long subjects with short objects read as bold, memorable reversals.
export const ruleSynergyRiskyInversion = {
  name: 'Bold Wordplay',
  apply: (c) => (c.subject.word.length > c.object.word.length + 2 ? { score: 5 } : {}),
};
