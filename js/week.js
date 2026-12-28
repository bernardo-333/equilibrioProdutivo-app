// Resumo da semana por hábito: quanto foi feito e como isso se compara ao normal da pessoa.
import { calcDayPct, getActiveHabits, isHabitActiveOn } from './habits.js';
import { STREAK_MIN_PCT, isPerfectDay, keepsStreak } from './day-rules.js';
import { averageMood, averageSleep } from './metrics.js';
import { addDays, getMonday, isWeekend } from './utils.js';

const BASELINE_WEEKS = 4;
const MIN_BASELINE_DAYS = 5; // menos que isso não dá para dizer o que é normal
const MIN_WEEK_DAYS = 2;
const CHANGE_POINTS = 20;
const GOOD_PCT = 80;
const MEDIUM_PCT = 50;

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

// Dias que entram na média: descanso, futuro e fim de semana não feito ficam de fora
function countedDates(monday, { allLogs, today, firstDate }) {
    return weekDates(monday).filter(date => {
        const log = allLogs[date];
        if (log?.rest_day || !firstDate || date < firstDate || date > today) return false;
        return keepsStreak(log, date) || (date < today && !isWeekend(date));
    });
}

function averagePct(dates, allLogs) {
    if (!dates.length) return null;
    return Math.round(dates.reduce((sum, date) => sum + calcDayPct(allLogs[date], date), 0) / dates.length);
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

function averageWater(allLogs, dates) {
    const liters = dates.map(d => Number(allLogs[d]?.water || 0)).filter(Boolean);
    return liters.length ? Math.round(liters.reduce((a, b) => a + b, 0) / liters.length * 10) / 10 : null;
}

function summarizeRoutine(allLogs, dates) {
    const logs = dates.map(d => allLogs[d]).filter(Boolean);
    const level = (name) => (name === '—' ? null : name);
    return {
        wake: averageWake(allLogs, dates),
        sleep: level(averageSleep(logs)),
        mood: level(averageMood(logs)),
        water: averageWater(allLogs, dates)
    };
}

function habitStatus({ done, total }, change) {
    if (!total) return 'unknown';
    const pct = done / total * 100;
    if (pct >= GOOD_PCT) return 'good';
    return pct < MEDIUM_PCT || (change !== null && change <= -CHANGE_POINTS) ? 'below' : 'medium';
}

export function summarizeWeek(allLogs, monday, today) {
    const context = { allLogs, today, firstDate: Object.keys(allLogs).sort()[0] };
    const dates = weekDates(monday);
    const previousMonday = addDays(monday, -7);
    const baselineDates = Array.from({ length: BASELINE_WEEKS }, (_, i) => weekDates(addDays(monday, -7 * (i + 1)))).flat();

    const habits = getActiveHabits().map(habit => {
        const week = countHabit(habit, dates, context);
        const baseline = countHabit(habit, baselineDates, context);
        const baselinePct = baseline.total >= MIN_BASELINE_DAYS ? Math.round(baseline.done / baseline.total * 100) : null;
        const change = baselinePct !== null && week.total >= MIN_WEEK_DAYS
            ? Math.round((week.done / week.total - baseline.done / baseline.total) * 100) : null;
        return {
            id: habit.id,
            name: habit.name,
            ...week,
            baselinePct,
            change,
            status: habitStatus(week, change),
            daysLeft: dates.filter((d, i) => week.states[i] === 'pending' && !isWeekend(d)).length,
            canMarkToday: week.states[dates.indexOf(today)] === 'pending'
        };
    });

    const byStatus = (status) => habits.filter(h => h.status === status);
    const rate = (h) => h.done / h.total;
    const worstFirst = (a, b) => rate(a) - rate(b) || (a.change ?? 0) - (b.change ?? 0);
    const below = byStatus('below').sort(worstFirst);
    const medium = byStatus('medium').sort(worstFirst);

    const counted = countedDates(monday, context);
    const [bestDay] = counted
        .map(date => ({ date, pct: calcDayPct(allLogs[date], date) }))
        .filter(d => d.pct >= STREAK_MIN_PCT)
        .sort((a, b) => b.pct - a.pct);
    const [mostImproved] = habits.filter(h => h.change >= CHANGE_POINTS).sort((a, b) => b.change - a.change);

    return {
        monday,
        pct: averagePct(counted, allLogs),
        previousPct: averagePct(countedDates(previousMonday, context), allLogs),
        habits,
        below,
        medium,
        good: byStatus('good'),
        unknown: byStatus('unknown'),
        focus: below[0] || medium[0] || null,
        countedDays: counted.length,
        streakDays: counted.filter(d => keepsStreak(allLogs[d], d)).length,
        perfectDays: counted.filter(d => isPerfectDay(allLogs[d], d)).length,
        bestDay: bestDay || null,
        everyDay: habits.filter(h => h.total >= MIN_WEEK_DAYS && h.done === h.total),
        mostImproved: mostImproved || null,
        routine: summarizeRoutine(allLogs, dates),
        previousRoutine: summarizeRoutine(allLogs, weekDates(previousMonday))
    };
}

// Segunda e terça ainda têm poucos dias, então mostram a semana passada
export function getReferenceMonday(today) {
    const monday = getMonday(today);
    return today <= addDays(monday, 1) ? addDays(monday, -7) : monday;
}
