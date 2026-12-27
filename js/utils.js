const HTML_ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

// Use em todo texto digitado pelo usuário que entra em innerHTML
export const escapeHtml = (text) => String(text ?? '').replace(/[&<>"']/g, c => HTML_ENTITIES[c]);

// A versão em RGB permite usar a cor com transparência (bg-primary/20 etc.)
export function setAccentColor(hex) {
    const channels = hex.match(/^#(..)(..)(..)$/)?.slice(1).map(c => parseInt(c, 16));
    if (!channels) return;
    const { style } = document.documentElement;
    style.setProperty('--accent-color', hex);
    style.setProperty('--accent-color-rgb', channels.join(', '));
}

// Data local no formato das chaves do banco: AAAA-MM-DD
export function formatDateKey(date = new Date()) {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
}
