import { panel, text, button, roundRect } from './draw-helpers.js';
import { drawBoard } from './draw-trapezoid-board.js';
import { planSentence } from '../engine/sentence-plan.js';
import { WORDS } from '../data/catalogue-all-words.js';
import { VERBS } from '../data/catalogue-all-verbs.js';
import { SENTENCES } from '../data/catalogue-all-sentences.js';
import { MAPS } from '../data/catalogue-all-maps.js';
import { PUNCTUATION } from '../data/catalogue-all-punctuation.js';
import { ADJECTIVES, ADJECTIVE_ORDER } from '../data/adjectives-order.js';
import { LESSON_SVO } from '../lessons/lesson-subject-verb-object.js';
import { LESSON_ADJECTIVE } from '../lessons/lesson-adjective-order.js';
import { LESSON_PUNCTUATION } from '../lessons/lesson-punctuation.js';
import { LESSON_VOCABULARY } from '../lessons/lesson-vocabulary.js';
import { LESSON_SCORE } from '../lessons/lesson-sentence-score.js';
import { LESSON_FORECAST } from '../lessons/lesson-forecast.js';
import { drawCataloguePage } from './draw-codex-catalogue.js';
import { drawVictoryBanner } from './premium-fx.js';

export const UI = { buttons: [] };
function addButton(ctx, id, x, y, w, h, label, active, color) {
  UI.buttons.push({ id, x, y, w, h });
  button(ctx, x, y, w, h, label, active, color);
}
export function draw(ctx, state) {
  UI.buttons = [];
  drawBoard(ctx, state);
  drawTop(ctx, state);
  if (state.screen === 'menu') return drawMenu(ctx, state);
  if (state.screen === 'codex') return drawCodex(ctx, state);
  if (state.screen === 'ledger') return drawLedger(ctx, state);
  drawBattle(ctx, state);
  drawVictoryBanner(ctx, state);
}
function drawTop(ctx, state) {
  panel(ctx, 18, 12, 330, 70);
  text(ctx, 'GRAMMAR WAR', 36, 34, 28, '#5b3413', 'left', 900);
  text(ctx, 'The sentence is the weapon: word order', 36, 56, 13, '#7a5a35', 'left', 800);
  text(ctx, 'decides who burns, so grammar is tactics.', 36, 72, 13, '#7a5a35', 'left', 800);
  panel(ctx, 706, 12, 300, 70);
  text(ctx, `Map ${state.mapIndex + 1}/24 · Turn ${state.turn}`, 856, 36, 19, '#2d2418', 'center', 900);
  text(ctx, `Ink ${state.ink} · Sentence score ${state.score}`, 856, 62, 15, '#7a5a35', 'center', 800);
}
function drawMenu(ctx, state) {
  panel(ctx, 262, 132, 500, 360, 'rgba(255,248,231,.96)');
  text(ctx, 'Words are units.', 512, 182, 38, '#5b3413', 'center', 900);
  text(ctx, 'Word order decides who burns, so grammar is tactics.', 512, 222, 19, '#3867d6', 'center', 900);
  text(ctx, 'Knight burns Bridge.  ≠  Bridge burns Knight.', 512, 262, 21, '#c0392b', 'center', 900);
  text(ctx, '72 words · 36 verbs · 48 sentences', 512, 304, 20, '#2d2418', 'center', 800);
  text(ctx, '24 maps · 18 punctuation relics', 512, 334, 20, '#2d2418', 'center', 800);
  text(ctx, 'Subject + Verb + Object. Clear English hits harder.', 512, 372, 17, '#7a5a35', 'center', 700);
  addButton(ctx, 'start', 382, 402, 260, 52, 'START BATTLE', true, '#20bf6b');
  addButton(ctx, 'codex', 382, 462, 120, 38, 'CODEX', false);
  addButton(ctx, 'sound', 522, 462, 120, 38, state.sound ? 'SOUND ON' : 'SOUND OFF', false);
}
function drawBattle(ctx, state) {
  const plan = planSentence(state);
  drawRoster(ctx, state);
  panel(ctx, 214, 86, 486, 94, 'rgba(255,248,231,.98)');
  text(ctx, plan ? 'PLAN · ' + plan.structure : 'PLAN · Subject + Verb + Object', 457, 104, 13.5, '#3867d6', 'center', 900);
  const sentence = plan ? plan.sentence : 'Choose subject, verb, object';
  text(ctx, sentence, 414, 132, sentence.length > 30 ? 19.5 : 26, '#2d2418', 'center', 900);
  if (plan) {
    roundRect(ctx, 618, 116, 72, 34, 17);
    ctx.fillStyle = plan.inRange ? '#eb3b5a' : '#95a5a6'; ctx.fill();
    text(ctx, plan.inRange ? `-${plan.damage}` : 'FAR', 654, 133, 19, '#fff', 'center', 900);
  }
  const detail = plan ? `Score ${plan.score}/100 · Ink ${plan.inkCost} · Invert: ${plan.inversion}` : '';
  text(ctx, detail, 457, 164, 14.5, plan && plan.ordered ? '#218c74' : '#c0392b', 'center', 900);
  panel(ctx, 18, 502, 988, 122, 'rgba(255,248,231,.97)');
  text(ctx, 'VERB', 42, 518, 13, '#7a5a35', 'left', 900);
  const voices = [
    ['active', 'ACTIVE'],
    ['inversion', 'INVERT'],
    ['passive', 'PASSIVE'],
    ['negation', 'NOT'],
  ];
  voices.forEach(([voice, label], index) => {
    const voiceX = 300 + index * 104;
    addButton(ctx, `voice:${voice}`, voiceX, 508, 96, 26, label, state.voice === voice, '#8854d0');
  });
  const firstVerb = Math.max(0, VERBS.indexOf(state.verb) - 2);
  const visibleVerbs = VERBS.slice(firstVerb, firstVerb + 6);
  visibleVerbs.forEach((verb, index) => {
    const verbX = 42 + index * 104;
    addButton(ctx, `verb:${verb.verb}`, verbX, 540, 96, 34, verb.verb, verb === state.verb, '#3867d6');
  });
  addButton(ctx, 'verb-next', 666, 540, 72, 34, 'MORE', false);
  text(ctx, `ADJECTIVES · ${ADJECTIVE_ORDER}`, 42, 584, 12.5, '#7a5a35', 'left', 900);
  const adjectiveStart = (state.adjectivePage || 0) * 6;
  ADJECTIVES.slice(adjectiveStart, adjectiveStart + 6).forEach((adjective, index) => {
    const adjectiveX = 42 + index * 104;
    const selected = state.adjectives.includes(adjective);
    addButton(ctx, `adj:${adjective.word}`, adjectiveX, 590, 96, 28, adjective.word, selected, '#8854d0');
  });
  addButton(ctx, 'adj-next', 666, 590, 72, 28, 'MORE', false);
  const punctuationStart = (state.punctuationPage || 0) * 6;
  PUNCTUATION.slice(punctuationStart, punctuationStart + 6).forEach((punctuation, index) => {
    const punctuationX = 760 + (index % 3) * 76;
    const punctuationY = 508 + Math.floor(index / 3) * 34;
    const selected = punctuation === state.punctuation;
    addButton(ctx, `punct:${punctuation.mark}`, punctuationX, punctuationY, 68, 28, punctuation.mark, selected, '#e67e22');
  });
  addButton(ctx, 'punct-next', 760, 574, 104, 16, 'MORE RELICS', false);
  const moveLabel = state.mode === 'move' ? 'MOVING' : 'MOVE';
  addButton(ctx, 'move', 760, 590, 104, 30, moveLabel, state.mode === 'move', '#20bf6b');
  addButton(ctx, 'commit', 875, 588, 113, 32, 'COMMIT', true, '#eb3b5a');
  ctx.font = '800 14px system-ui, sans-serif';
  const messageWidth = Math.min(620, ctx.measureText(state.message).width + 28);
  panel(ctx, 618 - messageWidth / 2, 472, messageWidth, 22, 'rgba(255,248,231,.96)');
  text(ctx, state.message, 618, 483, 14, '#3a2d1d', 'center', 800);
  if (state.forecast) {
    panel(ctx, 706, 86, 300, 68, 'rgba(47,53,66,.94)');
    text(ctx, 'ENEMY FORECAST · NEXT TURN', 856, 103, 12.5, '#ffd32a', 'center', 900);
    text(ctx, state.forecast.sentence, 830, 130, 19, '#fff', 'center', 900);
    roundRect(ctx, 946, 114, 52, 32, 16);
    ctx.fillStyle = '#eb3b5a'; ctx.fill();
    text(ctx, `-${state.forecast.damage}`, 972, 130, 18, '#fff', 'center', 900);
  }
}
function drawRoster(ctx, state) {
  panel(ctx, 18, 86, 190, 300, 'rgba(255,248,231,.94)');
  text(ctx, 'TURN ORDER', 38, 108, 15, '#7a5a35', 'left', 900);
  const roster = state.units.filter((u) => u.alive);
  const rowHeight = Math.min(30, Math.floor(238 / Math.max(1, roster.length)));
  roster.forEach((unit, i) => {
    const y = 132 + i * rowHeight;
    const active = unit.id === state.subjectId || unit.id === state.objectId;
    if (active) { roundRect(ctx, 30, y - 11, 166, 22, 9); ctx.fillStyle = unit.team === 'hero' ? '#ffeaa7' : '#fab1a0'; ctx.fill(); }
    ctx.fillStyle = unit.color; ctx.beginPath(); ctx.arc(48, y, 8, 0, Math.PI * 2); ctx.fill();
    text(ctx, unit.word, 64, y - 4, rowHeight < 24 ? 13 : 15, '#2d2418', 'left', 800);
    text(ctx, `${unit.hp}/${unit.maxHp}`, 188, y - 4, 12, '#7a5a35', 'right', 800);
    roundRect(ctx, 64, y + 6, 122, 5, 3);
    ctx.fillStyle = 'rgba(0,0,0,.14)'; ctx.fill();
    roundRect(ctx, 64, y + 6, 122 * Math.max(0, unit.hp / unit.maxHp), 5, 3);
    ctx.fillStyle = unit.team === 'hero' ? '#2ed573' : '#ff6b81'; ctx.fill();
  });
  const selected = state.units.find((u) => u.id === state.subjectId);
  if (selected) {
    const label = `${selected.word} · Move ${selected.move} · Range ${selected.range}`;
    text(ctx, label, 113, 378, 13, '#5b3413', 'center', 900);
  }
  addButton(ctx, 'codex', 38, 390, 70, 32, 'CODEX', false);
  addButton(ctx, 'ledger', 116, 390, 70, 32, 'LEDGER', false);
}
function drawLedger(ctx, state) {
  panel(ctx, 132, 96, 760, 452, 'rgba(255,248,231,.98)');
  text(ctx, state.winner === 'hero' ? 'MAP WON · CLEAR ENGLISH' : state.winner === 'foe' ? 'MAP LOST · READ THE ORDER' : 'SENTENCE LEDGER', 512, 138, 32, '#5b3413', 'center', 900);
  text(ctx, `${state.map.name} · ${state.map.lesson}`, 512, 172, 18, '#3867d6', 'center', 800);
  const rows = state.ledger.length ? state.ledger.slice(0, 7) : [
    { sentence: 'Knight burns Bridge.', score: 92, damage: 12, note: 'Clear order' },
    { sentence: 'Bridge burns Knight.', score: 88, damage: 10, note: 'Reversed danger' },
    { sentence: 'Teacher heals Child.', score: 95, damage: 0, note: 'Vocabulary learned' },
  ];
  rows.forEach((row, i) => {
    const y = 214 + i * 38;
    text(ctx, row.sentence, 190, y, 19, '#2d2418', 'left', 800);
    if (row.damage) text(ctx, `-${row.damage} HP`, 590, y, 15, '#c0392b', 'left', 900);
    text(ctx, `Score ${row.score}`, 670, y, 16, '#218c74', 'left', 900);
    text(ctx, row.note, 852, y, 13, '#7a5a35', 'right', 700);
  });
  text(ctx, 'CAMPAIGN · 24 MAPS', 512, 392, 13, '#7a5a35', 'center', 900);
  for (let i = 0; i < 24; i++) {
    ctx.fillStyle = i < state.mapIndex ? '#20bf6b' : i === state.mapIndex ? '#f7b731' : 'rgba(0,0,0,.16)';
    ctx.beginPath(); ctx.arc(300 + i * 18.5, 408, 6, 0, Math.PI * 2); ctx.fill();
  }
  panel(ctx, 190, 420, 644, 52, '#eaf7d8');
  text(ctx, 'LESSON · Subject acts, object receives.', 512, 438, 15, '#3867d6', 'center', 900);
  text(ctx, 'Adjective order: opinion → size → age → color.', 512, 458, 14, '#3867d6', 'center', 800);
  text(ctx, `Total sentence score ${state.score} · Ink ${state.ink} · Sentences ${state.sentencesDone}`, 512, 492, 18, '#2d2418', 'center', 900);
  addButton(ctx, 'next-map', 352, 516, 150, 40, 'NEXT MAP', true, '#20bf6b');
  addButton(ctx, 'battle', 522, 516, 150, 40, 'BATTLE', false);
}
function drawCodex(ctx, state) {
  panel(ctx, 64, 84, 896, 492, 'rgba(255,248,231,.98)');
  text(ctx, 'GRAMMAR CODEX · LEARN BY PLAYING', 512, 112, 29, '#5b3413', 'center', 900);
  text(ctx, '72 words · 36 verbs · 48 sentences · 24 maps · 18 punctuation relics', 512, 140, 18, '#3867d6', 'center', 900);
  const lessons = [LESSON_SVO, LESSON_ADJECTIVE, LESSON_PUNCTUATION, LESSON_VOCABULARY, LESSON_SCORE, LESSON_FORECAST];
  lessons.forEach((lesson, i) => {
    const x = 92 + (i % 3) * 288;
    const y = 158 + Math.floor(i / 3) * 96;
    panel(ctx, x, y, 272, 86, '#fffdf6');
    text(ctx, lesson.title, x + 14, y + 18, 15, '#5b3413', 'left', 900);
    text(ctx, lesson.example, x + 14, y + 40, 13.5, '#218c74', 'left', 800);
    text(ctx, lesson.reversed, x + 14, y + 58, 12.5, '#c0392b', 'left', 700);
    text(ctx, lesson.note, x + 14, y + 74, 11.5, '#7a5a35', 'left', 700);
  });
  drawCataloguePage(ctx, state, addButton);
  addButton(ctx, 'battle', 432, 566, 160, 34, 'BACK TO BATTLE', true, '#20bf6b');
}
