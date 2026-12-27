import test from 'node:test';
import assert from 'node:assert/strict';
import { averageMood, averageSleep } from '../js/metrics.js';
import { escapeHtml } from '../js/utils.js';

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
