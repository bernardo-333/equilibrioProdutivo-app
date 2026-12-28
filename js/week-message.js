import { GOOD_PCT } from './week.js';

const listNames = (habits) => (habits.length === 1 ? habits[0].name
    : habits.length === 2 ? `${habits[0].name} e ${habits[1].name}`
    : `${habits[0].name} e mais ${habits.length - 1}`);

const MANY_DAYS_LEFT = 5;

// Os mesmos textos servem para a semana e para o mês
export const PERIOD_WORDS = {
    week: {
        inThis: 'nesta semana', previous: 'semana anterior', ofPrevious: 'da semana anterior', toPrevious: 'à semana anterior', average: 'Média da semana, comparada à anterior.',
        perfect: 'Semana perfeita!', strong: 'Semana forte.', almost: 'Falta pouco para uma semana forte.', hard: 'Foi uma semana difícil. A próxima começa do zero.',
        inCurrent: 'Na semana atual', inNext: 'Na próxima semana', countsFor: 'para esta semana', close: 'fecha a semana'
    },
    month: {
        inThis: 'neste mês', previous: 'mês anterior', ofPrevious: 'do mês anterior', toPrevious: 'ao mês anterior', average: 'Média do mês, comparada à do anterior.',
        perfect: 'Mês perfeito!', strong: 'Mês forte.', almost: 'Falta pouco para um mês forte.', hard: 'Foi um mês difícil. O próximo começa do zero.',
        inCurrent: 'No mês atual', inNext: 'No próximo mês', countsFor: 'para este mês', close: 'fecha o mês'
    }
};

// Frase do topo do resumo. Devolve texto puro: quem exibe precisa escapar.
export function getSummaryMessage({ pct, previousPct, focus }, isCurrent, period = 'week') {
    const words = PERIOD_WORDS[period];
    const rising = focus ? `${focus.name} é o que mais pode subir.` : '';
    if (pct === null) return isCurrent ? 'Ainda não há dias para avaliar. Comece por um hábito hoje.' : `Sem dias para avaliar ${words.inThis}.`;
    if (pct === 100) return isCurrent ? 'Tudo feito até aqui. Mantenha assim!' : words.perfect;
    if (pct >= 80) return `${words.strong} ${rising || 'Continue nesse ritmo.'}`;
    if (previousPct !== null && pct - previousPct >= 5) return `Você está melhorando. ${rising || 'Continue nesse ritmo.'}`;
    if (pct >= 50) return `Você está no caminho. ${rising || words.almost}`;
    if (!isCurrent) return words.hard;
    return focus ? `Ainda dá para melhorar. Comece por ${focus.name}.` : 'Ainda dá para melhorar. Comece por um hábito.';
}

// Meta que ainda dá para alcançar no hábito em foco
export function getFocusMessage({ done, total, daysLeft, canMarkToday }, isCurrent, period = 'week') {
    const words = PERIOD_WORDS[period];
    if (!isCurrent) return `${words.inCurrent}, um dia a mais já é melhora.`;
    if (!daysLeft) return canMarkToday ? `Feito hoje, ainda conta ${words.countsFor}.` : `${words.inNext}, um dia a mais já é melhora.`;

    const possible = total + daysLeft;
    // Com muitos dias pela frente, a meta é chegar ao "bom", não fazer todos
    const needed = Math.ceil(possible * GOOD_PCT / 100) - done;
    if (daysLeft > MANY_DAYS_LEFT && needed < daysLeft) return `Fazendo ${needed} dos ${daysLeft} dias que faltam, você ${words.close} em ${GOOD_PCT}%.`;

    const goal = `${done + daysLeft} de ${possible}`;
    if (daysLeft === 1) return `Fazendo ${canMarkToday ? 'hoje' : 'no próximo dia'}, você ${words.close} com ${goal}.`;
    return `Fazendo nos ${daysLeft} dias que faltam, você ${words.close} com ${goal}.`;
}

export function getHighlights({ bestDay, everyDay, mostImproved }) {
    const items = [];
    if (bestDay) items.push({ type: 'day', label: 'Melhor dia', date: bestDay.date, pct: bestDay.pct });
    if (everyDay.length) items.push({ type: 'every', label: 'Todos os dias', text: listNames(everyDay) });
    if (mostImproved) items.push({ type: 'up', label: 'Maior evolução', text: `${mostImproved.name}, +${mostImproved.change} pontos` });
    return items;
}
