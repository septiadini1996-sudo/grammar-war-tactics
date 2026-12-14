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
  panel(ctx, 14, 10, 352, 62);
  text(ctx, 'GRAMMAR WAR', 32, 31, 30, '#5b3413', 'left', 900);
  text(ctx, 'The sentence is the weapon: grammar is tactics.', 32, 56, 13.5, '#7a5a35', 'left', 800);
  panel(ctx, 698, 10, 312, 62);
  text(ctx, `Map ${state.mapIndex + 1}/24 · Turn ${state.turn}`, 854, 31, 21, '#2d2418', 'center', 900);
  text(ctx, `Ink ${state.ink} · Sentence score ${state.score}`, 854, 56, 15.5, '#7a5a35', 'center', 800);
}
function drawMenu(ctx, state) {
  panel(ctx, 252, 122, 520, 376, 'rgba(255,248,231,.97)');
  text(ctx, 'Words are units.', 512, 176, 42, '#5b3413', 'center', 900);
  text(ctx, 'Word order decides who burns, so grammar is tactics.', 512, 218, 19, '#3867d6', 'center', 900);
  text(ctx, 'Knight burns Bridge.  ≠  Bridge burns Knight.', 512, 260, 22, '#c0392b', 'center', 900);
  text(ctx, '72 words · 36 verbs · 48 sentences', 512, 304, 21, '#2d2418', 'center', 800);
  text(ctx, '24 maps · 18 punctuation relics', 512, 336, 21, '#2d2418', 'center', 800);
  text(ctx, 'Subject + Verb + Object. Clear English hits harder.', 512, 374, 17, '#7a5a35', 'center', 700);
  addButton(ctx, 'start', 372, 400, 280, 54, 'START BATTLE', true, '#20bf6b');
  addButton(ctx, 'codex', 372, 464, 132, 40, 'CODEX', false);
  addButton(ctx, 'sound', 520, 464, 132, 40, state.sound ? 'SOUND ON' : 'SOUND OFF', false);
}
// The battle frame, extreme-slim: one PLAN banner, one forecast, one
// command strip. The strip shows a single palette at a time — verbs,
// adjectives or relics — so the board, not the buttons, owns the cover.
function drawBattle(ctx, state) {
  const plan = planSentence(state);
  drawRoster(ctx, state);
  drawWordCard(ctx, state);
  drawPlanBanner(ctx, state, plan);
  drawForecast(ctx, state);
  drawCommandStrip(ctx, state, plan);
}
function drawPlanBanner(ctx, state, plan) {
  panel(ctx, 176, 80, 512, 104, 'rgba(255,248,231,.98)');
  text(ctx, plan ? 'PLAN · ' + plan.structure : 'PLAN · Subject + Verb + Object', 432, 97, 14, '#3867d6', 'center', 900);
  const sentence = plan ? plan.sentence : 'Choose subject, verb, object';
  text(ctx, sentence, 388, 124, sentence.length > 30 ? 19.5 : 28, '#2d2418', 'center', 900);
  if (plan) {
    roundRect(ctx, 604, 108, 72, 36, 18);
    ctx.fillStyle = plan.inRange ? '#eb3b5a' : '#95a5a6';
    ctx.fill();
    ctx.strokeStyle = 'rgba(38,50,56,.5)';
    ctx.lineWidth = 2;
    ctx.stroke();
    text(ctx, plan.inRange ? `-${plan.damage}` : 'FAR', 640, 126, 20, '#ffffff', 'center', 900);
  }
  const detail = plan ? `Score ${plan.score}/100 · Ink ${plan.inkCost} · Invert: ${plan.inversion}` : '';
  text(ctx, detail, 432, 148, 14.5, plan && plan.ordered ? '#218c74' : '#c0392b', 'center', 900);
  const voices = [['active', 'ACTIVE'], ['inversion', 'INVERT'], ['passive', 'PASSIVE'], ['negation', 'NOT']];
  voices.forEach(([voice, label], index) => {
    addButton(ctx, `voice:${voice}`, 188 + index * 124, 156, 116, 24, label, state.voice === voice, '#8854d0');
  });
}
function drawForecast(ctx, state) {
  if (!state.forecast) return;
  panel(ctx, 698, 80, 312, 104, 'rgba(47,53,66,.95)');
  text(ctx, 'ENEMY FORECAST · NEXT TURN', 854, 99, 13, '#ffd32a', 'center', 900);
  text(ctx, state.forecast.sentence, 828, 128, 21, '#ffffff', 'center', 900);
  roundRect(ctx, 942, 112, 54, 34, 17);
  ctx.fillStyle = '#eb3b5a';
  ctx.fill();
  text(ctx, `-${state.forecast.damage}`, 969, 129, 19, '#ffffff', 'center', 900);
  text(ctx, 'Reverse the sentence to answer it.', 854, 160, 14, '#dfe6e9', 'center', 800);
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
  panel(ctx, 14, 80, 152, 446, 'rgba(255,248,231,.95)');
  text(ctx, 'TURN ORDER', 90, 100, 14.5, '#7a5a35', 'center', 900);
  const roster = state.units.filter((u) => u.alive);
  const rowHeight = Math.min(30, Math.floor(392 / Math.max(1, roster.length)));
  roster.forEach((unit, i) => {
    const y = 126 + i * rowHeight;
    const active = unit.id === state.subjectId || unit.id === state.objectId;
    if (active) {
      roundRect(ctx, 24, y - 12, 132, 24, 10);
      ctx.fillStyle = unit.team === 'hero' ? '#ffeaa7' : '#fab1a0';
      ctx.fill();
    }
    ctx.fillStyle = unit.color;
    ctx.beginPath();
    ctx.arc(40, y, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(38,50,56,.6)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    text(ctx, unit.word, 54, y - 4, 14.5, '#2d2418', 'left', 800);
    text(ctx, `${unit.hp}/${unit.maxHp}`, 148, y - 4, 11.5, '#7a5a35', 'right', 800);
    roundRect(ctx, 54, y + 6, 94, 5, 3);
    ctx.fillStyle = 'rgba(0,0,0,.14)';
    ctx.fill();
    roundRect(ctx, 54, y + 6, 94 * Math.max(0, unit.hp / unit.maxHp), 5, 3);
    ctx.fillStyle = unit.team === 'hero' ? '#2ed573' : '#ff6b81';
    ctx.fill();
  });
  const selected = state.units.find((u) => u.id === state.subjectId);
  if (selected) {
    text(ctx, `${selected.word} · Move ${selected.move}`, 90, 492, 13, '#5b3413', 'center', 900);
    text(ctx, `Range ${selected.range} · Power ${selected.power}`, 90, 512, 13, '#5b3413', 'center', 900);
  }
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
  panel(ctx, 856, 194, 154, 332, 'rgba(255,248,231,.95)');
  const subject = state.units.find((u) => u.id === state.subjectId);
  const object = state.units.find((u) => u.id === state.objectId);
  text(ctx, 'WORD CARD', 933, 214, 13, '#7a5a35', 'center', 900);
  if (subject) {
    ctx.fillStyle = subject.color;
    ctx.beginPath();
    ctx.arc(933, 244, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#263238';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    text(ctx, subject.word, 933, 276, 21, '#2d2418', 'center', 900);
    wrapLines(ctx, subject.meaning, 132, 12.5).forEach((line, i) => {
      text(ctx, line, 933, 296 + i * 16, 12.5, '#7a5a35', 'center', 700);
    });
    text(ctx, `HP ${subject.hp}/${subject.maxHp}`, 933, 352, 14, '#218c74', 'center', 900);
    text(ctx, `Move ${subject.move} · Range ${subject.range}`, 933, 372, 12.5, '#5b3413', 'center', 800);
  }
  if (object) text(ctx, `→ ${object.word} ${object.hp}/${object.maxHp}`, 933, 398, 14.5, '#c0392b', 'center', 900);
  text(ctx, '72 words · 36 verbs', 933, 426, 12.5, '#3867d6', 'center', 800);
  text(ctx, '48 sentences · 24 maps', 933, 444, 12.5, '#3867d6', 'center', 800);
  text(ctx, '18 punctuation relics', 933, 462, 12.5, '#3867d6', 'center', 800);
  addButton(ctx, 'codex', 862, 478, 66, 36, 'CODEX', false);
  addButton(ctx, 'ledger', 934, 478, 66, 36, 'LEDGER', false);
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
    text(ctx, `Score ${row.score}`, 670, y, 16, '#218c74', 'left', 900);
    text(ctx, row.note, 852, y, 13, '#7a5a35', 'right', 700);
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
