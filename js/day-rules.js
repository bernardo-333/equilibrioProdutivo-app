// Regras do dia: quando ele conta, quando é perfeito e como a ofensiva é calculada.
import { calcDayPct } from './habits.js';
import { addDays, isWeekend } from './utils.js';

export const STREAK_MIN_PCT = 80;

// A hora de acordar só é exigida a partir do dia em que a regra passou a valer
let wakeRuleStart = null;
export const setWakeRuleStart = (dateStr) => { wakeRuleStart = dateStr || null; };

export const needsWakeTime = (log, dateStr) =>
    !!wakeRuleStart && dateStr >= wakeRuleStart && !log?.rest_day && !log?.wake_time;

export const keepsStreak = (log, dateStr) =>
    !!log && !log.rest_day && !needsWakeTime(log, dateStr) && calcDayPct(log, dateStr) >= STREAK_MIN_PCT;

export const isPerfectDay = (log, dateStr) => keepsStreak(log, dateStr) && calcDayPct(log, dateStr) === 100;

// Descanso e fim de semana não quebram; hoje só quebra depois que o dia acabar
export function calcStreak(allLogs, today) {
    let current = 0;
    let record = 0;
    const first = Object.keys(allLogs).sort()[0];
    for (let date = first; date && date <= today; date = addDays(date, 1)) {
        const log = allLogs[date];
        if (keepsStreak(log, date)) record = Math.max(record, ++current);
        else if (!log?.rest_day && !isWeekend(date) && date !== today) current = 0;
    }
    return { current, record };
}

// Quantos hábitos faltam para o percentual mínimo da ofensiva
export function missingForStreak(done, total) {
    let needed = 0;
    while (needed < total && Math.round((needed / total) * 100) < STREAK_MIN_PCT) needed++;
    return Math.max(0, needed - done);
}
