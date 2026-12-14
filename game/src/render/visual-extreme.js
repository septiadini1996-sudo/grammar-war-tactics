// Visual-extreme finish for Grammar War. This module touches only the
// world around the figures: golden-hour light, soil richness, the wooden
// board rim, panel jewellery and a cinematic frame finish. Units,
// mechanics, catalogue and numbers are never drawn or changed here.
// Everything is deterministic, so every screenshot of the same state
// renders identically and the seeded game underneath stays untouched.

export const VISUAL_EXTREME = {
  figuresTouched: false,
  oneSun: 'upper-right',
  coverStaysSlim: true,
};

// Small deterministic scatter: the same seed always lands in the same
// place, so grass flecks and dust motes never flicker between frames.
function scatter(seed) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

function ellipse(ctx, x, y, rx, ry, fill) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

// Golden hour from one sun in the upper right: a warm bloom where the
// light enters, long soft bands raking down-left across the soil, and
// a cool counter-shade pooling in the opposite corner so the board
// sits inside real air instead of on a flat green card.
export function drawGoldenAtmosphere(ctx) {
  ctx.save();
  const bloom = ctx.createRadialGradient(1024, -40, 40, 1024, -40, 720);
  bloom.addColorStop(0, 'rgba(255,214,110,.55)');
  bloom.addColorStop(0.35, 'rgba(255,190,84,.22)');
  bloom.addColorStop(1, 'rgba(255,190,84,0)');
  ctx.fillStyle = bloom;
  ctx.fillRect(0, 0, 1024, 640);
  const shade = ctx.createRadialGradient(-60, 680, 60, -60, 680, 640);
  shade.addColorStop(0, 'rgba(24,64,38,.34)');
  shade.addColorStop(1, 'rgba(24,64,38,0)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, 1024, 640);
  ctx.globalCompositeOperation = 'lighter';
  for (let band = 0; band < 5; band++) {
    const top = 690 + band * 118;
    const bandGrad = ctx.createLinearGradient(top, 0, top - 430, 640);
    bandGrad.addColorStop(0, 'rgba(255,226,150,.10)');
    bandGrad.addColorStop(0.5, 'rgba(255,226,150,.028)');
    bandGrad.addColorStop(1, 'rgba(255,226,150,0)');
    ctx.fillStyle = bandGrad;
    ctx.beginPath();
    ctx.moveTo(top, -20);
    ctx.lineTo(top + 64, -20);
    ctx.lineTo(top - 366, 660);
    ctx.lineTo(top - 430, 660);
    ctx.closePath();
    ctx.fill();
  }
  ctx.globalCompositeOperation = 'source-over';
  for (let mote = 0; mote < 46; mote++) {
    const x = scatter(mote + 3) * 1024;
    const y = scatter(mote + 91) * 520;
    const nearSun = x / 1024;
    const radius = 0.8 + scatter(mote + 47) * 1.9;
    ellipse(ctx, x, y, radius, radius, `rgba(255,236,170,${0.10 + nearSun * 0.30})`);
  }
  ctx.restore();
}

// Soil richness under and around the board: mown contour arcs that
// bend with the tilted camera, clover-dark patches, warm dry flecks
// and tiny pale stones. Density grows toward the foreground, which is
// what sells the ground plane without adding a single new object.
export function drawGroundRichness(ctx) {
  ctx.save();
  for (let ring = 0; ring < 7; ring++) {
    const y = 150 + ring * 62;
    ctx.beginPath();
    ctx.moveTo(-30, y + 26);
    ctx.bezierCurveTo(300, y - 34, 720, y - 34, 1054, y + 26);
    ctx.strokeStyle = ring % 2 ? 'rgba(255,246,190,.10)' : 'rgba(35,84,40,.13)';
    ctx.lineWidth = 13 + ring * 2.4;
    ctx.stroke();
  }
  for (let patch = 0; patch < 26; patch++) {
    const x = scatter(patch + 211) * 1024;
    const y = 120 + scatter(patch + 307) * 500;
    const scale = 0.45 + (y / 640) * 1.15;
    ellipse(ctx, x, y, 34 * scale, 9 * scale, 'rgba(38,96,44,.16)');
    ellipse(ctx, x - 12 * scale, y - 3 * scale, 18 * scale, 6 * scale, 'rgba(255,238,160,.10)');
  }
  for (let fleck = 0; fleck < 340; fleck++) {
    const x = scatter(fleck + 401) * 1024;
    const y = 96 + scatter(fleck + 503) * 534;
    const scale = 0.4 + (y / 640) * 1.5;
    const warm = scatter(fleck + 601) > 0.62;
    ctx.strokeStyle = warm ? 'rgba(255,226,138,.34)' : 'rgba(30,92,40,.30)';
    ctx.lineWidth = Math.max(1, 1.5 * scale);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (scatter(fleck + 701) - 0.5) * 7 * scale, y - 6 * scale);
    ctx.stroke();
  }
  for (let stone = 0; stone < 30; stone++) {
    const x = scatter(stone + 809) * 1024;
    const y = 150 + scatter(stone + 907) * 470;
    const scale = 0.5 + (y / 640) * 1.3;
    ellipse(ctx, x + 2 * scale, y + 2 * scale, 5 * scale, 2.4 * scale, 'rgba(40,70,36,.28)');
    ellipse(ctx, x, y, 4.6 * scale, 2.6 * scale, 'rgba(238,230,205,.72)');
    ellipse(ctx, x - 1.4 * scale, y - 1 * scale, 2 * scale, 1.1 * scale, 'rgba(255,252,238,.9)');
  }
  ctx.restore();
}

// Jewellery on the board itself: a lit inner gold line tracing the
// trapezoid, glowing brass corner studs, a warm kiss of light on the
// foreground rim, and sparse sparkles resting on the tiles. Drawn
// after the rim and before the units, so figures stay untouched.
export function drawBoardJewels(ctx) {
  ctx.save();
  const trace = [[176, 176], [848, 176], [884, 522], [140, 522]];
  ctx.beginPath();
  ctx.moveTo(trace[0][0], trace[0][1]);
  for (const point of trace.slice(1)) ctx.lineTo(point[0], point[1]);
  ctx.closePath();
  ctx.strokeStyle = 'rgba(255,214,110,.34)';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(70,42,14,.28)';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  const front = ctx.createLinearGradient(140, 522, 884, 522);
  front.addColorStop(0, 'rgba(255,190,84,0)');
  front.addColorStop(0.72, 'rgba(255,214,110,.30)');
  front.addColorStop(1, 'rgba(255,236,170,.5)');
  ctx.strokeStyle = front;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(140, 522);
  ctx.lineTo(884, 522);
  ctx.stroke();
  const studs = [[158, 168], [866, 168], [896, 526], [128, 526]];
  for (const [x, y] of studs) {
    const glow = ctx.createRadialGradient(x, y, 1, x, y, 17);
    glow.addColorStop(0, 'rgba(255,226,150,.75)');
    glow.addColorStop(1, 'rgba(255,226,150,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, 17, 0, Math.PI * 2);
    ctx.fill();
    ellipse(ctx, x, y + 1.6, 6.4, 4.6, 'rgba(74,46,16,.55)');
    ellipse(ctx, x, y, 6, 4.8, '#d9a84e');
    ellipse(ctx, x - 1.8, y - 1.6, 2.4, 1.7, '#ffe9a8');
  }
  for (let spark = 0; spark < 22; spark++) {
    const row = scatter(spark + 1013);
    const x = 190 + scatter(spark + 1117) * 644 + (row - 0.5) * 60;
    const y = 196 + row * 300;
    const size = 2 + scatter(spark + 1201) * 3.4;
    ctx.strokeStyle = 'rgba(255,244,190,.5)';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(x - size, y);
    ctx.lineTo(x + size, y);
    ctx.moveTo(x, y - size);
    ctx.lineTo(x, y + size);
    ctx.stroke();
  }
  ctx.restore();
}

// Cinematic finish over the world, under the panels: edges fall into
// soft shade, the top-right keeps its light leak, and a warm breath
// along the foreground separates the board from the command strip.
export function drawCinematicFinish(ctx) {
  ctx.save();
  const vignette = ctx.createRadialGradient(512, 300, 300, 512, 320, 760);
  vignette.addColorStop(0, 'rgba(20,44,26,0)');
  vignette.addColorStop(0.78, 'rgba(20,44,26,.08)');
  vignette.addColorStop(1, 'rgba(16,38,24,.34)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 1024, 640);
  const leak = ctx.createLinearGradient(1024, 0, 560, 300);
  leak.addColorStop(0, 'rgba(255,220,140,.20)');
  leak.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = leak;
  ctx.fillRect(0, 0, 1024, 640);
  const breath = ctx.createLinearGradient(0, 470, 0, 640);
  breath.addColorStop(0, 'rgba(255,196,96,0)');
  breath.addColorStop(1, 'rgba(255,196,96,.13)');
  ctx.fillStyle = breath;
  ctx.fillRect(0, 470, 1024, 170);
  ctx.restore();
}

// Panel jewellery for the battle cover: brass corner ticks on the top
// strip, the PLAN banner and the command strip, a gold rule under the
// title, and a soft halo behind COMMIT. No new text, no new buttons,
// no extra density — only finish on surfaces that already exist.
function cornerTicks(ctx, x, y, w, h) {
  const arm = 15;
  ctx.strokeStyle = 'rgba(185,132,44,.85)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  const corners = [
    [x + 5, y + 5, 1, 1], [x + w - 5, y + 5, -1, 1],
    [x + 5, y + h - 5, 1, -1], [x + w - 5, y + h - 5, -1, -1],
  ];
  for (const [cx, cy, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx + dx * arm, cy);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx, cy + dy * arm);
    ctx.stroke();
  }
}

export function drawPanelJewels(ctx) {
  ctx.save();
  cornerTicks(ctx, 14, 8, 996, 34);
  cornerTicks(ctx, 144, 50, 866, 104);
  cornerTicks(ctx, 14, 536, 996, 92);
  const rule = ctx.createLinearGradient(28, 0, 196, 0);
  rule.addColorStop(0, 'rgba(217,168,78,.95)');
  rule.addColorStop(1, 'rgba(217,168,78,0)');
  ctx.fillStyle = rule;
  ctx.fillRect(28, 36, 168, 2.6);
  const halo = ctx.createRadialGradient(930, 590, 8, 930, 590, 96);
  halo.addColorStop(0, 'rgba(235,59,90,.30)');
  halo.addColorStop(1, 'rgba(235,59,90,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(820, 520, 204, 120);
  const bannerSheen = ctx.createLinearGradient(144, 50, 1010, 154);
  bannerSheen.addColorStop(0, 'rgba(255,255,255,0)');
  bannerSheen.addColorStop(0.82, 'rgba(255,226,150,.16)');
  bannerSheen.addColorStop(1, 'rgba(255,226,150,.30)');
  ctx.fillStyle = bannerSheen;
  ctx.fillRect(150, 54, 854, 96);
  ctx.restore();
}
