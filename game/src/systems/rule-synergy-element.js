// Element synergy: the subject's world and the verb's meaning agree.
export const ruleSynergyElement = {
  name: 'Element Synergy',
  apply: (c) => {
    const pairs = [
      ['Fire', 'burns', 3], ['River', 'floods', 3], ['Storm', 'shakes', 2],
      ['Frost', 'freezes', 3], ['Ocean', 'floods', 2], ['Thunder', 'strikes', 2],
      ['Lantern', 'wakes', 2], ['Teacher', 'heals', 2],
    ];
    const hit = pairs.find(([w, v]) => c.subject.word === w && c.verb.verb === v);
    return hit ? { damage: hit[2], score: 8 } : {};
  },
};
