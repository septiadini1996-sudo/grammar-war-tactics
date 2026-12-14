import { VERBS } from '../data/catalogue-all-verbs.js';
import { distance } from './board-geometry.js';
export function enemyForecast(state) {
  const foes = state.units.filter((u) => u.alive && u.team === 'foe');
  const heroes = state.units.filter((u) => u.alive && u.team === 'hero');
  if (!foes.length || !heroes.length) return null;
  const foe = foes[state.turn % foes.length];
  const target = heroes.slice().sort((a, b) => distance(foe, a) - distance(foe, b))[0];
  const verb = VERBS[(state.turn * 7 + state.mapIndex * 3) % VERBS.length];
  return { foe, target, verb, sentence: `${foe.word} ${verb.verb} ${target.word}.` };
}
