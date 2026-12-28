import test from 'node:test';
import assert from 'node:assert/strict';
import { getFocusMessage, getHighlights, getSummaryMessage } from '../js/week-message.js';

const focus = { name: 'Leitura' };

test('frase da semana acompanha o resultado', () => {
  assert.match(getSummaryMessage({ pct: null }, true), /Ainda não há dias/);
  assert.match(getSummaryMessage({ pct: 100, previousPct: 90 }, false), /perfeita/);
  assert.match(getSummaryMessage({ pct: 85, previousPct: 90, focus }, true), /forte.*Leitura/);
  assert.match(getSummaryMessage({ pct: 40, previousPct: 20, focus }, true), /melhorando/);
  assert.match(getSummaryMessage({ pct: 60, previousPct: 60, focus: null }, true), /no caminho/);
  assert.match(getSummaryMessage({ pct: 30, previousPct: null, focus }, true), /Comece por Leitura/);
  assert.match(getSummaryMessage({ pct: 30, previousPct: null, focus }, false), /difícil/);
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

test('no mês os textos mudam e a meta é alcançável', () => {
  assert.equal(getSummaryMessage({ pct: 100 }, false, 'month'), 'Mês perfeito!');
  assert.match(getSummaryMessage({ pct: 30, previousPct: null, focus }, false, 'month'), /mês difícil/);
  const habit = { done: 1, total: 4, canMarkToday: true };
  assert.equal(getFocusMessage({ ...habit, daysLeft: 18 }, true, 'month'), 'Fazendo 17 dos 18 dias que faltam, você fecha o mês em 80%.');
  assert.match(getFocusMessage({ ...habit, done: 0, total: 12, daysLeft: 6 }, true, 'month'), /nos 6 dias que faltam, você fecha o mês com 6 de 18/);
  assert.match(getFocusMessage({ ...habit, daysLeft: 0, canMarkToday: false }, false, 'month'), /^No mês atual/);
});
