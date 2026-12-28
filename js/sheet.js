// Janela única do app: sobe da parte de baixo no celular e fica centralizada no computador.
// É criada no primeiro uso e fica no body, então sobrevive ao redesenho das telas.
let closeTimer = null;
let onCloseSheet = null;

const part = (name) => document.querySelector(`#app-sheet [data-sheet-${name}]`);

export const isSheetOpen = () => document.getElementById('app-sheet')?.dataset.open === 'true';

// `footer` fica fixo embaixo. `onClose` roda sempre que a janela fecha, seja qual for o caminho.
export function openSheet(html, { footer = '', onClose = null } = {}) {
    clearTimeout(closeTimer);
    let host = document.getElementById('app-sheet');
    if (!host) {
        host = document.createElement('div');
        host.id = 'app-sheet';
        host.innerHTML = `
            <div data-sheet-overlay class="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity opacity-0 duration-300" onclick="window.closeSheet()"></div>
            <div data-sheet-panel role="dialog" aria-modal="true" class="relative w-full max-w-2xl mx-auto max-h-[90vh] lg:max-h-[86vh] bg-surface-container-low rounded-t-[32px] lg:rounded-[32px] flex flex-col overflow-hidden transform translate-y-full lg:translate-y-8 lg:opacity-0 transition duration-300 ease-out">
                <div class="w-12 h-[5px] bg-white/10 rounded-full mx-auto mt-3 flex-none lg:invisible"></div>
                <div data-sheet-content class="flex-1 overflow-y-auto overscroll-contain hide-scrollbar px-5 pt-4 lg:px-7 pb-[calc(24px+env(safe-area-inset-bottom,0px))]"></div>
                <div data-sheet-footer class="flex-none flex gap-3 px-5 pt-3 lg:px-7 border-t border-white/5 pb-[calc(16px+env(safe-area-inset-bottom,0px))]"></div>
            </div>`;
        document.body.appendChild(host);
    }
    host.className = 'fixed inset-0 z-[250] flex flex-col justify-end lg:justify-center lg:p-6';
    host.dataset.open = 'true';
    onCloseSheet = onClose;
    part('footer').innerHTML = footer;
    part('footer').classList.toggle('hidden', !footer);
    part('content').innerHTML = html;
    part('content').scrollTop = 0;
    requestAnimationFrame(() => {
        part('overlay').classList.remove('opacity-0');
        part('panel').classList.remove('translate-y-full', 'lg:translate-y-8', 'lg:opacity-0');
    });
}

// Troca o conteúdo sem tirar a pessoa do lugar
export function updateSheet(html) {
    const content = part('content');
    const { scrollTop } = content;
    content.innerHTML = html;
    content.scrollTop = scrollTop;
}

export function closeSheet() {
    if (!isSheetOpen()) return;
    part('overlay').classList.add('opacity-0');
    part('panel').classList.add('translate-y-full', 'lg:translate-y-8', 'lg:opacity-0');
    const host = document.getElementById('app-sheet');
    host.dataset.open = 'false';
    host.classList.add('pointer-events-none');
    closeTimer = setTimeout(() => { host.className = 'hidden'; }, 300);

    const onClose = onCloseSheet;
    onCloseSheet = null;
    onClose?.();
}
window.closeSheet = closeSheet;

document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSheet(); });
