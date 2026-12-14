// Comeback: a wounded subject that still speaks clearly hits with heart.
export const ruleSynergyComeback = {
  name: 'Comeback Voice',
  apply: (c) => (c.subject.hp <= c.subject.maxHp / 3 ? { damage: 3, score: 7 } : {}),
};
