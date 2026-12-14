import { WORDS, wordByName } from '../data/catalogue-all-words.js';
import { VERBS } from '../data/catalogue-all-verbs.js';
import { MAPS } from '../data/catalogue-all-maps.js';
import { PUNCTUATION } from '../data/catalogue-all-punctuation.js';
import { ADJECTIVES } from '../data/adjectives-order.js';
import { terrainFor } from './terrain-for-map.js';
import { makeUnit, resetUnitIds } from './make-unit-from-word.js';
import { enemyForecast } from './enemy-forecast.js';

const SQUADS = [
  ['Knight', 'Archer', 'River', 'Teacher', 'Lantern'],
  ['Singer', 'Horse', 'Book', 'Child', 'Shield'],
  ['Farmer', 'Eagle', 'Garden', 'Bell', 'Queen'],
  ['Sailor', 'Ocean', 'Compass', 'Boat', 'Star'],
  ['Baker', 'Fox', 'Kitchen', 'Key', 'Sun'],
  ['Crown', 'Wall', 'Fire', 'Hammer', 'Moon'],
];
const HERO_POSITIONS = [
  [[4, 1], [1, 2], [2, 3], [0, 3], [1, 5]],
  [[3, 1], [0, 2], [2, 4], [1, 3], [0, 5]],
  [[4, 2], [1, 1], [3, 4], [0, 4], [2, 5]],
  [[3, 0], [1, 3], [2, 2], [0, 1], [1, 5]],
];
const FOES = ['Bridge', 'Dragon', 'Shadow', 'Tower', 'Wolf', 'Giant', 'Gate', 'Spider', 'Frost', 'Thorn', 'Mirror', 'Storm', 'Candle', 'Harbor', 'Thunder'];
export function createState(mapIndex = 0) {
  resetUnitIds();
  const map = MAPS[mapIndex % MAPS.length];
  const units = [];
  const squad = SQUADS[mapIndex % SQUADS.length];
  const heroPos = HERO_POSITIONS[mapIndex % HERO_POSITIONS.length];
  squad.forEach((name, i) => units.push(makeUnit(wordByName(name), 'hero', heroPos[i][0], heroPos[i][1])));
  const foePos = [[6, 0], [7, 2], [5, 3], [7, 4], [5, 5], [7, 5], [6, 1], [7, 3], [6, 4]];
  const foeCount = Math.min(foePos.length, map.foe);
  for (let i = 0; i < foeCount; i++) {
    const name = FOES[(i + mapIndex * 2) % FOES.length];
    units.push(makeUnit(wordByName(name), 'foe', foePos[i][0], foePos[i][1]));
  }
  const state = {
    screen: 'menu', mapIndex, map, tiles: terrainFor(mapIndex), units,
    turn: 1, ink: 42, score: 0, sentencesDone: 0, ledger: [],
    subjectId: units[0].id, objectId: units[5].id,
    verb: VERBS[0], punctuation: PUNCTUATION[1],
    adjectives: [ADJECTIVES[0], ADJECTIVES[4], ADJECTIVES[12]],
    ownedPunctuation: ['.', '!', '?', ','],
    mode: 'sentence', voice: 'active', movedThisTurn: false,
    adjectivePage: 0, punctuationPage: 0, panelTab: 'verbs',
    message: 'The sentence is the weapon: word order decides who burns, so grammar is tactics.',
    sound: true, codexPage: 0, forecast: null, winner: null, fx: null, squad,
  };
  state.forecast = enemyForecast(state);
  return state;
}
export function catalogueCounts() {
  return { words: WORDS.length, verbs: VERBS.length, maps: MAPS.length,
    adjectives: ADJECTIVES.length, relics: PUNCTUATION.length };
}
