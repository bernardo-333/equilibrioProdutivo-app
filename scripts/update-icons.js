// Gera css/fonts/material-symbols.woff2 só com os ícones usados no app.
// O endereço da fonte leva uma versão (?v=...) em css/style.css e index.html: sem isso, o navegador
// continua com a fonte antiga em cache e os ícones novos aparecem como texto.
// Rode `npm run update-icons` sempre que usar um ícone novo (precisa de internet).
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const files = ['index.html', ...readdirSync('js', { recursive: true })
    .filter(f => f.endsWith('.js'))
    .map(f => join('js', f))];

const icons = new Set();
for (const file of files) {
    const code = readFileSync(file, 'utf8');
    const patterns = [
        /material-symbols-outlined[^>]*>\s*([a-z0-9_]+)\s*</g, // <span class="material-symbols-outlined">nome</span>
        /\bicon: *'([a-z0-9_]+)'/g,                            // { icon: 'nome' }
        /\bicon\('([a-z0-9_]+)'/g                              // icon('nome')
    ];
    for (const pattern of patterns) {
        for (const [, name] of code.matchAll(pattern)) icons.add(name);
    }
    const habitIcons = code.match(/HABIT_ICONS = \[([^\]]*)\]/)?.[1] || '';
    for (const [, name] of habitIcons.matchAll(/'([a-z0-9_]+)'/g)) icons.add(name);
}

const names = [...icons].sort();
const cssUrl = `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:FILL@0..1&icon_names=${names.join(',')}`;

async function download(url) {
    // O Google só entrega woff2 para navegadores modernos
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36' } });
    if (!res.ok) throw new Error(`Falha ao baixar ${url}: HTTP ${res.status}. Confira se todos os nomes de ícone existem.`);
    return res;
}

const css = await (await download(cssUrl)).text();
const fontUrl = css.match(/url\((https:[^)]+)\) format\('woff2'\)/)?.[1];
if (!fontUrl) throw new Error('Fonte não encontrada na resposta do Google Fonts.');

const font = Buffer.from(await (await download(fontUrl)).arrayBuffer());
writeFileSync('css/fonts/material-symbols.woff2', font);

const version = createHash('sha256').update(font).digest('hex').slice(0, 8);
for (const file of ['css/style.css', 'index.html']) {
    writeFileSync(file, readFileSync(file, 'utf8').replace(/material-symbols\.woff2(\?v=\w+)?/g, `material-symbols.woff2?v=${version}`));
}
console.log(`${names.length} ícones, ${(font.length / 1024).toFixed(1)} KB`);
