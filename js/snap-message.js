// Frase do Snap Semanal. `yesterday` é null quando ontem ficou fora da semana exibida.
export function getSnapMessage({ perfectDays, isRestDay, isMonday, todayPct, yesterday }) {
    if (perfectDays === 5) return 'Semana Lendária concluída! Descanse nos fins de semana.';
    if (isRestDay) return 'Hoje é dia de descanso. Recuperar também é disciplina.';
    if (isMonday && todayPct === 0) return 'Tela em branco. Vamos desenhar uma semana perfeita?';
    if (yesterday?.isRestDay) return 'Ontem foi dia de descanso, mas hoje é foco total!';
    if (todayPct === 0) return 'O dia está voando. Hora do primeiro check-in!';
    if (yesterday && yesterday.pct < 100 && todayPct < 100) return `Ontem você chegou a ${yesterday.pct}%. Hoje dá para ir além!`;
    return `${perfectDays} dias perfeitos. <span class="text-primary accent-text">Não quebre a sequência hoje!</span>`;
}
