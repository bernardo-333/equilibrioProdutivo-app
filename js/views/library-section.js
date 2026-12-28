import { escapeHtml } from '../utils.js';
import { icon } from './summary-parts.js';
import { tab } from './kanban-view.js';

const STATUS = {
    in_progress: { label: 'Em andamento', order: 0 },
    to_do: { label: 'Para iniciar', order: 1 },
    done: { label: 'Concluído', order: 2 }
};
const KINDS = {
    book: { tab: 'Livros', unit: 'Página', emoji: '📘', empty: 'Nenhum livro cadastrado.', add: 'Adicionar livro' },
    course: { tab: 'Cursos', unit: 'Aula', emoji: '🎓', empty: 'Nenhum curso cadastrado.', add: 'Adicionar curso' }
};
const statusOf = (item) => STATUS[item.status] || STATUS.to_do;

function libraryCard(item) {
    const { unit, emoji } = KINDS[item.type];
    const id = escapeHtml(item.id);
    const pct = item.total > 0 ? Math.min(100, Math.round(item.current / item.total * 100)) : 0;
    const button = 'h-10 rounded-xl bg-surface-highest border border-white/10 font-bold active:scale-95 transition-transform';
    return `
        <article data-library-card="${id}" class="flex-none w-[250px] lg:w-auto lg:[&:nth-child(n+5)]:hidden flex flex-col rounded-3xl bg-surface-container-low border border-white/6 p-4 ${item.status === 'done' ? 'opacity-60' : ''}">
            <button onclick="window.openLibraryView('${id}')" class="flex-1 flex items-start gap-3 text-left min-w-0">
                <span class="text-3xl leading-none flex-none">${escapeHtml(item.emoji) || emoji}</span>
                <span class="min-w-0">
                    <span class="block text-[11px] font-bold ${item.status === 'in_progress' ? 'accent-text' : 'text-on-surface-variant'}">${statusOf(item).label}</span>
                    <span class="block text-[15px] font-bold leading-snug line-clamp-2 break-words">${escapeHtml(item.title)}</span>
                    ${item.author ? `<span class="block text-xs text-on-surface-variant truncate">${escapeHtml(item.author)}</span>` : ''}
                </span>
            </button>
            <div class="h-1.5 rounded-full bg-surface-highest overflow-hidden mt-4"><div class="h-full rounded-full bg-primary" style="width: ${pct}%"></div></div>
            <p class="flex justify-between text-xs mt-1.5"><span class="text-on-surface-variant">${unit} ${Number(item.current) || 0} de ${Number(item.total) || 0}</span><strong>${pct}%</strong></p>
            <div class="flex gap-2 mt-3">
                <button onclick="window.adjustLibraryProgress('${id}', -1)" aria-label="Voltar 1" class="${button} w-10 flex items-center justify-center">${icon('remove')}</button>
                <button onclick="window.adjustLibraryProgress('${id}', 1)" aria-label="Avançar 1" class="${button} w-10 flex items-center justify-center">${icon('add')}</button>
                <button onclick="window.quickSetLibraryProgress('${id}')" class="${button} flex-1 text-xs">Atualizar</button>
            </div>
        </article>`;
}

export function getLibraryHTML(items, kind) {
    const byKind = (type) => items.filter(i => (i.type === 'book' ? 'book' : 'course') === type);
    const shown = byKind(kind).map(i => ({ ...i, type: kind })).sort((a, b) => statusOf(a).order - statusOf(b).order);
    return `
        <section id="library-section" class="min-w-0">
            <div class="flex items-center justify-between gap-3">
                <h2 class="text-lg font-extrabold font-headline">Biblioteca</h2>
                <button onclick="window.openLibraryModal('${kind}')" class="h-10 px-2 -mr-2 text-sm font-bold accent-text">Ver todos</button>
            </div>
            <div class="flex gap-2 mt-3">${Object.entries(KINDS).map(([id, k]) => tab(`${k.tab} <span class="font-extrabold">${byKind(id).length}</span>`, id === kind, `window.selectLibraryKind('${id}')`, `data-library-tab="${id}"`)).join('')}</div>
            <div id="library-carousel" class="flex gap-3 overflow-x-auto hide-scrollbar -mx-6 px-6 mt-3 lg:mx-0 lg:px-0 lg:grid lg:grid-cols-2 lg:overflow-visible">
                ${shown.map(libraryCard).join('') || `
                <div class="flex-1 lg:col-span-2 rounded-3xl border border-dashed border-white/10 px-4 py-6 text-center">
                    <p class="text-sm text-on-surface-variant">${KINDS[kind].empty}</p>
                    <button onclick="window.openLibraryForm(); window.setLibraryType('${kind}')" class="h-10 mt-1 text-sm font-bold accent-text">${KINDS[kind].add}</button>
                </div>`}
            </div>
        </section>`;
}
