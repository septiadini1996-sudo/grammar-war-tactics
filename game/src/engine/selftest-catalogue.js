import { WORDS } from '../data/catalogue-all-words.js';
import { VERBS } from '../data/catalogue-all-verbs.js';
import { SENTENCES } from '../data/catalogue-all-sentences.js';
import { MAPS } from '../data/catalogue-all-maps.js';
import { PUNCTUATION } from '../data/catalogue-all-punctuation.js';
import { createState } from './game-state.js';
import { planSentence, adjectiveOrdered } from './sentence-plan.js';
import { executeSentence, moveSubject } from './execute-sentence.js';
import { ADJECTIVES } from '../data/adjectives-order.js';
import { boardPoint, tileAt, tileCenter } from './board-geometry.js';
import { COVER_LAYOUT } from '../render/draw-screens.js';
import { MAIN_MENU_ITEMS } from '../render/draw-main-menu.js';
import { VISUAL_EXTREME } from '../render/visual-extreme.js';
import { CODEX_PAGES, cataloguePageCounts } from '../render/draw-codex-catalogue.js';
import { CATALOGUE_LINE } from '../data/catalogue-line.js';
import { REGIONS, regionFor } from '../data/map-regions.js';
import { MAP_THUMBNAILS } from '../render/draw-map-thumbnails.js';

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
  check('adjective order true', adjectiveOrdered([ADJECTIVES[0], ADJECTIVES[4], ADJECTIVES[12]]));
  check('adjective order false', !adjectiveOrdered([ADJECTIVES[16], ADJECTIVES[0]]));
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
  const voiceState = createState(0);
  voiceState.voice = 'inversion';
  const inverted = planSentence(voiceState);
  check('inversion swaps actor target', inverted.actorId === voiceState.objectId && inverted.targetId === voiceState.subjectId);
  voiceState.voice = 'passive';
  check('passive sentence', planSentence(voiceState).sentence.includes(' is '));
  voiceState.voice = 'negation';
  const negated = planSentence(voiceState);
  check('negation cancels damage', negated.damage === 0 && negated.sentence.includes('does not'));
  voiceState.voice = 'active';
  voiceState.punctuation = PUNCTUATION.find((p) => p.mark === '?');
  check('question reveals', planSentence(voiceState).structure.includes('Question reveals'));
  check('forecast exists', !!state.forecast);
  const topWidth = boardPoint(8, 0).x - boardPoint(0, 0).x;
  const bottomWidth = boardPoint(8, 6).x - boardPoint(0, 6).x;
  check('trapezoid board widens toward viewer', bottomWidth > topWidth + 150);
  check('upright grid columns stay ordered', tileCenter(1, 3).x < tileCenter(2, 3).x);
  const clicked = tileCenter(5, 4);
  const picked = tileAt(clicked.x, clicked.y);
  check('trapezoid tile picking', picked && picked.x === 5 && picked.y === 4);
  check('lessons in maps', MAPS.every((m) => m.lesson.length > 5));
  const healState = createState(0);
  healState.verb = VERBS.find((v) => v.verb === 'heals');
  check('helpful verb rejects foe object', planSentence(healState).validTarget === false);
  healState.objectId = healState.units[1].id;
  check('helpful verb accepts hero object', planSentence(healState).validTarget === true);
  const moveState = createState(0);
  check('move only once each turn', moveSubject(moveState, 3, 0) && !moveSubject(moveState, 3, 3));
  const inkState = createState(0);
  inkState.ink = 0;
  const inkBefore = inkState.ledger.length;
  executeSentence(inkState);
  check('ink cost can block commit', inkState.ledger.length === inkBefore);
  check('forecast verb is hostile', ['damage', 'slow', 'push', 'pull'].includes(state.forecast.verb.effect));
  check('late map spawns every foe', createState(23).units.filter((u) => u.team === 'foe').length === 9);
  check('terrain changes by map', JSON.stringify(createState(0).tiles) !== JSON.stringify(createState(7).tiles));
  check('squad changes by map', createState(0).squad.join() !== createState(1).squad.join());
  check('foe roster changes by map', createState(0).units.filter((u) => u.team === 'foe').map((u) => u.word).join() !== createState(3).units.filter((u) => u.team === 'foe').map((u) => u.word).join());
  const fxState = createState(0);
  executeSentence(fxState);
  check('sentence spawns feel fx', fxState.fx && fxState.fx.beams.length > 0 && fxState.fx.particles.length > 0 && fxState.fx.floaters.length > 0);
  const synergyState = createState(0);
  synergyState.subjectId = synergyState.units[2].id;
  synergyState.verb = VERBS.find((v) => v.verb === 'floods');
  check('element synergy scores', planSentence(synergyState).notes.includes('Element Synergy'));
  check('command strip opens on verb palette', createState(0).panelTab === 'verbs');
  check('board owns the frame width', bottomWidth > 700 && topWidth > 530);
  check('side panels stay slim', COVER_LAYOUT.rosterWidth <= 118 && COVER_LAYOUT.wordCardWidth <= 130);
  check('word card stays small', COVER_LAYOUT.wordCardHeight <= 200);
  check('top strip stays one thin line', COVER_LAYOUT.topStripHeight <= 36);
  check('forecast lives inside plan banner', COVER_LAYOUT.forecastInPlan === true);
  check('main menu is complete', ['PLAY', 'CODEX', 'LEDGER', 'HOW TO PLAY', 'SOUND']
    .every((item) => MAIN_MENU_ITEMS.includes(item)));
  check('visual extreme leaves figures untouched', VISUAL_EXTREME.figuresTouched === false
    && VISUAL_EXTREME.oneSun === 'upper-right' && VISUAL_EXTREME.coverStaysSlim === true);
  check('24 adjectives four per slot', ADJECTIVES.length === 24
    && [1, 2, 3, 4, 5, 6].every((slot) => ADJECTIVES.filter((a) => a.slot === slot).length === 4)
    && new Set(ADJECTIVES.map((a) => a.word)).size === 24);
  check('codex seven catalogue pages', CODEX_PAGES.length === 7
    && cataloguePageCounts().join() === '72,36,48,24,18,24,94');
  check('catalogue line counts every category', CATALOGUE_LINE.includes('24 adjectives')
    && CATALOGUE_LINE.includes('94 grammar rules') && CATALOGUE_LINE.includes('6 lessons')
    && CATALOGUE_LINE.includes('6 regions'));
  check('six regions of four pictured maps', REGIONS.length === 6
    && MAPS.every((map, i) => regionFor(i) === REGIONS[Math.floor(i / 4)])
    && MAP_THUMBNAILS.pictured === 24 && MAP_THUMBNAILS.realTerrain === true);
  return checks;
}
