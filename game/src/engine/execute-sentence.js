import { planSentence } from './sentence-plan.js';
import { enemyForecast } from './enemy-forecast.js';
import { inside } from './board-geometry.js';
import { spawnSentenceFx, spawnMoveFx, spawnFloater } from './fx-events.js';

function hurt(unit, amount) {
  let left = amount;
  if (unit.shield > 0) {
    const blocked = Math.min(unit.shield, left);
    unit.shield -= blocked;
    left -= blocked;
  }
  unit.hp = Math.max(0, unit.hp - left);
  if (unit.hp === 0) unit.alive = false;
  return left;
}
export function executeSentence(state) {
  const plan = planSentence(state);
  if (!plan || state.winner) return plan;
  const subject = state.units.find((u) => u.id === plan.actorId);
  const object = state.units.find((u) => u.id === plan.targetId);
  if (!plan.validTarget) {
    state.message = plan.beneficial
      ? 'Choose a hero as the object for a helpful verb.'
      : 'Choose a foe as the object for a harmful verb.';
    return plan;
  }
  if (!plan.inRange) {
    state.message = `Out of range: ${plan.distance} tiles, range ${plan.actorRange}. Move first.`;
    return plan;
  }
  if (state.ink < plan.inkCost) {
    state.message = `Not enough ink: need ${plan.inkCost}, have ${state.ink}. Use a full stop.`;
    return plan;
  }
  state.ink -= plan.inkCost;
  let dealt = 0;
  if (plan.damage > 0) dealt = hurt(object, plan.damage);
  if (plan.heal > 0) object.hp = Math.min(object.maxHp, object.hp + plan.heal);
  if (plan.shield > 0) {
    const guarded = plan.voice === 'passive' || plan.voice === 'negation'
      ? state.units.find((u) => u.id === state.subjectId)
      : object;
    if (guarded) guarded.shield += plan.shield;
  }
  if (plan.slow > 0) object.slow += plan.slow;
  if (plan.boost > 0) object.boost += plan.boost;
  if (plan.push > 0 && inside(object.x + 1, object.y)) object.x += 1;
  if (plan.pull > 0 && inside(object.x - 1, object.y)) object.x -= 1;
  spawnSentenceFx(state, subject, object, plan, dealt);
  subject.acted = true;
  state.score += plan.score;
  state.sentencesDone += 1;
  state.ink += 4;
  state.ledger.unshift({
    sentence: plan.sentence, score: plan.score, damage: dealt,
    note: plan.ordered ? 'Clear order' : 'Adjective order slipped',
  });
  state.message = `${plan.sentence} Score ${plan.score}. ${dealt ? object.word + ' takes ' + dealt + '.' : 'Effect applied.'}`;
  checkWinner(state);
  if (!state.winner) enemyTurn(state);
  state.forecast = enemyForecast(state);
  return plan;
}
export function enemyTurn(state) {
  const forecast = enemyForecast(state);
  if (!forecast) return;
  const { foe, target } = forecast;
  const damage = forecast.damage;
  const dealt = hurt(target, damage);
  spawnSentenceFx(state, foe, target, { sentence: forecast.sentence, beneficial: false, heal: 0, shield: 0 }, dealt);
  state.ledger.unshift({ sentence: forecast.sentence, score: 55, damage: dealt, note: 'Enemy sentence' });
  state.message += ` Enemy: ${forecast.sentence} ${target.word} takes ${dealt}.`;
  state.turn += 1;
  state.movedThisTurn = false;
  for (const unit of state.units) {
    unit.acted = false;
    if (unit.slow > 0) unit.slow -= 1;
    if (unit.boost > 0) unit.boost -= 1;
  }
  checkWinner(state);
}
export function checkWinner(state) {
  const heroes = state.units.some((u) => u.alive && u.team === 'hero');
  const foes = state.units.some((u) => u.alive && u.team === 'foe');
  if (!foes) state.winner = 'hero';
  if (!heroes) state.winner = 'foe';
  if (state.winner) state.screen = 'ledger';
}
export function moveSubject(state, x, y) {
  const subject = state.units.find((u) => u.id === state.subjectId);
  if (!subject || subject.team !== 'hero' || state.movedThisTurn) return false;
  const dist = Math.abs(subject.x - x) + Math.abs(subject.y - y);
  const occupied = state.units.some((u) => u.alive && u.x === x && u.y === y);
  if (dist === 0 || dist > subject.move || occupied) return false;
  const fromX = subject.x;
  const fromY = subject.y;
  subject.x = x;
  subject.y = y;
  spawnMoveFx(state, subject, fromX, fromY);
  state.movedThisTurn = true;
  state.mode = 'sentence';
  state.message = `${subject.word} moves ${dist} tile${dist === 1 ? '' : 's'}. Now build the sentence.`;
  return true;
}
