import test from 'node:test';
import assert from 'node:assert/strict';
import { createDB } from '../js/db-core.js';

console.error = () => {}; // erros esperados nos testes de falha

const clone = (v) => (v == null ? null : JSON.parse(JSON.stringify(v)));
const dig = (obj, path) => path.split('/').filter(Boolean).reduce((o, k) => o?.[k] ?? null, obj);

// Imita o SDK: aplica a gravação na hora, avisa o listener e desfaz se o servidor recusar
function fakeDatabase(initial = null) {
  const state = { data: { users: { u1: clone(initial) } }, reads: 0, failWrites: false, failRead: false, listener: null };
  const snap = (v) => ({ exists: () => v != null, val: () => clone(v), child: (p) => snap(dig(v, p)) });
  const fire = () => state.listener?.cb(snap(dig(state.data, state.listener.path)));
  const write = async (path, change) => {
    const before = clone(state.data);
    const keys = path.split('/');
    let parent = state.data;
    for (const k of keys.slice(0, -1)) parent = parent[k] ??= {};
    parent[keys.at(-1)] = change(parent[keys.at(-1)]);
    fire();
    await null;
    if (state.failWrites) { state.data = before; fire(); throw new Error('PERMISSION_DENIED'); }
  };
  const ref = (path) => ({
    on: (_, cb, cancel) => {
      state.reads++;
      queueMicrotask(() => {
        if (state.failRead) return cancel(new Error('PERMISSION_DENIED'));
        state.listener = { path, cb };
        fire();
      });
      return cb;
    },
    off: () => { state.listener = null; },
    set: (v) => write(path, () => clone(v)),
    update: (v) => write(path, (old) => ({ ...old, ...clone(v) }))
  });
  return { state, database: () => ({ ref }) };
}

async function start(initial) {
  const fake = fakeDatabase(initial);
  const db = createDB(fake.database);
  await db.init('u1');
  return { db, state: fake.state };
}

const sample = {
  settings: { accent_color: '#111111', habits: [{ id: 'gym', name: 'Academia' }] },
  daily_logs: { '2026-11-30': { mood: 'feliz' }, '2026-12-01': { habits: { gym: true }, expense_dia: 5 } },
  learning: [{ id: '1', title: 'A' }]
};

test('todas as leituras usam uma única ida ao servidor', async () => {
  const { db, state } = await start(sample);
  db.getSettings(); db.getHabits(); db.getAllDailyLogs(); db.getLibrary(); db.getKanbanData(); db.getEmergencyFund();
  assert.equal(state.reads, 1);
  assert.deepEqual(Object.keys(db.getMonthlyLogs('2026-12')), ['2026-12-01']);
  assert.deepEqual(db.getKanbanData(), { ideas: [], doing: [], done: [] });
});

test('a gravação aparece na leitura antes da resposta e preserva os outros campos', async () => {
  const { db } = await start(sample);
  const saving = db.updateHabit('reading', true, '2026-12-01');
  assert.deepEqual(db.getDailyLog('2026-12-01'), { habits: { gym: true, reading: true }, expense_dia: 5 });
  assert.equal(await saving, true);
});

test('gravação recusada é desfeita e avisada', async () => {
  const { db, state } = await start(sample);
  let warnings = 0;
  db.onWriteError = () => { warnings++; };
  state.failWrites = true;
  const saving = db.updateDay('2026-12-01', { expense_dia: 99 });
  assert.equal(db.getDailyLog('2026-12-01').expense_dia, 99);
  assert.equal(await saving, false);
  assert.equal(db.getDailyLog('2026-12-01').expense_dia, 5);
  assert.equal(warnings, 1);
});

test('trocar a cor não apaga os hábitos', async () => {
  const { db } = await start(sample);
  await db.saveSettings({ accent_color: '#222222' });
  assert.equal(db.getSettings().accent_color, '#222222');
  assert.equal(db.getHabits().length, 1);
});

test('ler o dia de hoje não grava um registro vazio', async () => {
  const { db } = await start(sample);
  const before = Object.keys(db.getAllDailyLogs());
  assert.equal(db.getTodayLog().water, 0);
  assert.deepEqual(Object.keys(db.getAllDailyLogs()), before);
});

test('biblioteca: cria, atualiza e exclui', async () => {
  const { db } = await start(sample);
  await db.saveLibraryItem({ id: '2', title: 'B' });
  await db.saveLibraryItem({ id: '1', title: 'A2' });
  assert.deepEqual(db.getLibrary().map(i => i.title), ['A2', 'B']);
  await db.deleteLibraryItem('1');
  assert.deepEqual(db.getLibrary().map(i => i.id), ['2']);
});

test('sair limpa os dados e bloqueia gravações', async () => {
  const { db, state } = await start(sample);
  db.dispose();
  assert.equal(state.listener, null);
  assert.deepEqual(db.getAllDailyLogs(), {});
  assert.throws(() => db.updateHabit('gym', true), /não autenticado/);
});

test('leitura negada rejeita em vez de seguir sem dados', async () => {
  const fake = fakeDatabase(sample);
  fake.state.failRead = true;
  await assert.rejects(createDB(fake.database).init('u1'), /PERMISSION_DENIED/);
});
