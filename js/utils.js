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
