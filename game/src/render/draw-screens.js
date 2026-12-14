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
  panel(ctx, 220, 88, 474, 82, 'rgba(255,248,231,.97)');
  text(ctx, plan ? 'PLAN · ' + plan.structure : 'PLAN · Subject + Verb + Object', 457, 108, 14, '#3867d6', 'center', 900);
  const sentence = plan ? plan.sentence : 'Choose subject, verb, object';
  text(ctx, sentence, 457, 136, sentence.length > 34 ? 19 : 25, '#2d2418', 'center', 900);
  const detail = plan ? `Score ${plan.score}/100 · ${plan.inRange ? 'Damage ' + plan.damage : 'OUT OF RANGE'} · Invert: ${plan.inversion}` : '';
  text(ctx, detail, 457, 160, 14, plan && plan.ordered ? '#218c74' : '#c0392b', 'center', 800);
  panel(ctx, 18, 496, 988, 128, 'rgba(255,248,231,.96)');
  text(ctx, 'VERB', 42, 514, 14, '#7a5a35', 'left', 900);
  const voices = [
    ['active', 'ACTIVE'],
    ['inversion', 'INVERT'],
    ['passive', 'PASSIVE'],
    ['negation', 'NOT'],
  ];
  voices.forEach(([voice, label], index) => {
    const voiceX = 300 + index * 104;
    addButton(ctx, `voice:${voice}`, voiceX, 502, 96, 22, label, state.voice === voice, '#8854d0');
  });
  const firstVerb = Math.max(0, VERBS.indexOf(state.verb) - 2);
  const visibleVerbs = VERBS.slice(firstVerb, firstVerb + 6);
  visibleVerbs.forEach((verb, index) => {
    const verbX = 42 + index * 104;
    addButton(ctx, `verb:${verb.verb}`, verbX, 530, 96, 32, verb.verb, verb === state.verb, '#3867d6');
  });
  addButton(ctx, 'verb-next', 666, 530, 72, 32, 'MORE', false);
  text(ctx, `ADJECTIVES · ${ADJECTIVE_ORDER}`, 42, 576, 13, '#7a5a35', 'left', 900);
  const adjectiveStart = (state.adjectivePage || 0) * 6;
  ADJECTIVES.slice(adjectiveStart, adjectiveStart + 6).forEach((adjective, index) => {
    const adjectiveX = 42 + index * 104;
    const selected = state.adjectives.includes(adjective);
    addButton(ctx, `adj:${adjective.word}`, adjectiveX, 586, 96, 28, adjective.word, selected, '#8854d0');
  });
  addButton(ctx, 'adj-next', 666, 586, 72, 28, 'MORE', false);
  const punctuationStart = (state.punctuationPage || 0) * 6;
  PUNCTUATION.slice(punctuationStart, punctuationStart + 6).forEach((punctuation, index) => {
    const punctuationX = 760 + (index % 3) * 76;
    const punctuationY = 502 + Math.floor(index / 3) * 32;
    const selected = punctuation === state.punctuation;
    addButton(ctx, `punct:${punctuation.mark}`, punctuationX, punctuationY, 68, 28, punctuation.mark, selected, '#e67e22');
  });
  addButton(ctx, 'punct-next', 836, 566, 68, 16, 'MORE', false);
  const moveLabel = state.mode === 'move' ? 'MOVING' : 'MOVE';
  addButton(ctx, 'move', 760, 586, 104, 28, moveLabel, state.mode === 'move', '#20bf6b');
  addButton(ctx, 'commit', 875, 586, 113, 28, 'COMMIT', true, '#eb3b5a');
  ctx.font = '800 14px system-ui, sans-serif';
  const messageWidth = Math.min(620, ctx.measureText(state.message).width + 28);
  panel(ctx, 618 - messageWidth / 2, 472, messageWidth, 22, 'rgba(255,248,231,.96)');
  text(ctx, state.message, 618, 483, 14, '#3a2d1d', 'center', 800);
  if (state.forecast) {
    panel(ctx, 706, 87, 300, 64, 'rgba(47,53,66,.92)');
    text(ctx, 'FORECAST', 856, 105, 13, '#ffd32a', 'center', 900);
    text(ctx, `${state.forecast.sentence} -${state.forecast.damage}`, 856, 129, 18, '#fff', 'center', 900);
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
    text(ctx, unit.word, 64, y, rowHeight < 24 ? 13 : 15, '#2d2418', 'left', 800);
    text(ctx, `${unit.hp}/${unit.maxHp}`, 188, y, 12, '#7a5a35', 'right', 800);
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
    text(ctx, `Score ${row.score}`, 650, y, 16, '#218c74', 'left', 900);
    text(ctx, row.note, 852, y, 13, '#7a5a35', 'right', 700);
  });
  panel(ctx, 190, 420, 644, 52, '#eaf7d8');
  text(ctx, 'LESSON · Subject acts, object receives.', 512, 438, 15, '#3867d6', 'center', 900);
  text(ctx, 'Adjective order: opinion → size → age → color.', 512, 458, 14, '#3867d6', 'center', 800);
  text(ctx, `Total sentence score ${state.score} · Ink ${state.ink} · Sentences ${state.sentencesDone}`, 512, 492, 18, '#2d2418', 'center', 900);
  addButton(ctx, 'next-map', 352, 516, 150, 40, 'NEXT MAP', true, '#20bf6b');
  addButton(ctx, 'battle', 522, 516, 150, 40, 'BATTLE', false);
}
function drawCodex(ctx, state) {
  panel(ctx, 72, 88, 880, 478, 'rgba(255,248,231,.98)');
  text(ctx, 'GRAMMAR CODEX · LEARN BY PLAYING', 512, 122, 30, '#5b3413', 'center', 900);
  text(ctx, '72 words · 36 verbs · 48 sentences · 24 maps · 18 punctuation relics', 512, 152, 18, '#3867d6', 'center', 900);
  const lessons = [LESSON_SVO, LESSON_ADJECTIVE, LESSON_PUNCTUATION, LESSON_VOCABULARY, LESSON_SCORE, LESSON_FORECAST];
  lessons.forEach((lesson, i) => {
    const x = 104 + (i % 3) * 282;
    const y = 184 + Math.floor(i / 3) * 118;
    panel(ctx, x, y, 262, 102, '#fffdf6');
    text(ctx, lesson.title, x + 16, y + 22, 16, '#5b3413', 'left', 900);
    text(ctx, lesson.example, x + 16, y + 48, 14, '#218c74', 'left', 800);
    text(ctx, lesson.reversed, x + 16, y + 68, 13, '#c0392b', 'left', 700);
    text(ctx, lesson.note, x + 16, y + 88, 12, '#7a5a35', 'left', 700);
  });
  text(ctx, 'Words: ' + WORDS.slice(0, 12).map((w) => w.word).join(' · '), 512, 448, 15, '#2d2418', 'center', 800);
  text(ctx, 'Verbs: ' + VERBS.slice(0, 12).map((v) => v.verb).join(' · '), 512, 474, 15, '#2d2418', 'center', 800);
  text(ctx, SENTENCES[0] + '  ' + SENTENCES[1] + '  ' + MAPS[0].name, 512, 500, 15, '#7a5a35', 'center', 800);
  addButton(ctx, 'battle', 432, 522, 160, 38, 'BACK TO BATTLE', true, '#20bf6b');
}
