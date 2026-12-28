// Janela que sobe da parte de baixo. Fica no body, então sobrevive ao redesenho das abas.
let closeTimer = null;

export function openSheet(html) {
    clearTimeout(closeTimer);
    let host = document.getElementById('app-sheet');
    if (!host) {
        host = document.createElement('div');
        host.id = 'app-sheet';
        host.innerHTML = `
            <div data-sheet-overlay class="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity opacity-0 duration-300" onclick="window.closeSheet()"></div>
            <div data-sheet-panel role="dialog" aria-modal="true" class="relative w-full max-w-2xl mx-auto max-h-[90vh] bg-surface-container-low rounded-t-[32px] flex flex-col transform translate-y-full transition-transform duration-300 ease-out">
                <div class="w-12 h-[5px] bg-white/10 rounded-full mx-auto mt-3 flex-none"></div>
                <div data-sheet-content class="overflow-y-auto hide-scrollbar px-5 pt-4" style="padding-bottom: calc(24px + env(safe-area-inset-bottom, 0px));"></div>
            </div>`;
        document.body.appendChild(host);
    }
    host.className = 'fixed inset-0 z-[250] flex flex-col justify-end';
    const content = host.querySelector('[data-sheet-content]');
    content.innerHTML = html;
    content.scrollTop = 0;
    requestAnimationFrame(() => {
        host.querySelector('[data-sheet-overlay]').classList.remove('opacity-0');
        host.querySelector('[data-sheet-panel]').classList.remove('translate-y-full');
    });
}

export function closeSheet() {
    const host = document.getElementById('app-sheet');
    if (!host) return;
    host.querySelector('[data-sheet-overlay]').classList.add('opacity-0');
    host.querySelector('[data-sheet-panel]').classList.add('translate-y-full');
    closeTimer = setTimeout(() => { host.className = 'hidden'; }, 300);
}
window.closeSheet = closeSheet;
