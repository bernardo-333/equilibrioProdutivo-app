import test from 'node:test';
import assert from 'node:assert/strict';
import { setHabits } from '../js/habits.js';
import { addDays } from '../js/utils.js';
import { getReferenceMonday, summarizeWeek, toTime } from '../js/week.js';

setHabits([{ id: 'ler' }, { id: 'treino' }]);
const MONDAY = '2026-12-21';
const history = (habits) => Object.fromEntries(Array.from({ length: 28 }, (_, i) => [addDays(MONDAY, -28 + i), { habits, wake_time: '07:00' }]));

test('hábito cai abaixo do normal da própria pessoa', () => {
  const logs = { ...history({ ler: true, treino: true }) };
  for (let i = 0; i < 4; i++) logs[addDays(MONDAY, i)] = { habits: { ler: i === 0, treino: true }, wake_time: '06:30' };
  const week = summarizeWeek(logs, MONDAY, '2026-12-25');
  assert.deepEqual(week.below.map(h => [h.id, h.done, h.total, h.change]), [['ler', 1, 4, -75]]);
  assert.deepEqual(week.steady.map(h => h.id), ['treino']);
  assert.deepEqual(week.below[0].states, ['done', 'miss', 'miss', 'miss', 'pending', 'pending', 'pending']);
  assert.deepEqual([week.pct, week.previousPct], [63, 100]);
  assert.equal(toTime(week.wake), '06:30');
  assert.equal(week.previousWake - week.wake, 30);
});

test('quem já fazia pouco não recebe alerta, e melhora aparece', () => {
  const logs = history({ treino: false });
  for (let i = 0; i < 4; i++) logs[addDays(MONDAY, i)] = { habits: { treino: true } };
  const week = summarizeWeek(logs, MONDAY, '2026-12-25');
  assert.deepEqual(week.below, []);
  assert.deepEqual(week.improved.map(h => h.id), ['treino']);
});

test('descanso e fim de semana não pesam contra', () => {
  const logs = history({ ler: true, treino: true });
  logs[MONDAY] = { habits: { ler: true } };
  logs['2026-12-22'] = { rest_day: true };
  const ler = summarizeWeek(logs, MONDAY, '2026-12-28').habits[0];
  assert.deepEqual(ler.states, ['done', 'rest', 'miss', 'miss', 'miss', 'off', 'off']);
});

test('sem histórico suficiente não compara', () => {
  const week = summarizeWeek({ [MONDAY]: { habits: { ler: true } } }, MONDAY, '2026-12-24');
  assert.equal(week.hasComparison, false);
  assert.equal(summarizeWeek({}, MONDAY, '2026-12-24').pct, null);
});

test('segunda e terça usam a semana passada', () => {
  assert.equal(getReferenceMonday('2026-12-22'), '2026-12-14');
  assert.equal(getReferenceMonday('2026-12-23'), MONDAY);
  assert.equal(getReferenceMonday('2026-12-27'), MONDAY);
});
