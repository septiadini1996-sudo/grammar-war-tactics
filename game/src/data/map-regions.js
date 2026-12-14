// Six regions of four maps: the campaign is a journey across grammar.
export const REGIONS = [
  { name: 'Sentence Meadows', color: '#58b368', tint: '#e7f6d8' },
  { name: 'Question Vale', color: '#3867d6', tint: '#e3edff' },
  { name: 'Punctuation Coast', color: '#e67e22', tint: '#fdeeda' },
  { name: 'Clause Wilds', color: '#8854d0', tint: '#f0e7fb' },
  { name: 'Capital Reach', color: '#eb3b5a', tint: '#ffe3ea' },
  { name: 'Tense Frontier', color: '#b8860b', tint: '#fdf3d3' },
];
export function regionFor(mapIndex) {
  return REGIONS[Math.floor(mapIndex / 4) % REGIONS.length];
}
