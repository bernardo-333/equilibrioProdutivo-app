import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_HABITS, setHabits, getAllHabits, getActiveHabits, getHabitsForDate, calcDayPct } from '../js/habits.js';

const ids = (list) => list.map(h => h.id);
const start = () => setHabits([
  { id: 'antigo' },
  { id: 'novo', createdAt: '2026-12-10' },
  { id: 'removido', deletedAt: '2026-12-20' }
]);

test('cada dia considera só os hábitos que valiam nele', () => {
  start();
  assert.deepEqual(ids(getHabitsForDate('2026-12-01')), ['antigo', 'removido']);
  assert.deepEqual(ids(getHabitsForDate('2026-12-10')), ['antigo', 'novo', 'removido']);
  assert.deepEqual(ids(getHabitsForDate('2026-12-20')), ['antigo', 'novo']);
  assert.deepEqual(ids(getActiveHabits()), ['antigo', 'novo']);
});

test('percentual do dia', () => {
  start();
  assert.equal(calcDayPct(null, '2026-12-01'), 0);
  assert.equal(calcDayPct({}, '2026-12-01'), 0);
  assert.equal(calcDayPct({ rest_day: true }, '2026-12-01'), 100);
  assert.equal(calcDayPct({ habits: { antigo: true } }, '2026-12-01'), 50);
  assert.equal(calcDayPct({ habits: { antigo: true } }, '2026-12-15'), 33);
  // Hábito removido não conta depois da remoção
  assert.equal(calcDayPct({ habits: { antigo: true, novo: true, removido: false } }, '2026-12-20'), 100);
  setHabits([]);
  assert.equal(calcDayPct({ habits: {} }, '2026-12-01'), 0);
});

test('sem hábitos salvos usa uma cópia dos padrões', () => {
  setHabits(null);
  getAllHabits().push({ id: 'x' });
  assert.equal(getAllHabits().length, DEFAULT_HABITS.length + 1);
  assert.equal(DEFAULT_HABITS.length, 8);
});
