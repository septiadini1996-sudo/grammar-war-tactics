import { VERBS } from '../data/catalogue-all-verbs.js';
import { distance } from './board-geometry.js';

const HOSTILE_EFFECTS = new Set(['damage', 'slow', 'push', 'pull']);
export function enemyForecast(state) {
  const foes = state.units.filter((u) => u.alive && u.team === 'foe');
  const heroes = state.units.filter((u) => u.alive && u.team === 'hero');
  if (!foes.length || !heroes.length) return null;
  const foe = foes[state.turn % foes.length];
  const target = heroes.slice().sort((a, b) => distance(foe, a) - distance(foe, b))[0];
  const hostile = VERBS.filter((verb) => HOSTILE_EFFECTS.has(verb.effect));
  const verb = hostile[(state.turn * 7 + state.mapIndex * 3) % hostile.length];
  const damage = Math.max(1, foe.power + verb.power - 4);
  return { foe, target, verb, damage, sentence: `${foe.word} ${verb.verb} ${target.word}.` };
}
