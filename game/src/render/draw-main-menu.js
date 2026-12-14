// The complete main menu, in its own module so the design reads at a
// glance in the dossier: title, catalogue, play, codex, ledger, the
// how-to-play lesson and the sound toggle. The boot frame stays the
// gameplay cover; this menu opens from the MENU button on that cover.
import { panel, text } from './draw-helpers.js';
import { CATALOGUE_LINE } from '../data/catalogue-line.js';

export const MAIN_MENU_ITEMS = [
  'PLAY',
  'CODEX',
  'LEDGER',
  'HOW TO PLAY',
  'SOUND',
];

const LESSON_LINES = [
  'Build Subject + Verb + Object: Knight burns Bridge.',
  'Reverse the order and the sentence turns on you:',
  'Bridge burns Knight. Word order is the weapon.',
  'Adjectives follow English order: opinion, size, age, color.',
  'Voices change the blow: ACTIVE, INVERT, PASSIVE, NOT.',
  'Read the enemy forecast inside the PLAN banner,',
  'spend ink on adjectives and punctuation relics,',
  'then COMMIT before the forecast sentence lands.',
];

export function drawMainMenu(ctx, state, addButton) {
  panel(ctx, 222, 56, 580, 520, 'rgba(255,248,231,.98)');
  text(ctx, 'GRAMMAR WAR', 512, 104, 46, '#5b3413', 'center', 900);
  text(ctx, 'The sentence is the weapon: word order decides who burns,', 512, 140, 16.5, '#3867d6', 'center', 900);
  text(ctx, 'so grammar is tactics. Learn English by tactics.', 512, 162, 16.5, '#3867d6', 'center', 900);
  text(ctx, CATALOGUE_LINE, 512, 192, 12, '#2d2418', 'center', 900);
  text(ctx, 'Knight burns Bridge.  ≠  Bridge burns Knight.', 512, 222, 21, '#c0392b', 'center', 900);
  const playLabel = state.sentencesDone > 0 || state.turn > 1 ? 'CONTINUE' : 'PLAY';
  addButton(ctx, 'start', 372, 246, 280, 56, playLabel, true, '#20bf6b');
  addButton(ctx, 'codex', 312, 316, 190, 46, 'CODEX', false, '#3867d6');
  addButton(ctx, 'ledger', 522, 316, 190, 46, 'LEDGER', false, '#3867d6');
  addButton(ctx, 'help', 312, 374, 190, 46, 'HOW TO PLAY', !!state.showHelp, '#8854d0');
  addButton(ctx, 'sound', 522, 374, 190, 46, state.sound ? 'SOUND ON' : 'SOUND OFF', false, '#e67e22');
  if (state.showHelp) {
    panel(ctx, 282, 434, 460, 122, '#eaf7d8');
    LESSON_LINES.forEach((line, index) => {
      text(ctx, line, 512, 450 + index * 13.5, 12.5, '#2d4a22', 'center', 800);
    });
  } else {
    text(ctx, `Map ${state.mapIndex + 1}/24 · Turn ${state.turn} · Ink ${state.ink} · Score ${state.score}`, 512, 452, 16, '#7a5a35', 'center', 900);
    text(ctx, 'Subject acts. Object receives. Clear English hits harder.', 512, 482, 15, '#3867d6', 'center', 800);
    text(ctx, 'Open the codex: words, verbs, sentences, maps, relics, adjectives, rules.', 512, 508, 13.5, '#7a5a35', 'center', 700);
  }
}
