// Resumo da semana por hábito, comparando a pessoa com ela mesma.
import { calcDayPct, getActiveHabits, isHabitActiveOn } from './habits.js';
import { keepsStreak } from './day-rules.js';
import { addDays, getMonday, isWeekend } from './utils.js';

const BASELINE_WEEKS = 4;
const MIN_BASELINE_DAYS = 5; // menos que isso não dá para dizer o que é normal
const MIN_WEEK_DAYS = 2;
const CHANGE_POINTS = 20;

export const weekDates = (monday) => Array.from({ length: 7 }, (_, i) => addDays(monday, i));

// 'miss' é o único estado que pesa contra: descanso, fim de semana e hoje ficam de fora
function habitState(habit, date, { allLogs, today, firstDate }) {
    const log = allLogs[date];
    if (!isHabitActiveOn(habit, date)) return 'off';
    if (log?.rest_day) return 'rest';
    if (log?.habits?.[habit.id]) return 'done';
    if (date >= today) return 'pending';
    return isWeekend(date) || !firstDate || date < firstDate ? 'off' : 'miss';
}

function countHabit(habit, dates, context) {
    const states = dates.map(date => habitState(habit, date, context));
    const done = states.filter(s => s === 'done').length;
    return { states, done, total: done + states.filter(s => s === 'miss').length };
}

function weekPct(monday, { allLogs, today, firstDate }) {
    const counted = weekDates(monday).filter(date => {
        const log = allLogs[date];
        if (log?.rest_day || !firstDate || date < firstDate || date > today) return false;
        return keepsStreak(log, date) || (date < today && !isWeekend(date));
    });
    if (!counted.length) return null;
    return Math.round(counted.reduce((sum, date) => sum + calcDayPct(allLogs[date], date), 0) / counted.length);
}

export const toMinutes = (time) => {
    const [h, m] = time.split(':').map(Number);
    return h * 60 + m;
};
export const toTime = (minutes) =>
    `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

export function averageWake(allLogs, dates) {
    const times = dates.map(d => allLogs[d]?.wake_time).filter(Boolean).map(toMinutes);
    return times.length ? Math.round(times.reduce((a, b) => a + b, 0) / times.length) : null;
}

export function summarizeWeek(allLogs, monday, today) {
    const context = { allLogs, today, firstDate: Object.keys(allLogs).sort()[0] };
    const previousMonday = addDays(monday, -7);
    const baselineDates = Array.from({ length: BASELINE_WEEKS }, (_, i) => weekDates(addDays(monday, -7 * (i + 1)))).flat();

    const habits = getActiveHabits().map(habit => {
        const week = countHabit(habit, weekDates(monday), context);
        const baseline = countHabit(habit, baselineDates, context);
        const comparable = week.total >= MIN_WEEK_DAYS && baseline.total >= MIN_BASELINE_DAYS;
        const change = comparable ? Math.round((week.done / week.total - baseline.done / baseline.total) * 100) : null;
        const status = !comparable ? 'unknown' : change <= -CHANGE_POINTS ? 'below' : change >= CHANGE_POINTS ? 'improved' : 'steady';
        return { id: habit.id, name: habit.name, ...week, change, status };
    });

    return {
        monday,
        pct: weekPct(monday, context),
        previousPct: weekPct(previousMonday, context),
        wake: averageWake(allLogs, weekDates(monday)),
        previousWake: averageWake(allLogs, weekDates(previousMonday)),
        habits,
        below: habits.filter(h => h.status === 'below').sort((a, b) => a.change - b.change),
        improved: habits.filter(h => h.status === 'improved').sort((a, b) => b.change - a.change),
        steady: habits.filter(h => h.status === 'steady' || h.status === 'unknown'),
        hasComparison: habits.some(h => h.status !== 'unknown')
    };
}

// Segunda e terça ainda têm poucos dias, então mostram a semana passada
export function getReferenceMonday(today) {
    const monday = getMonday(today);
    return today <= addDays(monday, 1) ? addDays(monday, -7) : monday;
}
