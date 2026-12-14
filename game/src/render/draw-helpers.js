// Shared ink-and-paper drawing primitives for every Grammar War screen.
// Panels read as warm parchment cards lifted off the ground; buttons are
// chunky, bevelled, and large enough to read at thumbnail size.
export function roundRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}
export function panel(ctx, x, y, w, h, fill = '#fff8e7') {
  ctx.save();
  ctx.shadowColor = 'rgba(43,66,30,.38)';
  ctx.shadowBlur = 14;
  ctx.shadowOffsetY = 6;
  roundRect(ctx, x, y, w, h, 18);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.shadowColor = 'transparent';
  const sheen = ctx.createLinearGradient(0, y, 0, y + h);
  sheen.addColorStop(0, 'rgba(255,255,255,.55)');
  sheen.addColorStop(0.35, 'rgba(255,255,255,0)');
  sheen.addColorStop(1, 'rgba(122,84,35,.10)');
  roundRect(ctx, x, y, w, h, 18);
  ctx.fillStyle = sheen;
  ctx.fill();
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  roundRect(ctx, x + 4, y + 4, w - 8, h - 8, 14);
  ctx.strokeStyle = 'rgba(201,168,106,.45)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();
}
export function text(ctx, value, x, y, size, color = '#2d2418', align = 'left', weight = 700) {
  ctx.font = `${weight} ${size}px system-ui, sans-serif`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
}
export function button(ctx, x, y, w, h, label, active = false, color = '#3867d6') {
  ctx.save();
  ctx.shadowColor = 'rgba(43,66,30,.30)';
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 3;
  roundRect(ctx, x, y, w, h, Math.min(14, h / 2));
  ctx.fillStyle = active ? color : '#fffdf6';
  ctx.fill();
  ctx.shadowColor = 'transparent';
  // Cel bevel: light catches the top edge, shade pools at the bottom.
  roundRect(ctx, x + 2, y + 2, w - 4, h * 0.46, Math.min(12, h / 2));
  ctx.fillStyle = active ? 'rgba(255,255,255,.28)' : 'rgba(255,255,255,.85)';
  ctx.fill();
  roundRect(ctx, x + 2, y + h * 0.62, w - 4, h * 0.34, Math.min(12, h / 2));
  ctx.fillStyle = active ? 'rgba(0,0,0,.16)' : 'rgba(160,120,60,.14)';
  ctx.fill();
  roundRect(ctx, x, y, w, h, Math.min(14, h / 2));
  ctx.strokeStyle = active ? 'rgba(38,50,56,.55)' : '#b89a68';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  const fitted = Math.min(19, (w - 10) / Math.max(4, label.length) * 1.85, h * 0.52);
  text(ctx, label, x + w / 2, y + h / 2 + 1, fitted, active ? '#ffffff' : '#3a2d1d', 'center', 900);
  ctx.restore();
}
