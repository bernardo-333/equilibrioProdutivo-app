// Datas e resumo de um mês. Meses são textos no formato AAAA-MM.
import { addDays, getMonday, parseDateKey } from './utils.js';
import { getWeekPct, summarizePeriod, weekDates } from './week.js';

export const getMonthKey = (dateStr) => dateStr.slice(0, 7);

export function addMonths(month, amount) {
    const [year, number] = month.split('-').map(Number);
    const index = year * 12 + number - 1 + amount;
    return `${Math.floor(index / 12)}-${String(index % 12 + 1).padStart(2, '0')}`;
}

export function monthDates(month) {
    const [year, number] = month.split('-').map(Number);
    return Array.from({ length: new Date(year, number, 0).getDate() }, (_, i) => `${month}-${String(i + 1).padStart(2, '0')}`);
}

// Espaços vazios antes do dia 1, com a semana começando na segunda
export const monthOffset = (month) => (parseDateKey(`${month}-01`).getDay() + 6) % 7;

// Meses para onde dá para navegar: do primeiro registro até o atual
export function getMonthLimits(allLogs, today) {
    const last = getMonthKey(today);
    const first = Object.keys(allLogs).sort()[0];
    return { first: first && getMonthKey(first) < last ? getMonthKey(first) : last, last };
}

export function summarizeMonth(allLogs, month, today) {
    const previousDates = monthDates(addMonths(month, -1));
    return summarizePeriod(allLogs, { dates: monthDates(month), previousDates, baselineDates: previousDates }, today);
}

// Semanas que tocam o mês, sempre inteiras: o valor é o mesmo que aparece ao abrir a semana
export function monthWeeks(allLogs, month, today) {
    const dates = monthDates(month);
    const weeks = [];
    for (let monday = getMonday(dates[0]); monday <= dates.at(-1); monday = addDays(monday, 7)) {
        weeks.push({ monday, sunday: weekDates(monday).at(-1), pct: getWeekPct(allLogs, monday, today), isFuture: monday > today });
    }
    return weeks;
}
