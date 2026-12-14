import { WORDS } from '../data/catalogue-all-words.js';
import { VERBS } from '../data/catalogue-all-verbs.js';
import { SENTENCES } from '../data/catalogue-all-sentences.js';
import { MAPS } from '../data/catalogue-all-maps.js';
import { PUNCTUATION } from '../data/catalogue-all-punctuation.js';
import { createState } from './game-state.js';
import { planSentence, adjectiveOrdered } from './sentence-plan.js';
import { executeSentence, moveSubject } from './execute-sentence.js';
import { ADJECTIVES } from '../data/adjectives-order.js';

export function runSelftest() {
  const checks = [];
  const check = (name, ok) => checks.push({ name, ok: !!ok });
  check('72 words', WORDS.length === 72);
  check('36 verbs', VERBS.length === 36);
  check('48 sentences', SENTENCES.length === 48);
  check('24 maps', MAPS.length === 24);
  check('18 punctuation', PUNCTUATION.length === 18);
  check('unique words', new Set(WORDS.map((w) => w.word)).size === 72);
  check('unique verbs', new Set(VERBS.map((v) => v.verb)).size === 36);
  check('adjective order true', adjectiveOrdered([ADJECTIVES[0], ADJECTIVES[2], ADJECTIVES[6]]));
  check('adjective order false', !adjectiveOrdered([ADJECTIVES[8], ADJECTIVES[0]]));
  const state = createState(0);
  const plan = planSentence(state);
  check('plan sentence', plan && plan.sentence.includes('Knight'));
  check('plan score', plan && plan.score > 50);
  const before = state.units.find((u) => u.id === state.objectId).hp;
  executeSentence(state);
  check('execute changes ledger', state.ledger.length > 0);
  check('execute score', state.score > 0);
  check('object or forecast changed', state.units.find((u) => u.id === state.objectId).hp <= before);
  const moved = moveSubject(state, 3, 0);
  check('move subject', moved);
  check('forecast exists', !!state.forecast);
  check('lessons in maps', MAPS.every((m) => m.lesson.length > 5));
  return checks;
}
