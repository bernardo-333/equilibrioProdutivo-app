import { escapeHtml } from '../utils.js';
import { STREAK_MIN_PCT } from '../day-rules.js';
import { GOOD_PCT, MEDIUM_PCT } from '../week.js';
import { tab } from './kanban-view.js';
import {
    focusCard, formatDay, formatWater, habitGroups, habitNote, highlightList, icon, moneySpent, MOODS,
    pctBars, plural, routineFacts, sectionTitle, shortDate, SLEEPS, summaryTop
} from './summary-parts.js';

const WEEKDAYS_FROM_MONDAY = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
export const formatMonth = (month) => formatDay(`${month}-01`, { month: 'long', year: 'numeric' }).replace(' de ', ' ').replace(/^./, c => c.toUpperCase());

// ─── Calendário ─────────────────────────────────────────────────────────────

// O texto de cada nível foi escolhido para ser legível nas quatro cores de destaque
const LEVELS = {
    empty: 'bg-white/[0.04] text-on-surface-variant',
    low: 'bg-primary/20 text-white',
    medium: 'bg-primary/40 text-white',
    good: 'bg-primary/75 text-black',
    full: 'bg-primary text-black',
    rest: 'bg-amber-300 text-black',
    miss: 'border border-white/25 text-on-surface-variant',
    future: 'text-on-surface-variant/40'
};

function dayLook(day) {
    if (day.isFuture) return { level: 'future', label: 'ainda por vir' };
    if (day.isRestDay) return { level: 'rest', mark: icon('hotel', '', 13), label: 'descanso' };
    if (day.isPerfect) return { level: 'full', mark: icon('local_fire_department', '', 13), label: 'dia perfeito' };
    if (!day.hasLog || !day.pct) return { level: 'empty', label: day.hasLog ? '0%' : 'sem registro' };
    const level = day.pct >= GOOD_PCT ? 'good' : day.pct >= MEDIUM_PCT ? 'medium' : 'low';
    return { level, label: `${day.pct}%` };
}

const HABIT_LOOKS = {
    done: { level: 'full', mark: icon('check', '', 13), label: 'feito' },
    miss: { level: 'miss', label: 'não feito' },
    rest: { level: 'rest', mark: icon('hotel', '', 13), label: 'descanso' },
    off: { level: 'empty', label: 'não conta' }
};

function calendarCell(day, state) {
    const { level, mark = '', label } = state && !day.isFuture ? HABIT_LOOKS[state] || HABIT_LOOKS.off : dayLook(day);
    const missingWake = !state && day.needsWake && day.hasLog;
    return `
        <button data-day="${day.date}" data-level="${level}" ${day.isFuture ? 'disabled' : `onclick="window.openDaySummary('${day.date}')"`} aria-label="${formatDay(day.date, { day: 'numeric', month: 'long' })}: ${label}${missingWake ? ', falta a hora que acordou' : ''}" class="relative aspect-square rounded-xl flex flex-col items-center justify-center leading-none text-[13px] font-bold active:scale-95 transition-transform lg:hover:ring-2 lg:hover:ring-white/40 ${LEVELS[level]} ${day.isToday ? 'ring-2 ring-white' : ''}">
            <span>${Number(day.date.slice(8))}</span>${mark}
            ${missingWake ? `<span class="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-300 text-black flex items-center justify-center">${icon('schedule', '', 12)}</span>` : ''}
        </button>`;
}

function legend(filtered) {
    const items = filtered
        ? [['full', 'Feito', icon('check', '', 11)], ['miss', 'Não feito'], ['rest', 'Descanso', icon('hotel', '', 11)]]
        : [['low', `Até ${MEDIUM_PCT - 1}%`], ['medium', `${MEDIUM_PCT} a ${GOOD_PCT - 1}%`], ['good', `${GOOD_PCT}% ou mais`], ['full', 'Perfeito', icon('local_fire_department', '', 11)], ['rest', 'Descanso', icon('hotel', '', 11)]];
    return `<p class="flex flex-wrap gap-x-3 gap-y-1.5 mt-4 text-[11px] text-on-surface-variant" aria-hidden="true">${items.map(([level, label, mark = '']) =>
        `<span class="flex items-center gap-1.5"><span class="w-4 h-4 rounded flex items-center justify-center ${LEVELS[level]}">${mark}</span>${label}</span>`).join('')}</p>`;
}

function calendarCard({ days, offset, summary, habit }) {
    return `
        <section id="month-calendar" class="bg-surface-container-low rounded-3xl border border-white/6 p-4 sm:p-5">
            ${habit ? `
            <div class="flex items-baseline justify-between gap-3 mb-3">
                <h2 class="text-base font-extrabold font-headline min-w-0 truncate">${escapeHtml(habit.name)}</h2>
                <p id="month-habit-count" class="flex-none text-sm font-bold">${habit.total ? `${habit.done} de ${plural(habit.total, 'dia', 'dias')}` : 'Sem dias para avaliar'}</p>
            </div>` : ''}
            <div class="grid grid-cols-7 text-center text-[11px] font-bold text-on-surface-variant mb-2" aria-hidden="true">${WEEKDAYS_FROM_MONDAY.map(d => `<span>${d}</span>`).join('')}</div>
            <div class="grid grid-cols-7 gap-1.5">${'<span></span>'.repeat(offset)}${days.map((d, i) => calendarCell(d, habit?.states[i])).join('')}</div>
            ${legend(!!habit)}
            ${summary.countedDays || habit ? '' : '<p class="text-sm text-on-surface-variant mt-3">Toque em um dia para ver ou preencher.</p>'}
        </section>`;
}

// ─── Seu mês ────────────────────────────────────────────────────────────────

function habitRow(habit) {
    const pct = habit.total ? Math.round(habit.done / habit.total * 100) : 0;
    const note = habitNote(habit);
    return `
        <button data-month-habit="${habit.id}" onclick="window.filterMonth('${habit.id}', true)" aria-label="${escapeHtml(habit.name)}: ${habit.done} de ${habit.total} dias. Ver no calendário" class="w-full py-2.5 text-left">
            <span class="flex items-baseline justify-between gap-3"><span class="text-sm font-bold min-w-0 truncate">${escapeHtml(habit.name)}</span><span class="flex-none text-xs font-bold text-on-surface-variant">${habit.total ? `${habit.done}/${habit.total}` : '—'}</span></span>
            ${habit.total ? `<span class="relative block h-1.5 rounded-full bg-white/10 overflow-hidden mt-1.5"><span class="absolute inset-y-0 left-0 rounded-full bg-primary" style="width: ${pct}%"></span></span>` : ''}
            ${note ? `<span class="block text-[11px] text-on-surface-variant mt-1">${note}</span>` : ''}
        </button>`;
}

const weekLabel = ({ monday, sunday }) => `${Number(monday.slice(8))}–${Number(sunday.slice(8))}`;

const monthSummary = ({ summary, weeks, isCurrent }) => `
    <section id="month-summary" class="min-w-0">
        <h2 class="text-lg font-extrabold font-headline">${isCurrent ? 'Seu mês' : 'Como foi o mês'}</h2>
        ${summaryTop(summary, isCurrent, 'month')}
        ${summary.countedDays ? `
        ${sectionTitle('Semana a semana')}
        ${pctBars(weeks.map(w => ({
            key: w.monday,
            pct: w.pct,
            label: weekLabel(w),
            title: `${shortDate(w.monday)} a ${shortDate(w.sunday)}`,
            action: w.isFuture ? '' : `window.openWeekSummary('${w.monday}')`
        })), { showAll: true })}` : ''}
        ${focusCard(summary, isCurrent, (id) => `window.quickHabit('${id}')`, 'month')}
        ${sectionTitle('Seus hábitos')}
        <p class="text-sm text-on-surface-variant mt-0.5">Toque em um hábito para ver os dias no calendário.</p>
        ${habitGroups(summary, habitRow)}
        ${moneySpent(summary, 'month')}
        ${highlightList(summary, { day: 'numeric', month: 'long' })}
        ${routineFacts(summary, 'month')}
    </section>`;

// ─── Diário de bordo ────────────────────────────────────────────────────────

function diaryRow({ day, log }) {
    const details = [
        log.wake_time,
        SLEEPS[log.sleep] && `Sono ${SLEEPS[log.sleep].toLowerCase()}`,
        MOODS[log.mood],
        Number(log.water) ? formatWater(log.water) : ''
    ].filter(Boolean).map(escapeHtml).join(' · ');
    const strong = day.isRestDay ? 'text-amber-200' : day.pct >= STREAK_MIN_PCT ? 'accent-text' : 'text-white';
    return `
        <li><button data-diary="${day.date}" onclick="window.openDaySummary('${day.date}')" class="w-full flex items-center gap-3 px-4 py-3 text-left active:bg-white/5 transition-colors">
            <span class="w-9 flex-none text-center leading-none"><span class="block text-lg font-extrabold font-headline">${Number(day.date.slice(8))}</span><span class="block text-[11px] text-on-surface-variant mt-1">${formatDay(day.date, { weekday: 'short' }).replace('.', '')}</span></span>
            <span class="flex-1 min-w-0"><span class="block text-sm leading-snug ${details ? '' : 'text-on-surface-variant'}">${details || 'Sem detalhes'}</span>${day.needsWake ? '<span class="block text-[11px] text-amber-200 mt-0.5">Falta a hora que acordou</span>' : ''}</span>
            <span class="flex-none text-sm font-extrabold ${strong}">${day.isRestDay ? 'Descanso' : `${day.pct}%`}</span>
            ${icon('chevron_right', 'text-on-surface-variant/60')}
        </button></li>`;
}

const diary = ({ entries, isOpen }) => `
    <section id="month-diary" class="rounded-3xl bg-surface-container-low border border-white/6 overflow-hidden mt-8">
        <button onclick="window.toggleMonthDiary()" aria-expanded="${isOpen}" class="w-full flex items-center gap-3 px-5 py-4 text-left">
            <span class="flex-1 min-w-0"><span class="block text-base font-extrabold font-headline">Diário de bordo</span><span class="block text-sm text-on-surface-variant">${entries.length ? plural(entries.length, 'dia registrado', 'dias registrados') : 'Nenhum dia registrado'}</span></span>
            <span class="material-symbols-outlined text-on-surface-variant transition-transform ${isOpen ? 'rotate-180' : ''}">expand_more</span>
        </button>
        ${isOpen && entries.length ? `<ul class="divide-y divide-white/5 border-t border-white/5">${entries.map(diaryRow).join('')}</ul>` : ''}
    </section>`;

// ─── Tela ───────────────────────────────────────────────────────────────────

export function getMonthHTML(data) {
    const { month, summary, habit, hasOlder, hasNewer } = data;
    const arrow = (enabled, step, mark, label) => `
        <button ${enabled ? `onclick="window.changeMonth(${step})"` : 'disabled'} aria-label="${label}" class="w-10 h-10 rounded-full flex items-center justify-center ${enabled ? 'bg-surface-highest' : 'opacity-30'}">${mark}</button>`;
    return `
        <div class="pt-4 sm:pt-0 pb-12">
            <button onclick="window.leaveMonth()" class="h-10 -ml-1 flex items-center gap-1 text-sm font-bold accent-text">${icon('chevron_left', '', 20)}Voltar</button>
            <div class="flex items-center justify-between gap-3 mt-1">
                <h1 id="month-title" class="text-xl min-[360px]:text-2xl font-extrabold font-headline tracking-tight">${formatMonth(month)}</h1>
                <div class="flex gap-1">${arrow(hasOlder, -1, icon('chevron_left', 'text-on-surface-variant', 20), 'Mês anterior')}${arrow(hasNewer, 1, icon('chevron_right', 'text-on-surface-variant', 20), 'Mês seguinte')}</div>
            </div>
            <div id="month-filters" class="flex gap-2 overflow-x-auto hide-scrollbar -mx-6 px-6 mt-4 lg:mx-0 lg:px-0 lg:flex-wrap">
                ${tab('Todos', !habit, 'window.filterMonth(null)', 'data-filter="all"')}
                ${summary.habits.map(h => tab(escapeHtml(h.name), h.id === habit?.id, `window.filterMonth('${h.id}')`, `data-filter="${h.id}"`)).join('')}
            </div>
            <div class="grid mt-4 gap-8 lg:grid-cols-2 lg:items-start">
                <div class="min-w-0 lg:sticky lg:top-28">${calendarCard(data)}</div>
                <div class="min-w-0">${monthSummary(data)}${diary(data)}</div>
            </div>
        </div>`;
}
