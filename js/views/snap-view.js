import { escapeHtml, isWeekend, parseDateKey } from '../utils.js';
import { STREAK_MIN_PCT } from '../day-rules.js';
import { toMinutes, toTime } from '../week.js';
import { getFocusMessage, getHighlights, getWeekMessage } from '../week-message.js';

const WEEKDAYS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
const icon = (name, classes = '', size = 18) =>
    `<span class="material-symbols-outlined ${classes}" style="font-size: ${size}px; font-variation-settings: 'FILL' 1;">${name}</span>`;

const RING = 2 * Math.PI * 16;
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const shortDate = (date) => parseDateKey(date).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' }).replace('.', '').replace(' de ', ' ');
const weekRange = (from, to) => `${shortDate(from)} a ${shortDate(to)}`;

const MOODS = { nervoso: 'Nervoso', feliz: 'Feliz', produtivo: 'Produtivo', normal: 'Normal', ansioso: 'Ansioso', cansado: 'Cansado', triste: 'Triste' };
const SLEEPS = { perfeito: 'Perfeito', muito_bom: 'Muito bom', bom: 'Bom', mais_ou_menos: 'Mais ou menos', ruim: 'Ruim' };

// ─── Peças usadas nos resumos da semana e do dia ────────────────────────────

const fact = (iconHtml, label, value, note = '') => `
    <div class="bg-surface-container rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5 min-w-0">
        ${iconHtml}<div class="min-w-0"><p class="text-[11px] text-on-surface-variant">${label}</p><p class="text-sm font-bold truncate">${value}</p>${note ? `<p class="text-[11px] text-on-surface-variant truncate">${note}</p>` : ''}</div>
    </div>`;

// Uma série só, com a cor de destaque. O valor aparece em um dia; os outros mudam ao tocar.
function weekBars(days, { selected = null, labeled = selected, fromWeek = false } = {}) {
    const HEIGHT = 80;
    return `
        <div class="relative flex mt-7" style="height: ${HEIGHT}px;">
            <div class="absolute inset-x-0 border-t border-dashed border-white/20" style="bottom: ${HEIGHT * STREAK_MIN_PCT / 100}px;"></div>
            ${days.map(d => {
                const height = d.isRestDay ? 0 : Math.round(HEIGHT * d.pct / 100);
                return `
                <button data-bar="${d.date}" ${d.isFuture ? 'disabled' : `onclick="window.openDaySummary('${d.date}', ${fromWeek})"`} aria-label="${shortDate(d.date)}: ${d.isRestDay ? 'descanso' : `${d.pct}%`}" class="relative flex-1 h-full flex items-end justify-center">
                    ${d.date === labeled && !d.isRestDay ? `<span class="absolute text-[11px] font-bold" style="bottom: ${height + 4}px;">${d.pct}%</span>` : ''}
                    ${d.isRestDay ? `<span class="pb-1">${icon('hotel', 'text-amber-300', 16)}</span>` : `<span class="w-5 rounded-t ${!selected || d.date === selected ? 'bg-primary' : 'bg-primary/40'}" style="height: ${height}px;"></span>`}
                </button>`;
            }).join('')}
        </div>
        <div class="flex border-t border-white/10 pt-1.5">
            ${days.map(d => `<span class="flex-1 text-center text-[11px] ${d.date === selected || (!selected && d.isToday) ? 'text-white font-bold' : 'text-on-surface-variant'}">${WEEKDAYS[parseDateKey(d.date).getDay()]}</span>`).join('')}
        </div>
        <p class="text-[11px] text-on-surface-variant/70 mt-2">Linha tracejada: ${STREAK_MIN_PCT}%, o mínimo para a ofensiva.</p>`;
}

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

    const label = `${parseDateKey(date).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric' })}: ${isRestDay ? 'descanso' : `${pct}%`}${needsWake ? ', falta a hora que acordou' : ''}`;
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
            <div class="px-5 pt-5 flex items-center justify-between">
                <div class="flex items-center gap-2">
                    ${icon('local_fire_department', streak.current > 0 ? 'accent-text' : 'text-on-surface-variant/40', 32)}
                    <p class="font-headline leading-none"><span id="snap-streak" class="text-3xl font-extrabold tracking-tight">${streak.current}</span> <span class="text-sm font-bold text-on-surface-variant">${streak.current === 1 ? 'dia' : 'dias'}</span></p>
                </div>
                <p class="text-xs text-on-surface-variant">Recorde <strong class="text-white">${streak.record}</strong></p>
            </div>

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

function habitNote({ change, baselinePct }) {
    if (!change || Math.abs(change) < 10) return '';
    return `${Math.abs(change)} pontos ${change > 0 ? 'acima' : 'abaixo'} do seu normal (${baselinePct}%)`;
}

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

const habitGroup = (id, title, mark, habits, box) => (habits.length ? `
    <section data-group="${id}" class="rounded-2xl border px-3.5 pt-3 pb-1 mt-3 ${box}">
        <h3 class="flex items-center gap-2 text-sm font-extrabold mb-2">${mark}${title}<span class="text-on-surface-variant font-bold">${habits.length}</span></h3>
        ${weekdayHeader}
        <div class="divide-y divide-white/5">${habits.map(habitRow).join('')}</div>
    </section>` : '');

const sheetHeader = (title, subtitle, side = '') => `
    <div class="flex items-start justify-between gap-3">
        <div class="min-w-0">
            <h2 class="text-xl font-extrabold font-headline leading-tight">${title}</h2>
            <p class="text-sm text-on-surface-variant mt-0.5">${subtitle}</p>
        </div>
        <div class="flex items-center gap-3 flex-none">${side}
            <button onclick="window.closeSheet()" aria-label="Fechar" class="w-10 h-10 rounded-full bg-surface-highest flex items-center justify-center">${icon('close', 'text-on-surface-variant', 20)}</button>
        </div>
    </div>`;

function comparePct({ pct, previousPct }) {
    if (pct === null || previousPct === null) return 'Ainda sem semana anterior para comparar';
    const change = pct - previousPct;
    if (change === 0) return 'Igual à semana anterior';
    return `${plural(Math.abs(change), 'ponto', 'pontos')} ${change > 0 ? 'acima' : 'abaixo'} da semana anterior`;
}

function focusCard({ focus, below, good }, isCurrent) {
    if (!focus) {
        return good.length ? `
        <section id="week-focus" class="rounded-3xl border border-primary/30 bg-primary/10 p-4 mt-6 flex items-center gap-3">
            ${icon('check_circle', 'accent-text', 28)}
            <div><h3 class="font-extrabold">Todos os hábitos em dia</h3><p class="text-sm text-on-surface-variant">Nada abaixo ${isCurrent ? 'até aqui' : 'nesta semana'}. Você merece reconhecer isso.</p></div>
        </section>` : '';
    }
    const urgent = below.length > 0;
    return `
        <section id="week-focus" class="rounded-3xl border p-4 mt-6 ${urgent ? 'border-amber-300/40 bg-amber-300/10' : 'border-white/10 bg-surface-container'}">
            <p class="flex items-center gap-1.5 text-xs font-bold ${urgent ? 'text-amber-200' : 'text-on-surface-variant'}">${icon(urgent ? 'trending_down' : 'trending_up', '', 16)}${urgent ? 'Precisa de atenção' : 'Pode subir'}</p>
            <div class="flex items-baseline justify-between gap-3 mt-1">
                <h3 class="text-lg font-extrabold font-headline min-w-0 truncate">${escapeHtml(focus.name)}</h3>
                <span class="flex-none text-sm font-bold">${focus.done} de ${plural(focus.total, 'dia', 'dias')}</span>
            </div>
            <p class="text-sm text-on-surface-variant mt-1">${focus.change <= -10 ? `Seu normal é ${focus.baselinePct}%. ` : ''}${getFocusMessage(focus, isCurrent)}</p>
            ${focus.canMarkToday ? `<button onclick="window.markFocusToday('${focus.id}')" class="w-full h-11 mt-3 rounded-2xl bg-primary accent-bg font-extrabold text-sm active:scale-95 transition-transform">Marcar como feito hoje</button>` : ''}
        </section>`;
}

const HIGHLIGHT_ICONS = {
    day: icon('local_fire_department', 'accent-text', 20),
    every: icon('check_circle', 'accent-text', 20),
    up: icon('trending_up', 'accent-text', 20)
};

function highlightList(summary) {
    const items = getHighlights(summary);
    if (!items.length) return '';
    return `
        <h3 class="text-base font-extrabold font-headline mt-7">Conquistas</h3>
        <ul id="week-highlights" class="mt-2 space-y-2">${items.map(({ type, label, text, date, pct }) => `
            <li class="flex items-center gap-3 bg-surface-container rounded-2xl px-3.5 py-2.5">${HIGHLIGHT_ICONS[type]}
                <div class="min-w-0"><p class="text-[11px] text-on-surface-variant">${label}</p><p class="text-sm font-bold break-words first-letter:uppercase">${escapeHtml(text || `${parseDateKey(date).toLocaleDateString('pt-BR', { weekday: 'long' })}, ${pct}%`)}</p></div>
            </li>`).join('')}</ul>`;
}

function routineFacts({ routine, previousRoutine }) {
    const liters = (n) => `${String(n).replace('.', ',')} L`;
    const facts = [
        ['wake', icon('wb_sunny', 'text-amber-300'), 'Acordou', toTime],
        ['sleep', icon('bedtime', 'text-purple-300'), 'Sono', (v) => SLEEPS[v]],
        ['mood', icon('favorite', 'text-red-300'), 'Humor', (v) => MOODS[v]],
        ['water', icon('water_drop', 'text-cyan-300'), 'Água por dia', liters]
    ].filter(([key]) => routine[key] !== null);
    if (!facts.length) return '';
    return `
        <h3 class="text-base font-extrabold font-headline mt-7">Sua rotina</h3>
        <p class="text-sm text-on-surface-variant mt-0.5">Média da semana, comparada à anterior.</p>
        <div class="grid grid-cols-2 gap-2 mt-3">${facts.map(([key, mark, label, format]) =>
            fact(mark, label, format(routine[key]), previousRoutine[key] === null ? '' : `Antes: ${format(previousRoutine[key])}`)).join('')}</div>`;
}

const weekArrow = (monday, name, label) => `
    <button ${monday ? `onclick="window.openWeekSummary('${monday}')"` : 'disabled'} aria-label="${label}" class="w-10 h-10 rounded-full flex items-center justify-center ${monday ? 'bg-surface-highest' : 'opacity-30'}">${icon(name, 'text-on-surface-variant', 20)}</button>`;

export function getWeekSummaryHTML({ summary, days, isCurrent, isLastWeek, olderMonday, newerMonday }) {
    const title = isCurrent ? 'Sua semana' : isLastWeek ? 'Semana passada' : 'Outra semana';
    const arrows = `<div class="flex gap-1">${weekArrow(olderMonday, 'chevron_left', 'Semana anterior')}${weekArrow(newerMonday, 'chevron_right', 'Semana seguinte')}</div>`;
    const chip = (mark, text) => `<span class="flex items-center gap-1.5 rounded-full bg-surface-highest px-3 h-8 text-xs font-bold">${mark}${text}</span>`;
    const { countedDays, streakDays, perfectDays } = summary;
    return `
        ${sheetHeader(title, weekRange(summary.monday, days.at(-1).date), arrows)}
        ${summary.pct === null ? '' : `<p class="mt-4 flex items-baseline gap-2"><span class="text-4xl font-extrabold font-headline">${summary.pct}%</span><span class="text-sm text-on-surface-variant">${comparePct(summary)}</span></p>`}
        <p id="week-message" class="text-[15px] font-semibold leading-snug mt-2">${escapeHtml(getWeekMessage(summary, isCurrent))}</p>
        ${countedDays ? `<div class="flex flex-wrap gap-2 mt-3">
            ${chip(icon('local_fire_department', streakDays ? 'accent-text' : 'text-on-surface-variant', 16), `${streakDays} de ${plural(countedDays, 'dia', 'dias')} na ofensiva`)}
            ${perfectDays ? chip(icon('check_circle', 'accent-text', 16), plural(perfectDays, 'dia perfeito', 'dias perfeitos')) : ''}
        </div>` : ''}
        ${weekBars(days, { labeled: summary.bestDay?.date, fromWeek: true })}
        ${focusCard(summary, isCurrent)}

        <h3 class="text-base font-extrabold font-headline mt-7">Seus hábitos</h3>
        <p class="flex items-center gap-4 text-[11px] text-on-surface-variant mt-1" aria-hidden="true">
            <span class="flex items-center gap-1.5">${STATE_MARKS.done}Feito</span><span class="flex items-center gap-1.5">${STATE_MARKS.miss}Não feito</span><span class="flex items-center gap-1.5">${STATE_MARKS.rest}Descanso</span>
        </p>
        ${habitGroup('below', 'Abaixo', icon('trending_down', 'text-amber-300'), summary.below, 'border-amber-300/40 bg-amber-300/10')}
        ${habitGroup('medium', 'Mais ou menos', icon('remove', 'text-on-surface-variant'), summary.medium, 'border-white/10 bg-surface-container')}
        ${habitGroup('good', 'Bom', icon('check_circle', 'accent-text'), summary.good, 'border-primary/20 bg-surface-container')}
        ${habitGroup('unknown', 'Ainda sem dados', '', summary.unknown, 'border-white/5')}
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
    const title = parseDateKey(day.date).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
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
            ${fact(icon('water_drop', 'text-cyan-300'), 'Água', `${log.water || 0} L`)}
        </div>` : ''}
        ${day.hasLog && !day.isRestDay ? `
        <div class="grid grid-cols-2 gap-4 mt-4">
            <div class="min-w-0"><h3 class="text-xs font-bold text-on-surface-variant">Feitos (${done.length})</h3><ul>${list(done, icon('check_circle', 'accent-text flex-none', 16)) || '<li class="py-1.5 text-sm text-on-surface-variant">Nenhum</li>'}</ul></div>
            <div class="min-w-0"><h3 class="text-xs font-bold text-on-surface-variant">${day.isToday ? 'Falta' : 'Faltou'} (${missed.length})</h3><ul>${list(missed, '<span class="w-4 h-4 rounded-full border-2 border-on-surface-variant/60 flex-none"></span>') || '<li class="py-1.5 text-sm text-on-surface-variant">Nada, tudo feito</li>'}</ul></div>
        </div>` : ''}
        <button onclick="window.editDay('${day.date}')" class="w-full h-12 mt-4 rounded-2xl bg-surface-highest border border-white/10 font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform">${icon('edit')} Editar dia</button>

        <h3 class="text-base font-extrabold font-headline mt-7">A semana desse dia</h3>
        <p class="text-sm text-on-surface-variant mt-0.5">Média de ${summary.pct ?? 0}%. ${comparePct(summary)}.</p>
        ${weekBars(days, { selected: day.date, fromWeek })}

        <h3 class="text-base font-extrabold font-headline mt-7">Hora de acordar, 14 dias</h3>
        ${wakeChart(wakePoints)}`;
}
