import { WORDS, wordByName } from '../data/catalogue-all-words.js';
import { VERBS } from '../data/catalogue-all-verbs.js';
import { MAPS } from '../data/catalogue-all-maps.js';
import { PUNCTUATION } from '../data/catalogue-all-punctuation.js';
import { ADJECTIVES } from '../data/adjectives-order.js';
import { terrainFor } from './terrain-for-map.js';
import { makeUnit, resetUnitIds } from './make-unit-from-word.js';
import { enemyForecast } from './enemy-forecast.js';

const HEROES = ['Knight', 'Archer', 'River', 'Teacher', 'Lantern'];
const FOES = ['Bridge', 'Dragon', 'Shadow', 'Tower', 'Wolf', 'Giant', 'Gate', 'Spider', 'Frost'];
export function createState(mapIndex = 0) {
  resetUnitIds();
  const map = MAPS[mapIndex % MAPS.length];
  const units = [];
  const heroPos = [[4, 1], [1, 2], [2, 3], [0, 3], [1, 5]];
  HEROES.forEach((name, i) => units.push(makeUnit(wordByName(name), 'hero', heroPos[i][0], heroPos[i][1])));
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
    adjectives: [ADJECTIVES[0], ADJECTIVES[2], ADJECTIVES[6]],
    ownedPunctuation: ['.', '!', '?', ','],
    mode: 'sentence', voice: 'active', movedThisTurn: false,
    adjectivePage: 0, punctuationPage: 0,
    message: 'The sentence is the weapon: word order decides who burns, so grammar is tactics.',
    sound: true, codexPage: 0, forecast: null, winner: null,
  };
  state.forecast = enemyForecast(state);
  return state;
}
export function catalogueCounts() {
  return { words: WORDS.length, verbs: VERBS.length, maps: MAPS.length };
}
