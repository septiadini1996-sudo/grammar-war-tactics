import { panel, text, roundRect } from './draw-helpers.js';
import { WORDS } from '../data/catalogue-all-words.js';
import { VERBS } from '../data/catalogue-all-verbs.js';
import { SENTENCES } from '../data/catalogue-all-sentences.js';
import { MAPS } from '../data/catalogue-all-maps.js';
import { PUNCTUATION } from '../data/catalogue-all-punctuation.js';
import { ADJECTIVES } from '../data/adjectives-order.js';
import { SENTENCE_RULES } from '../systems/all-sentence-rules.js';
import { EXTRA_RULES } from '../systems/all-extra-rules.js';
import { drawMapThumbnail } from './draw-map-thumbnails.js';
import { regionFor } from '../data/map-regions.js';

export const GRAMMAR_RULES = [...SENTENCE_RULES, ...EXTRA_RULES];

export const CODEX_PAGES = [
  { id: 'words', label: '72 WORDS', count: () => WORDS.length },
  { id: 'verbs', label: '36 VERBS', count: () => VERBS.length },
  { id: 'sentences', label: '48 SENTENCES', count: () => SENTENCES.length },
  { id: 'maps', label: '24 MAPS', count: () => MAPS.length },
  { id: 'punctuation', label: '18 RELICS', count: () => PUNCTUATION.length },
  { id: 'adjectives', label: '24 ADJECTIVES', count: () => ADJECTIVES.length },
  { id: 'rules', label: '94 RULES', count: () => GRAMMAR_RULES.length },
];
function chip(ctx, x, y, w, h, fill, stroke) {
  roundRect(ctx, x, y, w, h, 9);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 1.6;
  ctx.stroke();
}
function drawWords(ctx) {
  WORDS.forEach((word, i) => {
    const x = 96 + (i % 8) * 104;
    const y = 410 + Math.floor(i / 8) * 17.5;
    ctx.fillStyle = word.color || '#3867d6';
    ctx.beginPath(); ctx.arc(x + 7, y, 5.5, 0, Math.PI * 2); ctx.fill();
    text(ctx, word.word, x + 17, y, 13, '#2d2418', 'left', 800);
  });
}
function drawVerbs(ctx) {
  VERBS.forEach((verb, i) => {
    const x = 96 + (i % 6) * 139;
    const y = 412 + Math.floor(i / 6) * 24.5;
    chip(ctx, x, y - 11, 128, 22, i % 2 ? '#eef4ff' : '#fff4e5', '#d9c49a');
    text(ctx, verb.verb, x + 10, y, 14, '#2d2418', 'left', 900);
    text(ctx, `${verb.effect} ${verb.power}`, x + 118, y, 11, '#7a5a35', 'right', 800);
  });
}
function drawSentences(ctx) {
  SENTENCES.forEach((sentence, i) => {
    const x = 92 + (i % 4) * 211;
    const y = 408 + Math.floor(i / 4) * 12.5;
    text(ctx, `${i + 1}. ${sentence}`, x, y, 11, i % 2 ? '#5b4632' : '#2d2418', 'left', 700);
  });
}
function drawMaps(ctx) {
  MAPS.forEach((map, i) => {
    const x = 96 + (i % 4) * 211;
    const y = 205 + Math.floor(i / 4) * 57.5;
    const region = regionFor(i);
    ctx.save(); ctx.shadowColor = 'rgba(90,60,20,.28)'; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2;
    chip(ctx, x, y, 200, 53, region.tint, region.color); ctx.restore();
    ctx.fillStyle = region.color; roundRect(ctx, x, y, 6, 53, 3); ctx.fill();
    drawMapThumbnail(ctx, map, i, x + 9, y + 4, 84, 45);
    const tx = x + 99, label = map.name;
    text(ctx, label, tx, y + 12, label.length > 17 ? 9.3 : label.length > 14 ? 10.3 : 11.3, '#2d2418', 'left', 900);
    text(ctx, region.name, tx, y + 24, 9.3, region.color, 'left', 900);
    chip(ctx, tx, y + 29, 44, 13, '#5b7a3a', '#44602a');
    text(ctx, `${map.foe} foes`, tx + 22, y + 35.5, 8.6, '#ffffff', 'center', 900);
    text(ctx, map.terrain, tx + 49, y + 35.5, 9, '#5b4632', 'left', 800);
    text(ctx, map.lesson, tx, y + 49, map.lesson.length > 24 ? 6.1 : map.lesson.length > 20 ? 6.8 : 7.6, '#7a5a35', 'left', 700);
  });
}
function drawPunctuation(ctx) {
  PUNCTUATION.forEach((mark, i) => {
    const x = 96 + (i % 6) * 139;
    const y = 420 + Math.floor(i / 6) * 48;
    chip(ctx, x, y - 21, 128, 42, '#fff4e5', '#e8b07d');
    text(ctx, mark.mark, x + 22, y, 30, '#c0392b', 'center', 900);
    text(ctx, mark.name, x + 76, y - 8, 12, '#2d2418', 'center', 900);
    text(ctx, `ink ${mark.cost}`, x + 76, y + 10, 11, '#7a5a35', 'center', 800);
  });
}
function drawAdjectives(ctx) {
  ADJECTIVES.forEach((adj, i) => {
    const x = 96 + (i % 6) * 139;
    const y = 414 + Math.floor(i / 6) * 36;
    chip(ctx, x, y - 15, 128, 30, '#f3eaff', '#c9a8f0');
    text(ctx, adj.word, x + 10, y - 6, 13.5, '#2d2418', 'left', 900);
    text(ctx, `${adj.slot} ${adj.label} +${adj.bonus}`, x + 10, y + 8, 10.5, '#7a5a35', 'left', 800);
  });
}
function drawRules(ctx) {
  GRAMMAR_RULES.forEach((rule, i) => {
    const x = 96 + (i % 6) * 139;
    const y = 406 + Math.floor(i / 6) * 10.2;
    text(ctx, `${i + 1}. ${rule.name}`, x, y, 10, i % 2 ? '#5b4632' : '#2d2418', 'left', 700);
  });
}
const PAINTERS = {
  words: drawWords,
  verbs: drawVerbs,
  sentences: drawSentences,
  maps: drawMaps,
  punctuation: drawPunctuation,
  adjectives: drawAdjectives,
  rules: drawRules,
};
export function drawCataloguePage(ctx, state, addButton) {
  const page = Math.abs(state.codexPage || 0) % CODEX_PAGES.length;
  // MAPS atlas takes the full panel; other pages keep lesson cards.
  const atlas = CODEX_PAGES[page].id === 'maps';
  panel(ctx, 84, atlas ? 152 : 356, 856, atlas ? 406 : 202, '#fffdf6');
  CODEX_PAGES.forEach((entry, i) => {
    const x = 96 + i * 119;
    addButton(ctx, `codex-page:${i}`, x, atlas ? 162 : 366, 112, 28, entry.label, i === page, '#3867d6');
  });
  PAINTERS[CODEX_PAGES[page].id](ctx);
  return page;
}
export function cataloguePageCounts() {
  return CODEX_PAGES.map((page) => page.count());
}
