export const COLS = 8;
export const ROWS = 6;
export const TILE_W = 84;
export const TILE_H = 42;
export const ORIGIN = { x: 512, y: 202 };
export function iso(x, y) {
  return { x: ORIGIN.x + (x - y) * TILE_W / 2, y: ORIGIN.y + (x + y) * TILE_H / 2 };
}
export function distance(a, b) { return Math.abs(a.x - b.x) + Math.abs(a.y - b.y); }
export function inside(x, y) { return x >= 0 && y >= 0 && x < COLS && y < ROWS; }
export function tileAt(px, py) {
  let best = null;
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
    const p = iso(x, y);
    const d = Math.abs(px - p.x) / (TILE_W / 2) + Math.abs(py - p.y) / (TILE_H / 2);
    if (d < 1 && (!best || d < best.d)) best = { x, y, d };
  }
  return best;
}
