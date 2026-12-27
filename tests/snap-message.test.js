import test from 'node:test';
import assert from 'node:assert/strict';
import { getSnapMessage } from '../js/snap-message.js';

const message = (changes) => getSnapMessage({ perfectDays: 1, isRestDay: false, isMonday: false, todayPct: 50, yesterday: null, ...changes });

test('só fala em descanso ontem quando ontem foi mesmo descanso', () => {
  assert.match(message({ yesterday: { pct: 100, isRestDay: true } }), /Ontem foi dia de descanso/);
  assert.match(message({ yesterday: { pct: 60, isRestDay: false } }), /chegou a 60%/);
  assert.match(message({ yesterday: { pct: 100, isRestDay: false } }), /Não quebre a sequência/);
});

test('descanso hoje tem prioridade sobre o dia de ontem', () => {
  assert.match(message({ isRestDay: true, todayPct: 100, yesterday: { pct: 20, isRestDay: false } }), /Hoje é dia de descanso/);
});
