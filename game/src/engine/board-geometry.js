export const COLS = 8;
export const ROWS = 6;
export const BOARD = {
  centerX: 618,
  topY: 188,
  bottomY: 474,
  topHalfWidth: 268,
  bottomHalfWidth: 374,
};

export function boardPoint(gridX, gridY) {
  const depth = gridY / ROWS;
  const easedDepth = Math.pow(depth, 1.07);
  const halfWidth = BOARD.topHalfWidth
    + (BOARD.bottomHalfWidth - BOARD.topHalfWidth) * depth;
  return {
    x: BOARD.centerX + (gridX / COLS - 0.5) * halfWidth * 2,
    y: BOARD.topY + (BOARD.bottomY - BOARD.topY) * easedDepth,
  };
}

export function tileCenter(x, y) {
  return boardPoint(x + 0.5, y + 0.5);
}

// Kept as the public name used by pointer handling; it now returns the
// upright trapezoid tile centre rather than a diamond-isometric point.
export function iso(x, y) {
  return tileCenter(x, y);
}

export function tileCorners(x, y) {
  return [
    boardPoint(x, y),
    boardPoint(x + 1, y),
    boardPoint(x + 1, y + 1),
    boardPoint(x, y + 1),
  ];
}

export function unitScale(y) {
  return 0.86 + (y / Math.max(1, ROWS - 1)) * 0.34;
}

export function distance(a, b) {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}

export function inside(x, y) {
  return x >= 0 && y >= 0 && x < COLS && y < ROWS;
}

function pointInPolygon(px, py, points) {
  let insidePolygon = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const a = points[i];
    const b = points[j];
    const crosses = (a.y > py) !== (b.y > py)
      && px < ((b.x - a.x) * (py - a.y)) / (b.y - a.y) + a.x;
    if (crosses) insidePolygon = !insidePolygon;
  }
  return insidePolygon;
}

export function tileAt(px, py) {
  for (let y = ROWS - 1; y >= 0; y--) {
    for (let x = 0; x < COLS; x++) {
      if (pointInPolygon(px, py, tileCorners(x, y))) return { x, y, d: 0 };
    }
  }
  return null;
}
