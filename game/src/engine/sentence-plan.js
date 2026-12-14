import { SENTENCE_RULES } from '../systems/all-sentence-rules.js';
import { EXTRA_RULES } from '../systems/all-extra-rules.js';
import { distance } from './board-geometry.js';
import { tileKind } from './terrain-for-map.js';

export function adjectiveOrdered(adjectives) {
  for (let i = 1; i < adjectives.length; i++) {
    if (adjectives[i].slot < adjectives[i - 1].slot) return false;
  }
  return true;
}
export function planSentence(state) {
  const subject = state.units.find((u) => u.id === state.subjectId);
  const object = state.units.find((u) => u.id === state.objectId);
  const verb = state.verb;
  const punctuation = state.punctuation;
  if (!subject || !object || !verb) return null;
  const adjectives = state.adjectives;
  const ordered = adjectiveOrdered(adjectives);
  const ctx = {
    subject, object, verb, punctuation, adjectives,
    adjectiveOrdered: ordered,
    distance: distance(subject, object),
    subjectTile: tileKind(state.tiles, subject.x, subject.y),
    objectTile: tileKind(state.tiles, object.x, object.y),
  };
  const result = { score: 0, damage: subject.power + verb.power, heal: 0, shield: 0, slow: 0, boost: 0, push: 0, pull: 0, notes: [] };
  for (const adjective of adjectives) result.damage += adjective.bonus;
  for (const rule of [...SENTENCE_RULES, ...EXTRA_RULES]) {
    const delta = rule.apply(ctx) || {};
    for (const key of Object.keys(delta)) result[key] = (result[key] || 0) + delta[key];
    if (Object.keys(delta).length) result.notes.push(rule.name);
  }
  result.damage = Math.max(0, Math.min(20, result.damage));
  result.score = Math.max(0, Math.min(100, Math.round(result.score / 1.7)));
  const adjText = adjectives.map((a) => a.word).join(' ');
  result.sentence = `${adjText ? adjText + ' ' : ''}${subject.word} ${verb.verb} ${object.word}${punctuation.mark}`;
  result.structure = `${adjText ? 'Adjective + ' : ''}Subject + Verb + Object + ${punctuation.name}`;
  result.ordered = ordered;
  result.inRange = ctx.distance <= subject.range;
  result.distance = ctx.distance;
  return result;
}
