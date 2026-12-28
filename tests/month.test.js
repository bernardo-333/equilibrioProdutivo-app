import test from 'node:test';
import assert from 'node:assert/strict';
import { setHabits } from '../js/habits.js';
import { addMonths, getMonthLimits, monthDates, monthOffset, monthWeeks, summarizeMonth } from '../js/month.js';
import { summarizeWeek } from '../js/week.js';

setHabits([{ id: 'ler' }, { id: 'treino' }]);
const fill = (month, log) => Object.fromEntries(monthDates(month).map((d, i) => [d, typeof log === 'function' ? log(i + 1) : log]));

test('datas do mês, inclusive ano bissexto e virada de ano', () => {
  assert.deepEqual(['2026-02', '2028-02', '2026-12', '2026-11'].map(m => monthDates(m).length), [28, 29, 31, 30]);
  assert.equal(monthDates('2026-12').at(-1), '2026-12-31');
  assert.deepEqual([addMonths('2026-12', 1), addMonths('2026-01', -1), addMonths('2026-05', -17)], ['2027-01', '2025-12', '2024-12']);
});

test('calendário começa na segunda', () => {
  assert.equal(monthOffset('2026-06'), 0); // segunda
  assert.equal(monthOffset('2026-12'), 1); // terça
  assert.equal(monthOffset('2026-11'), 6); // domingo
});

test('navegação vai do primeiro registro ao mês atual', () => {
  assert.deepEqual(getMonthLimits({ '2026-10-03': {}, '2026-12-01': {} }, '2026-12-24'), { first: '2026-10', last: '2026-12' });
  assert.deepEqual(getMonthLimits({}, '2026-12-24'), { first: '2026-12', last: '2026-12' });
});

test('normal do hábito é o mês anterior', () => {
  const logs = { ...fill('2026-11', { habits: { ler: true, treino: true } }), ...fill('2026-12', day => ({ habits: { ler: day <= 3, treino: true } })) };
  const { habits: [ler, treino], pct, previousPct, below } = summarizeMonth(logs, '2026-12', '2027-01-05');
  assert.equal(ler.states.length, 31);
  assert.deepEqual([ler.done, ler.baselinePct, below[0].id, treino.status], [3, 100, 'ler', 'good']);
  assert.ok(pct < previousPct && previousPct === 100);
});

test('mês sem registro não tem julgamento', () => {
  const month = summarizeMonth({}, '2026-12', '2026-12-24');
  assert.deepEqual([month.pct, month.focus, month.unknown.length, month.money.total], [null, null, 2, 0]);
});

test('gastos do mês em andamento são comparados até o mesmo dia', () => {
  const logs = { '2026-11-05': { expense_dia: 10 }, '2026-11-20': { expense_din: 90 }, '2026-12-02': { expense_dia: '7.5', expense_din: 2 } };
  const running = summarizeMonth(logs, '2026-12', '2026-12-10');
  assert.deepEqual([running.inProgress, running.money, running.previousMoney], [true, { dia: 7.5, din: 2, total: 9.5 }, { dia: 10, din: 0, total: 10 }]);
  assert.equal(summarizeMonth(logs, '2026-12', '2027-01-02').previousMoney.total, 100);
  assert.equal(summarizeMonth(logs, '2026-12', '2026-12-31').previousMoney.total, 100);
  assert.equal(summarizeMonth(logs, '2026-11', '2026-12-10').previousMoney.total, 0);
});

test('mês maior que o anterior não perde nem inventa dias', () => {
  const logs = { '2026-02-28': { expense_dia: 5 }, '2026-03-31': { expense_dia: 8 } };
  assert.deepEqual([summarizeMonth(logs, '2026-03', '2026-03-30').previousMoney.total, summarizeMonth(logs, '2026-03', '2026-04-01').money.total], [5, 8]);
});

test('barras usam semanas inteiras, com o mesmo valor da semana aberta', () => {
  const logs = { ...fill('2026-11', { habits: { ler: true } }), ...fill('2026-12', day => ({ habits: { ler: true, treino: day % 2 === 0 } })) };
  const weeks = monthWeeks(logs, '2026-12', '2026-12-24');
  assert.deepEqual([weeks[0].monday, weeks[0].sunday, weeks.length], ['2026-11-30', '2026-12-06', 5]);
  for (const w of weeks) assert.equal(w.pct, summarizeWeek(logs, w.monday, '2026-12-24').pct);
  assert.deepEqual([weeks[4].isFuture, weeks[4].pct], [true, null]);
});
