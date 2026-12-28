import { escapeHtml } from '../utils.js';
import { formatDay, formatWater, icon, MOODS, sheetHeader, SLEEPS } from './summary-parts.js';

const title = (text, side = '') => `<h3 class="flex items-center justify-between gap-3 text-sm font-extrabold font-headline mt-7 mb-2.5">${text}${side ? `<span class="font-bold text-on-surface-variant">${side}</span>` : ''}</h3>`;

const chips = (field, options, selected) => `
    <div class="flex flex-wrap gap-2">${Object.entries(options).map(([value, label]) => `
        <button data-choice="${field}:${value}" onclick="window.setDayChoice('${field}', '${value}')" aria-pressed="${value === selected}" class="h-10 px-4 rounded-full border text-sm font-bold active:scale-95 transition-transform ${value === selected ? 'border-primary bg-primary/20 text-white' : 'border-white/10 bg-surface-container text-on-surface-variant'}">${label}</button>`).join('')}
    </div>`;

const habitRow = (habit) => `
    <button data-day-habit="${habit.id}" onclick="window.toggleDayHabit('${habit.id}')" aria-pressed="${habit.done}" class="w-full flex items-center gap-3 px-4 py-3 text-left active:bg-white/5 transition-colors">
        <span class="material-symbols-outlined flex-none ${habit.done ? 'accent-text' : 'text-on-surface-variant'}" style="font-size: 20px;">${habit.icon || 'check_circle'}</span>
        <span class="flex-1 min-w-0 truncate text-[15px] font-bold ${habit.done ? 'text-on-surface-variant' : ''}">${escapeHtml(habit.name)}</span>
        ${habit.done ? `<span class="w-6 h-6 flex-none rounded-full bg-primary accent-bg flex items-center justify-center">${icon('check', '', 16)}</span>` : '<span class="w-6 h-6 flex-none rounded-full border-2 border-on-surface-variant/50"></span>'}
    </button>`;

const moneyInput = (field, label, value) => `
    <label class="min-w-0 rounded-2xl bg-surface-container border border-white/5 px-4 py-3 focus-within:ring-2 focus-within:ring-primary/50">
        <span class="text-xs text-on-surface-variant">${label}</span>
        <span class="flex items-center gap-1.5"><span class="text-sm font-bold text-on-surface-variant">R$</span>
        <input data-day-field="${field}" value="${escapeHtml(value || '')}" type="number" inputmode="decimal" step="0.01" placeholder="0,00" class="w-full min-w-0 bg-transparent border-none p-0 text-lg font-extrabold font-headline focus:ring-0"></span>
    </label>`;

export function getDayFormHTML(day, isToday) {
    const done = day.habits.filter(h => h.done).length;
    const total = day.habits.length;
    const pct = total ? Math.round(done / total * 100) : 0;
    const status = day.rest_day ? 'Dia de descanso' : `${done} de ${total} hábitos`;
    const wallets = [['dia', 'Dia a Dia', 'text-amber-200'], ['din', 'Meu Dinheiro', 'text-emerald-200']];
    return `
        ${sheetHeader(isToday ? 'Check-in de hoje' : 'Editar dia', `<span class="inline-block first-letter:uppercase">${formatDay(day.date, { weekday: 'long', day: 'numeric', month: 'long' })}</span>`)}
        <p class="flex items-center justify-between text-sm font-bold mt-4"><span id="day-form-status">${status}</span>${day.rest_day ? '' : `<span>${pct}%</span>`}</p>
        <div class="h-2 rounded-full bg-surface-highest overflow-hidden mt-1.5"><div class="h-full rounded-full ${day.rest_day ? 'bg-amber-300' : 'bg-primary'}" style="width: ${day.rest_day ? 100 : pct}%"></div></div>

        <label id="day-form-wake" class="flex items-center justify-between gap-3 rounded-2xl bg-surface-container border border-white/5 pl-4 pr-3 py-2.5 mt-5 focus-within:ring-2 focus-within:ring-primary/50">
            <span><span class="block text-sm font-bold">Hora que acordou</span><span class="text-xs ${day.rest_day ? 'text-on-surface-variant' : 'text-amber-200'}">${day.rest_day ? 'Opcional no descanso' : 'Obrigatória'}</span></span>
            <input data-day-field="wake_time" type="time" value="${escapeHtml(day.wake_time)}" class="bg-transparent border-none p-1 text-2xl font-extrabold font-headline text-right focus:ring-0" style="color-scheme: dark;">
        </label>
        <button id="day-form-rest" onclick="window.toggleDayRest()" role="switch" aria-checked="${day.rest_day}" class="w-full flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 mt-2 text-left ${day.rest_day ? 'border-amber-300/40 bg-amber-300/10' : 'border-white/5 bg-surface-container'}">
            <span class="flex items-center gap-2.5 text-sm font-bold">${icon('hotel', 'text-amber-300', 20)}Dia de descanso</span>
            <span class="w-11 h-6 rounded-full p-0.5 flex-none transition-colors ${day.rest_day ? 'bg-amber-300' : 'bg-white/15'}"><span class="block w-5 h-5 rounded-full bg-white transition-transform ${day.rest_day ? 'translate-x-5' : ''}"></span></span>
        </button>

        ${title('Hábitos', day.rest_day ? 'Livres hoje' : `${done}/${total}`)}
        <div class="rounded-2xl bg-surface-container border border-white/5 divide-y divide-white/5 overflow-hidden ${day.rest_day ? 'opacity-40' : ''}">${day.habits.map(habitRow).join('')}</div>

        ${title('Humor')}${chips('mood', MOODS, day.mood)}
        ${title('Sono')}${chips('sleep', SLEEPS, day.sleep)}

        ${title('Água', formatWater(day.water))}
        <div class="grid grid-cols-5 gap-2">${[1, 2, 3, 4, 5].map(liters => `
            <button data-water="${liters}" onclick="window.setDayWater(${liters})" aria-label="${liters} L" aria-pressed="${liters <= day.water}" class="h-12 rounded-2xl border flex items-center justify-center active:scale-95 transition-transform ${liters <= day.water ? 'border-cyan-300/40 bg-cyan-300/10' : 'border-white/5 bg-surface-container'}">${icon('water_drop', liters <= day.water ? 'text-cyan-300' : 'text-on-surface-variant/40', 22)}</button>`).join('')}
        </div>

        ${wallets.map(([wallet, label, color]) => `
            ${title(`<span class="${color}">${label}</span>`)}
            <div class="grid grid-cols-2 gap-2">
                ${moneyInput(`expense_${wallet}`, 'Gasto', day[`expense_${wallet}`])}
                ${moneyInput(`income_${wallet}`, 'Ganho', day[`income_${wallet}`])}
            </div>`).join('')}`;
}

export const dayFormFooter = '<button id="day-form-save" onclick="window.saveDayForm()" class="w-full h-14 rounded-2xl bg-primary accent-bg font-extrabold active:scale-95 transition-transform">Salvar e concluir</button>';
