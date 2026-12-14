// Home terrain: a word fights harder standing in its own landscape.
export const ruleSynergyTerrainHome = {
  name: 'Home Terrain',
  apply: (c) => {
    const homes = { River: 'river', Ocean: 'river', Forest: 'forest', Thorn: 'forest', Mountain: 'hill', Tower: 'hill', Gate: 'gate', Castle: 'gate' };
    return homes[c.subject.word] === c.subjectTile ? { damage: 2, shield: 2, score: 6 } : {};
  },
};
