// Formulário único do dia: serve para o check-in de hoje e para corrigir dias passados.
import { DB } from '../database.js';
import { getHabitsForDate } from '../habits.js';
import { needsWakeTime } from '../day-rules.js';
import { formatDateKey } from '../utils.js';
import { closeSheet, openSheet, updateSheet } from '../sheet.js';
import { dayFormFooter, getDayFormHTML } from '../views/day-form-view.js';

const MONEY_FIELDS = ['income_dia', 'expense_dia', 'income_din', 'expense_din'];

// Cópia de trabalho do dia aberto. A data é fixa: se passar da meia-noite com o
// formulário aberto, tudo continua sendo gravado no dia em que ele foi aberto.
let day = null;
let touched = false;

const isToday = () => day.date === formatDateKey();
const redraw = () => updateSheet(getDayFormHTML(day, isToday()));

// Hora e valores só são gravados ao fechar; guarda o que foi digitado antes de redesenhar
function keepTypedValues() {
    document.querySelectorAll('[data-day-field]').forEach(input => { day[input.dataset.dayField] = input.value; });
}

function edit(change) {
    keepTypedValues();
    change();
    touched = true;
    redraw();
}

function setMetric(field, value) {
    DB.updateDailyMetrics(field, value, day.date);
    edit(() => { day[field] = value; });
}

window.openDayForm = (date) => {
    const log = DB.getDayLog(date);
    day = {
        ...log,
        date,
        rest_day: !!log.rest_day,
        water: Number(log.water || 0),
        wake_time: log.wake_time || '',
        habits: getHabitsForDate(date).map(h => ({ id: h.id, name: h.name, icon: h.icon, done: !!log.habits?.[h.id] }))
    };
    touched = false;
    openSheet(getDayFormHTML(day, isToday()), { footer: dayFormFooter, onClose: saveDraft });
};
window.openCheckinModal = () => window.openDayForm(formatDateKey());

window.toggleDayHabit = (habitId) => {
    if (day.rest_day) {
        window.showToast('Dia de descanso ativo. Desative para editar hábitos.', 'info');
        return;
    }
    const habit = day.habits.find(h => h.id === habitId);
    DB.updateHabit(habitId, !habit.done, day.date);
    edit(() => { habit.done = !habit.done; });
};

window.setDayChoice = (field, value) => setMetric(field, value);
window.toggleDayRest = () => setMetric('rest_day', !day.rest_day);
// Tocar de novo na última gota tira 1 litro
window.setDayWater = (liters) => setMetric('water', liters === day.water ? liters - 1 : liters);

// Sem a hora de acordar o dia não é concluído
window.saveDayForm = () => {
    keepTypedValues();
    if (needsWakeTime(day, day.date)) {
        const field = document.getElementById('day-form-wake');
        field.classList.add('ring-2', 'ring-amber-300');
        field.scrollIntoView({ block: 'center', behavior: 'smooth' });
        window.showToast('Informe a hora que você acordou para concluir o dia.', 'error');
        return;
    }
    closeSheet();
};

// Roda ao fechar por qualquer caminho: o que foi preenchido fica guardado
function saveDraft() {
    keepTypedValues();
    const saved = DB.getDailyLog(day.date);
    const fields = { wake_time: day.wake_time };
    for (const field of MONEY_FIELDS) fields[field] = parseFloat(day[field]) || 0;

    const changed = Object.keys(fields).filter(f => fields[f] !== (saved?.[f] || (f === 'wake_time' ? '' : 0)));
    // Abrir e fechar sem preencher nada não cria um registro
    if (changed.length) DB.updateDay(day.date, Object.fromEntries(changed.map(f => [f, fields[f]])));

    if ((changed.length || touched) && needsWakeTime(day, day.date)) {
        window.showToast('Rascunho salvo. Falta a hora que acordou para o dia contar.', 'info');
    }
    window.app?.renderTab(window.app.currentTab);
}
