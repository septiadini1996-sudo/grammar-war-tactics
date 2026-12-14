export function terrainFor(mapIndex) {
  const tiles = [];
  for (let y = 0; y < 6; y++) for (let x = 0; x < 8; x++) {
    let kind = (x + y + mapIndex) % 7 === 0 ? 'forest' : 'meadow';
    if (x === 4 && y > 0 && y < 5) kind = 'river';
    if ((x === 2 && y === 2) || (x === 5 && y === 3)) kind = 'hill';
    if (x === 6 && y === 1) kind = 'gate';
    tiles.push({ x, y, kind });
  }
  return tiles;
}
export function tileKind(tiles, x, y) {
  const tile = tiles.find((t) => t.x === x && t.y === y);
  return tile ? tile.kind : 'meadow';
}
