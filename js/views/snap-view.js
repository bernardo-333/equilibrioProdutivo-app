import { escapeHtml, isWeekend, parseDateKey } from '../utils.js';
import { STREAK_MIN_PCT } from '../day-rules.js';
import { toMinutes, toTime } from '../week.js';
import {
    comparePct, fact, focusCard, formatDay, formatWater, habitGroups, habitNote, highlightList, icon, moneySpent, MOODS,
    pctBars, plural, routineFacts, sectionTitle, sheetHeader, shortDate, SLEEPS, summaryTop, WEEKDAYS
} from './summary-parts.js';

const RING = 2 * Math.PI * 16;

const weekBars = (days, { selected, labeled, fromWeek = false }) => pctBars(days.map(d => ({
    key: d.date,
    pct: d.pct,
    label: WEEKDAYS[parseDateKey(d.date).getDay()],
    title: shortDate(d.date),
    isRestDay: d.isRestDay,
    isStrong: d.isToday,
    action: d.isFuture ? '' : `window.openDaySummary('${d.date}', ${fromWeek})`
})), { selected, labeled });

// ─── Snap na tela inicial ───────────────────────────────────────────────────

function dayRing(day) {
    const { date, pct, isToday, isFuture, isRestDay, isPerfect, needsWake, hasLog } = day;
    const weekday = WEEKDAYS[parseDateKey(date).getDay()];
    let fill = 'transparent';
    let inner = `<span class="text-[9px] font-extrabold text-on-surface-variant">${pct}%</span>`;
    let arc = `<circle cx="20" cy="20" r="16" fill="transparent" stroke="var(--accent-color)" stroke-width="3" stroke-linecap="round" stroke-dasharray="${RING}" stroke-dashoffset="${RING * (1 - pct / 100)}" />`;

    if (isRestDay) {
        fill = '#fbbf24'; arc = ''; inner = icon('hotel', 'text-black');
    } else if (isPerfect) {
        fill = 'var(--accent-color)'; arc = ''; inner = icon('local_fire_department', 'text-black', 20);
    } else if (isFuture || (!hasLog && !isToday && isWeekend(date))) {
        arc = ''; inner = '';
    } else if (pct === 0) {
        arc = '';
    }

    const label = `${formatDay(date, { weekday: 'long', day: 'numeric' })}: ${isRestDay ? 'descanso' : `${pct}%`}${needsWake ? ', falta a hora que acordou' : ''}`;
    return `
        <button ${isFuture ? 'disabled' : `onclick="window.openDaySummary('${date}')"`} aria-label="${label}" class="flex-1 min-w-0 flex flex-col items-center gap-1 py-1 active:scale-95 transition-transform">
            <span class="text-[10px] font-bold ${isToday ? 'accent-text' : 'text-on-surface-variant'}">${weekday}</span>
            <span class="relative w-9 h-9 flex items-center justify-center rounded-full ${isToday ? 'ring-2 ring-primary/40 ring-offset-2 ring-offset-surface-container-low' : ''}">
                <svg class="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 40 40" aria-hidden="true">
                    <circle cx="20" cy="20" r="16" fill="${fill}" stroke="rgba(255,255,255,${isFuture ? '0.05' : '0.1'})" stroke-width="3" />${arc}
                </svg>
                <span class="relative flex items-center justify-center">${inner}</span>
                ${needsWake && hasLog ? `<span class="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-300 flex items-center justify-center">${icon('schedule', 'text-black', 12)}</span>` : ''}
            </span>
            <span class="text-[9px] ${isToday ? 'text-white font-bold' : 'text-on-surface-variant/60'}">${parseDateKey(date).getDate()}</span>
        </button>`;
}

function alertRow({ summary, isLastWeek }) {
    const [worst] = summary.below;
    const when = isLastWeek ? 'na semana passada' : 'nesta semana';
    let mark = icon('trending_up', 'text-on-surface-variant');
    let text = 'Ver sua semana por hábito';
    if (worst) {
        mark = icon('trending_down', 'text-amber-300');
        text = `<strong class="text-white">${escapeHtml(worst.name)}</strong> abaixo ${when}: ${worst.done} de ${plural(worst.total, 'dia', 'dias')}`;
    } else if (summary.medium.length) {
        text = `<strong class="text-white">${escapeHtml(summary.medium[0].name)}</strong> pode subir ${when}: ${summary.medium[0].done} de ${plural(summary.medium[0].total, 'dia', 'dias')}`;
    } else if (summary.good.length) {
        mark = icon('check_circle', 'accent-text');
        text = `Todos os hábitos em dia ${when}`;
    }
    return `
        <button id="snap-alert" onclick="window.openWeekSummary()" class="w-full flex items-center gap-3 px-5 py-3.5 border-t border-white/5 text-left active:bg-white/5 transition-colors">
            ${mark}
            <span class="flex-1 text-[13px] text-on-surface-variant leading-snug">${text}</span>
            ${icon('chevron_right', 'text-on-surface-variant/60')}
        </button>`;
}

export function getSnapHTML({ streak, message, weeks, selectedWeek, pending, needsWakeChip, week }) {
    const chipSlots = needsWakeChip ? 2 : 3;
    const hidden = pending.length - chipSlots;
    const chip = 'flex-shrink-0 h-10 px-3.5 rounded-full border text-[13px] font-bold flex items-center gap-1.5 active:scale-95 transition-transform';
    return `
        <div id="snap-card" class="bg-surface-container-low rounded-3xl border border-white/6 overflow-hidden">
            <button onclick="window.openMonth()" aria-label="Ofensiva de ${plural(streak.current, 'dia', 'dias')}, recorde ${streak.record}. Ver mês completo" class="w-full px-5 pt-5 flex items-center justify-between text-left">
                <span class="flex items-center gap-2">
                    ${icon('local_fire_department', streak.current > 0 ? 'accent-text' : 'text-on-surface-variant/40', 32)}
                    <span class="font-headline leading-none"><span id="snap-streak" class="text-3xl font-extrabold tracking-tight">${streak.current}</span> <span class="text-sm font-bold text-on-surface-variant">${streak.current === 1 ? 'dia' : 'dias'}</span></span>
                </span>
                <span class="flex items-center gap-1 text-xs text-on-surface-variant">Recorde <strong class="text-white">${streak.record}</strong>${icon('chevron_right', 'text-on-surface-variant/60')}</span>
            </button>

            <div id="snap-weeks-carousel" class="flex overflow-x-auto hide-scrollbar snap-x snap-mandatory mt-3">
                ${weeks.map((days, i) => `<div data-week-index="${i}" class="min-w-full snap-start px-3 flex">${days.map(dayRing).join('')}</div>`).join('')}
            </div>
            <div class="flex items-center justify-center gap-1 mt-2" aria-hidden="true">
                ${weeks.map((_, i) => `<span data-week-dot="${i}" class="w-1.5 h-1.5 rounded-full ${i === selectedWeek ? 'bg-primary' : 'bg-white/20'}"></span>`).join('')}
            </div>

            <div class="px-5 pt-3 pb-5 space-y-3">
                <p id="snap-message" class="text-[15px] font-semibold leading-snug">${message}</p>
                ${pending.length || needsWakeChip ? `
                <div class="flex gap-2 overflow-x-auto hide-scrollbar -mx-5 px-5">
                    ${needsWakeChip ? `<button onclick="window.openWakePrompt()" class="${chip} border-amber-300/40 bg-amber-300/10 text-amber-200">${icon('schedule', '', 16)} Que horas acordou?</button>` : ''}
                    ${pending.slice(0, chipSlots).map(h => `<button data-quick-habit="${h.id}" onclick="window.quickHabit('${h.id}')" class="${chip} border-white/10 bg-surface-highest"><span class="w-4 h-4 rounded-full border-2 border-on-surface-variant/60 flex-none"></span>${escapeHtml(h.name)}</button>`).join('')}
                    ${hidden > 0 ? `<button onclick="window.openCheckinModal()" aria-label="Ver mais ${hidden} hábitos" class="${chip} border-white/10 text-on-surface-variant">+${hidden}</button>` : ''}
                </div>` : ''}
                <button id="checkin-container" onclick="window.openCheckinModal()" class="w-full h-12 rounded-2xl bg-primary accent-bg font-extrabold text-[15px] active:scale-95 transition-transform">Abrir check-in</button>
            </div>
            ${alertRow(week)}
            <button id="snap-month" onclick="window.openMonth()" class="w-full flex items-center gap-3 px-5 py-3.5 border-t border-white/5 text-left active:bg-white/5 transition-colors">
                ${icon('calendar_month', 'text-on-surface-variant')}
                <span class="flex-1 text-[13px] font-bold">Ver mês completo</span>
                ${icon('chevron_right', 'text-on-surface-variant/60')}
            </button>
        </div>`;
}

// ─── Hora de acordar (rápida) ───────────────────────────────────────────────

export const getWakePromptHTML = () => `
    <h2 class="text-xl font-extrabold font-headline">Que horas você acordou?</h2>
    <p class="text-sm text-on-surface-variant mt-1">O dia só conta com essa informação.</p>
    <input id="input-quick-wake" type="time" class="w-full mt-5 rounded-2xl bg-surface-highest border border-white/10 text-3xl font-extrabold text-center py-4 focus:ring-2 focus:ring-primary/50" style="color-scheme: dark;">
    <button onclick="window.saveWakePrompt()" class="w-full h-14 mt-4 rounded-2xl bg-primary accent-bg font-extrabold active:scale-95 transition-transform">Salvar</button>`;

// ─── Sua semana por hábito ──────────────────────────────────────────────────

const STATE_LABELS = { done: 'feito', miss: 'não feito', rest: 'descanso', pending: 'ainda por vir', off: 'não conta' };
const STATE_MARKS = {
    done: '<span class="w-3 h-3 rounded-full bg-primary"></span>',
    miss: '<span class="w-3 h-3 rounded-full border-2 border-on-surface-variant/60"></span>',
    rest: '<span class="w-3 h-1 rounded-full bg-amber-300"></span>',
    pending: '<span class="w-1 h-1 rounded-full bg-white/20"></span>',
    off: '<span class="w-1 h-1 rounded-full bg-white/20"></span>'
};
const GRID = 'display: grid; grid-template-columns: minmax(0, 1fr) repeat(7, 16px) 28px; align-items: center; column-gap: 2px;';

function habitRow(habit) {
    const note = habitNote(habit);
    const description = habit.states.map((s, i) => `${WEEKDAYS[(i + 1) % 7]} ${STATE_LABELS[s]}`).join(', ');
    return `
        <div class="py-2.5">
            <div style="${GRID}" role="img" aria-label="${escapeHtml(habit.name)}: ${habit.done} de ${habit.total}. ${description}">
                <span class="text-sm font-bold truncate pr-2">${escapeHtml(habit.name)}</span>
                ${habit.states.map(s => `<span class="flex justify-center">${STATE_MARKS[s]}</span>`).join('')}
                <span class="text-right text-xs font-bold text-on-surface-variant">${habit.total ? `${habit.done}/${habit.total}` : '—'}</span>
            </div>
            ${note ? `<p class="text-[11px] text-on-surface-variant mt-0.5">${note}</p>` : ''}
        </div>`;
}

const weekdayHeader = `<div class="text-[10px] font-bold text-on-surface-variant/70 text-center" style="${GRID}" aria-hidden="true"><span></span>${[1, 2, 3, 4, 5, 6, 0].map(d => `<span>${WEEKDAYS[d]}</span>`).join('')}<span></span></div>`;

const weekArrow = (monday, mark, label) => `
    <button ${monday ? `onclick="window.openWeekSummary('${monday}')"` : 'disabled'} aria-label="${label}" class="w-10 h-10 rounded-full flex items-center justify-center ${monday ? 'bg-surface-highest' : 'opacity-30'}">${mark}</button>`;

export function getWeekSummaryHTML({ summary, days, isCurrent, isLastWeek, olderMonday, newerMonday }) {
    const title = isCurrent ? 'Sua semana' : isLastWeek ? 'Semana passada' : 'Outra semana';
    const arrows = `<div class="flex gap-1">${weekArrow(olderMonday, icon('chevron_left', 'text-on-surface-variant', 20), 'Semana anterior')}${weekArrow(newerMonday, icon('chevron_right', 'text-on-surface-variant', 20), 'Semana seguinte')}</div>`;
    return `
        ${sheetHeader(title, `${shortDate(summary.monday)} a ${shortDate(days.at(-1).date)}`, arrows)}
        ${summaryTop(summary, isCurrent)}
        ${weekBars(days, { labeled: summary.bestDay?.date, fromWeek: true })}
        ${focusCard(summary, isCurrent, (id) => `window.markFocusToday('${id}')`)}

        ${sectionTitle('Seus hábitos')}
        <p class="flex items-center gap-4 text-[11px] text-on-surface-variant mt-1" aria-hidden="true">
            <span class="flex items-center gap-1.5">${STATE_MARKS.done}Feito</span><span class="flex items-center gap-1.5">${STATE_MARKS.miss}Não feito</span><span class="flex items-center gap-1.5">${STATE_MARKS.rest}Descanso</span>
        </p>
        ${habitGroups(summary, habitRow, weekdayHeader)}
        ${moneySpent(summary)}
        ${highlightList(summary)}
        ${routineFacts(summary)}`;
}

// ─── Resumo do dia ──────────────────────────────────────────────────────────

function wakeChart(points) {
    const known = points.filter(p => p.time);
    if (known.length < 2) return '<p class="text-sm text-on-surface-variant mt-2">O gráfico aparece quando houver pelo menos 2 dias com a hora registrada.</p>';

    const W = 320, H = 110, LEFT = 40, RIGHT = 10, TOP = 12, BOTTOM = 22;
    const minutes = known.map(p => toMinutes(p.time));
    const low = Math.min(...minutes), high = Math.max(...minutes);
    const average = Math.round(minutes.reduce((a, b) => a + b, 0) / minutes.length);
    const x = (i) => LEFT + i * (W - LEFT - RIGHT) / (points.length - 1);
    const y = (m) => (high === low ? (TOP + H - BOTTOM) / 2 : H - BOTTOM - (m - low) / (high - low) * (H - TOP - BOTTOM));
    // A linha só liga dias seguidos; dia sem registro fica como intervalo
    const path = points.map((p, i) => (p.time ? `${i > 0 && points[i - 1].time ? 'L' : 'M'}${x(i).toFixed(1)} ${y(toMinutes(p.time)).toFixed(1)}` : '')).join('');
    const axis = (m) => `<text x="0" y="${y(m) + 3.5}" font-size="10" fill="#adaaaa">${toTime(m)}</text><line x1="${LEFT}" x2="${W - RIGHT}" y1="${y(m)}" y2="${y(m)}" stroke="rgba(255,255,255,0.08)" />`;
    return `
        <p id="wake-readout" class="text-sm text-on-surface-variant mt-1">Média: <strong class="text-white">${toTime(average)}</strong></p>
        <svg viewBox="0 0 ${W} ${H}" class="w-full mt-2" role="img" aria-label="Hora de acordar por dia: ${known.map(p => `${shortDate(p.date)} ${p.time}`).join(', ')}">
            ${axis(low)}${high === low ? '' : axis(high)}
            <path d="${path}" fill="none" stroke="var(--accent-color)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />
            ${points.map((p, i) => (p.time ? `
                <circle cx="${x(i)}" cy="${y(toMinutes(p.time))}" r="4" fill="var(--accent-color)" stroke="#242424" stroke-width="2" />
                <rect x="${x(i) - 11}" y="0" width="22" height="${H}" fill="transparent" onclick="window.showWakePoint('${shortDate(p.date)}', '${p.time}')" />` : '')).join('')}
            <text x="${LEFT}" y="${H - 4}" font-size="10" fill="#adaaaa">${shortDate(points[0].date)}</text>
            <text x="${W - RIGHT}" y="${H - 4}" font-size="10" fill="#adaaaa" text-anchor="end">${shortDate(points.at(-1).date)}</text>
        </svg>`;
}

export function getDaySummaryHTML({ day, log, habits, days, wakePoints, summary, fromWeek }) {
    const title = formatDay(day.date, { weekday: 'long', day: 'numeric', month: 'long' });
    const done = habits.filter(h => log?.habits?.[h.id]);
    const missed = habits.filter(h => !log?.habits?.[h.id]);
    const status = day.isRestDay ? 'Dia de descanso'
        : !day.hasLog ? 'Sem registro'
        : day.needsWake ? 'Incompleto: falta a hora que acordou'
        : day.isPerfect ? 'Dia perfeito'
        : day.pct >= STREAK_MIN_PCT ? 'Contou para a ofensiva'
        : day.isToday ? 'Em andamento' : 'Não contou para a ofensiva';
    const list = (items, mark) => items.map(h => `<li class="flex items-center gap-2 py-1.5 text-sm">${mark}<span class="min-w-0 truncate">${escapeHtml(h.name)}</span></li>`).join('');

    return `
        ${fromWeek ? `<button onclick="window.openWeekSummary('${summary.monday}')" class="h-10 -mt-2 mb-1 flex items-center gap-1 text-sm font-bold accent-text">${icon('chevron_left', '', 20)}Voltar para a semana</button>` : ''}
        ${sheetHeader(`<span class="inline-block first-letter:uppercase">${title}</span>`, status, day.isRestDay || !day.hasLog ? '' : `<span class="text-2xl font-extrabold font-headline">${day.pct}%</span>`)}
        ${day.hasLog ? `
        <div class="grid grid-cols-2 gap-2 mt-4">
            ${fact(icon('wb_sunny', 'text-amber-300'), 'Acordou', log.wake_time || 'Não informado')}
            ${fact(icon('bedtime', 'text-purple-300'), 'Sono', SLEEPS[log.sleep] || 'Não informado')}
            ${fact(icon('favorite', 'text-red-300'), 'Humor', MOODS[log.mood] || 'Não informado')}
            ${fact(icon('water_drop', 'text-cyan-300'), 'Água', formatWater(log.water || 0))}
        </div>` : ''}
        ${day.hasLog && !day.isRestDay ? `
        <div class="grid grid-cols-2 gap-4 mt-4">
            <div class="min-w-0"><h3 class="text-xs font-bold text-on-surface-variant">Feitos (${done.length})</h3><ul>${list(done, icon('check_circle', 'accent-text flex-none', 16)) || '<li class="py-1.5 text-sm text-on-surface-variant">Nenhum</li>'}</ul></div>
            <div class="min-w-0"><h3 class="text-xs font-bold text-on-surface-variant">${day.isToday ? 'Falta' : 'Faltou'} (${missed.length})</h3><ul>${list(missed, '<span class="w-4 h-4 rounded-full border-2 border-on-surface-variant/60 flex-none"></span>') || '<li class="py-1.5 text-sm text-on-surface-variant">Nada, tudo feito</li>'}</ul></div>
        </div>` : ''}
        <button onclick="window.openDayForm('${day.date}')" class="w-full h-12 mt-4 rounded-2xl bg-surface-highest border border-white/10 font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform">${icon('edit')} Editar dia</button>

        ${sectionTitle('A semana desse dia')}
        <p class="text-sm text-on-surface-variant mt-0.5">Média de ${summary.pct ?? 0}%. ${comparePct(summary)}.</p>
        ${weekBars(days, { selected: day.date, fromWeek })}

        ${sectionTitle('Hora de acordar, 14 dias')}
        ${wakeChart(wakePoints)}`;
}
