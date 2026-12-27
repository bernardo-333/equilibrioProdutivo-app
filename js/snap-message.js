import { missingForStreak } from './day-rules.js';

const missing = (n) => (n === 1 ? 'Falta 1 hábito' : `Faltam ${n} hábitos`);

// Frase do Snap: sempre o próximo passo do dia. `yesterdayPct` é null se ontem não contava.
export function getSnapMessage({ isRestDay, isPerfect, needsWake, done, total, streak, streakDay, yesterdayPct }) {
    if (isRestDay) return 'Hoje é dia de descanso. Recuperar também é disciplina.';
    if (isPerfect) return 'Dia perfeito! Amanhã tem mais.';

    const toStreak = missingForStreak(done, total);
    if (needsWake && done > 0 && toStreak === 0) return 'Falta só a hora que você acordou para o dia contar.';
    if (done === 0 && yesterdayPct !== null && yesterdayPct < 100) return `Ontem você chegou a ${yesterdayPct}%. Hoje dá para ir além!`;
    if (done === 0) return 'Novo dia. Que tal começar pelo primeiro hábito?';
    if (toStreak > 0 && streakDay) return `${missing(toStreak)} para ${streak > 0 ? 'manter' : 'começar'} a ofensiva.`;
    return `${missing(total - done)} para o dia perfeito.`;
}
