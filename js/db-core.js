// Camada de dados. Um único listener mantém em memória a cópia mais recente dos dados
// do usuário; as leituras saem dela, sem rede. O SDK aplica cada gravação nessa cópia
// na hora e a desfaz sozinho se o servidor recusar, então a interface não precisa esperar.
const STORAGE_KEY = 'equilibrio_produtivo_data';

const initialState = {
  daily_logs: {},
  finances: {
    transactions: [],
    balance: 0
  },
  learning: [],
  kanban: {
    ideas: [],
    doing: [],
    done: []
  },
  settings: {
    accent_color: '#72fe8f'
  }
};

function getLocalDb() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return JSON.parse(JSON.stringify(initialState));
  try {
    const parsed = JSON.parse(data);
    return {
      daily_logs: parsed.daily_logs || {},
      finances: parsed.finances || { transactions: [], balance: 0 },
      learning: Array.isArray(parsed.learning) ? parsed.learning : [],
      kanban: parsed.kanban || { ideas: [], doing: [], done: [] },
      settings: parsed.settings || { accent_color: '#72fe8f' }
    };
  } catch (e) {
    return JSON.parse(JSON.stringify(initialState));
  }
}

const formatDateKeyLocal = (dateObj = new Date()) => {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const getTodayStr = () => formatDateKeyLocal(new Date());

const BLANK_LOG = { habits: {}, mood: null, sleep: null, water: 0, screen_time: 0, rest_day: false };

// O Realtime Database devolve um objeto quando a lista tem posições vazias
const toList = (value) => (value ? Object.values(value).filter(Boolean) : []);

export function createDB(getDatabase) {
  let uid = null;
  let snapshot = null;
  let stopListening = null;

  const read = (path) => (snapshot ? snapshot.child(path).val() : null);

  const refTo = (path) => {
    if (!uid) throw new Error('Usuário não autenticado');
    return getDatabase().ref(`users/${uid}/${path}`);
  };

  // Resolve com true/false. Erros são avisados em um só lugar, via DB.onWriteError.
  const track = (promise) => promise.then(
    () => true,
    (err) => {
      console.error('[DB] Erro ao gravar', err);
      DB.onWriteError?.(err);
      return false;
    }
  );
  const set = (path, value) => track(refTo(path).set(value));
  const update = (path, value) => track(refTo(path).update(value));

  const DB = {
    onWriteError: null,

    // Resolve quando os dados chegam; rejeita se a leitura for negada.
    init: async (userId) => {
      DB.dispose();
      uid = userId;
      const rootRef = getDatabase().ref(`users/${userId}`);

      await new Promise((resolve, reject) => {
        const onValue = rootRef.on('value', (snap) => {
          snapshot = snap;
          resolve();
        }, reject);
        stopListening = () => rootRef.off('value', onValue);
      });

      // Primeiro acesso: leva os dados locais para a nuvem
      if (uid === userId && !snapshot.exists()) track(rootRef.set(getLocalDb()));
    },

    dispose: () => {
      stopListening?.();
      stopListening = null;
      snapshot = null;
      uid = null;
    },

    // -- Settings --
    getSettings: () => read('settings') || { accent_color: '#72fe8f' },
    saveSettings: (settings) => update('settings', settings),

    // -- Custom Habits --
    getHabits: () => read('settings/habits'),
    saveHabits: (habits) => set('settings/habits', habits),

    // -- Daily Logs / Habits --
    getDailyLog: (dateStr) => read(`daily_logs/${dateStr}`),
    // Como getDailyLog, mas com valores padrão quando o dia ainda não tem registro
    getDayLog: (dateStr) => ({ ...BLANK_LOG, habits: {}, ...DB.getDailyLog(dateStr) }),
    getTodayLog: () => DB.getDayLog(getTodayStr()),
    getAllDailyLogs: () => read('daily_logs') || {},
    getMonthlyLogs: (yearMonth) => Object.fromEntries(
      Object.entries(DB.getAllDailyLogs()).filter(([date]) => date.startsWith(yearMonth))
    ),

    // Usa update para não sobrescrever os outros campos do dia
    updateHabit: (habitId, isCompleted, date = getTodayStr()) =>
      update(`daily_logs/${date}/habits`, { [habitId]: isCompleted }),
    updateDailyMetrics: (metric, value, date = getTodayStr()) =>
      update(`daily_logs/${date}`, { [metric]: value }),
    updateDay: (date, fields) => update(`daily_logs/${date}`, fields),

    // -- Finance --
    getEmergencyFund: () => Number(read('finances/emergency_fund') || 0),
    saveEmergencyFund: (value) => set('finances/emergency_fund', Number(value)),

    // -- Library (Livros & Cursos) --
    getLibrary: () => toList(read('learning')),
    saveLibraryItem: (item) => {
      const list = DB.getLibrary();
      const idx = list.findIndex(i => i.id === item.id);
      if (idx >= 0) list[idx] = item;
      else list.push(item);
      return set('learning', list);
    },
    deleteLibraryItem: (itemId) => set('learning', DB.getLibrary().filter(i => i.id !== itemId)),

    // -- Kanban --
    getKanbanData: () => {
      const data = read('kanban') || {};
      return { ideas: toList(data.ideas), doing: toList(data.doing), done: toList(data.done) };
    },
    saveKanbanData: (kanbanData) => set('kanban', kanbanData)
  };

  return DB;
}
