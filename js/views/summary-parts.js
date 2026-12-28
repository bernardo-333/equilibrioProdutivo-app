// Peças usadas nos resumos do dia, da semana e do mês.
import { escapeHtml, parseDateKey } from '../utils.js';
import { STREAK_MIN_PCT } from '../day-rules.js';
import { toTime } from '../week.js';
import { getFocusMessage, getHighlights, getSummaryMessage, PERIOD_WORDS } from '../week-message.js';

export const icon = (name, classes = '', size = 18) =>
    `<span class="material-symbols-outlined ${classes}" style="font-size: ${size}px; font-variation-settings: 'FILL' 1;">${name}</span>`;

export const WEEKDAYS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
export const MOODS = { feliz: 'Feliz', produtivo: 'Produtivo', normal: 'Normal', cansado: 'Cansado', ansioso: 'Ansioso', triste: 'Triste', nervoso: 'Nervoso' };
export const SLEEPS = { perfeito: 'Perfeito', muito_bom: 'Muito bom', bom: 'Bom', mais_ou_menos: 'Mais ou menos', ruim: 'Ruim' };

export const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
export const formatDay = (date, options) => parseDateKey(date).toLocaleDateString('pt-BR', options);
export const shortDate = (date) => formatDay(date, { day: 'numeric', month: 'short' }).replace('.', '').replace(' de ', ' ');
export const formatMoney = (value) => `R$ ${Number(value || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const formatWater = (liters) => `${String(liters).replace('.', ',')} L`;

export const sectionTitle = (text) => `<h3 class="text-base font-extrabold font-headline mt-7">${text}</h3>`;

export const fact = (iconHtml, label, value, note = '') => `
    <div class="bg-surface-container rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5 min-w-0">
        ${iconHtml}<div class="min-w-0"><p class="text-[11px] text-on-surface-variant">${label}</p><p class="text-sm font-bold truncate">${value}</p>${note ? `<p class="text-[11px] text-on-surface-variant truncate">${note}</p>` : ''}</div>
    </div>`;

// Uma série só, com a cor de destaque. O valor aparece em uma barra; as outras mudam ao tocar.
// items: [{ key, pct, label, title, action, isRestDay, isStrong }], com `action` vazio se não abre nada
export function pctBars(items, { selected = null, labeled = selected, showAll = false } = {}) {
    const HEIGHT = 80;
    return `
        <div class="relative flex mt-7" style="height: ${HEIGHT}px;">
            <div class="absolute inset-x-0 border-t border-dashed border-white/20" style="bottom: ${HEIGHT * STREAK_MIN_PCT / 100}px;"></div>
            ${items.map(d => {
                const height = d.isRestDay ? 0 : Math.round(HEIGHT * (d.pct || 0) / 100);
                const showValue = (showAll ? d.pct !== null : d.key === labeled) && !d.isRestDay;
                return `
                <button data-bar="${d.key}" ${d.action ? `onclick="${d.action}"` : 'disabled'} aria-label="${d.title}: ${d.isRestDay ? 'descanso' : d.pct === null ? 'sem dados' : `${d.pct}%`}" class="relative flex-1 h-full flex items-end justify-center">
                    ${showValue ? `<span class="absolute text-[11px] font-bold" style="bottom: ${height + 4}px;">${d.pct}%</span>` : ''}
                    ${d.isRestDay ? `<span class="pb-1">${icon('hotel', 'text-amber-300', 16)}</span>` : `<span class="w-5 rounded-t ${!selected || d.key === selected ? 'bg-primary' : 'bg-primary/40'}" style="height: ${height}px;"></span>`}
                </button>`;
            }).join('')}
        </div>
        <div class="flex border-t border-white/10 pt-1.5">
            ${items.map(d => `<span class="flex-1 text-center text-[11px] ${d.key === selected || (!selected && d.isStrong) ? 'text-white font-bold' : 'text-on-surface-variant'}">${d.label}</span>`).join('')}
        </div>
        <p class="text-[11px] text-on-surface-variant mt-2">Linha tracejada: ${STREAK_MIN_PCT}%, o mínimo para a ofensiva.</p>`;
}

// ─── Topo: percentual, frase e dias que contaram ────────────────────────────

export function comparePct({ pct, previousPct }, period = 'week') {
    const words = PERIOD_WORDS[period];
    if (pct === null || previousPct === null) return `Ainda sem ${words.previous} para comparar`;
    const change = pct - previousPct;
    if (change === 0) return `Igual ${words.toPrevious}`;
    return `${plural(Math.abs(change), 'ponto', 'pontos')} ${change > 0 ? 'acima' : 'abaixo'} ${words.ofPrevious}`;
}

export function summaryTop(summary, isCurrent, period = 'week') {
    const { pct, countedDays, streakDays, perfectDays } = summary;
    const chip = (mark, text) => `<span class="flex items-center gap-1.5 rounded-full bg-surface-highest px-3 h-8 text-xs font-bold">${mark}${text}</span>`;
    return `
        ${pct === null ? '' : `<p class="mt-4 flex items-baseline gap-2"><span class="text-4xl font-extrabold font-headline">${pct}%</span><span class="text-sm text-on-surface-variant">${comparePct(summary, period)}</span></p>`}
        <p data-summary-message class="text-[15px] font-semibold leading-snug mt-2">${escapeHtml(getSummaryMessage(summary, isCurrent, period))}</p>
        ${countedDays ? `<div class="flex flex-wrap gap-2 mt-3">
            ${chip(icon('local_fire_department', streakDays ? 'accent-text' : 'text-on-surface-variant', 16), `${streakDays} de ${plural(countedDays, 'dia', 'dias')} na ofensiva`)}
            ${perfectDays ? chip(icon('check_circle', 'accent-text', 16), plural(perfectDays, 'dia perfeito', 'dias perfeitos')) : ''}
        </div>` : ''}`;
}

// ─── Hábitos ────────────────────────────────────────────────────────────────

// `markAction` recebe o id do hábito e devolve o que o botão executa
export function focusCard({ focus, below, good }, isCurrent, markAction, period = 'week') {
    if (!focus) {
        return good.length ? `
        <section data-focus class="rounded-3xl border border-primary/30 bg-primary/10 p-4 mt-6 flex items-center gap-3">
            ${icon('check_circle', 'accent-text', 28)}
            <div><h3 class="font-extrabold">Todos os hábitos em dia</h3><p class="text-sm text-on-surface-variant">Nada abaixo ${isCurrent ? 'até aqui' : PERIOD_WORDS[period].inThis}. Você merece reconhecer isso.</p></div>
        </section>` : '';
    }
    const urgent = below.length > 0;
    return `
        <section data-focus class="rounded-3xl border p-4 mt-6 ${urgent ? 'border-amber-300/40 bg-amber-300/10' : 'border-white/10 bg-surface-container'}">
            <p class="flex items-center gap-1.5 text-xs font-bold ${urgent ? 'text-amber-200' : 'text-on-surface-variant'}">${urgent ? icon('trending_down', '', 16) : icon('trending_up', '', 16)}${urgent ? 'Precisa de atenção' : 'Pode subir'}</p>
            <div class="flex items-baseline justify-between gap-3 mt-1">
                <h3 class="text-lg font-extrabold font-headline min-w-0 truncate">${escapeHtml(focus.name)}</h3>
                <span class="flex-none text-sm font-bold">${focus.done} de ${plural(focus.total, 'dia', 'dias')}</span>
            </div>
            <p class="text-sm text-on-surface-variant mt-1">${focus.change <= -10 ? `Seu normal é ${focus.baselinePct}%. ` : ''}${getFocusMessage(focus, isCurrent, period)}</p>
            ${focus.canMarkToday ? `<button onclick="${markAction(focus.id)}" class="w-full h-11 mt-3 rounded-2xl bg-primary accent-bg font-extrabold text-sm active:scale-95 transition-transform">Marcar como feito hoje</button>` : ''}
        </section>`;
}

export function habitNote({ change, baselinePct }) {
    if (!change || Math.abs(change) < 10) return '';
    return `${Math.abs(change)} pontos ${change > 0 ? 'acima' : 'abaixo'} do seu normal (${baselinePct}%)`;
}

const habitGroup = (id, title, mark, habits, box, { row, header }) => (habits.length ? `
    <section data-group="${id}" class="rounded-2xl border px-3.5 pt-3 pb-1 mt-3 ${box}">
        <h4 class="flex items-center gap-2 text-sm font-extrabold mb-2">${mark}${title}<span class="text-on-surface-variant font-bold">${habits.length}</span></h4>
        ${header}
        <div class="divide-y divide-white/5">${habits.map(row).join('')}</div>
    </section>` : '');

export const habitGroups = ({ below, medium, good, unknown }, row, header = '') => [
    ['below', 'Abaixo', icon('trending_down', 'text-amber-300'), below, 'border-amber-300/40 bg-amber-300/10'],
    ['medium', 'Mais ou menos', icon('remove', 'text-on-surface-variant'), medium, 'border-white/10 bg-surface-container'],
    ['good', 'Bom', icon('check_circle', 'accent-text'), good, 'border-primary/20 bg-surface-container'],
    ['unknown', 'Ainda sem dados', '', unknown, 'border-white/5']
].map(group => habitGroup(...group, { row, header })).join('');

// ─── Dinheiro, conquistas e rotina ──────────────────────────────────────────

export function moneySpent({ money, previousMoney, inProgress }, period = 'week') {
    if (!money.total && !previousMoney.total) return '';
    const words = PERIOD_WORDS[period];
    const previousLabel = words.previous.replace(/^./, c => c.toUpperCase());
    return `
        ${sectionTitle('Dinheiro gasto')}
        <section data-money-spent class="bg-surface-container rounded-2xl p-4 mt-3">
            <p class="text-2xl font-extrabold font-headline">${formatMoney(money.total)}</p>
            <p class="text-xs text-on-surface-variant mt-0.5">${previousLabel}${inProgress ? ', até o mesmo dia' : ''}: ${formatMoney(previousMoney.total)}</p>
            <dl class="grid grid-cols-2 gap-3 mt-3 pt-3 border-t border-white/5">
                <div class="min-w-0"><dt class="text-[11px] text-amber-200">Dia a Dia</dt><dd class="text-sm font-bold truncate">${formatMoney(money.dia)}</dd></div>
                <div class="min-w-0"><dt class="text-[11px] text-emerald-200">Meu Dinheiro</dt><dd class="text-sm font-bold truncate">${formatMoney(money.din)}</dd></div>
            </dl>
        </section>`;
}

const HIGHLIGHT_ICONS = {
    day: icon('local_fire_department', 'accent-text', 20),
    every: icon('check_circle', 'accent-text', 20),
    up: icon('trending_up', 'accent-text', 20)
};

export function highlightList(summary, dayFormat = { weekday: 'long' }) {
    const items = getHighlights(summary);
    if (!items.length) return '';
    return `
        ${sectionTitle('Conquistas')}
        <ul data-highlights class="mt-2 space-y-2">${items.map(({ type, label, text, date, pct }) => `
            <li class="flex items-center gap-3 bg-surface-container rounded-2xl px-3.5 py-2.5">${HIGHLIGHT_ICONS[type]}
                <div class="min-w-0"><p class="text-[11px] text-on-surface-variant">${label}</p><p class="text-sm font-bold break-words first-letter:uppercase">${escapeHtml(text || `${formatDay(date, dayFormat)}, ${pct}%`)}</p></div>
            </li>`).join('')}</ul>`;
}

export function routineFacts({ routine, previousRoutine }, period = 'week') {
    const facts = [
        ['wake', icon('wb_sunny', 'text-amber-300'), 'Acordou', toTime],
        ['sleep', icon('bedtime', 'text-purple-300'), 'Sono', (v) => SLEEPS[v]],
        ['mood', icon('favorite', 'text-red-300'), 'Humor', (v) => MOODS[v]],
        ['water', icon('water_drop', 'text-cyan-300'), 'Água por dia', formatWater]
    ].filter(([key]) => routine[key] !== null);
    if (!facts.length) return '';
    return `
        ${sectionTitle('Sua rotina')}
        <p class="text-sm text-on-surface-variant mt-0.5">${PERIOD_WORDS[period].average}</p>
        <div class="grid grid-cols-2 gap-2 mt-3">${facts.map(([key, mark, label, format]) =>
            fact(mark, label, format(routine[key]), previousRoutine[key] === null ? '' : `Antes: ${format(previousRoutine[key])}`)).join('')}</div>`;
}

// ─── Topo das janelas ───────────────────────────────────────────────────────

export const sheetHeader = (title, subtitle, side = '') => `
    <div class="flex items-start justify-between gap-3">
        <div class="min-w-0">
            <h2 class="text-xl font-extrabold font-headline leading-tight break-words">${title}</h2>
            <p class="text-sm text-on-surface-variant mt-0.5">${subtitle}</p>
        </div>
        <div class="flex items-center gap-3 flex-none">${side}
            <button onclick="window.closeSheet()" aria-label="Fechar" class="w-10 h-10 rounded-full bg-surface-highest flex items-center justify-center">${icon('close', 'text-on-surface-variant', 20)}</button>
        </div>
    </div>`;
