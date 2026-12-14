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
  const voice = state.voice || 'active';
  const adjText = adjectives.map((a) => a.word).join(' ');
  const subjectText = `${adjText ? adjText + ' ' : ''}${subject.word}`;
  result.voice = voice;
  result.actorId = subject.id;
  result.targetId = object.id;
  result.inversion = `${object.word} ${verb.verb} ${subject.word}${punctuation.mark}`;
  if (voice === 'inversion') {
    result.actorId = object.id;
    result.targetId = subject.id;
    result.sentence = result.inversion;
    result.structure = 'Inversion: Object + Verb + Subject';
    result.score += 18;
  } else if (voice === 'passive') {
    const participle = verb.base.endsWith('e') ? verb.base + 'd' : verb.base + 'ed';
    result.sentence = `${object.word} is ${participle} by ${subjectText}${punctuation.mark}`;
    result.structure = 'Passive: Object + is + participle + by Subject';
    result.shield += 4;
    result.score += 14;
  } else if (voice === 'negation') {
    result.sentence = `${subjectText} does not ${verb.base} ${object.word}${punctuation.mark}`;
    result.structure = 'Negation: Subject + does not + verb + Object';
    result.damage = 0;
    result.shield += 8;
    result.slow += 1;
    result.score += 16;
  } else {
    result.sentence = `${subjectText} ${verb.verb} ${object.word}${punctuation.mark}`;
    result.structure = `${adjText ? 'Adjective + ' : ''}Subject + Verb + Object + ${punctuation.name}`;
  }
  if (punctuation.mark === '?') {
    result.damage = Math.ceil(result.damage / 2);
    result.structure += ' · Question reveals forecast';
  }
  const actor = state.units.find((u) => u.id === result.actorId);
  const target = state.units.find((u) => u.id === result.targetId);
  if (actor && subject && result.damage > 0) result.damage += actor.power - subject.power;
  if (verb.effect === 'heal' || verb.effect === 'shield' || verb.effect === 'boost') {
    result.beneficial = true;
    result.validTarget = !!target && target.team === 'hero';
  } else {
    result.beneficial = false;
    result.validTarget = !!target && target.team === 'foe';
  }
  result.inkCost = punctuation.cost + adjectives.length * 2;
  result.damage = Math.max(0, Math.min(20, result.damage));
  result.score = Math.max(0, Math.min(100, Math.round(result.score / 1.7)));
  result.ordered = ordered;
  result.inRange = !!actor && ctx.distance <= actor.range;
  result.actorRange = actor ? actor.range : 0;
  result.distance = ctx.distance;
  return result;
}
