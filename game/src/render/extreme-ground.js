// Extreme ground dressing: the camera looks down at a tilted field, so
// every mark obeys perspective — small and pale near the horizon, large
// and saturated in the foreground. One sun, top right, everywhere.
function hash(n) {
  const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
}
export function drawSoilBands(ctx) {
  // Contour bands of worn earth sweeping under the board.
  const bands = [
    [512, 118, 560, 44, 'rgba(214,190,120,.20)'],
    [430, 300, 620, 66, 'rgba(96,150,66,.18)'],
    [580, 470, 680, 80, 'rgba(214,190,120,.16)'],
    [512, 612, 720, 54, 'rgba(58,102,42,.22)'],
  ];
  for (const [x, y, rx, ry, color] of bands) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, -0.04, 0, Math.PI * 2);
    ctx.fill();
  }
  // A dirt path curving in from the lower left toward the board.
  ctx.strokeStyle = 'rgba(222,200,140,.5)';
  ctx.lineCap = 'round';
  for (const [width, alpha] of [[46, 0.35], [30, 0.4], [16, 0.45]]) {
    ctx.globalAlpha = alpha;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(-30, 660);
    ctx.quadraticCurveTo(180, 560, 300, 512);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}
export function drawGrassField(ctx) {
  ctx.lineCap = 'round';
  for (let i = 0; i < 420; i++) {
    const depth = hash(i * 3 + 1);
    const y = 26 + depth * 600;
    const x = hash(i * 7 + 2) * 1024;
    const lift = 4 + depth * 13;
    const lean = (hash(i * 11 + 3) - 0.5) * 7;
    ctx.strokeStyle = i % 6 === 0 ? 'rgba(240,226,160,.6)' : 'rgba(54,112,44,.5)';
    ctx.lineWidth = 1.2 + depth * 1.6;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + lean * 0.4, y - lift * 0.6, x + lean, y - lift);
    ctx.stroke();
    if (i % 3 === 0) {
      ctx.beginPath();
      ctx.moveTo(x + 3, y);
      ctx.quadraticCurveTo(x + 3 - lean * 0.3, y - lift * 0.5, x + 3 - lean, y - lift * 0.8);
      ctx.stroke();
    }
  }
}
export function drawStonesAndBlooms(ctx) {
  for (let i = 0; i < 46; i++) {
    const depth = hash(i * 13 + 5);
    const x = 20 + hash(i * 17 + 6) * 984;
    const y = 40 + depth * 580;
    const r = 2.5 + depth * 7;
    ctx.fillStyle = 'rgba(70,84,52,.35)';
    ctx.beginPath();
    ctx.ellipse(x - r * 0.5, y + r * 0.5, r * 1.2, r * 0.45, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = i % 4 === 0 ? '#d8c9a3' : '#bfb08c';
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.66, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,248,220,.75)';
    ctx.beginPath();
    ctx.ellipse(x + r * 0.3, y - r * 0.3, r * 0.45, r * 0.24, -0.2, 0, Math.PI * 2);
    ctx.fill();
  }
  const petalColors = ['#fff3f6', '#ffe08a', '#ffd6e8', '#ffffff'];
  for (let i = 0; i < 34; i++) {
    const depth = hash(i * 19 + 8);
    const x = 24 + hash(i * 23 + 9) * 976;
    const y = 60 + depth * 550;
    const r = 2 + depth * 3.4;
    ctx.fillStyle = petalColors[i % petalColors.length];
    for (let petal = 0; petal < 5; petal++) {
      const angle = petal * Math.PI * 0.4 + i;
      ctx.beginPath();
      ctx.ellipse(x + Math.cos(angle) * r, y + Math.sin(angle) * r * 0.62, r * 0.82, r * 0.52, angle, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#e6a817';
    ctx.beginPath();
    ctx.ellipse(x, y, r * 0.5, r * 0.36, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}
export function drawSunRays(ctx) {
  // Faint warm wedges from the top-right sun; atmosphere, not decoration.
  ctx.save();
  ctx.globalCompositeOperation = 'overlay';
  for (let i = 0; i < 5; i++) {
    const spread = 0.16 + i * 0.2;
    const gradient = ctx.createLinearGradient(1024, 0, 240, 640);
    gradient.addColorStop(0, 'rgba(255,226,150,.20)');
    gradient.addColorStop(1, 'rgba(255,226,150,0)');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(1024, -40);
    ctx.lineTo(1024 - Math.sin(spread) * 900, Math.cos(spread) * 700);
    ctx.lineTo(1024 - Math.sin(spread + 0.07) * 900, Math.cos(spread + 0.07) * 700);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}
export function drawTileBevel(ctx, corners) {
  // Light on the top edge, shade on the bottom: each tile reads carved.
  ctx.strokeStyle = 'rgba(255,252,230,.75)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(corners[3].x, corners[3].y);
  ctx.lineTo(corners[0].x, corners[0].y);
  ctx.lineTo(corners[1].x, corners[1].y);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(46,84,38,.4)';
  ctx.beginPath();
  ctx.moveTo(corners[1].x, corners[1].y);
  ctx.lineTo(corners[2].x, corners[2].y);
  ctx.lineTo(corners[3].x, corners[3].y);
  ctx.stroke();
}
export function drawSelectionAura(ctx, x, y, scale, color, now) {
  const pulse = 1 + Math.sin(now / 300) * 0.06;
  const glow = ctx.createRadialGradient(x, y, 6, x, y, 62 * scale * pulse);
  glow.addColorStop(0, color);
  glow.addColorStop(1, 'rgba(255,211,42,0)');
  ctx.save();
  ctx.globalAlpha = 0.5;
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.ellipse(x, y, 62 * scale * pulse, 30 * scale * pulse, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// --- Big ground pass: mown perspective stripes, twin dirt paths, -------
// foreground tufts and a soft vignette. The field stays open soil; the
// board is the only building on it.
export function drawMowStripes(ctx) {
  ctx.save();
  for (let band = 0; band < 7; band++) {
    const topY = band * 96 - 30;
    const sway = band % 2 === 0 ? 46 : -46;
    ctx.fillStyle = band % 2 === 0 ? 'rgba(255,244,190,.10)' : 'rgba(52,102,40,.10)';
    ctx.beginPath();
    ctx.moveTo(-40, topY);
    ctx.quadraticCurveTo(512 + sway, topY + 34, 1064, topY + 6);
    ctx.lineTo(1064, topY + 58);
    ctx.quadraticCurveTo(512 - sway, topY + 88, -40, topY + 52);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}
export function drawDirtPaths(ctx) {
  const paths = [
    [[-30, 668], [150, 574], [268, 520]],
    [[1054, 668], [874, 574], [756, 520]],
    [[512, 668], [500, 596], [505, 534]],
  ];
  ctx.save();
  ctx.lineCap = 'round';
  for (const [[x0, y0], [x1, y1], [x2, y2]] of paths) {
    for (const [width, style] of [[54, 'rgba(216,192,132,.30)'], [36, 'rgba(228,206,150,.38)'], [18, 'rgba(240,222,172,.42)']]) {
      ctx.strokeStyle = style;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(x1, y1, x2, y2);
      ctx.stroke();
    }
    for (let step = 0; step < 9; step++) {
      const t = step / 8;
      const px = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * x1 + t * t * x2;
      const py = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * y1 + t * t * y2;
      const r = 3 + t * 5;
      ctx.fillStyle = 'rgba(150,122,76,.35)';
      ctx.beginPath();
      ctx.ellipse(px + (step % 2 ? r : -r), py, r, r * 0.45, 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}
export function drawForegroundTufts(ctx) {
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < 130; i++) {
    const depth = Math.pow(hash(i * 29 + 4), 1.6);
    const y = 330 + depth * 300;
    const x = hash(i * 31 + 7) * 1024;
    const lift = 10 + depth * 26;
    const spread = 4 + depth * 9;
    for (let blade = -2; blade <= 2; blade++) {
      ctx.strokeStyle = blade === 0 ? 'rgba(244,230,168,.65)' : 'rgba(48,104,40,.55)';
      ctx.lineWidth = 1.6 + depth * 2.2;
      ctx.beginPath();
      ctx.moveTo(x + blade * spread * 0.5, y);
      ctx.quadraticCurveTo(
        x + blade * spread * 0.8, y - lift * 0.62,
        x + blade * spread * 1.25, y - lift,
      );
      ctx.stroke();
    }
    if (i % 9 === 0) {
      ctx.fillStyle = 'rgba(70,84,52,.32)';
      ctx.beginPath();
      ctx.ellipse(x - 7, y + 3, 13 + depth * 12, 4 + depth * 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#c9b98f';
      ctx.beginPath();
      ctx.ellipse(x, y, 9 + depth * 10, 6 + depth * 6, -0.18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,248,220,.8)';
      ctx.beginPath();
      ctx.ellipse(x + 3, y - 3, 4 + depth * 4, 2 + depth * 2, -0.18, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}
export function drawGroundVignette(ctx) {
  const shade = ctx.createRadialGradient(512, 300, 330, 512, 330, 780);
  shade.addColorStop(0, 'rgba(30,58,26,0)');
  shade.addColorStop(0.78, 'rgba(30,58,26,.05)');
  shade.addColorStop(1, 'rgba(24,48,22,.30)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, 1024, 640);
  const sun = ctx.createRadialGradient(986, 18, 8, 986, 18, 300);
  sun.addColorStop(0, 'rgba(255,240,180,.55)');
  sun.addColorStop(0.35, 'rgba(255,230,160,.18)');
  sun.addColorStop(1, 'rgba(255,230,160,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(660, 0, 364, 330);
}
