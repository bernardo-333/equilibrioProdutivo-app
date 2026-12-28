import { DB } from '../database.js';
import { calcDayPct, getActiveHabits, getHabitsForDate } from '../habits.js';
import { calcStreak, isPerfectDay, needsWakeTime } from '../day-rules.js';
import { getReferenceMonday, summarizeWeek, weekDates } from '../week.js';
import { getSnapMessage } from '../snap-message.js';
import { addDays, formatDateKey, getMonday, isWeekend } from '../utils.js';
import { closeSheet, openSheet } from '../sheet.js';
import { getDaySummaryHTML, getSnapHTML, getWakePromptHTML, getWeekSummaryHTML } from '../views/snap-view.js';

const WEEKS_SHOWN = 5;
const WAKE_DAYS_SHOWN = 14;

let selectedMonday = null; // semana escolhida no carrossel; null = atual
let lastRender = null;     // para comemorar só quando o dia vira perfeito
let celebratedDate = null; // uma comemoração por dia
let reopenWeek = null;    // semana a reabrir depois de informar a hora
let pendingHabit = null;   // hábito tocado antes de informar a hora de acordar

const today = () => formatDateKey();
const renderHome = () => window.app?.renderTab('tab-dashboard');

function describeDay(date, log) {
    return {
        date,
        pct: calcDayPct(log, date),
        hasLog: !!log,
        isRestDay: !!log?.rest_day,
        isPerfect: isPerfectDay(log, date),
        needsWake: needsWakeTime(log, date),
        isToday: date === today(),
        isFuture: date > today()
    };
}

function getReferenceWeek(allLogs) {
    const monday = getReferenceMonday(today());
    return {
        summary: summarizeWeek(allLogs, monday, today()),
        isLastWeek: monday !== getMonday(today())
    };
}

const shownMondays = () => Array.from({ length: WEEKS_SHOWN }, (_, i) => addDays(getMonday(today()), -7 * (WEEKS_SHOWN - 1 - i)));
const selectedIndex = () => {
    const index = shownMondays().indexOf(selectedMonday);
    return index >= 0 ? index : WEEKS_SHOWN - 1;
};

export function renderSnap(allLogs) {
    const date = today();
    const log = allLogs[date];
    const day = describeDay(date, log);
    const streak = calcStreak(allLogs, date);
    const habits = getActiveHabits();
    const pending = day.isRestDay ? [] : habits.filter(h => !log?.habits?.[h.id]);
    const yesterday = addDays(date, -1);
    const yesterdayLog = allLogs[yesterday];

    const message = getSnapMessage({
        isRestDay: day.isRestDay,
        isPerfect: day.isPerfect,
        needsWake: day.needsWake,
        done: habits.length - pending.length,
        total: habits.length,
        streak: streak.current,
        streakDay: !isWeekend(date),
        yesterdayPct: yesterdayLog && !yesterdayLog.rest_day ? calcDayPct(yesterdayLog, yesterday) : null
    });

    if (lastRender?.date === date && !lastRender.isPerfect && day.isPerfect && celebratedDate !== date) {
        celebratedDate = date;
        celebrate(streak);
    }
    lastRender = { date, isPerfect: day.isPerfect };

    return getSnapHTML({
        streak,
        message,
        pending,
        needsWakeChip: day.needsWake,
        weeks: shownMondays().map(monday => weekDates(monday).map(d => describeDay(d, allLogs[d]))),
        selectedWeek: selectedIndex(),
        week: getReferenceWeek(allLogs)
    });
}

// Chamado depois que o HTML entra na página
export function initSnapCarousel() {
    const carousel = document.getElementById('snap-weeks-carousel');
    const mondays = shownMondays();
    carousel.scrollLeft = selectedIndex() * carousel.clientWidth;

    let frame = null;
    carousel.addEventListener('scroll', () => {
        if (frame) return;
        frame = requestAnimationFrame(() => {
            frame = null;
            if (!carousel.clientWidth) return;
            const index = Math.round(carousel.scrollLeft / carousel.clientWidth);
            selectedMonday = index === WEEKS_SHOWN - 1 ? null : mondays[index];
            document.querySelectorAll('[data-week-dot]').forEach((dot, i) => {
                dot.classList.toggle('bg-primary', i === index);
                dot.classList.toggle('bg-white/20', i !== index);
            });
        });
    }, { passive: true });
}

function celebrate({ current, record }) {
    document.getElementById('celebration')?.remove();
    const host = document.createElement('div');
    host.id = 'celebration';
    host.setAttribute('role', 'status');
    const colors = ['var(--accent-color)', '#fbbf24', '#ffffff'];
    host.innerHTML = `
        ${Array.from({ length: 28 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${colors[i % 3]};animation-delay:${Math.random() * 0.4}s"></i>`).join('')}
        <div class="celebration-card">
            <span class="material-symbols-outlined" style="font-size: 44px; font-variation-settings: 'FILL' 1;">local_fire_department</span>
            <strong>Dia perfeito!</strong>
            <span>${current > 1 && current === record ? `${current} dias, seu recorde!` : `Ofensiva de ${current} ${current === 1 ? 'dia' : 'dias'}`}</span>
        </div>`;
    document.body.appendChild(host);
    setTimeout(() => host.remove(), 2600);
}

// ─── Ações ──────────────────────────────────────────────────────────────────

window.quickHabit = (habitId, weekToReopen = null) => {
    if (needsWakeTime(DB.getDailyLog(today()), today())) {
        pendingHabit = habitId;
        reopenWeek = weekToReopen;
        openSheet(getWakePromptHTML());
        return;
    }
    DB.updateHabit(habitId, true, today());
    renderHome();
    if (weekToReopen) window.openWeekSummary(weekToReopen);
};

window.openWakePrompt = () => {
    pendingHabit = null;
    reopenWeek = null;
    openSheet(getWakePromptHTML());
};

window.saveWakePrompt = () => {
    const input = document.getElementById('input-quick-wake');
    if (!input.value) {
        window.showToast('Informe a hora que você acordou.', 'error');
        input.focus();
        return;
    }
    DB.updateDailyMetrics('wake_time', input.value, today());
    if (pendingHabit) DB.updateHabit(pendingHabit, true, today());
    pendingHabit = null;
    closeSheet();
    renderHome();
    if (reopenWeek) window.openWeekSummary(reopenWeek);
    reopenWeek = null;
};

window.markFocusToday = (habitId) => window.quickHabit(habitId, getMonday(today()));

window.openWeekSummary = (monday = getReferenceMonday(today())) => {
    const allLogs = DB.getAllDailyLogs();
    const currentMonday = getMonday(today());
    const firstDate = Object.keys(allLogs).sort()[0] || today();
    openSheet(getWeekSummaryHTML({
        summary: summarizeWeek(allLogs, monday, today()),
        days: weekDates(monday).map(d => describeDay(d, allLogs[d])),
        isCurrent: monday === currentMonday,
        isLastWeek: monday === addDays(currentMonday, -7),
        olderMonday: monday > getMonday(firstDate) ? addDays(monday, -7) : null,
        newerMonday: monday < currentMonday ? addDays(monday, 7) : null
    }));
};

window.openDaySummary = (date, fromWeek = false) => {
    const allLogs = DB.getAllDailyLogs();
    const monday = getMonday(date);
    openSheet(getDaySummaryHTML({
        fromWeek,
        day: describeDay(date, allLogs[date]),
        log: allLogs[date],
        habits: getHabitsForDate(date),
        days: weekDates(monday).map(d => describeDay(d, allLogs[d])),
        summary: summarizeWeek(allLogs, monday, today()),
        wakePoints: Array.from({ length: WAKE_DAYS_SHOWN }, (_, i) => addDays(date, i - WAKE_DAYS_SHOWN + 1))
            .map(d => ({ date: d, time: allLogs[d]?.wake_time || null }))
    }));
};

window.showWakePoint = (label, time) => {
    document.getElementById('wake-readout').innerHTML = `${label}: <strong class="text-white">${time}</strong>`;
};

window.editDay = (date) => {
    closeSheet();
    if (date === today()) return window.openCheckinModal();
    window.app.selectTab('tab-planner');
    window.openDailyDetail(date, true);
};
