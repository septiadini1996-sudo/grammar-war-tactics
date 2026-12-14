import { panel, text, button, roundRect } from './draw-helpers.js';
import { drawBoard } from './draw-trapezoid-board.js';
import { planSentence } from '../engine/sentence-plan.js';
import { VERBS } from '../data/catalogue-all-verbs.js';
import { PUNCTUATION } from '../data/catalogue-all-punctuation.js';
import { ADJECTIVES } from '../data/adjectives-order.js';
import { LESSON_SVO } from '../lessons/lesson-subject-verb-object.js';
import { LESSON_ADJECTIVE } from '../lessons/lesson-adjective-order.js';
import { LESSON_PUNCTUATION } from '../lessons/lesson-punctuation.js';
import { LESSON_VOCABULARY } from '../lessons/lesson-vocabulary.js';
import { LESSON_SCORE } from '../lessons/lesson-sentence-score.js';
import { LESSON_FORECAST } from '../lessons/lesson-forecast.js';
import { drawCataloguePage } from './draw-codex-catalogue.js';
import { drawVictoryBanner } from './premium-fx.js';
import { drawMainMenu } from './draw-main-menu.js';
import { drawPanelJewels } from './visual-extreme.js';

export const UI = { buttons: [] };
function addButton(ctx, id, x, y, w, h, label, active, color) {
  UI.buttons.push({ id, x, y, w, h });
  button(ctx, x, y, w, h, label, active, color);
}
export function draw(ctx, state) {
  UI.buttons = [];
  drawBoard(ctx, state);
  drawTop(ctx, state);
  if (state.screen === 'menu') return drawMainMenu(ctx, state, addButton);
  if (state.screen === 'codex') return drawCodex(ctx, state);
  if (state.screen === 'ledger') return drawLedger(ctx, state);
  drawBattle(ctx, state);
  drawPanelJewels(ctx);
  drawVictoryBanner(ctx, state);
}
export const COVER_LAYOUT = {
  rosterWidth: 118,
  wordCardWidth: 130,
  wordCardHeight: 196,
  topStripHeight: 34,
  forecastInPlan: true,
};
function drawTop(ctx, state) {
  // One thin strip only: small title, then the catalogue and the run
  // numbers sharing a single line. No second row above the board.
  panel(ctx, 14, 8, 996, COVER_LAYOUT.topStripHeight);
  text(ctx, 'GRAMMAR WAR', 28, 25, 19, '#5b3413', 'left', 900);
  const stats = '72 words · 36 verbs · 48 sentences · 24 maps · 18 punctuation relics'
    + `  |  Map ${state.mapIndex + 1}/24 · Turn ${state.turn} · Ink ${state.ink} · Score ${state.score}`;
  text(ctx, stats, 994, 25, 12.5, '#3867d6', 'right', 900);
}
// The battle frame, top-slim: one thin strip, one dominant PLAN banner
// carrying the enemy forecast as a small pill, one command strip. The
// strip shows a single palette at a time — verbs, adjectives or relics —
// so the board, not the buttons, owns the cover.
function drawBattle(ctx, state) {
  const plan = planSentence(state);
  drawRoster(ctx, state);
  drawWordCard(ctx, state);
  drawPlanBanner(ctx, state, plan);
  drawCommandStrip(ctx, state, plan);
}
function drawPlanBanner(ctx, state, plan) {
  panel(ctx, 144, 50, 866, 104, 'rgba(255,248,231,.98)');
  text(ctx, plan ? 'PLAN · ' + plan.structure : 'PLAN · Subject + Verb + Object', 416, 67, 14, '#3867d6', 'center', 900);
  const sentence = plan ? plan.sentence : 'Choose subject, verb, object';
  text(ctx, sentence, 372, 94, sentence.length > 30 ? 19.5 : 28, '#2d2418', 'center', 900);
  if (plan) {
    roundRect(ctx, 604, 78, 72, 36, 18);
    ctx.fillStyle = plan.inRange ? '#eb3b5a' : '#95a5a6';
    ctx.fill();
    ctx.strokeStyle = 'rgba(38,50,56,.5)';
    ctx.lineWidth = 2;
    ctx.stroke();
    text(ctx, plan.inRange ? `-${plan.damage}` : 'FAR', 640, 96, 20, '#ffffff', 'center', 900);
  }
  const detail = plan ? `Score ${plan.score}/100 · Ink ${plan.inkCost} · Invert: ${plan.inversion}` : '';
  text(ctx, detail, 416, 118, 14.5, plan && plan.ordered ? '#218c74' : '#c0392b', 'center', 900);
  const voices = [['active', 'ACTIVE'], ['inversion', 'INVERT'], ['passive', 'PASSIVE'], ['negation', 'NOT']];
  voices.forEach(([voice, label], index) => {
    addButton(ctx, `voice:${voice}`, 156 + index * 132, 126, 124, 24, label, state.voice === voice, '#8854d0');
  });
  drawForecastPill(ctx, state);
}
function drawForecastPill(ctx, state) {
  if (!state.forecast) return;
  roundRect(ctx, 716, 72, 278, 56, 28);
  ctx.fillStyle = 'rgba(47,53,66,.96)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,211,42,.65)';
  ctx.lineWidth = 2;
  ctx.stroke();
  text(ctx, 'ENEMY FORECAST · NEXT TURN', 855, 86, 10.5, '#ffd32a', 'center', 900);
  text(ctx, `${state.forecast.sentence}  -${state.forecast.damage}`, 855, 108, 16.5, '#ffffff', 'center', 900);
}
function drawCommandStrip(ctx, state, plan) {
  panel(ctx, 14, 536, 996, 92, 'rgba(255,248,231,.98)');
  const chosen = state.adjectives.map((a) => a.word).join(' ') || 'no adjectives';
  text(ctx, 'BUILD THE SENTENCE', 30, 551, 13, '#7a5a35', 'left', 900);
  text(ctx, `${chosen} · verb “${state.verb.verb}” · relic “${state.punctuation.mark}”`, 512, 551, 14.5, '#3867d6', 'center', 900);
  text(ctx, plan ? `Ink cost ${plan.inkCost}` : '', 994, 551, 13, '#7a5a35', 'right', 900);
  const tabs = [['verbs', 'VERBS'], ['adjectives', 'ADJECTIVES'], ['relics', 'RELICS']];
  tabs.forEach(([tab, label], index) => {
    addButton(ctx, `tab:${tab}`, 28 + index * 108, 564, 100, 52, label, (state.panelTab || 'verbs') === tab, '#8854d0');
  });
  drawPalette(ctx, state);
  const moveLabel = state.mode === 'move' ? 'MOVING' : 'MOVE';
  addButton(ctx, 'move', 772, 564, 84, 52, moveLabel, state.mode === 'move', '#20bf6b');
  addButton(ctx, 'commit', 864, 564, 132, 52, 'COMMIT', true, '#eb3b5a');
}
function drawPalette(ctx, state) {
  const tab = state.panelTab || 'verbs';
  const slotX = (index) => 356 + index * 74;
  if (tab === 'verbs') {
    const first = Math.max(0, Math.min(VERBS.length - 5, VERBS.indexOf(state.verb) - 2));
    VERBS.slice(first, first + 5).forEach((verb, index) => {
      addButton(ctx, `verb:${verb.verb}`, slotX(index), 564, 66, 52, verb.verb, verb === state.verb, '#3867d6');
    });
    addButton(ctx, 'verb-next', slotX(5), 564, 40, 52, 'MORE', false);
  } else if (tab === 'adjectives') {
    const start = (state.adjectivePage || 0) * 5;
    ADJECTIVES.slice(start, start + 5).forEach((adjective, index) => {
      addButton(ctx, `adj:${adjective.word}`, slotX(index), 564, 66, 52, adjective.word, state.adjectives.includes(adjective), '#8854d0');
    });
    addButton(ctx, 'adj-next', slotX(5), 564, 40, 52, 'MORE', false);
  } else {
    const start = (state.punctuationPage || 0) * 5;
    PUNCTUATION.slice(start, start + 5).forEach((mark, index) => {
      addButton(ctx, `punct:${mark.mark}`, slotX(index), 564, 66, 52, mark.mark, mark === state.punctuation, '#e67e22');
    });
    addButton(ctx, 'punct-next', slotX(5), 564, 40, 52, 'MORE', false);
  }
}
function drawRoster(ctx, state) {
  // Thin turn-order strip: colour dot, name, HP bar. Nothing else.
  const roster = state.units.filter((u) => u.alive);
  const rowHeight = Math.min(34, Math.floor(414 / Math.max(1, roster.length)));
  const rosterHeight = Math.min(446, 62 + roster.length * rowHeight);
  panel(ctx, 14, 50, COVER_LAYOUT.rosterWidth, rosterHeight, 'rgba(255,248,231,.92)');
  text(ctx, 'TURN ORDER', 73, 68, 12, '#7a5a35', 'center', 900);
  roster.forEach((unit, i) => {
    const y = 96 + i * rowHeight;
    const active = unit.id === state.subjectId || unit.id === state.objectId;
    if (active) {
      roundRect(ctx, 21, y - 13, 104, 27, 10);
      ctx.fillStyle = unit.team === 'hero' ? '#ffeaa7' : '#fab1a0';
      ctx.fill();
    }
    ctx.fillStyle = unit.color;
    ctx.beginPath();
    ctx.arc(33, y - 3, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(38,50,56,.6)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    text(ctx, unit.word, 45, y - 3, 13.5, '#2d2418', 'left', 800);
    text(ctx, `${unit.hp}`, 121, y - 3, 11, '#7a5a35', 'right', 900);
    roundRect(ctx, 45, y + 7, 76, 4.5, 2.5);
    ctx.fillStyle = 'rgba(0,0,0,.14)';
    ctx.fill();
    roundRect(ctx, 45, y + 7, 76 * Math.max(0, unit.hp / unit.maxHp), 4.5, 2.5);
    ctx.fillStyle = unit.team === 'hero' ? '#2ed573' : '#ff6b81';
    ctx.fill();
  });
}
function wrapLines(ctx, value, maxWidth, size) {
  ctx.font = `700 ${size}px system-ui, sans-serif`;
  const lines = [];
  let line = '';
  for (const word of value.split(' ')) {
    const trial = line ? `${line} ${word}` : word;
    if (ctx.measureText(trial).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else line = trial;
  }
  if (line) lines.push(line);
  return lines.slice(0, 4);
}
function drawWordCard(ctx, state) {
  // One small card: the word, its meaning, its numbers, its target.
  const cardX = 880;
  const cardY = 174;
  panel(ctx, cardX, cardY, COVER_LAYOUT.wordCardWidth, COVER_LAYOUT.wordCardHeight, 'rgba(255,248,231,.94)');
  const subject = state.units.find((u) => u.id === state.subjectId);
  const object = state.units.find((u) => u.id === state.objectId);
  text(ctx, 'WORD CARD', cardX + 65, cardY + 17, 11.5, '#7a5a35', 'center', 900);
  if (subject) {
    ctx.fillStyle = subject.color;
    ctx.beginPath();
    ctx.arc(cardX + 24, cardY + 44, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#263238';
    ctx.lineWidth = 2.2;
    ctx.stroke();
    text(ctx, subject.word, cardX + 42, cardY + 44, 19, '#2d2418', 'left', 900);
    wrapLines(ctx, subject.meaning, 112, 12).slice(0, 3).forEach((line, i) => {
      text(ctx, line, cardX + 65, cardY + 72 + i * 15, 12, '#7a5a35', 'center', 700);
    });
    text(ctx, `HP ${subject.hp}/${subject.maxHp}`, cardX + 65, cardY + 120, 14.5, '#218c74', 'center', 900);
    roundRect(ctx, cardX + 16, cardY + 131, 98, 6, 3);
    ctx.fillStyle = 'rgba(0,0,0,.14)';
    ctx.fill();
    roundRect(ctx, cardX + 16, cardY + 131, 98 * Math.max(0, subject.hp / subject.maxHp), 6, 3);
    ctx.fillStyle = '#2ed573';
    ctx.fill();
    text(ctx, `Move ${subject.move} · Range ${subject.range}`, cardX + 65, cardY + 150, 12, '#5b3413', 'center', 800);
    text(ctx, `Power ${subject.power}`, cardX + 65, cardY + 166, 12, '#5b3413', 'center', 800);
  }
  if (object) text(ctx, `→ ${object.word} ${object.hp}/${object.maxHp}`, cardX + 65, cardY + 183, 12.5, '#c0392b', 'center', 900);
  addButton(ctx, 'codex', cardX, cardY + 206, 62, 32, 'CODEX', false);
  addButton(ctx, 'ledger', cardX + 68, cardY + 206, 62, 32, 'LEDGER', false);
  addButton(ctx, 'menu', cardX, cardY + 244, 130, 32, 'MENU', false, '#8854d0');
  if (state.message && state.message.includes('Wrong')) {
    panel(ctx, 285, 492, 440, 30, 'rgba(255,234,167,.97)');
    text(ctx, state.message, 505, 507, 13, '#8a4b08', 'center', 900);
  }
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
    text(ctx, `Score ${row.score}`, 646, y, 16, '#218c74', 'left', 900);
    text(ctx, row.note, 852, y, 12.5, '#7a5a35', 'right', 700);
  });
  text(ctx, 'CAMPAIGN · 24 MAPS', 512, 392, 13, '#7a5a35', 'center', 900);
  for (let i = 0; i < 24; i++) {
    ctx.fillStyle = i < state.mapIndex ? '#20bf6b' : i === state.mapIndex ? '#f7b731' : 'rgba(0,0,0,.16)';
    ctx.beginPath();
    ctx.arc(300 + i * 18.5, 408, 6, 0, Math.PI * 2);
    ctx.fill();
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
