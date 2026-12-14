import { createState } from './engine/game-state.js';
import { executeSentence, moveSubject } from './engine/execute-sentence.js';
import { tileAt, iso } from './engine/board-geometry.js';
import { draw, UI } from './render/draw-screens.js';
import { VERBS, verbByName } from './data/catalogue-all-verbs.js';
import { PUNCTUATION, punctuationByMark } from './data/catalogue-all-punctuation.js';
import { ADJECTIVES } from './data/adjectives-order.js';
import { playTone, playSentenceSound } from './engine/sound-toggle.js';
import { runSelftest } from './engine/selftest-catalogue.js';
import { spawnSentenceFx } from './engine/fx-events.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');
let state = createState(0);
// Boot straight into the gameplay cover; the complete main menu opens
// from the MENU button on that cover.
state.screen = 'battle';
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (params.get('selftest') === '1') {
  const checks = runSelftest();
  window.__selftest = checks;
  document.title = checks.every((c) => c.ok) ? 'SELFTEST PASS' : 'SELFTEST FAIL';
}
function stageShot(name) {
  state = createState(0);
  state.screen = 'battle';
  state.ledger = [
    { sentence: 'Brave huge golden Knight burns Bridge!', score: 96, damage: 14, note: 'Clear order' },
    { sentence: 'Bridge burns Knight.', score: 88, damage: 9, note: 'Reversed danger' },
    { sentence: 'Teacher heals Child.', score: 95, damage: 0, note: 'Vocabulary learned' },
    { sentence: 'River floods Gate,', score: 91, damage: 8, note: 'Comma clause' },
  ];
  state.score = 370;
  state.sentencesDone = 4;
  if (name === 'menu') state.screen = 'menu';
  if (name === 'ledger') state.screen = 'ledger';
  if (name === 'codex') { state.screen = 'codex'; state.codexPage = 3; }
  if (name === 'cover') {
    state.screen = 'battle';
    const knight = state.units[0];
    const bridge = state.units[5];
    spawnSentenceFx(state, knight, bridge, { sentence: 'Knight burns Bridge!', beneficial: false, heal: 0, shield: 0 }, 20);
  }
  if (name === 'plan') {
    state.screen = 'battle';
    state.subjectId = state.units[2].id;
    state.objectId = state.units[7].id;
    state.verb = VERBS.find((v) => v.verb === 'floods');
    state.punctuation = PUNCTUATION.find((p) => p.mark === ',');
    state.adjectives = [ADJECTIVES[12], ADJECTIVES[4], ADJECTIVES[0]];
    state.message = 'Wrong adjective order loses clarity. Fix it before COMMIT.';
  }
}
if (shot) stageShot(shot);
function resize() {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(innerWidth * ratio);
  canvas.height = Math.round(innerHeight * ratio);
}
function frame() {
  resize();
  const scale = Math.min(canvas.width / 1024, canvas.height / 640);
  const x = (canvas.width - 1024 * scale) / 2;
  const y = (canvas.height - 640 * scale) / 2;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#f3e9cf';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, x, y);
  draw(ctx, state);
  status.textContent = state.message;
  if (shot) window.__shotReady = true;
  requestAnimationFrame(frame);
}
function pointer(event) {
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min(rect.width / 1024, rect.height / 640);
  const x = (event.clientX - rect.left - (rect.width - 1024 * scale) / 2) / scale;
  const y = (event.clientY - rect.top - (rect.height - 640 * scale) / 2) / scale;
  return { x, y };
}
function handleButton(id) {
  playTone(state.sound, id === 'commit' ? 720 : 520);
  if (id === 'start' || id === 'battle') state.screen = 'battle';
  else if (id === 'menu') state.screen = 'menu';
  else if (id === 'help') state.showHelp = !state.showHelp;
  else if (id === 'codex') state.screen = 'codex';
  else if (id === 'ledger') state.screen = 'ledger';
  else if (id === 'sound') state.sound = !state.sound;
  else if (id === 'move') state.mode = state.mode === 'move' ? 'sentence' : 'move';
  else if (id.startsWith('voice:')) state.voice = id.slice(6);
  else if (id === 'commit') {
    const plan = executeSentence(state);
    playSentenceSound(state.sound, state.winner === 'hero' ? 'win' : state.winner === 'foe' ? 'lose' : plan && plan.heal > 0 ? 'heal' : plan && plan.shield > 0 && plan.damage === 0 ? 'shield' : 'hit');
  } else if (id.startsWith('codex-page:')) state.codexPage = Number(id.slice(11));
  else if (id === 'next-map') {
    const carried = {
      ink: state.ink + 12, score: state.score, ledger: state.ledger,
      sentencesDone: state.sentencesDone, sound: state.sound,
    };
    state = createState((state.mapIndex + 1) % 24);
    Object.assign(state, carried);
    state.screen = 'battle';
  } else if (id.startsWith('tab:')) state.panelTab = id.slice(4);
  else if (id === 'adj-next') state.adjectivePage = (state.adjectivePage + 1) % Math.ceil(ADJECTIVES.length / 5);
  else if (id === 'punct-next') state.punctuationPage = (state.punctuationPage + 1) % 4;
  else if (id === 'verb-next') {
    const index = VERBS.indexOf(state.verb);
    state.verb = VERBS[(index + 5) % VERBS.length];
  } else if (id.startsWith('verb:')) state.verb = verbByName(id.slice(5));
  else if (id.startsWith('punct:')) state.punctuation = punctuationByMark(id.slice(6));
  else if (id.startsWith('adj:')) {
    const adj = ADJECTIVES.find((a) => a.word === id.slice(4));
    if (state.adjectives.includes(adj)) state.adjectives = state.adjectives.filter((a) => a !== adj);
    else state.adjectives = [...state.adjectives, adj].slice(-3);
  }
}
canvas.addEventListener('pointerdown', (event) => {
  const p = pointer(event);
  const hit = UI.buttons.find((b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h);
  if (hit) return handleButton(hit.id);
  if (state.screen !== 'battle') return;
  const unit = state.units.filter((u) => u.alive).find((u) => {
    const q = iso(u.x, u.y);
    return Math.abs(p.x - q.x) < 42 && Math.abs(p.y - (q.y - 30)) < 58;
  });
  if (unit) {
    const helpful = ['heal', 'shield', 'boost'].includes(state.verb.effect);
    if (unit.team === 'hero' && helpful && unit.id !== state.subjectId) state.objectId = unit.id;
    else if (unit.team === 'hero') state.subjectId = unit.id;
    else state.objectId = unit.id;
    state.message = `${unit.word}: ${unit.meaning}. HP ${unit.hp}/${unit.maxHp}, move ${unit.move}, range ${unit.range}.`;
    playSentenceSound(state.sound, 'select');
    return;
  }
  const tile = tileAt(p.x, p.y);
  if (tile && state.mode === 'move') moveSubject(state, tile.x, tile.y);
});
window.addEventListener('keydown', (event) => {
  if (event.code === 'Enter' || event.code === 'Space') {
    if (state.screen === 'menu') state.screen = 'battle';
    else if (state.screen === 'battle') executeSentence(state);
  }
  if (event.code === 'KeyC') state.screen = state.screen === 'codex' ? 'battle' : 'codex';
  if (event.code === 'KeyL') state.screen = state.screen === 'ledger' ? 'battle' : 'ledger';
  if (event.code === 'KeyM') state.mode = state.mode === 'move' ? 'sentence' : 'move';
});
window.__grammarWar = { get state() { return state; }, runSelftest };
requestAnimationFrame(frame);
