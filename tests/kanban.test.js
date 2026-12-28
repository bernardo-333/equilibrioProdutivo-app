import test from 'node:test';
import assert from 'node:assert/strict';
import { findColumn, moveCard, placeCard, removeCard } from '../js/kanban.js';

const board = () => ({ ideas: [{ id: '1' }, { id: '2' }], doing: [{ id: '3' }], done: [] });
const ids = (b) => [b.ideas, b.doing, b.done].map(list => list.map(c => c.id).join());

test('mover leva para o topo da outra coluna sem duplicar', () => {
  const original = board();
  assert.deepEqual(ids(moveCard(original, '2', 'doing')), ['1', '2,3', '']);
  assert.deepEqual(ids(original), ['1,2', '3', '']);
  assert.deepEqual(ids(moveCard(original, '2', 'ideas')), ['1,2', '3', '']);
});

test('mover cartão ou coluna inexistente não perde nada', () => {
  assert.deepEqual(ids(moveCard(board(), '9', 'done')), ['1,2', '3', '']);
  assert.deepEqual(ids(moveCard(board(), '1', 'outra')), ['1,2', '3', '']);
});

test('editar mantém a posição e criar põe no topo', () => {
  const edited = placeCard(board(), { id: '2', title: 'Novo' }, 'ideas');
  assert.deepEqual([ids(edited)[0], edited.ideas[1].title], ['1,2', 'Novo']);
  assert.deepEqual(ids(placeCard(board(), { id: '4' }, 'ideas')), ['4,1,2', '3', '']);
  assert.deepEqual(ids(removeCard(board(), '3')), ['1,2', '', '']);
  assert.equal(findColumn(board(), '9'), null);
});
