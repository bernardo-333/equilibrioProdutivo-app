const listNames = (habits) => (habits.length === 1 ? habits[0].name
    : habits.length === 2 ? `${habits[0].name} e ${habits[1].name}`
    : `${habits[0].name} e mais ${habits.length - 1}`);

// Frase do topo de "Sua semana". Devolve texto puro: quem exibe precisa escapar.
export function getWeekMessage({ pct, previousPct, focus }, isCurrent) {
    const rising = focus ? `${focus.name} é o que mais pode subir.` : '';
    if (pct === null) return isCurrent ? 'Ainda não há dias para avaliar. Comece por um hábito hoje.' : 'Sem dias para avaliar nesta semana.';
    if (pct === 100) return isCurrent ? 'Tudo feito até aqui. Mantenha assim!' : 'Semana perfeita!';
    if (pct >= 80) return `Semana forte. ${rising || 'Continue nesse ritmo.'}`;
    if (previousPct !== null && pct - previousPct >= 5) return `Você está melhorando. ${rising || 'Continue nesse ritmo.'}`;
    if (pct >= 50) return `Você está no caminho. ${rising || 'Falta pouco para uma semana forte.'}`;
    if (!isCurrent) return 'Foi uma semana difícil. A próxima começa do zero.';
    return focus ? `Ainda dá para melhorar. Comece por ${focus.name}.` : 'Ainda dá para melhorar. Comece por um hábito.';
}

// Meta que ainda dá para alcançar no hábito em foco
export function getFocusMessage({ done, total, daysLeft, canMarkToday }, isCurrent) {
    if (!isCurrent) return 'Na semana atual, um dia a mais já é melhora.';
    if (!daysLeft) return canMarkToday ? 'Feito hoje, ainda conta para esta semana.' : 'Na próxima semana, um dia a mais já é melhora.';
    const goal = `${done + daysLeft} de ${total + daysLeft}`;
    if (daysLeft === 1) return `Fazendo ${canMarkToday ? 'hoje' : 'no próximo dia'}, você fecha a semana com ${goal}.`;
    return `Fazendo nos ${daysLeft} dias que faltam, você fecha a semana com ${goal}.`;
}

export function getHighlights({ bestDay, everyDay, mostImproved }) {
    const items = [];
    if (bestDay) items.push({ type: 'day', label: 'Melhor dia', date: bestDay.date, pct: bestDay.pct });
    if (everyDay.length) items.push({ type: 'every', label: 'Todos os dias', text: listNames(everyDay) });
    if (mostImproved) items.push({ type: 'up', label: 'Maior evolução', text: `${mostImproved.name}, +${mostImproved.change} pontos` });
    return items;
}
