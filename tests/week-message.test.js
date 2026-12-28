import test from 'node:test';
import assert from 'node:assert/strict';
import { getFocusMessage, getHighlights, getWeekMessage } from '../js/week-message.js';

const focus = { name: 'Leitura' };

test('frase da semana acompanha o resultado', () => {
  assert.match(getWeekMessage({ pct: null }, true), /Ainda não há dias/);
  assert.match(getWeekMessage({ pct: 100, previousPct: 90 }, false), /perfeita/);
  assert.match(getWeekMessage({ pct: 85, previousPct: 90, focus }, true), /forte.*Leitura/);
  assert.match(getWeekMessage({ pct: 40, previousPct: 20, focus }, true), /melhorando/);
  assert.match(getWeekMessage({ pct: 60, previousPct: 60, focus: null }, true), /no caminho/);
  assert.match(getWeekMessage({ pct: 30, previousPct: null, focus }, true), /Comece por Leitura/);
  assert.match(getWeekMessage({ pct: 30, previousPct: null, focus }, false), /difícil/);
});

test('meta do foco só promete o que ainda dá para fazer', () => {
  const habit = { done: 1, total: 3 };
  assert.match(getFocusMessage({ ...habit, daysLeft: 2, canMarkToday: true }, true), /2 dias que faltam.*3 de 5/);
  assert.match(getFocusMessage({ ...habit, daysLeft: 1, canMarkToday: true }, true), /Fazendo hoje.*2 de 4/);
  assert.match(getFocusMessage({ ...habit, daysLeft: 1, canMarkToday: false }, true), /no próximo dia/);
  assert.match(getFocusMessage({ ...habit, daysLeft: 0, canMarkToday: true }, true), /ainda conta/);
  assert.match(getFocusMessage({ ...habit, daysLeft: 0, canMarkToday: false }, true), /próxima semana/);
  assert.match(getFocusMessage({ ...habit, daysLeft: 0, canMarkToday: false }, false), /^Na semana atual/);
});

test('conquistas só aparecem quando existem', () => {
  assert.deepEqual(getHighlights({ bestDay: null, everyDay: [], mostImproved: null }), []);
  const items = getHighlights({ bestDay: { date: '2026-12-21', pct: 100 }, everyDay: [{ name: 'A' }, { name: 'B' }, { name: 'C' }], mostImproved: { name: 'A', change: 40 } });
  assert.deepEqual(items.map(i => i.text), [undefined, 'A e mais 2', 'A, +40 pontos']);
});
