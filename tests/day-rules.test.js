import test from 'node:test';
import assert from 'node:assert/strict';
import { setHabits } from '../js/habits.js';
import { calcStreak, isPerfectDay, keepsStreak, missingForStreak, needsWakeTime, setWakeRuleStart } from '../js/day-rules.js';
import { addDays, getMonday, isWeekend } from '../js/utils.js';

const ids = ['a', 'b', 'c', 'd', 'e'];
setHabits(ids.map(id => ({ id })));
const day = (done, extra = {}) => ({ habits: Object.fromEntries(ids.slice(0, done).map(id => [id, true])), ...extra });

// 2026-12-21 é segunda-feira
test('80% mantém, descanso não quebra e fim de semana é livre', () => {
  setWakeRuleStart(null);
  const logs = {
    '2026-12-21': day(5), '2026-12-22': day(4), '2026-12-23': { rest_day: true },
    '2026-12-24': day(5), '2026-12-25': day(5), '2026-12-26': day(1), // sábado fraco; domingo sem registro
    '2026-12-28': day(4)
  };
  assert.deepEqual(calcStreak(logs, '2026-12-28'), { current: 5, record: 5 });
});

test('fim de semana soma quando completado', () => {
  assert.equal(calcStreak({ '2026-12-25': day(5), '2026-12-26': day(5) }, '2026-12-27').current, 2);
});

test('dia útil abaixo de 80% ou sem registro quebra e o recorde fica', () => {
  const logs = { '2026-12-21': day(5), '2026-12-22': day(5), '2026-12-23': day(3), '2026-12-24': day(5) };
  assert.deepEqual(calcStreak(logs, '2026-12-24'), { current: 1, record: 2 });
  assert.equal(calcStreak({ '2026-12-21': day(5) }, '2026-12-23').current, 0);
});

test('hoje em andamento não quebra', () => {
  assert.equal(calcStreak({ '2026-12-21': day(5), '2026-12-22': day(1) }, '2026-12-22').current, 1);
  assert.deepEqual(calcStreak({}, '2026-12-22'), { current: 0, record: 0 });
});

test('hora de acordar só é exigida a partir do início da regra', () => {
  setWakeRuleStart('2026-12-22');
  assert.equal(needsWakeTime(day(5), '2026-12-21'), false);
  assert.equal(needsWakeTime(day(5), '2026-12-22'), true);
  assert.equal(needsWakeTime({ rest_day: true }, '2026-12-22'), false);
  assert.equal(keepsStreak(day(5), '2026-12-22'), false);
  assert.equal(isPerfectDay(day(5, { wake_time: '06:30' }), '2026-12-22'), true);
  assert.equal(isPerfectDay(day(4, { wake_time: '06:30' }), '2026-12-22'), false);
  setWakeRuleStart(null);
});

test('quantos faltam para a ofensiva', () => {
  assert.equal(missingForStreak(0, 5), 4);
  assert.equal(missingForStreak(4, 5), 0);
  assert.equal(missingForStreak(0, 0), 0);
});

test('datas: virada de ano e semana começando na segunda', () => {
  assert.equal(addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(getMonday('2026-12-27'), '2026-12-21');
  assert.equal(getMonday('2026-12-21'), '2026-12-21');
  assert.equal(isWeekend('2026-12-26'), true);
});
