let nextId = 1;
export function makeUnit(word, team, x, y) {
  return {
    id: nextId++, word: word.word, kind: word.kind, meaning: word.meaning,
    team, x, y, hp: word.hp, maxHp: word.hp, move: word.move,
    range: word.range, power: word.power, color: word.color,
    shield: 0, slow: 0, boost: 0, acted: false, alive: true,
  };
}
export function resetUnitIds() { nextId = 1; }
