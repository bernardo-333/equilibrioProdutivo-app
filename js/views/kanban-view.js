import { escapeHtml } from '../utils.js';
import { COLUMNS } from '../kanban.js';
import { formatDay, icon, sheetHeader } from './summary-parts.js';

const AREAS = { estudo: 'Estudo', trabalho: 'Trabalho', crescimento: 'Crescimento', saude: 'Saúde', hobbie: 'Hobby', outro: 'Outro' };
const DONE_SHOWN = 5;
const EMPTY = { ideas: 'Nenhuma ideia por aqui ainda.', doing: 'Nada em andamento.', done: 'Nada concluído ainda.' };

const TAB = 'h-10 px-3.5 rounded-full border text-[13px] font-bold active:scale-95 transition-transform';
const tabColors = (active) => (active ? 'border-primary bg-primary/20 text-white' : 'border-white/10 bg-surface-container-low text-on-surface-variant');
export const tab = (label, active, action, extra = '') =>
    `<button ${extra} onclick="${action}" aria-pressed="${active}" class="flex-none ${TAB} ${tabColors(active)}">${label}</button>`;

export const PRIMARY_BUTTON = 'flex-1 h-14 rounded-2xl bg-primary accent-bg font-extrabold active:scale-95 transition-transform';

function cardItem(card) {
    const details = [AREAS[card.type], card.objective].filter(Boolean).map(escapeHtml).join(' · ');
    return `
        <li data-card="${escapeHtml(card.id)}" draggable="true" class="flex items-stretch rounded-2xl bg-surface-container border border-white/5 lg:cursor-grab">
            <button data-card-action="open" class="flex-1 min-w-0 flex items-center gap-3 pl-3.5 py-3 text-left">
                <span class="text-2xl leading-none flex-none">${escapeHtml(card.emoji) || '🎯'}</span>
                <span class="min-w-0"><span class="text-[15px] font-bold leading-snug line-clamp-2 break-words">${escapeHtml(card.title)}</span>${details ? `<span class="block text-xs text-on-surface-variant truncate mt-0.5">${details}</span>` : ''}</span>
            </button>
            <button data-card-action="move" aria-label="Mover ${escapeHtml(card.title)} de coluna" class="w-12 flex-none flex items-center justify-center active:scale-90 transition-transform">${icon('swap_horiz', 'text-on-surface-variant', 20)}</button>
        </li>`;
}

export function getKanbanHTML({ board, column, showAllDone }) {
    return `
        <div class="flex items-center justify-between gap-3">
            <h2 class="text-lg font-extrabold font-headline">Kanban</h2>
            <button onclick="window.openKanbanEditor()" class="h-10 pl-3 pr-4 rounded-full bg-surface-highest border border-white/10 text-sm font-bold flex items-center gap-1.5 active:scale-95 transition-transform">${icon('add', '', 18)}Novo cartão</button>
        </div>
        <div class="flex gap-1.5 overflow-x-auto hide-scrollbar -mx-6 px-6 mt-3 lg:hidden">
            ${Object.entries(COLUMNS).map(([id, label]) => tab(`${label} <span class="font-extrabold">${board[id].length}</span>`, id === column, `window.selectKanbanColumn('${id}')`, `data-kanban-tab="${id}"`)).join('')}
        </div>
        <div class="mt-3 lg:grid lg:grid-cols-3 lg:gap-4 lg:items-start">
            ${Object.entries(COLUMNS).map(([id, label]) => {
                const cards = id === 'done' && !showAllDone ? board[id].slice(0, DONE_SHOWN) : board[id];
                const hidden = board[id].length - cards.length;
                return `
            <section data-column="${id}" class="${id === column ? '' : 'hidden'} lg:block lg:min-h-[180px] lg:rounded-3xl lg:border lg:border-white/6 lg:bg-surface-container-low lg:p-4 transition-colors">
                <h3 class="hidden lg:block text-sm font-extrabold mb-3">${label} <span class="text-on-surface-variant">${board[id].length}</span></h3>
                <ul class="space-y-2">${cards.map(cardItem).join('')}</ul>
                ${cards.length ? '' : `<p class="rounded-2xl border border-dashed border-white/10 px-4 py-6 text-sm text-center text-on-surface-variant">${EMPTY[id]}</p>`}
                ${hidden > 0 ? `<button onclick="window.showAllDoneCards()" class="w-full h-11 mt-1 text-sm font-bold text-on-surface-variant">Ver mais ${hidden}</button>` : ''}
            </section>`;
            }).join('')}
        </div>`;
}

const columnChoices = (current, action) => `
    <div class="grid grid-cols-3 gap-2">${Object.entries(COLUMNS).map(([id, label]) => `
        <button data-choose-column="${id}" onclick="${action(id)}" aria-pressed="${id === current}" class="h-11 px-1 rounded-2xl border text-[13px] font-bold active:scale-95 transition-transform ${tabColors(id === current)}">${label}</button>`).join('')}
    </div>`;

export const getMoveCardHTML = (card, column) => `
    ${sheetHeader('Mover cartão', escapeHtml(card.title))}
    <div class="mt-5">${columnChoices(column, id => `window.moveKanbanCard('${id}')`)}</div>`;

export function getCardHTML(card, column) {
    const block = (label, text) => (text ? `<div class="mt-5"><h3 class="text-xs font-bold text-on-surface-variant">${label}</h3><p class="text-[15px] leading-relaxed mt-1 whitespace-pre-line break-words">${text}</p></div>` : '');
    const date = (value) => (value ? formatDay(value, { day: 'numeric', month: 'long', year: 'numeric' }) : '');
    const dates = [card.start && `De ${date(card.start)}`, card.end && `até ${date(card.end)}`].filter(Boolean).join(' ').replace(/^até/, 'Até');
    return `
        ${sheetHeader(`${escapeHtml(card.emoji) || '🎯'} ${escapeHtml(card.title)}`, AREAS[card.type] || 'Sem área')}
        <div class="mt-5">${columnChoices(column, id => `window.moveKanbanCard('${id}')`)}</div>
        ${block('Objetivo', escapeHtml(card.objective))}
        ${block('Prazo', dates)}
        ${block('Descrição', escapeHtml(card.description))}`;
}

export const cardFooter = `<button onclick="window.openKanbanEditor(true)" class="flex-1 h-14 rounded-2xl bg-surface-highest border border-white/10 font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform">${icon('edit')}Editar cartão</button>`;

const FIELD = 'w-full rounded-2xl bg-surface-container border border-white/10 px-4 text-[15px] font-semibold focus:border-primary focus:ring-1 focus:ring-primary';
const field = (label, input, extra = '') => `<label class="block min-w-0 ${extra}"><span class="block text-xs font-bold text-on-surface-variant mb-1.5">${label}</span>${input}</label>`;

export function getEditorHTML({ card, column, isNew }) {
    const input = (name, props = '') => `<input name="${name}" value="${escapeHtml(card[name] || '')}" ${props} class="${FIELD} h-12">`;
    const radios = (name, options, selected) => Object.entries(options).map(([value, label]) => `
        <label class="flex-none cursor-pointer"><input type="radio" name="${name}" value="${value}" ${value === selected ? 'checked' : ''} class="peer sr-only"><span class="h-10 px-4 rounded-full border border-white/10 bg-surface-container text-sm font-bold text-on-surface-variant flex items-center peer-checked:border-primary peer-checked:bg-primary/20 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-primary">${label}</span></label>`).join('');
    return `
        ${sheetHeader(isNew ? 'Novo cartão' : 'Editar cartão', 'Só o título é obrigatório.')}
        <form id="kanban-form" onsubmit="event.preventDefault(); window.saveKanbanCard()" class="space-y-5 mt-5">
            <div class="flex gap-3">
                ${field('Ícone', input('emoji', 'maxlength="8" placeholder="🎯" style="text-align: center; font-size: 22px;"'), 'w-16 flex-none')}
                ${field('Título', input('title', 'placeholder="Ex.: Aprender Node.js" autocomplete="off"'), 'flex-1')}
            </div>
            <fieldset><legend class="text-xs font-bold text-on-surface-variant mb-1.5">Coluna</legend><div class="flex flex-wrap gap-2">${radios('column', COLUMNS, column)}</div></fieldset>
            <fieldset><legend class="text-xs font-bold text-on-surface-variant mb-1.5">Área</legend><div class="flex flex-wrap gap-2">${radios('type', AREAS, card.type)}</div></fieldset>
            ${field('Objetivo', input('objective', 'placeholder="O que você quer alcançar?" autocomplete="off"'))}
            <div class="grid grid-cols-2 gap-3">
                ${field('Início', input('start', 'type="date" style="color-scheme: dark;"'))}
                ${field('Término', input('end', 'type="date" style="color-scheme: dark;"'))}
            </div>
            ${field('Descrição', `<textarea name="description" rows="5" placeholder="Etapas, links, anotações..." class="${FIELD} py-3 resize-none">${escapeHtml(card.description || '')}</textarea>`)}
        </form>`;
}

export const editorFooter = (isNew) => `
    ${isNew ? '' : `<button onclick="window.deleteKanbanCardNow()" aria-label="Excluir cartão" class="w-14 h-14 flex-none rounded-2xl border border-red-400/30 bg-red-400/10 flex items-center justify-center active:scale-95 transition-transform">${icon('delete_forever', 'text-red-400', 22)}</button>`}
    <button onclick="window.saveKanbanCard()" class="${PRIMARY_BUTTON}">Salvar</button>`;
