// Hábitos do usuário e o cálculo de conclusão do dia, em um só lugar.
export const DEFAULT_HABITS = [
    { id: 'wakeup_early', name: 'Acordar cedo', icon: 'wb_sunny' },
    { id: 'gym', name: 'Academia', icon: 'fitness_center' },
    { id: 'breakfast', name: 'Café da manhã', icon: 'coffee' },
    { id: 'lunch', name: 'Almoço', icon: 'restaurant' },
    { id: 'study_dio', name: 'Estudos DIO', icon: 'school' },
    { id: 'reading', name: 'Leitura', icon: 'menu_book' },
    { id: 'dinner', name: 'Janta', icon: 'restaurant_menu' },
    { id: 'fill_notion', name: 'Preencher Notion', icon: 'edit_note' }
];

let habits = DEFAULT_HABITS;

// Sem hábitos salvos, usa uma cópia dos padrões (a tela de hábitos altera a lista)
export const setHabits = (saved) => { habits = saved || structuredClone(DEFAULT_HABITS); };

// Inclui os removidos, que continuam valendo no histórico
export const getAllHabits = () => habits;
export const getActiveHabits = () => habits.filter(h => !h.deletedAt);
export const isHabitActiveOn = (h, dateStr) =>
    (!h.createdAt || h.createdAt <= dateStr) && (!h.deletedAt || dateStr < h.deletedAt);
export const getHabitsForDate = (dateStr) => habits.filter(h => isHabitActiveOn(h, dateStr));

export function calcDayPct(log, dateStr) {
    if (!log) return 0;
    if (log.rest_day) return 100;
    const dayHabits = getHabitsForDate(dateStr);
    if (!dayHabits.length) return 0;
    const done = dayHabits.filter(h => log.habits?.[h.id]).length;
    return Math.round((done / dayHabits.length) * 100);
}
