// Feel events: every committed sentence leaves a visible trace on the board.
// The renderer only reads this state; the engine owns when effects are born.
export function ensureFx(state) {
  if (!state.fx) {
    state.fx = { particles: [], floaters: [], beams: [], shakeUntil: 0, seed: 7 };
  }
  return state.fx;
}
function nextRandom(fx) {
  fx.seed = (fx.seed * 1103515245 + 12345) % 2147483648;
  return fx.seed / 2147483648;
}
export function spawnBurst(state, tileX, tileY, color, count = 18, power = 1) {
  const fx = ensureFx(state);
  const now = Date.now();
  for (let i = 0; i < count; i++) {
    const angle = nextRandom(fx) * Math.PI * 2;
    const speed = (0.35 + nextRandom(fx) * 0.9) * power;
    fx.particles.push({
      tileX, tileY, color,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed * 0.55 - 0.55 * power,
      born: now, life: 620 + nextRandom(fx) * 520,
      size: 2.5 + nextRandom(fx) * 4.5,
    });
  }
  fx.particles = fx.particles.slice(-160);
}
export function spawnFloater(state, tileX, tileY, label, color) {
  const fx = ensureFx(state);
  fx.floaters.push({ tileX, tileY, label, color, born: Date.now(), life: 1250 });
  fx.floaters = fx.floaters.slice(-12);
}
export function spawnSentenceFx(state, actor, target, plan, dealt) {
  const fx = ensureFx(state);
  const now = Date.now();
  fx.beams.push({
    fromX: actor.x, fromY: actor.y, toX: target.x, toY: target.y,
    word: plan.sentence.split(' ').slice(-2).join(' '),
    color: plan.beneficial ? '#2ed573' : '#ff6b35',
    born: now, life: 780,
  });
  fx.beams = fx.beams.slice(-4);
  if (dealt > 0) {
    spawnBurst(state, target.x, target.y, '#ffb020', 22, 1.15);
    spawnBurst(state, target.x, target.y, '#eb3b5a', 12, 0.8);
    spawnFloater(state, target.x, target.y, `-${dealt} HP`, '#c0392b');
    fx.shakeUntil = now + 260;
  } else if (plan.heal > 0) {
    spawnBurst(state, target.x, target.y, '#2ed573', 18, 0.7);
    spawnFloater(state, target.x, target.y, `+${plan.heal} HP`, '#218c74');
  } else if (plan.shield > 0) {
    spawnBurst(state, target.x, target.y, '#54a0ff', 16, 0.65);
    spawnFloater(state, target.x, target.y, `SHIELD +${plan.shield}`, '#3867d6');
  } else {
    spawnBurst(state, target.x, target.y, '#a55eea', 14, 0.7);
    spawnFloater(state, target.x, target.y, 'EFFECT', '#8854d0');
  }
  if (!target.alive) {
    spawnBurst(state, target.x, target.y, '#2f3542', 30, 1.35);
    spawnFloater(state, target.x, target.y, `${target.word} FALLS`, '#2f3542');
    fx.shakeUntil = now + 420;
  }
}
export function spawnMoveFx(state, unit, fromX, fromY) {
  const fx = ensureFx(state);
  fx.beams.push({
    fromX, fromY, toX: unit.x, toY: unit.y,
    word: unit.word, color: '#20bf6b', born: Date.now(), life: 620,
  });
  spawnBurst(state, unit.x, unit.y, '#ffeaa7', 10, 0.55);
}
export function pruneFx(state, now = Date.now()) {
  const fx = ensureFx(state);
  fx.particles = fx.particles.filter((p) => now - p.born < p.life);
  fx.floaters = fx.floaters.filter((f) => now - f.born < f.life);
  fx.beams = fx.beams.filter((b) => now - b.born < b.life);
  return fx;
}
export function shakeOffset(state, now = Date.now()) {
  const fx = ensureFx(state);
  if (now >= fx.shakeUntil) return { x: 0, y: 0 };
  const left = (fx.shakeUntil - now) / 420;
  return {
    x: Math.sin(now / 24) * 4.5 * left,
    y: Math.cos(now / 31) * 3 * left,
  };
}
