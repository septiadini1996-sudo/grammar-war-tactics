import { MAPS } from '../data/catalogue-all-maps.js';

export function terrainFor(mapIndex) {
  const map = MAPS[mapIndex % MAPS.length];
  const riverColumn = 3 + (mapIndex % 3);
  const hillA = [(mapIndex + 2) % 8, (mapIndex + 1) % 6];
  const hillB = [(mapIndex + 5) % 8, (mapIndex + 3) % 6];
  const gate = [(mapIndex + 6) % 8, mapIndex % 6];
  const tiles = [];
  for (let y = 0; y < 6; y++) for (let x = 0; x < 8; x++) {
    let kind = (x * 3 + y * 5 + mapIndex) % 7 === 0 ? 'forest' : 'meadow';
    if (map.terrain === 'desert' && (x + y + mapIndex) % 3 === 0) kind = 'hill';
    if (map.terrain === 'marsh' && (x + y) % 2 === 0) kind = 'river';
    if (map.terrain === 'mountain' && (x + mapIndex) % 3 === 0) kind = 'hill';
    if (x === riverColumn && y > 0 && y < 5) kind = 'river';
    if ((x === hillA[0] && y === hillA[1]) || (x === hillB[0] && y === hillB[1])) kind = 'hill';
    if (x === gate[0] && y === gate[1]) kind = 'gate';
    tiles.push({ x, y, kind, biome: map.terrain });
  }
  return tiles;
}
export function tileKind(tiles, x, y) {
  const tile = tiles.find((t) => t.x === x && t.y === y);
  return tile ? tile.kind : 'meadow';
}
