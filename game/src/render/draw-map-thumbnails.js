import { terrainFor } from '../engine/terrain-for-map.js';
import { regionFor } from '../data/map-regions.js';
import { roundRect } from './draw-helpers.js';

// Pictured miniature of one map: real 8x6 terrain as a trapezoid board.
const TILE = {
  meadow: '#9ed67a', forest: '#4e9a51', river: '#5db9e8',
  hill: '#d9b36c', gate: '#c9a2e8',
};
const BIOME = {
  desert: '#f2d492', marsh: '#8fc7a8', mountain: '#b8b2a4',
  harbor: '#a8d8ea', island: '#a8e0c8', cave: '#9a8fa8',
  castle: '#d8c8b8', city: '#e8d8a8', ruins: '#cbb89a',
};
export function drawMapThumbnail(ctx, map, index, x, y, w, h) {
  const region = regionFor(index);
  roundRect(ctx, x, y, w, h, 7);
  ctx.fillStyle = region.tint;
  ctx.fill();
  ctx.strokeStyle = region.color;
  ctx.lineWidth = 1.8;
  ctx.stroke();
  const tiles = terrainFor(index);
  const topW = w * 0.72;
  const rowH = (h - 8) / 6;
  tiles.forEach((tile) => {
    const rowW = topW + (w - 10 - topW) * (tile.y / 5);
    const cellW = rowW / 8;
    const cx = x + w / 2 - rowW / 2 + tile.x * cellW;
    const cy = y + 4 + tile.y * rowH;
    ctx.fillStyle = tile.kind === 'meadow' && BIOME[map.terrain]
      ? BIOME[map.terrain] : TILE[tile.kind];
    ctx.fillRect(cx + 0.5, cy + 0.5, cellW - 1, rowH - 1);
    if (tile.kind === 'forest') {
      ctx.fillStyle = '#2d6a35';
      ctx.beginPath();
      ctx.arc(cx + cellW / 2, cy + rowH / 2, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
    if (tile.kind === 'hill') {
      ctx.fillStyle = '#a87f3d';
      ctx.beginPath();
      ctx.moveTo(cx + 2, cy + rowH - 1.5);
      ctx.lineTo(cx + cellW / 2, cy + 1.5);
      ctx.lineTo(cx + cellW - 2, cy + rowH - 1.5);
      ctx.fill();
    }
    if (tile.kind === 'gate') {
      ctx.strokeStyle = '#6c3483';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(cx + 2.5, cy + 1.5, cellW - 5, rowH - 2.5);
    }
  });
  return region;
}
export const MAP_THUMBNAILS = { pictured: 24, regions: 6, realTerrain: true };
