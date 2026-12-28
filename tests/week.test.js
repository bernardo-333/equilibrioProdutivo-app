import test from 'node:test';
import assert from 'node:assert/strict';
import { setHabits } from '../js/habits.js';
import { addDays } from '../js/utils.js';
import { getReferenceMonday, summarizeWeek, toTime } from '../js/week.js';

setHabits([{ id: 'ler' }, { id: 'treino' }]);
const MONDAY = '2026-12-21';
const history = (habits) => Object.fromEntries(Array.from({ length: 28 }, (_, i) => [addDays(MONDAY, -28 + i), { habits, wake_time: '07:00' }]));

const byStatus = (week) => Object.fromEntries(week.habits.map(h => [h.id, h.status]));
// Uma semana de segunda a sexta com `n` dias feitos do hábito "ler"
const weekWith = (n, base = {}) => {
  const logs = { ...base };
  for (let i = 0; i < 5; i++) logs[addDays(MONDAY, i)] = { habits: { ler: i < n, treino: true } };
  return summarizeWeek(logs, MONDAY, '2026-12-28');
};

test('hábito cai abaixo do normal da própria pessoa', () => {
  const logs = { ...history({ ler: true, treino: true }) };
  for (let i = 0; i < 4; i++) logs[addDays(MONDAY, i)] = { habits: { ler: i === 0, treino: true }, wake_time: '06:30' };
  const week = summarizeWeek(logs, MONDAY, '2026-12-25');
  assert.deepEqual(week.below.map(h => [h.id, h.done, h.total, h.change, h.baselinePct]), [['ler', 1, 4, -75, 100]]);
  assert.deepEqual(week.good.map(h => h.id), ['treino']);
  assert.deepEqual(week.below[0].states, ['done', 'miss', 'miss', 'miss', 'pending', 'pending', 'pending']);
  assert.deepEqual([week.pct, week.previousPct], [63, 100]);
  assert.deepEqual([week.countedDays, week.streakDays, week.perfectDays], [4, 1, 1]);
  assert.deepEqual(week.bestDay, { date: MONDAY, pct: 100 });
  assert.equal(toTime(week.routine.wake), '06:30');
  assert.equal(week.previousRoutine.wake - week.routine.wake, 30);
});

test('grupos seguem o quanto foi feito na semana', () => {
  assert.equal(byStatus(weekWith(5)).ler, 'good');
  assert.equal(byStatus(weekWith(4)).ler, 'good'); // 80%
  assert.equal(byStatus(weekWith(3)).ler, 'medium');
  assert.equal(byStatus(weekWith(2)).ler, 'below');
});

test('exatamente metade é mais ou menos', () => {
  const logs = { [MONDAY]: { habits: { ler: true } }, '2026-12-22': { habits: { treino: true } } };
  assert.equal(byStatus(summarizeWeek(logs, MONDAY, '2026-12-23')).ler, 'medium');
});

test('queda de 20 pontos leva de mais ou menos para abaixo, mas nunca tira de bom', () => {
  assert.equal(byStatus(weekWith(3, history({ ler: true }))).ler, 'below');
  assert.equal(weekWith(4, history({ ler: true })).habits[0].change, -20);
  assert.equal(byStatus(weekWith(4, history({ ler: true }))).ler, 'good');
});

test('hábito sempre baixo aparece como abaixo e a melhora é reconhecida', () => {
  assert.equal(byStatus(weekWith(0, history({ treino: true }))).ler, 'below');
  assert.deepEqual([weekWith(5, history({})).mostImproved.change, weekWith(5).mostImproved], [100, null]);
});

test('foco é o pior hábito, com a meta que ainda dá para alcançar', () => {
  const logs = history({ ler: true, treino: true });
  logs[MONDAY] = { habits: { treino: true } };
  logs['2026-12-22'] = { habits: { treino: true } };
  const { focus } = summarizeWeek(logs, MONDAY, '2026-12-23');
  assert.deepEqual([focus.id, focus.done, focus.total, focus.daysLeft, focus.canMarkToday], ['ler', 0, 2, 3, true]);

  const saturday = summarizeWeek(logs, MONDAY, '2026-12-26').focus;
  assert.deepEqual([saturday.daysLeft, saturday.canMarkToday], [0, true]);
  assert.equal(summarizeWeek(logs, MONDAY, '2026-12-28').focus.canMarkToday, false);

  logs['2026-12-23'] = { rest_day: true };
  assert.deepEqual([summarizeWeek(logs, MONDAY, '2026-12-23').focus.daysLeft, summarizeWeek(logs, MONDAY, '2026-12-23').focus.canMarkToday], [2, false]);
});

test('descanso e fim de semana não pesam contra', () => {
  const logs = history({ ler: true, treino: true });
  logs[MONDAY] = { habits: { ler: true } };
  logs['2026-12-22'] = { rest_day: true };
  const ler = summarizeWeek(logs, MONDAY, '2026-12-28').habits[0];
  assert.deepEqual(ler.states, ['done', 'rest', 'miss', 'miss', 'miss', 'off', 'off']);
});

test('sem dados não há julgamento', () => {
  const resting = Object.fromEntries(Array.from({ length: 7 }, (_, i) => [addDays(MONDAY, i), { rest_day: true }]));
  for (const logs of [{}, resting]) {
    const week = summarizeWeek(logs, MONDAY, '2026-12-28');
    assert.equal(week.unknown.length, 2);
    assert.deepEqual([week.pct, week.focus, week.bestDay, week.countedDays, week.routine.wake, week.routine.sleep], [null, null, null, 0, null, null]);
  }
});

test('rotina traz a média da semana', () => {
  const logs = { [MONDAY]: { sleep: 'bom', mood: 'feliz', water: 2 }, '2026-12-22': { sleep: 'bom', water: 3 }, '2026-12-23': {} };
  assert.deepEqual(summarizeWeek(logs, MONDAY, '2026-12-24').routine, { wake: null, sleep: 'bom', mood: 'feliz', water: 2.5 });
});

test('segunda e terça usam a semana passada', () => {
  assert.equal(getReferenceMonday('2026-12-22'), '2026-12-14');
  assert.equal(getReferenceMonday('2026-12-23'), MONDAY);
  assert.equal(getReferenceMonday('2026-12-27'), MONDAY);
});
