const SLEEP_LEVELS = { perfeito: 5, muito_bom: 4, bom: 3, mais_ou_menos: 2, ruim: 1 };
const MOOD_LEVELS = { feliz: 5, produtivo: 4, normal: 3, cansado: 2, ansioso: 2, triste: 1, nervoso: 1 };

// Média dos níveis registrados, devolvida como o nome do nível mais próximo
function averageLevel(values, levels) {
    const scores = values.map(v => levels[v]).filter(Boolean);
    if (!scores.length) return '—';
    const average = Math.round(scores.reduce((sum, n) => sum + n, 0) / scores.length);
    return Object.keys(levels).find(name => levels[name] === average);
}

export const averageSleep = (logs) => averageLevel(logs.map(l => l.sleep), SLEEP_LEVELS);
export const averageMood = (logs) => averageLevel(logs.map(l => l.mood), MOOD_LEVELS);

// Saldo acumulado de cada carteira, somando todos os dias
export function calcBalances(allLogs) {
    const logs = Object.values(allLogs || {});
    const balance = (wallet) => logs.reduce((sum, log) =>
        sum + Number(log[`income_${wallet}`] || 0) - Number(log[`expense_${wallet}`] || 0), 0);
    return { diaBalance: balance('dia'), dinheiroBalance: balance('din') };
}

// Gasto de cada carteira nos dias informados
export function sumExpenses(allLogs, dates) {
    const spent = (wallet) => dates.reduce((sum, date) => sum + Number(allLogs[date]?.[`expense_${wallet}`] || 0), 0);
    const dia = spent('dia');
    const din = spent('din');
    return { dia, din, total: dia + din };
}
