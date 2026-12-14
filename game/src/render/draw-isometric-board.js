import { COLS, ROWS, TILE_W, TILE_H, iso } from '../engine/board-geometry.js';
import { tileKind } from '../engine/terrain-for-map.js';

const COLORS = {
  meadow: ['#9ed67a', '#8bcb68'], forest: ['#6fbf73', '#5cab63'],
  river: ['#7fd4f2', '#63c3e8'], hill: ['#d9c27a', '#c9ae62'], gate: ['#e8b07d', '#d99a63'],
};
export function drawBoard(ctx, state) {
  const grad = ctx.createLinearGradient(0, 0, 0, 640);
  grad.addColorStop(0, '#cdeffd');
  grad.addColorStop(0.45, '#eaf7d8');
  grad.addColorStop(1, '#b7df8e');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 640);
  ctx.fillStyle = 'rgba(255,255,255,.55)';
  for (const [x, y, r] of [[120, 70, 42], [880, 62, 52], [760, 105, 34]]) {
    ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.38, 0, 0, Math.PI * 2); ctx.fill();
  }
  const subject = state.units.find((u) => u.id === state.subjectId);
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
    const p = iso(x, y);
    const kind = tileKind(state.tiles, x, y);
    const pair = COLORS[kind] || COLORS.meadow;
    ctx.beginPath();
    ctx.moveTo(p.x, p.y - TILE_H / 2);
    ctx.lineTo(p.x + TILE_W / 2, p.y);
    ctx.lineTo(p.x, p.y + TILE_H / 2);
    ctx.lineTo(p.x - TILE_W / 2, p.y);
    ctx.closePath();
    ctx.fillStyle = pair[(x + y) % 2];
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.65)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    if (subject && Math.abs(subject.x - x) + Math.abs(subject.y - y) <= subject.range && state.mode === 'sentence') {
      ctx.fillStyle = 'rgba(255,214,64,.28)';
      ctx.fill();
    }
    if (kind === 'forest') drawTree(ctx, p.x + 18, p.y - 4);
    if (kind === 'hill') drawHill(ctx, p.x, p.y);
    if (kind === 'river') drawRipple(ctx, p.x, p.y);
  }
  const sorted = state.units.filter((u) => u.alive).slice().sort((a, b) => a.x + a.y - (b.x + b.y));
  for (const unit of sorted) drawUnit(ctx, unit, state);
}
function drawTree(ctx, x, y) {
  ctx.fillStyle = '#7a4a21'; ctx.fillRect(x - 3, y - 8, 6, 12);
  ctx.fillStyle = '#2e8b57';
  ctx.beginPath(); ctx.arc(x, y - 18, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#43aa6b';
  ctx.beginPath(); ctx.arc(x - 6, y - 24, 9, 0, Math.PI * 2); ctx.fill();
}
function drawHill(ctx, x, y) {
  ctx.fillStyle = 'rgba(146,110,45,.45)';
  ctx.beginPath(); ctx.ellipse(x, y + 4, 24, 8, 0, 0, Math.PI * 2); ctx.fill();
}
function drawRipple(ctx, x, y) {
  ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(x, y, 18, 5, 0, 0, Math.PI * 2); ctx.stroke();
}
export function drawUnit(ctx, unit, state) {
  const p = iso(unit.x, unit.y);
  const selected = unit.id === state.subjectId || unit.id === state.objectId;
  ctx.fillStyle = 'rgba(40,60,30,.28)';
  ctx.beginPath(); ctx.ellipse(p.x, p.y + 16, 30, 10, 0, 0, Math.PI * 2); ctx.fill();
  if (selected) {
    ctx.strokeStyle = unit.team === 'hero' ? '#ffd32a' : '#ff4757';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(p.x, p.y + 14, 36, 13, 0, 0, Math.PI * 2); ctx.stroke();
  }
  const bob = Math.sin(Date.now() / 420 + unit.id) * 2;
  const y = p.y - 28 + bob;
  ctx.fillStyle = unit.color;
  ctx.strokeStyle = '#263238'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(p.x, y + 22, 24, 28, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.35)';
  ctx.beginPath(); ctx.ellipse(p.x - 9, y + 12, 10, 18, -0.4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffe0bd';
  ctx.beginPath(); ctx.arc(p.x, y - 12, 17, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#263238';
  ctx.beginPath(); ctx.arc(p.x - 6, y - 13, 2.6, 0, Math.PI * 2); ctx.arc(p.x + 6, y - 13, 2.6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#263238'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(p.x, y - 7, 6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  drawHat(ctx, unit, p.x, y - 27);
  ctx.font = '800 15px system-ui, sans-serif';
  const w = ctx.measureText(unit.word).width + 16;
  ctx.fillStyle = unit.team === 'hero' ? '#fff8e7' : '#2f3542';
  ctx.strokeStyle = '#263238'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(p.x - w / 2, y - 58, w, 24, 12); ctx.fill(); ctx.stroke();
  ctx.fillStyle = unit.team === 'hero' ? '#2d2418' : '#fff';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(unit.word, p.x, y - 45);
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(p.x - 24, p.y + 22, 48, 7);
  ctx.fillStyle = unit.team === 'hero' ? '#2ed573' : '#ff6b81';
  ctx.fillRect(p.x - 24, p.y + 22, 48 * unit.hp / unit.maxHp, 7);
}
function drawHat(ctx, unit, x, y) {
  ctx.fillStyle = unit.team === 'hero' ? '#f7b731' : '#57606f';
  ctx.strokeStyle = '#263238'; ctx.lineWidth = 2;
  if (unit.kind === 'royal') {
    ctx.beginPath(); ctx.moveTo(x - 15, y + 6); ctx.lineTo(x - 10, y - 10); ctx.lineTo(x, y + 1); ctx.lineTo(x + 10, y - 10); ctx.lineTo(x + 15, y + 6); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (unit.kind === 'nature' || unit.kind === 'sky') {
    ctx.beginPath(); ctx.ellipse(x, y, 18, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.arc(x, y + 4, 16, Math.PI, 0); ctx.fill(); ctx.stroke();
    ctx.fillRect(x - 20, y + 2, 40, 5);
  }
}
