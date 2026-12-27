import test from 'node:test';
import assert from 'node:assert/strict';
import { getSnapMessage } from '../js/snap-message.js';

const message = (changes) => getSnapMessage({
  isRestDay: false, isPerfect: false, needsWake: false, done: 4, total: 8, streak: 3, streakDay: true, yesterdayPct: null, ...changes
});

test('mostra o próximo passo do dia', () => {
  assert.match(message({}), /Faltam 3 hábitos para manter a ofensiva/); // 7 de 8 = 88%
  assert.match(message({ streak: 0 }), /para começar a ofensiva/);
  assert.match(message({ done: 7 }), /Falta 1 hábito para o dia perfeito/);
  assert.match(message({ streakDay: false }), /Faltam 4 hábitos para o dia perfeito/);
  assert.match(message({ done: 8, isPerfect: true }), /Dia perfeito/);
});

test('avisa quando só falta a hora de acordar', () => {
  assert.match(message({ done: 8, needsWake: true }), /hora que você acordou/);
});

test('ontem só é citado antes de começar o dia, e descanso tem prioridade', () => {
  assert.match(message({ done: 0, yesterdayPct: 60 }), /Ontem você chegou a 60%/);
  assert.doesNotMatch(message({ done: 1, yesterdayPct: 60 }), /Ontem/);
  assert.match(message({ isRestDay: true, done: 0, yesterdayPct: 60 }), /descanso/);
});
