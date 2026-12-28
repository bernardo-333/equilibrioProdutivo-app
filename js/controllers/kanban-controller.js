import { DB } from '../database.js';
import { findColumn, moveCard, placeCard, removeCard } from '../kanban.js';
import { closeSheet, openSheet } from '../sheet.js';
import { cardFooter, editorFooter, getCardHTML, getEditorHTML, getKanbanHTML, getMoveCardHTML } from '../views/kanban-view.js';

let column = null; // coluna aberta no celular; começa em "Em progresso" se houver algo lá
let showAllDone = false;
let openCard = null; // cartão da janela aberta, ou null ao criar

const findCard = (id) => Object.values(DB.getKanbanData()).flat().find(c => c.id === id);

export function renderKanban() {
    const root = document.getElementById('kanban-root');
    if (!root) return;
    const board = DB.getKanbanData();
    column ??= board.doing.length ? 'doing' : 'ideas';
    root.innerHTML = getKanbanHTML({ board, column, showAllDone });
    bindCards(root);
}

function save(board) {
    DB.saveKanbanData(board);
    renderKanban();
}

// Os eventos ficam na seção, que é recriada só quando o Resumo inteiro é redesenhado
function bindCards(root) {
    if (root.dataset.bound) return;
    root.dataset.bound = 'true';

    root.addEventListener('click', (e) => {
        const action = e.target.closest('[data-card-action]')?.dataset.cardAction;
        if (!action) return;
        openCard = findCard(e.target.closest('[data-card]').dataset.card);
        const current = findColumn(DB.getKanbanData(), openCard.id);
        if (action === 'move') openSheet(getMoveCardHTML(openCard, current));
        else openSheet(getCardHTML(openCard, current), { footer: cardFooter });
    });

    // Arrastar é um atalho para quem usa mouse; no celular o caminho é o botão de mover
    let dragged = null;
    let target = null;
    const highlight = (section) => {
        if (section === target) return;
        target?.classList.remove('lg:border-primary/50');
        section?.classList.add('lg:border-primary/50');
        target = section;
    };
    root.addEventListener('dragstart', (e) => {
        const card = e.target.closest?.('[data-card]');
        if (!card) return;
        dragged = card.dataset.card;
        e.dataTransfer.setData('text/plain', dragged);
        e.dataTransfer.effectAllowed = 'move';
        card.classList.add('opacity-40');
    });
    root.addEventListener('dragover', (e) => {
        const section = dragged && e.target.closest('[data-column]');
        if (section) e.preventDefault();
        highlight(section || null);
    });
    root.addEventListener('drop', (e) => {
        const section = dragged && e.target.closest('[data-column]');
        if (!section) return;
        e.preventDefault();
        save(moveCard(DB.getKanbanData(), dragged, section.dataset.column));
    });
    root.addEventListener('dragend', (e) => {
        e.target.closest?.('[data-card]')?.classList.remove('opacity-40');
        highlight(null);
        dragged = null;
    });
}

window.selectKanbanColumn = (id) => {
    column = id;
    renderKanban();
};

window.showAllDoneCards = () => {
    showAllDone = true;
    renderKanban();
};

window.moveKanbanCard = (target) => {
    closeSheet();
    save(moveCard(DB.getKanbanData(), openCard.id, target));
};

window.openKanbanEditor = (editing = false) => {
    if (!editing) openCard = null;
    const board = DB.getKanbanData();
    const isNew = !openCard;
    openSheet(getEditorHTML({ card: openCard || {}, column: isNew ? 'ideas' : findColumn(board, openCard.id), isNew }), { footer: editorFooter(isNew) });
};

window.saveKanbanCard = () => {
    const form = document.getElementById('kanban-form');
    const { column: target, ...fields } = Object.fromEntries(new FormData(form));
    const title = fields.title.trim();
    if (!title) {
        window.showToast('Dê um título ao cartão.', 'error');
        form.elements.title.focus();
        return;
    }
    const card = { type: '', ...openCard, ...fields, title, id: openCard?.id || Date.now().toString() };
    column = target; // mostra a coluna onde o cartão ficou
    closeSheet();
    save(placeCard(DB.getKanbanData(), card, target));
};

window.deleteKanbanCardNow = () => {
    if (!confirm('Tem certeza que deseja excluir este cartão?')) return;
    closeSheet();
    save(removeCard(DB.getKanbanData(), openCard.id));
};
