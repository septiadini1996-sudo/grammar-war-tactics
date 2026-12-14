export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
export function panel(ctx, x, y, w, h, fill = '#fff8e7') {
  ctx.save();
  ctx.shadowColor = 'rgba(80,55,20,.25)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 4;
  roundRect(ctx, x, y, w, h, 16);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = '#d9c49a';
  ctx.lineWidth = 2;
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
  roundRect(ctx, x, y, w, h, 12);
  ctx.fillStyle = active ? color : '#fffdf6';
  ctx.fill();
  ctx.strokeStyle = active ? color : '#cdbb96';
  ctx.lineWidth = 2;
  ctx.stroke();
  text(ctx, label, x + w / 2, y + h / 2 + 1, Math.min(17, w / Math.max(4, label.length) * 1.7), active ? '#fff' : '#3a2d1d', 'center', 800);
}
