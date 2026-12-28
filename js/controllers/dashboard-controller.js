import { DB } from '../database.js';
import { getDashboardHTML } from '../views/dashboard-view.js';
import { escapeHtml } from '../utils.js';
import { calcBalances } from '../metrics.js';
import './day-form-controller.js';
import { renderKanban } from './kanban-controller.js';
import { initSnapCarousel, renderSnap } from './snap-controller.js';

// A Biblioteca fica dentro do Resumo e some ao redesenhar. Guarda o que estava aberto
// e a rolagem para que atualizar uma obra não tire o usuário do lugar.
let _libraryFilter = null; // filtro da janela aberta, ou null se fechada
let _libraryKind = null; // 'book' ou 'course'; começa pelo tipo que tiver itens

function captureLibraryState() {
    return {
        listScroll: document.getElementById('library-modal-list')?.scrollTop || 0,
        doneOpen: document.getElementById('lib-done-section')?.classList.contains('hidden') === false,
        carousel: document.getElementById('library-carousel')?.scrollLeft || 0
    };
}

function restoreLibraryState({ listScroll, doneOpen, carousel }) {
    document.getElementById('library-carousel').scrollLeft = carousel;
    if (!_libraryFilter) return;

    // Sem animação: a janela já estava na tela
    const modal = document.getElementById('library-modal');
    modal.classList.replace('hidden', 'flex');
    document.getElementById('library-modal-overlay').classList.remove('opacity-0');
    document.getElementById('library-modal-sheet').classList.remove('translate-y-full');
    window.filterLibrary(_libraryFilter);
    if (doneOpen) window.toggleLibDoneSection();
    document.getElementById('library-modal-list').scrollTop = listScroll;
}

export function renderDashboard() {
    const root = document.getElementById('dashboard-root');
    try {
        const libraryItems = DB.getLibrary();

        // Store globally for view/edit lookups
        window._libraryItems = libraryItems;

        _libraryKind ??= libraryItems.length && !libraryItems.some(i => i.type === 'book') ? 'course' : 'book';
        const allLogs = DB.getAllDailyLogs();

        const libraryState = captureLibraryState();
        // Generate the dynamic view UI
        root.innerHTML = getDashboardHTML({
            balances: calcBalances(allLogs),
            snapHTML: renderSnap(allLogs),
            libraryItems,
            libraryKind: _libraryKind
        });
        restoreLibraryState(libraryState);

        initSnapCarousel();
        renderKanban();
    } catch (e) {
        console.error(e);
        root.innerHTML = `<div style="color:red; padding:20px; word-break:break-all;"><h3>Erro no Dashboard:</h3><pre>${e.message}\n${e.stack}</pre></div>`;
    }
}

// ----- LIBRARY SECTION LOGIC -----

let _viewingLibItem = null;

window.selectLibraryKind = (kind) => {
    _libraryKind = kind;
    renderDashboard();
    document.getElementById('library-carousel').scrollLeft = 0;
};

// --- LIBRARY VIEW MODAL ---

window.openLibraryView = (itemId) => {
    const items = window._libraryItems || [];
    const item = items.find(i => i.id === itemId) || { id: itemId, emoji:'📘', title:'', author:'', type:'book', status:'', current:0, total:0 };
    _viewingLibItem = item;

    document.getElementById('lbl-lv-emoji').innerText = item.emoji || '📘';
    document.getElementById('lbl-lv-title').innerText = item.title || '';
    document.getElementById('lbl-lv-author').innerText = item.author || '';

    const pct = item.total > 0 ? Math.round((item.current / item.total) * 100) : 0;
    const isBook = item.type === 'book';
    const progressColor = isBook ? 'bg-cyan-400 shadow-[0_0_10px_rgba(136,235,255,0.5)]' : 'bg-primary accent-bg shadow-[0_0_10px_rgba(var(--accent-color-rgb),0.4)]';
    const pctColor = isBook ? 'text-cyan-400' : 'text-primary accent-text';
    const unitLabel = isBook ? 'Pág' : 'Aula';
    const statusLabels = { to_do: 'Para Iniciar', in_progress: 'Em Andamento', done: 'Concluído' };
    const statusColors = { to_do: 'text-on-surface-variant/60 border-white/10', in_progress: 'text-blue-400 border-blue-400/20 bg-blue-400/10', done: 'text-green-400 border-green-400/20 bg-green-400/10' };

    const rows = [];
    // Status + Type row
    rows.push(`
        <div class="flex gap-3">
            <div class="flex-1 bg-surface-container-highest rounded-3xl px-5 py-4 border border-white/5">
                <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest block mb-1">Tipo</span>
                <p class="font-bold text-[var(--text-primary)]">${isBook ? '📖 Livro' : '📚 Curso'}</p>
            </div>
            <div class="flex-1 bg-surface-container-highest rounded-3xl px-5 py-4 border border-white/5">
                <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest block mb-1">Status</span>
                <span class="inline-block px-3 py-1 rounded-full border text-[10px] font-bold uppercase tracking-widest ${statusColors[item.status] || ''}">${statusLabels[item.status] || '—'}</span>
            </div>
        </div>`);
    // Progress
    rows.push(`
        <div class="bg-surface-container-highest rounded-3xl px-5 py-5 border border-white/5 space-y-3">
            <div class="flex justify-between items-center">
                <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest">Progresso</span>
                <span class="font-extrabold text-sm ${pctColor}">${pct}%</span>
            </div>
            <div class="h-2.5 w-full bg-surface-container rounded-full overflow-hidden border border-white/5">
                <div class="h-full ${progressColor} rounded-full transition-all" style="width:${pct}%"></div>
            </div>
            <p class="text-xs font-bold text-on-surface-variant">${unitLabel} ${item.current} de ${item.total}</p>
        </div>`);
    // Genre
    if (item.genre) rows.push(`
        <div class="bg-surface-container-highest rounded-3xl px-5 py-4 border border-white/5">
            <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest block mb-1">Gênero</span>
            <p class="font-bold text-[var(--text-primary)]">${escapeHtml(item.genre)}</p>
        </div>`);
    // Rating
    if (item.rating) rows.push(`
        <div class="bg-surface-container-highest rounded-3xl px-5 py-4 border border-white/5 flex items-center justify-between">
            <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest">Sua Nota</span>
            <span class="text-xl tracking-wide">${'⭐'.repeat(item.rating)}${'<span class="grayscale opacity-30">⭐</span>'.repeat(5 - item.rating)}</span>
        </div>`);
    // Review
    if (item.review) rows.push(`
        <div class="bg-surface-container-highest rounded-3xl px-5 py-4 border border-white/5 space-y-2">
            <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest block">Suas Notas</span>
            <p class="text-[var(--text-primary)] text-sm leading-relaxed">${escapeHtml(item.review)}</p>
        </div>`);

    document.getElementById('library-view-content').innerHTML = rows.join('');

    const modal = document.getElementById('library-view-modal');
    const overlay = document.getElementById('library-view-overlay');
    const sheet = document.getElementById('library-view-sheet');

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    requestAnimationFrame(() => {
        overlay.classList.remove('opacity-0');
        sheet.classList.remove('translate-y-full');
    });
};

window.closeLibraryView = () => {
    const modal = document.getElementById('library-view-modal');
    const overlay = document.getElementById('library-view-overlay');
    const sheet = document.getElementById('library-view-sheet');
    overlay.classList.add('opacity-0');
    sheet.classList.add('translate-y-full');
    setTimeout(() => { modal.classList.add('hidden'); modal.classList.remove('flex'); }, 500);
};

window.openLibraryEditFromView = () => {
    const item = _viewingLibItem;
    window.closeLibraryView();
    setTimeout(() => {
        window.openLibraryForm(item?.id, item);
    }, 200);
};

// --- LIBRARY LIST MODAL ---

window.openLibraryModal = (initialFilter) => {
    const el = document.getElementById('library-modal');
    const overlay = document.getElementById('library-modal-overlay');
    const sheet = document.getElementById('library-modal-sheet');

    el.classList.remove('hidden');
    el.classList.add('flex');
    
    requestAnimationFrame(() => {
        overlay.classList.remove('opacity-0');
        sheet.classList.remove('translate-y-full');
    });

    // Apply initial filter
    window.filterLibrary(initialFilter || 'all');
};

window.closeLibraryModal = () => {
    _libraryFilter = null;
    const el = document.getElementById('library-modal');
    const overlay = document.getElementById('library-modal-overlay');
    const sheet = document.getElementById('library-modal-sheet');

    overlay.classList.add('opacity-0');
    sheet.classList.add('translate-y-full');
    setTimeout(() => {
        el.classList.add('hidden');
        el.classList.remove('flex');
    }, 500);
};

window.filterLibrary = (filter) => {
    _libraryFilter = filter;
    // Update tab buttons
    document.querySelectorAll('.lib-filter-btn').forEach(btn => {
        btn.classList.remove('bg-primary/20', 'text-primary', 'border', 'border-primary/30');
        btn.classList.add('bg-surface-highest', 'text-on-surface-variant', 'border', 'border-white/10');
    });
    const activeBtn = document.querySelector(`.lib-filter-btn[data-filter="${filter}"]`);
    if (activeBtn) {
        activeBtn.classList.remove('bg-surface-highest', 'text-on-surface-variant', 'border-white/10');
        activeBtn.classList.add('bg-primary/20', 'text-primary', 'border-primary/30');
    }
    // Filter list items (including those inside done-section)
    document.querySelectorAll('#library-modal-list [data-lib-type]').forEach(el => {
        if (filter === 'all' || el.dataset.libType === filter) {
            el.classList.remove('hidden');
        } else {
            el.classList.add('hidden');
        }
    });
};

window.openLibraryForm = (id = null, itemData = null) => {
    const el = document.getElementById('library-form-modal');
    const overlay = document.getElementById('library-form-overlay');
    const sheet = document.getElementById('library-form-sheet');
    const title = document.getElementById('lbl-lib-form-title');
    const btnDel = document.getElementById('btn-lib-delete');

    // Default to 'course' UI state
    window.setLibraryType('course');
    window.setLibraryRating(0);
    
    const progBtn = document.querySelector('.lib-status-btn[data-val="in_progress"]');
    if (progBtn) window.setLibraryStatus(progBtn);

    if (id && itemData) {
        // EDIT mode with real data from view
        window._editingLibId = id;
        title.innerText = 'Editar Obra';
        btnDel.classList.remove('hidden');

        document.getElementById('lib-emoji').value = itemData.emoji || '';
        document.getElementById('lib-title').value = itemData.title || '';
        document.getElementById('lib-author').value = itemData.author || '';
        document.getElementById('lib-current').value = itemData.current || '';
        document.getElementById('lib-total').value = itemData.total || '';
        document.getElementById('lib-genre').value = itemData.genre || '';
        document.getElementById('lib-review').value = itemData.review || '';

        window.setLibraryType(itemData.type === 'book' ? 'book' : 'course');
        window.setLibraryRating(itemData.rating || 0);

        if (itemData.status) {
            const statusBtn = document.querySelector(`.lib-status-btn[data-val="${itemData.status}"]`);
            if (statusBtn) window.setLibraryStatus(statusBtn);
        }
    } else {
        window._editingLibId = null;
        title.innerText = 'Nova Obra';
        btnDel.classList.add('hidden');
        document.querySelectorAll('#library-form-sheet input, #library-form-sheet textarea').forEach(inp => inp.value = '');
    }

    el.classList.remove('hidden');
    el.classList.add('flex');
    
    requestAnimationFrame(() => {
        overlay.classList.remove('opacity-0');
        sheet.classList.remove('translate-y-full');
    });
};

window.closeLibraryForm = () => {
    const el = document.getElementById('library-form-modal');
    const overlay = document.getElementById('library-form-overlay');
    const sheet = document.getElementById('library-form-sheet');

    overlay.classList.add('opacity-0');
    sheet.classList.add('translate-y-full');
    setTimeout(() => {
        el.classList.add('hidden');
        el.classList.remove('flex');
    }, 300);
};

window.setLibraryType = (type) => {
    const btnCourse = document.getElementById('btn-type-course');
    const btnBook = document.getElementById('btn-type-book');

    if (type === 'course') {
        btnCourse.classList.add('bg-primary/20', 'text-primary', 'accent-text');
        btnCourse.classList.remove('text-on-surface-variant', 'bg-transparent', 'hover:bg-white/5');
        btnBook.classList.remove('bg-primary/20', 'text-primary', 'accent-text');
        btnBook.classList.add('text-on-surface-variant', 'bg-transparent', 'hover:bg-white/5');
    } else {
        btnBook.classList.add('bg-primary/20', 'text-primary', 'accent-text');
        btnBook.classList.remove('text-on-surface-variant', 'bg-transparent', 'hover:bg-white/5');
        btnCourse.classList.remove('bg-primary/20', 'text-primary', 'accent-text');
        btnCourse.classList.add('text-on-surface-variant', 'bg-transparent', 'hover:bg-white/5');
    }
};

window.setLibraryStatus = (element) => {
    // Reset all status buttons
    document.querySelectorAll('.lib-status-btn').forEach(btn => {
        // Clear all colored borders and bg overrides
        btn.classList.remove('border-blue-400', 'bg-blue-400/20', 'text-blue-400', 'border-primary', 'bg-primary/20', 'text-primary', 'accent-text', 'accent-border');
        btn.classList.add('border-white/10', 'bg-surface-highest', 'text-on-surface-variant');
    });

    const val = element.getAttribute('data-val');
    element.classList.remove('border-white/10', 'bg-surface-highest', 'text-on-surface-variant');
    
    if (val === 'in_progress') {
        element.classList.add('border-blue-400', 'bg-blue-400/20', 'text-blue-400');
    } else if (val === 'done') {
        element.classList.add('border-primary', 'bg-primary/20', 'text-primary', 'accent-text', 'accent-border'); // Green
    } else {
        element.classList.add('text-white', 'border-white/50'); // to_do is highlighted white when selected
    }
};

window.setLibraryRating = (score) => {
    const stars = document.querySelectorAll('.lib-star');
    stars.forEach((star, index) => {
        if (index < score) {
            star.classList.remove('grayscale', 'opacity-30');
            star.classList.add('filter-none', 'opacity-100');
        } else {
            star.classList.add('grayscale', 'opacity-30');
            star.classList.remove('filter-none', 'opacity-100');
        }
    });
};

window.saveLibraryForm = () => {
    const title = document.getElementById('lib-title').value.trim();
    if (!title) { document.getElementById('lib-title').focus(); return; }

    const isBook = document.getElementById('btn-type-book')?.classList.contains('text-primary');
    const statusBtn = document.querySelector('.lib-status-btn.text-blue-400, .lib-status-btn.text-primary, .lib-status-btn.text-white');
    const stars = document.querySelectorAll('.lib-star');
    let rating = 0;
    stars.forEach((s, i) => { if (!s.classList.contains('grayscale')) rating = i + 1; });

    const item = {
        id: window._editingLibId || Date.now().toString(),
        emoji: document.getElementById('lib-emoji').value || (isBook ? '📘' : '🎓'),
        title,
        author: document.getElementById('lib-author').value.trim(),
        type: isBook ? 'book' : 'course',
        status: statusBtn?.dataset.val || 'to_do',
        current: parseInt(document.getElementById('lib-current').value) || 0,
        total: parseInt(document.getElementById('lib-total').value) || 0,
        genre: document.getElementById('lib-genre').value.trim(),
        rating,
        review: document.getElementById('lib-review').value.trim()
    };

    DB.saveLibraryItem(item);
    window.closeLibraryForm();
    setTimeout(() => renderDashboard(), 400);
};

window.adjustLibraryProgress = (itemId, delta = 1) => {
    const items = window._libraryItems || [];
    const item = items.find(i => i.id === itemId);
    if (!item) return;

    const total = Math.max(0, parseInt(item.total, 10) || 0);
    const current = Math.max(0, parseInt(item.current, 10) || 0);
    let nextCurrent = current + Number(delta || 0);

    if (total > 0) {
        nextCurrent = Math.max(0, Math.min(total, nextCurrent));
    } else {
        nextCurrent = Math.max(0, nextCurrent);
    }

    if (nextCurrent === current) return;

    const updated = { ...item, current: nextCurrent };
    DB.saveLibraryItem(updated);
    renderDashboard();
};

window.quickSetLibraryProgress = (itemId) => {
    const items = window._libraryItems || [];
    const item = items.find(i => i.id === itemId);
    if (!item) return;

    const unitLabel = item.type === 'book' ? 'página atual' : 'aula atual';
    const current = Math.max(0, parseInt(item.current, 10) || 0);
    const total = Math.max(0, parseInt(item.total, 10) || 0);

    const input = window.prompt(`Digite a ${unitLabel}:`, String(current));
    if (input === null) return;

    const parsed = Number.parseInt(String(input).trim(), 10);
    if (!Number.isFinite(parsed) || parsed < 0) {
        window.showToast?.('Valor invalido. Use um numero inteiro maior ou igual a 0.', 'error');
        return;
    }

    let nextCurrent = parsed;
    if (total > 0) {
        nextCurrent = Math.min(total, nextCurrent);
    }

    if (nextCurrent === current) return;

    const updated = { ...item, current: nextCurrent };
    DB.saveLibraryItem(updated);
    renderDashboard();
};

window.deleteLibraryItem = () => {
    if (window._editingLibId && confirm('Tem certeza que deseja excluir esta obra?')) {
        DB.deleteLibraryItem(window._editingLibId);
        window.closeLibraryForm();
        setTimeout(() => renderDashboard(), 400);
    }
};

window.toggleLibDoneSection = () => {
    const section = document.getElementById('lib-done-section');
    const chevron = document.getElementById('lib-done-chevron');
    if (!section || !chevron) return;
    const isHidden = section.classList.contains('hidden');
    section.classList.toggle('hidden', !isHidden);
    chevron.style.transform = isHidden ? 'rotate(180deg)' : '';
};
