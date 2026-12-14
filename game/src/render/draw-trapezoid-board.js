import { BOARD, COLS, ROWS, boardPoint, iso, tileCorners, unitScale } from '../engine/board-geometry.js';
import { tileKind } from '../engine/terrain-for-map.js';
import { drawSunlight, drawPremiumRim, drawTileDetail, drawUnitPlinth, drawUnitCelShade, drawFx } from './premium-fx.js';
import { drawSoilBands, drawGrassField, drawStonesAndBlooms, drawSunRays, drawTileBevel, drawSelectionAura, drawMowStripes, drawDirtPaths, drawForegroundTufts, drawGroundVignette } from './extreme-ground.js';
import { shakeOffset } from '../engine/fx-events.js';
import { drawGoldenAtmosphere, drawGroundRichness, drawBoardJewels, drawCinematicFinish } from './visual-extreme.js';

const COLORS = {
  meadow: ['#a8dc7e', '#8fca63'], forest: ['#67bd6e', '#4da55a'],
  river: ['#8fdcf7', '#55b9e6'], hill: ['#e3cb84', '#cda95c'], gate: ['#efba86', '#dd9c5c'],
};
export function drawBoard(ctx, state) {
  const shake = shakeOffset(state);
  ctx.save();
  ctx.translate(shake.x, shake.y);
  drawGround(ctx);
  drawGroundRichness(ctx);
  drawMowStripes(ctx);
  drawSoilBands(ctx);
  drawDirtPaths(ctx);
  drawGrassField(ctx);
  drawStonesAndBlooms(ctx);
  drawForegroundTufts(ctx);
  drawSunlight(ctx);
  drawGoldenAtmosphere(ctx);
  drawSunRays(ctx);
  drawBoardShadow(ctx);
  drawBoardBase(ctx);
  drawBoardRivets(ctx);
  drawBoardCoordinates(ctx);
  const subject = state.units.find((u) => u.id === state.subjectId);
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
    const p = iso(x, y);
    const kind = tileKind(state.tiles, x, y);
    const pair = COLORS[kind] || COLORS.meadow;
    const corners = tileCorners(x, y);
    ctx.beginPath();
    ctx.moveTo(corners[0].x, corners[0].y);
    for (const corner of corners.slice(1)) ctx.lineTo(corner.x, corner.y);
    ctx.closePath();
    const tileShade = ctx.createLinearGradient(corners[1].x, corners[1].y, corners[3].x, corners[3].y);
    tileShade.addColorStop(0, pair[(x + y) % 2]);
    tileShade.addColorStop(1, pair[(x + y + 1) % 2]);
    ctx.fillStyle = tileShade;
    ctx.fill();
    ctx.strokeStyle = 'rgba(58,96,44,.42)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    drawTileBevel(ctx, corners);
    if (subject && Math.abs(subject.x - x) + Math.abs(subject.y - y) <= subject.range && state.mode === 'sentence') {
      ctx.fillStyle = 'rgba(255,214,64,.28)';
      ctx.fill();
    }
    drawTileDetail(ctx, kind, x, y);
    if (kind === 'forest') drawTree(ctx, p.x + 18, p.y - 4);
    if (kind === 'hill') drawHill(ctx, p.x, p.y);
    if (kind === 'river') drawRipple(ctx, p.x, p.y);
  }
  drawPremiumRim(ctx);
  drawBoardJewels(ctx);
  drawBoardCoordinates(ctx);
  const sorted = state.units.filter((u) => u.alive).slice().sort((a, b) => a.y - b.y || a.x - b.x);
  for (const unit of sorted) drawUnitPlinth(ctx, unit, state);
  for (const unit of sorted) { drawUnit(ctx, unit, state); drawUnitCelShade(ctx, unit); }
  drawFx(ctx, state);
  drawCinematicFinish(ctx);
  drawGroundVignette(ctx);
  ctx.restore();
}
function drawGround(ctx) {
  const earth = ctx.createLinearGradient(0, 0, 0, 640);
  earth.addColorStop(0, '#b7d977');
  earth.addColorStop(0.48, '#9ccb67');
  earth.addColorStop(1, '#79ad4e');
  ctx.fillStyle = earth;
  ctx.fillRect(0, 0, 1024, 640);
  const patches = [
    [84, 92, 150, 34, 'rgba(226,205,139,.34)'],
    [842, 76, 170, 38, 'rgba(126,176,82,.42)'],
    [112, 512, 190, 42, 'rgba(105,158,72,.38)'],
    [850, 528, 180, 44, 'rgba(232,211,146,.30)'],
    [512, 58, 250, 30, 'rgba(255,240,170,.20)'],
    [512, 596, 340, 42, 'rgba(73,122,52,.24)'],
  ];
  for (const [x, y, rx, ry, color] of patches) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.lineCap = 'round';
  for (let row = 0; row < 9; row++) {
    const y = 42 + row * 72;
    const squash = 0.32 + row * 0.035;
    for (let i = 0; i < 34; i++) {
      const seed = Math.sin((row + 3) * 19.7 + i * 7.31);
      const x = 18 + i * 30 + seed * 9;
      const lift = 5 + row * 0.8 + Math.abs(seed) * 4;
      ctx.strokeStyle = i % 5 === 0 ? 'rgba(236,220,151,.55)' : 'rgba(62,119,48,.42)';
      ctx.lineWidth = 1.4 + row * 0.12;
      ctx.beginPath();
      ctx.moveTo(x, y + lift * squash);
      ctx.quadraticCurveTo(x + seed * 4, y - lift * 0.45, x + seed * 7, y - lift);
      ctx.stroke();
    }
  }
  const pebbles = [
    [54, 164, 8], [150, 438, 10], [902, 176, 9], [944, 452, 12],
    [244, 82, 6], [742, 104, 7], [70, 332, 7], [964, 322, 8],
  ];
  for (const [x, y, r] of pebbles) {
    ctx.fillStyle = 'rgba(92,82,62,.34)';
    ctx.beginPath();
    ctx.ellipse(x, y + r * 0.45, r * 1.25, r * 0.48, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#cbbd96';
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.62, -0.18, 0, Math.PI * 2);
    ctx.fill();
  }
  const flowers = [
    [92, 252, '#fff3f6'], [176, 132, '#ffe08a'], [888, 258, '#ffd6e8'],
    [930, 118, '#ffffff'], [118, 470, '#ffe08a'], [902, 486, '#fff3f6'],
  ];
  for (const [x, y, color] of flowers) {
    ctx.fillStyle = color;
    for (let petal = 0; petal < 5; petal++) {
      const angle = petal * Math.PI * 0.4;
      ctx.beginPath();
      ctx.ellipse(x + Math.cos(angle) * 5, y + Math.sin(angle) * 3, 4, 2.6, angle, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#e6a817';
    ctx.beginPath();
    ctx.ellipse(x, y, 3, 2, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}
function drawBoardShadow(ctx) {
  // The sun sits top right, so the board throws a long soft shadow
  // down and to the left across the soil.
  const rim = 26;
  const topY = BOARD.topY - 2;
  const bottomY = BOARD.bottomY + 44;
  for (const [spread, alpha] of [[30, 0.14], [18, 0.18], [8, 0.22]]) {
    ctx.fillStyle = `rgba(34,62,28,${alpha})`;
    ctx.beginPath();
    ctx.moveTo(BOARD.centerX - BOARD.topHalfWidth - rim - spread, topY + spread * 0.4);
    ctx.lineTo(BOARD.centerX + BOARD.topHalfWidth + rim - spread * 0.4, topY + spread * 0.4);
    ctx.lineTo(BOARD.centerX + BOARD.bottomHalfWidth + rim - spread * 0.7, bottomY);
    ctx.lineTo(BOARD.centerX - BOARD.bottomHalfWidth - rim - spread, bottomY);
    ctx.closePath();
    ctx.fill();
  }
}
function drawBoardBase(ctx) {
  const rim = 14;
  const outer = [
    { x: BOARD.centerX - BOARD.topHalfWidth - rim, y: BOARD.topY - rim },
    { x: BOARD.centerX + BOARD.topHalfWidth + rim, y: BOARD.topY - rim },
    { x: BOARD.centerX + BOARD.bottomHalfWidth + rim, y: BOARD.bottomY + rim },
    { x: BOARD.centerX - BOARD.bottomHalfWidth - rim, y: BOARD.bottomY + rim },
  ];
  ctx.fillStyle = 'rgba(47,83,45,.34)';
  ctx.beginPath();
  ctx.moveTo(outer[3].x, outer[3].y + 18);
  ctx.lineTo(outer[2].x, outer[2].y + 18);
  ctx.lineTo(outer[2].x, outer[2].y);
  ctx.lineTo(outer[3].x, outer[3].y);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e9d8a6';
  ctx.strokeStyle = '#b99b5f'; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(outer[0].x, outer[0].y);
  for (const corner of outer.slice(1)) ctx.lineTo(corner.x, corner.y);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(146,110,45,.38)'; ctx.lineWidth = 2;
  for (let row = 0; row <= ROWS; row++) {
    const left = boardPoint(0, row);
    const right = boardPoint(COLS, row);
    ctx.beginPath(); ctx.moveTo(left.x, left.y); ctx.lineTo(right.x, right.y); ctx.stroke();
  }
}
function drawBoardRivets(ctx) {
  const rivetRows = [0, ROWS];
  ctx.fillStyle = '#8a6d3b';
  ctx.strokeStyle = 'rgba(91,52,19,.55)';
  ctx.lineWidth = 1;
  for (const row of rivetRows) {
    for (let column = 0; column <= COLS; column++) {
      const point = boardPoint(column, row);
      const y = row === 0 ? point.y - 7 : point.y + 7;
      ctx.beginPath();
      ctx.arc(point.x, y, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }
}
function drawBoardCoordinates(ctx) {
  // Coordinates engraved on the wooden rim: letters along the top,
  // numbers down the left, pale against the dark wood.
  ctx.font = '900 11.5px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let column = 0; column < COLS; column++) {
    const top = boardPoint(column + 0.5, 0);
    ctx.fillStyle = 'rgba(52,32,14,.75)';
    ctx.fillText(String.fromCharCode(65 + column), top.x, BOARD.topY - 7.5);
    ctx.fillStyle = '#ffe9b8';
    ctx.fillText(String.fromCharCode(65 + column), top.x, BOARD.topY - 9);
  }
  for (let row = 0; row < ROWS; row++) {
    const left = boardPoint(0, row + 0.5);
    const right = boardPoint(COLS, row + 0.5);
    ctx.fillStyle = 'rgba(52,32,14,.75)';
    ctx.fillText(String(row + 1), left.x - 8, left.y + 1.5);
    ctx.fillText(String(row + 1), right.x + 8, right.y + 1.5);
    ctx.fillStyle = '#ffe9b8';
    ctx.fillText(String(row + 1), left.x - 8, left.y);
    ctx.fillText(String(row + 1), right.x + 8, right.y);
  }
  for (let column = 0; column < COLS; column++) {
    const bottom = boardPoint(column + 0.5, ROWS);
    ctx.fillStyle = 'rgba(52,32,14,.75)';
    ctx.fillText(String.fromCharCode(65 + column), bottom.x, BOARD.bottomY + 10.5);
    ctx.fillStyle = '#ffe9b8';
    ctx.fillText(String.fromCharCode(65 + column), bottom.x, BOARD.bottomY + 9);
  }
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
  const scale = unitScale(unit.y) * 1.28;
  if (selected) {
    drawSelectionAura(ctx, p.x, p.y + 14 * scale, scale, unit.team === 'hero' ? 'rgba(255,211,42,.85)' : 'rgba(255,71,87,.8)', Date.now());
  }
  ctx.fillStyle = 'rgba(40,60,30,.32)';
  ctx.beginPath(); ctx.ellipse(p.x, p.y + 18 * scale, 34 * scale, 11 * scale, 0, 0, Math.PI * 2); ctx.fill();
  if (selected) {
    ctx.strokeStyle = unit.team === 'hero' ? '#ffd32a' : '#ff4757';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(p.x, p.y + 16 * scale, 41 * scale, 14 * scale, 0, 0, Math.PI * 2); ctx.stroke();
  }
  const bob = Math.sin(Date.now() / 420 + unit.id) * 2;
  const y = p.y - 30 * scale + bob;
  ctx.save();
  ctx.translate(p.x, y);
  ctx.scale(scale, scale);
  drawClassSilhouette(ctx, unit, 0, 0);
  ctx.font = '900 16.5px system-ui, sans-serif';
  const w = ctx.measureText(unit.word).width + 20;
  ctx.fillStyle = unit.team === 'hero' ? '#fff8e7' : '#2f3542';
  ctx.strokeStyle = '#263238'; ctx.lineWidth = 2;
  const labelX = unit.word === 'Bridge' ? -48 : 0;
  const labelY = unit.y <= 1 ? 68 : -54;
  ctx.beginPath(); ctx.roundRect(labelX - w / 2, labelY - 14, w, 27, 13); ctx.fill(); ctx.stroke();
  ctx.fillStyle = unit.team === 'hero' ? '#2d2418' : '#fff';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(unit.word, labelX, labelY);
  ctx.restore();
  ctx.beginPath(); ctx.roundRect(p.x - 30 * scale, p.y + 26 * scale, 60 * scale, 9, 4);
  ctx.fillStyle = 'rgba(38,50,56,.55)'; ctx.fill();
  ctx.beginPath(); ctx.roundRect(p.x - 28 * scale, p.y + 28 * scale, 56 * scale * Math.max(0, unit.hp / unit.maxHp), 5, 3);
  ctx.fillStyle = unit.team === 'hero' ? '#2ed573' : '#ff6b81'; ctx.fill();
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
function ink(ctx, fill, width = 3) {
  ctx.fillStyle = fill; ctx.strokeStyle = '#263238'; ctx.lineWidth = width;
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
}
function shape(ctx, points, fill) {
  ink(ctx, fill); ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (const point of points.slice(1)) ctx.lineTo(point[0], point[1]);
  ctx.closePath(); ctx.fill(); ctx.stroke();
}
function disc(ctx, x, y, rx, ry, fill) {
  ink(ctx, fill); ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
}
function face(ctx, x, y, dark = false) {
  ctx.fillStyle = dark ? '#fff' : '#263238';
  ctx.beginPath();
  ctx.arc(x - 6, y, 2.6, 0, Math.PI * 2);
  ctx.arc(x + 6, y, 2.6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = dark ? '#fff' : '#263238'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x, y + 5, 6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
}
function drawClassSilhouette(ctx, unit, x, y) {
  const word = unit.word;
  const c = unit.color;
  if (word === 'Bridge') {
    shape(ctx, [[x - 34, y + 42], [x - 34, y + 8], [x - 18, y - 8], [x + 18, y - 8], [x + 34, y + 8], [x + 34, y + 42], [x + 18, y + 42], [x + 18, y + 20], [x, y + 8], [x - 18, y + 20], [x - 18, y + 42]], '#a9744f');
    ctx.strokeStyle = '#6f4428'; ctx.lineWidth = 3;
    for (const dx of [-24, -8, 8, 24]) { ctx.beginPath(); ctx.moveTo(x + dx, y - 2); ctx.lineTo(x + dx, y + 40); ctx.stroke(); }
    ctx.beginPath(); ctx.arc(x, y + 24, 17, Math.PI, 0); ctx.stroke();
    return;
  }
  if (word === 'Dragon') {
    shape(ctx, [[x - 8, y + 2], [x - 46, y - 22], [x - 34, y + 12], [x - 14, y + 18]], '#8e44ad');
    shape(ctx, [[x + 8, y + 2], [x + 46, y - 22], [x + 34, y + 12], [x + 14, y + 18]], '#8e44ad');
    disc(ctx, x, y + 22, 25, 29, c);
    disc(ctx, x + 8, y - 12, 20, 17, c);
    shape(ctx, [[x + 20, y - 18], [x + 42, y - 8], [x + 20, y + 2]], '#ff8c42');
    shape(ctx, [[x - 8, y - 24], [x - 16, y - 42], [x + 2, y - 28]], '#ffeaa7');
    shape(ctx, [[x + 8, y - 26], [x + 8, y - 44], [x + 18, y - 26]], '#ffeaa7');
    face(ctx, x + 8, y - 14);
    ctx.fillStyle = '#ff6b35';
    ctx.beginPath(); ctx.moveTo(x + 40, y - 8); ctx.lineTo(x + 58, y - 2); ctx.lineTo(x + 40, y + 4); ctx.closePath(); ctx.fill();
    return;
  }
  if (word === 'Fire') {
    shape(ctx, [[x, y - 44], [x + 14, y - 18], [x + 28, y - 24], [x + 22, y + 18], [x + 8, y + 44], [x - 16, y + 42], [x - 28, y + 12], [x - 16, y - 14], [x - 24, y - 30]], '#ff6b35');
    shape(ctx, [[x, y - 20], [x + 14, y + 8], [x + 6, y + 38], [x - 12, y + 34], [x - 14, y + 2]], '#ffd32a');
    face(ctx, x, y + 8);
    return;
  }
  if (word === 'Wall' || word === 'Gate') {
    shape(ctx, [[x - 32, y + 44], [x - 32, y - 18], [x - 20, y - 18], [x - 20, y - 32], [x - 7, y - 32], [x - 7, y - 18], [x + 7, y - 18], [x + 7, y - 32], [x + 20, y - 32], [x + 20, y - 18], [x + 32, y - 18], [x + 32, y + 44]], '#b8c4ce');
    ctx.strokeStyle = '#71808c'; ctx.lineWidth = 2;
    for (const yy of [-2, 14, 30]) { ctx.beginPath(); ctx.moveTo(x - 30, y + yy); ctx.lineTo(x + 30, y + yy); ctx.stroke(); }
    face(ctx, x, y + 4);
    return;
  }
  if (word === 'River') {
    shape(ctx, [[x - 16, y - 34], [x + 18, y - 28], [x + 8, y - 4], [x + 28, y + 16], [x + 12, y + 44], [x - 24, y + 40], [x - 10, y + 14], [x - 30, y - 6]], '#35a7e8');
    ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 4;
    for (const yy of [-14, 8, 28]) {
      ctx.beginPath(); ctx.moveTo(x - 18, y + yy);
      ctx.quadraticCurveTo(x, y + yy - 9, x + 18, y + yy); ctx.stroke();
    }
    face(ctx, x, y - 18);
    return;
  }
  if (word === 'Crown' || unit.kind === 'royal') {
    disc(ctx, x, y + 24, 24, 27, c);
    shape(ctx, [[x - 24, y - 8], [x - 20, y - 38], [x - 6, y - 18], [x, y - 44], [x + 8, y - 18], [x + 22, y - 38], [x + 25, y - 8]], '#ffd32a');
    disc(ctx, x, y - 20, 6, 6, '#eb3b5a');
    disc(ctx, x, y - 2, 16, 15, '#ffe0bd');
    face(ctx, x, y - 4);
    return;
  }
  disc(ctx, x, y + 22, 24, 28, c);
  ctx.fillStyle = 'rgba(255,255,255,.34)';
  ctx.beginPath(); ctx.ellipse(x - 9, y + 12, 10, 18, -0.4, 0, Math.PI * 2); ctx.fill();
  disc(ctx, x, y - 12, 17, 17, word === 'Shadow' ? '#2f3542' : '#ffe0bd');
  face(ctx, x, y - 13, word === 'Shadow');
  if (word === 'Knight') {
    shape(ctx, [[x - 17, y - 18], [x - 12, y - 38], [x + 13, y - 38], [x + 17, y - 18], [x + 8, y - 8], [x - 8, y - 8]], '#dfe6e9');
    shape(ctx, [[x - 2, y - 38], [x + 18, y - 50], [x + 12, y - 34]], '#eb3b5a');
    shape(ctx, [[x - 30, y + 8], [x - 12, y + 2], [x - 12, y + 34], [x - 21, y + 46], [x - 30, y + 34]], '#3867d6');
    ctx.strokeStyle = '#dfe6e9'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(x + 20, y + 34); ctx.lineTo(x + 38, y - 8); ctx.stroke();
  } else if (word === 'Archer') {
    shape(ctx, [[x - 18, y - 16], [x, y - 42], [x + 18, y - 16], [x + 10, y - 8], [x - 10, y - 8]], '#20bf6b');
    ctx.strokeStyle = '#7a4a21'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(x + 24, y + 12, 25, -1.25, 1.25); ctx.stroke();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x + 31, y - 11); ctx.lineTo(x + 31, y + 35); ctx.stroke();
  } else if (word === 'Teacher') {
    shape(ctx, [[x - 28, y + 16], [x, y + 8], [x + 28, y + 16], [x + 28, y + 40], [x, y + 32], [x - 28, y + 40]], '#fff8e7');
    ctx.strokeStyle = '#3867d6'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, y + 9); ctx.lineTo(x, y + 33); ctx.stroke();
    ctx.strokeStyle = '#263238'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x - 7, y - 13, 7, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + 7, y - 13, 7, 0, Math.PI * 2); ctx.stroke();
  } else if (word === 'Lantern') {
    const glow = ctx.createRadialGradient(x, y + 12, 4, x, y + 12, 48);
    glow.addColorStop(0, 'rgba(255,224,120,.9)');
    glow.addColorStop(1, 'rgba(255,224,120,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(x, y + 12, 48, 0, Math.PI * 2); ctx.fill();
    shape(ctx, [[x - 16, y - 2], [x + 16, y - 2], [x + 20, y + 36], [x - 20, y + 36]], '#ffd32a');
    ctx.strokeStyle = '#7a4a21'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(x, y - 8, 12, Math.PI, 0); ctx.stroke();
  } else if (word === 'Shadow') {
    shape(ctx, [[x - 20, y - 14], [x, y - 44], [x + 20, y - 14], [x + 12, y - 4], [x - 12, y - 4]], '#2f3542');
  } else {
    drawHat(ctx, unit, x, y - 27);
  }
}
