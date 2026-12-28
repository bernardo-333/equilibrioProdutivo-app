import { DB } from '../database.js';
import { addMonths, getMonthKey, getMonthLimits, monthDates, monthOffset, monthWeeks, summarizeMonth } from '../month.js';
import { formatDateKey } from '../utils.js';
import { getMonthHTML } from '../views/month-view.js';
import { describeDay } from './snap-controller.js';

// Ficam em memória para sobreviver ao redesenho (por exemplo, depois de editar um dia)
let month = null;
let habitId = null;
let isDiaryOpen = false;

export function resetMonth() {
    month = getMonthKey(formatDateKey());
    habitId = null;
    isDiaryOpen = false;
}

export function renderMonth() {
    const today = formatDateKey();
    const allLogs = DB.getAllDailyLogs();
    const { first, last } = getMonthLimits(allLogs, today);
    month ??= last;

    const summary = summarizeMonth(allLogs, month, today);
    const days = monthDates(month).map(date => describeDay(date, allLogs[date]));
    const root = document.getElementById('month-root');
    const filterScroll = document.getElementById('month-filters')?.scrollLeft || 0;
    root.innerHTML = getMonthHTML({
        month,
        summary,
        days,
        offset: monthOffset(month),
        weeks: monthWeeks(allLogs, month, today),
        habit: summary.habits.find(h => h.id === habitId) || null,
        isCurrent: month === last,
        hasOlder: month > first,
        hasNewer: month < last,
        entries: days.filter(d => d.hasLog).reverse().map(day => ({ day, log: allLogs[day.date] })),
        isOpen: isDiaryOpen
    });
    document.getElementById('month-filters').scrollLeft = filterScroll;
}

window.changeMonth = (step) => {
    month = addMonths(month, step);
    renderMonth();
};

// Vindo da lista de hábitos, o calendário pode estar fora da tela
window.filterMonth = (id, showCalendar = false) => {
    habitId = id;
    renderMonth();
    document.querySelector(`[data-filter="${id || 'all'}"]`)?.scrollIntoView({ inline: 'center', block: 'nearest' });
    if (showCalendar && document.getElementById('month-calendar').getBoundingClientRect().top < 0) window.scrollTo(0, 0);
};

window.toggleMonthDiary = () => {
    isDiaryOpen = !isDiaryOpen;
    renderMonth();
};
