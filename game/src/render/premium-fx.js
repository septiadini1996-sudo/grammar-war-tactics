import { BOARD, boardPoint, iso, unitScale } from '../engine/board-geometry.js';
import { pruneFx } from '../engine/fx-events.js';

// One sun, top right. Every highlight, shadow and rim in this file obeys it.
export function drawSunlight(ctx) {
  const glow = ctx.createRadialGradient(920, 30, 40, 920, 30, 760);
  glow.addColorStop(0, 'rgba(255,236,170,.42)');
  glow.addColorStop(0.45, 'rgba(255,226,150,.14)');
  glow.addColorStop(1, 'rgba(255,226,150,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1024, 640);
  const shade = ctx.createLinearGradient(0, 430, 0, 640);
  shade.addColorStop(0, 'rgba(38,74,34,0)');
  shade.addColorStop(1, 'rgba(38,74,34,.20)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 430, 1024, 210);
}
export function drawPremiumRim(ctx) {
  // Thick wooden rim: sunlit top edge, shaded lower edge, plank seams,
  // a double gold inlay and brass corner studs. One sun, top right.
  const rim = 17;
  const corners = [
    boardPoint(0, 0), boardPoint(8, 0), boardPoint(8, 6), boardPoint(0, 6),
  ];
  const outer = [
    { x: corners[0].x - rim, y: corners[0].y - rim },
    { x: corners[1].x + rim, y: corners[1].y - rim },
    { x: corners[2].x + rim, y: corners[2].y + rim },
    { x: corners[3].x - rim, y: corners[3].y + rim },
  ];
  const trace = (points) => {
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (const point of points.slice(1)) ctx.lineTo(point.x, point.y);
    ctx.closePath();
  };
  // Board thickness: a dark wooden face dropping to the soil.
  ctx.fillStyle = '#4e2f16';
  ctx.beginPath();
  ctx.moveTo(outer[3].x, outer[3].y);
  ctx.lineTo(outer[2].x, outer[2].y);
  ctx.lineTo(outer[2].x - 6, outer[2].y + 20);
  ctx.lineTo(outer[3].x - 6, outer[3].y + 20);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,214,140,.28)';
  ctx.fillRect(outer[3].x - 6, outer[3].y + 17, outer[2].x - outer[3].x, 3);
  const wood = ctx.createLinearGradient(outer[1].x, outer[1].y, outer[3].x, outer[3].y);
  wood.addColorStop(0, '#c08a52');
  wood.addColorStop(0.38, '#9a683c');
  wood.addColorStop(0.72, '#7c4f2a');
  wood.addColorStop(1, '#5f3a1e');
  trace(outer);
  ctx.strokeStyle = wood;
  ctx.lineWidth = 17;
  ctx.lineJoin = 'round';
  ctx.stroke();
  trace(outer);
  ctx.strokeStyle = 'rgba(46,28,12,.65)';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  // Wood grain running along every rim side.
  ctx.lineWidth = 1.4;
  for (let grain = 0; grain < 26; grain++) {
    const t = grain / 25;
    const topX = outer[0].x + (outer[1].x - outer[0].x) * t;
    const bottomX = outer[3].x + (outer[2].x - outer[3].x) * t;
    ctx.strokeStyle = grain % 2 ? 'rgba(62,38,16,.34)' : 'rgba(255,220,160,.30)';
    ctx.beginPath();
    ctx.moveTo(topX, outer[0].y - 5 + (grain % 3) * 4);
    ctx.lineTo(topX + 12, outer[0].y - 5 + (grain % 3) * 4);
    ctx.moveTo(bottomX, outer[3].y - 4 + (grain % 3) * 4);
    ctx.lineTo(bottomX + 14, outer[3].y - 4 + (grain % 3) * 4);
    ctx.stroke();
  }
  // Plank seams where the rim boards join.
  ctx.strokeStyle = 'rgba(52,32,14,.55)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 8; i++) {
    const top = boardPoint(i, 0);
    const bottom = boardPoint(i, 6);
    ctx.beginPath();
    ctx.moveTo(top.x, top.y - rim + 1);
    ctx.lineTo(top.x, top.y - 1);
    ctx.moveTo(bottom.x, bottom.y + 1);
    ctx.lineTo(bottom.x, bottom.y + rim - 1);
    ctx.stroke();
  }
  for (let row = 1; row < 6; row++) {
    const left = boardPoint(0, row);
    const right = boardPoint(8, row);
    ctx.beginPath();
    ctx.moveTo(left.x - rim + 1, left.y);
    ctx.lineTo(left.x - 1, left.y);
    ctx.moveTo(right.x + 1, right.y);
    ctx.lineTo(right.x + rim - 1, right.y);
    ctx.stroke();
  }
  // Double gold inlay just inside the playing field.
  trace(corners);
  ctx.strokeStyle = 'rgba(255,214,120,.95)';
  ctx.lineWidth = 3;
  ctx.stroke();
  const inset = corners.map((corner, i) => ({
    x: corner.x + (i === 0 || i === 3 ? 5 : -5),
    y: corner.y + (i < 2 ? 5 : -5),
  }));
  trace(inset);
  ctx.strokeStyle = 'rgba(255,240,190,.55)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  for (const corner of outer) {
    const stud = ctx.createRadialGradient(corner.x - 3, corner.y - 3, 1, corner.x, corner.y, 10);
    stud.addColorStop(0, '#ffe9a8');
    stud.addColorStop(0.55, '#c9973f');
    stud.addColorStop(1, '#6f4a16');
    ctx.fillStyle = stud;
    ctx.beginPath(); ctx.arc(corner.x, corner.y, 9, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(52,32,14,.7)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,252,230,.9)';
    ctx.beginPath(); ctx.arc(corner.x - 3, corner.y - 3, 2.6, 0, Math.PI * 2); ctx.fill();
  }
}
function seeded(x, y, salt) {
  const value = Math.sin(x * 127.1 + y * 311.7 + salt * 74.7) * 43758.5453;
  return value - Math.floor(value);
}
export function drawTileDetail(ctx, kind, x, y) {
  const p = iso(x, y);
  const scale = unitScale(y);
  ctx.save();
  ctx.lineCap = 'round';
  if (kind === 'river') {
    ctx.strokeStyle = 'rgba(255,255,255,.75)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      const yy = p.y - 10 + i * 11;
      const drift = Math.sin(Date.now() / 700 + x + i) * 4;
      ctx.beginPath();
      ctx.moveTo(p.x - 24 * scale + drift, yy);
      ctx.quadraticCurveTo(p.x + drift, yy - 5, p.x + 24 * scale + drift, yy);
      ctx.stroke();
    }
  } else if (kind === 'forest') {
    ctx.fillStyle = 'rgba(28,84,44,.30)';
    ctx.beginPath();
    ctx.ellipse(p.x - 8, p.y + 12, 34 * scale, 10 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 5; i++) {
      const gx = p.x - 28 + seeded(x, y, i) * 56;
      const gy = p.y + 8 + seeded(y, x, i) * 12;
      ctx.strokeStyle = 'rgba(34,105,52,.65)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + 3, gy - 8); ctx.stroke();
    }
  } else if (kind === 'hill') {
    ctx.strokeStyle = 'rgba(146,110,45,.55)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.ellipse(p.x, p.y + 8, (14 + i * 11) * scale, (4 + i * 3) * scale, 0, Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(255,240,190,.55)';
    ctx.beginPath(); ctx.ellipse(p.x + 12, p.y - 8, 16 * scale, 5 * scale, -0.3, 0, Math.PI * 2); ctx.fill();
  } else if (kind === 'gate') {
    ctx.fillStyle = 'rgba(120,82,48,.35)';
    for (let i = 0; i < 4; i++) {
      const sx = p.x - 27 + i * 18;
      ctx.beginPath(); ctx.ellipse(sx, p.y + 12, 8, 4, 0, 0, Math.PI * 2); ctx.fill();
    }
  } else {
    for (let i = 0; i < 6; i++) {
      const gx = p.x - 34 + seeded(x, y, i + 9) * 68;
      const gy = p.y - 8 + seeded(y, x, i + 4) * 24;
      ctx.strokeStyle = i % 3 === 0 ? 'rgba(255,240,170,.55)' : 'rgba(58,125,52,.5)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.quadraticCurveTo(gx + 2, gy - 6, gx + 5, gy - 9 * scale);
      ctx.stroke();
    }
    if (seeded(x, y, 31) > 0.72) {
      ctx.fillStyle = '#fff3f6';
      ctx.beginPath(); ctx.arc(p.x + 24, p.y + 8, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e6a817';
      ctx.beginPath(); ctx.arc(p.x + 24, p.y + 8, 1.4, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
}
export function drawUnitPlinth(ctx, unit, state) {
  const p = iso(unit.x, unit.y);
  const scale = unitScale(unit.y) * 1.28;
  const selected = unit.id === state.subjectId || unit.id === state.objectId;
  ctx.fillStyle = 'rgba(35,58,28,.34)';
  ctx.beginPath();
  ctx.ellipse(p.x - 10 * scale, p.y + 23 * scale, 40 * scale, 12 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = unit.team === 'hero' ? '#7a4a21' : '#3a3f4a';
  ctx.beginPath();
  ctx.ellipse(p.x, p.y + 20 * scale, 36 * scale, 11 * scale, 0, 0, Math.PI);
  ctx.lineTo(p.x - 36 * scale, p.y + 13 * scale);
  ctx.ellipse(p.x, p.y + 13 * scale, 36 * scale, 11 * scale, 0, Math.PI, 0, true);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = unit.team === 'hero' ? '#c98d54' : '#565d6d';
  ctx.beginPath();
  ctx.ellipse(p.x, p.y + 13 * scale, 36 * scale, 11 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = selected ? (unit.team === 'hero' ? '#ffd32a' : '#ff4757') : 'rgba(38,50,56,.55)';
  ctx.lineWidth = selected ? 4 : 2;
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,240,200,.5)';
  ctx.beginPath();
  ctx.ellipse(p.x + 12 * scale, p.y + 10 * scale, 18 * scale, 4.5 * scale, -0.12, 0, Math.PI * 2);
  ctx.fill();
  if (unit.shield > 0) {
    ctx.strokeStyle = 'rgba(84,160,255,.9)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(p.x, p.y - 18 * scale, 42 * scale, 52 * scale, 0, Math.PI * 1.05, Math.PI * 1.95);
    ctx.stroke();
    ctx.fillStyle = '#3867d6';
    ctx.font = '900 13px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`SHIELD ${unit.shield}`, p.x + 42 * scale, p.y - 34 * scale);
  }
}
export function drawUnitCelShade(ctx, unit) {
  const p = iso(unit.x, unit.y);
  const scale = unitScale(unit.y) * 1.28;
  const bob = Math.sin(Date.now() / 420 + unit.id) * 2;
  const y = p.y - 30 * scale + bob;
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(p.x, y + 14 * scale, 30 * scale, 46 * scale, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = 'rgba(24,34,64,.20)';
  ctx.fillRect(p.x - 34 * scale, y - 56 * scale, 30 * scale, 116 * scale);
  ctx.fillStyle = 'rgba(255,244,200,.30)';
  ctx.beginPath();
  ctx.ellipse(p.x + 17 * scale, y - 8 * scale, 9 * scale, 38 * scale, -0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
function tilePoint(tileX, tileY) {
  const p = iso(Math.max(0, Math.min(7, tileX)), Math.max(0, Math.min(5, tileY)));
  return p;
}
export function drawFx(ctx, state) {
  const fx = pruneFx(state);
  const now = Date.now();
  for (const beam of fx.beams) {
    const t = (now - beam.born) / beam.life;
    const from = tilePoint(beam.fromX, beam.fromY);
    const to = tilePoint(beam.toX, beam.toY);
    const lift = 86;
    const midX = (from.x + to.x) / 2;
    const midY = Math.min(from.y, to.y) - lift;
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - t * 0.75);
    ctx.strokeStyle = beam.color;
    ctx.shadowColor = beam.color;
    ctx.shadowBlur = 14;
    ctx.lineWidth = 6.5;
    ctx.lineCap = 'round';
    ctx.setLineDash([12, 9]);
    ctx.lineDashOffset = -now / 18;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y - 52);
    ctx.quadraticCurveTo(midX, midY, to.x, to.y - 52);
    ctx.stroke();
    ctx.setLineDash([]);
    const u = Math.min(1, t * 1.35);
    const px = (1 - u) * (1 - u) * from.x + 2 * (1 - u) * u * midX + u * u * to.x;
    const py = (1 - u) * (1 - u) * (from.y - 52) + 2 * (1 - u) * u * midY + u * u * (to.y - 52);
    ctx.fillStyle = '#fff8e7';
    ctx.strokeStyle = beam.color;
    ctx.lineWidth = 2.5;
    ctx.font = '900 15px system-ui, sans-serif';
    const w = ctx.measureText(beam.word).width + 18;
    ctx.beginPath(); ctx.roundRect(px - w / 2, py - 14, w, 27, 13); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#2d2418';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(beam.word, px, py + 1);
    ctx.restore();
  }
  for (const particle of fx.particles) {
    const t = (now - particle.born) / particle.life;
    const base = tilePoint(particle.tileX, particle.tileY);
    const x = base.x + particle.vx * t * 92;
    const y = base.y - 34 + particle.vy * t * 92 + t * t * 58;
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - t);
    ctx.fillStyle = particle.color;
    ctx.beginPath(); ctx.arc(x, y, particle.size * (1 - t * 0.45), 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  for (const floater of fx.floaters) {
    const t = (now - floater.born) / floater.life;
    const base = tilePoint(floater.tileX, floater.tileY);
    ctx.save();
    ctx.globalAlpha = t < 0.72 ? 1 : Math.max(0, 1 - (t - 0.72) / 0.28);
    ctx.font = '900 24px system-ui, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineWidth = 5; ctx.strokeStyle = '#fff8e7';
    const y = base.y - 92 - t * 42;
    ctx.strokeText(floater.label, base.x, y);
    ctx.fillStyle = floater.color;
    ctx.fillText(floater.label, base.x, y);
    ctx.restore();
  }
}
export function drawVictoryBanner(ctx, state) {
  if (!state.winner) return;
  ctx.save();
  ctx.fillStyle = state.winner === 'hero' ? 'rgba(32,191,107,.92)' : 'rgba(192,57,43,.92)';
  ctx.beginPath(); ctx.roundRect(282, 196, 460, 76, 20); ctx.fill();
  ctx.strokeStyle = '#fff8e7'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.font = '900 34px system-ui, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(state.winner === 'hero' ? '★ MAP WON ★' : 'MAP LOST', 512, 226);
  ctx.font = '800 16px system-ui, sans-serif';
  ctx.fillText(state.winner === 'hero' ? 'Clear English wins the field.' : 'Read the order. Try the next map.', 512, 254);
  ctx.restore();
}
