import test from 'node:test';
import assert from 'node:assert/strict';
import { averageMood, averageSleep, calcBalances } from '../js/metrics.js';
import { escapeHtml, formatDateKey } from '../js/utils.js';

const moods = (...list) => list.map(mood => ({ mood }));

test('nervoso e ansioso entram na média de humor', () => {
  assert.equal(averageMood(moods('feliz', 'nervoso')), 'normal');
  assert.equal(averageMood(moods('ansioso', 'ansioso')), 'cansado');
  assert.equal(averageMood(moods('nervoso')), 'triste');
});

test('dias sem registro não contam', () => {
  assert.equal(averageMood(moods(null, 'feliz', undefined)), 'feliz');
  assert.equal(averageSleep([]), '—');
  assert.equal(averageSleep([{ sleep: 'perfeito' }, { sleep: 'bom' }]), 'muito_bom');
});

test('escapeHtml neutraliza HTML e aceita vazio', () => {
  assert.equal(escapeHtml(`<b a="1">'&`), '&lt;b a=&quot;1&quot;&gt;&#39;&amp;');
  assert.equal(escapeHtml(null), '');
});

test('saldos separam as carteiras e aceitam campos vazios ou em texto', () => {
  const logs = { a: { income_dia: '10.5', expense_dia: 4 }, b: { income_din: 100, expense_din: 30 }, c: {} };
  assert.deepEqual(calcBalances(logs), { diaBalance: 6.5, dinheiroBalance: 70 });
  assert.deepEqual(calcBalances(null), { diaBalance: 0, dinheiroBalance: 0 });
});

test('chave do dia usa a data local, com zeros à esquerda', () => {
  assert.equal(formatDateKey(new Date(2026, 0, 5, 23, 59)), '2026-01-05');
});
