import { getCurrentUser, login, logout, onUserChanged } from './firebase.js';
import { DB } from './database.js';
import { renderDashboard } from './controllers/dashboard-controller.js';
import { renderMonth, resetMonth } from './controllers/month-controller.js';
import { renderFinances } from './ui-finances.js';
import { renderSettings } from './ui-settings.js';
import { escapeHtml, formatDateKey, setAccentColor } from './utils.js';
import { closeSheet, isSheetOpen } from './sheet.js';
import { setHabits } from './habits.js';
import { setWakeRuleStart } from './day-rules.js';

function ensureToastHost() {
    let host = document.getElementById('app-toast-host');
    if (!host) {
        host = document.createElement('div');
        host.id = 'app-toast-host';
        host.className = 'app-toast-host';
        document.body.appendChild(host);
    }
    return host;
}

window.showToast = (message, type = 'info') => {
    const host = ensureToastHost();
    const toast = document.createElement('div');
    toast.className = `app-toast app-toast-${type}`;
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.textContent = message;

    host.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 220);
    }, 2400);
};

// App Initialization
class App {
    constructor(user) {
        this.user = user;
        this.selectTab('tab-dashboard');
        
        // Update header date
        const options = { weekday: 'short', day: 'numeric', month: 'short' };
        let dateStr = new Date().toLocaleDateString('pt-BR', options);
        dateStr = dateStr.replace('.', '').replace(' de ', ' ').replace('.', '');
        document.getElementById('header-date').textContent = dateStr;

        // Update user avatar in header
        const avatar = document.getElementById('user-avatar');
        if (avatar) {
            avatar.innerHTML = this.user.photoURL
                ? `<img src="${escapeHtml(this.user.photoURL)}" alt="User Avatar" class="w-full h-full object-cover">`
                : '';
        }
    }

    getGreetingMeta() {
        const hour = new Date().getHours();
        if (hour >= 5 && hour < 12) {
            return { text: 'Bom dia', icon: 'wb_sunny', iconClass: 'text-amber-300' };
        }
        if (hour >= 12 && hour < 18) {
            return { text: 'Boa tarde', icon: 'partly_cloudy_day', iconClass: 'text-orange-300' };
        }
        return { text: 'Boa noite', icon: 'dark_mode', iconClass: 'text-blue-300' };
    }

    buildDashboardTitle() {
        const greeting = this.getGreetingMeta();
        const firstName = this.user.displayName ? this.user.displayName.split(' ')[0] : 'Usuário';
        return `<span class='inline-flex items-center gap-1.5 text-xl accent-text'><span>${greeting.text}</span><span class='material-symbols-outlined ${greeting.iconClass}' style="font-size: 19px; font-variation-settings: 'FILL' 1;">${greeting.icon}</span></span><br/>${escapeHtml(firstName)}`;
    }

    async signOut() {
        if(confirm('Tem certeza que deseja sair da sua conta?')) {
            await logout();
        }
    }

    selectTab(tabId) {
        this.currentTab = tabId;

        document.querySelectorAll('.tab-content').forEach(tab => tab.classList.toggle('active', tab.id === tabId));
        document.querySelectorAll('.nav-item').forEach(nav => {
            // O mês é um detalhe do Resumo
            const active = nav.dataset.target === (tabId === 'tab-month' ? 'tab-dashboard' : tabId);
            nav.classList.toggle('accent-text', active);
            nav.querySelector('.material-symbols-outlined').classList.toggle('filled', active);
            if (active) {
                document.getElementById('header-title').innerHTML =
                    tabId === 'tab-dashboard' ? this.buildDashboardTitle() : tabId === 'tab-month' ? 'Mês' : nav.dataset.title;
            }
        });

        this.renderTab(tabId);
    }

    renderTab(tabId) {
        switch(tabId) {
            case 'tab-dashboard':
                renderDashboard();
                break;
            case 'tab-month':
                renderMonth();
                break;
            case 'tab-finances':
                renderFinances();
                break;
            case 'tab-settings':
                renderSettings();
                break;
        }
    }
}

function applyUserSettings() {
    setHabits(DB.getHabits());
    const settings = DB.getSettings();
    setAccentColor(settings.accent_color || '#72fe8f');
    setWakeRuleStart(settings.wake_rule_start);
}

// Gravação recusada: o SDK já desfez a mudança nos dados, falta a tela.
// Com um modal aberto só avisamos; ao fechar, a aba é redesenhada com os dados certos.
DB.onWriteError = () => {
    applyUserSettings();
    window.showToast('Não foi possível salvar. A alteração foi desfeita.', 'error');
    const modalOpen = isSheetOpen() || [...document.querySelectorAll('[id$="-modal"]')].some(m => !m.classList.contains('hidden'));
    if (!modalOpen) window.app?.renderTab(window.app.currentTab);
};

// ─── Tela do mês ────────────────────────────────────────────────────────────
// Entra no histórico do navegador para o gesto de voltar do celular funcionar.
history.scrollRestoration = 'manual';
let homeScroll = 0;

window.openMonth = () => {
    homeScroll = window.scrollY;
    if (!history.state?.month) history.pushState({ month: true }, '');
    resetMonth();
    window.app.selectTab('tab-month');
    window.scrollTo(0, 0);
};
window.leaveMonth = () => history.back();

window.addEventListener('popstate', () => {
    if (window.app?.currentTab !== 'tab-month') return;
    if (isSheetOpen()) {
        // Com uma janela aberta, voltar fecha só ela
        closeSheet();
        history.pushState({ month: true }, '');
        return;
    }
    window.app.selectTab('tab-dashboard');
    window.scrollTo(0, homeScroll);
});

// Registrados uma única vez: sair e entrar de novo cria outro App, não outros eventos
function bindGlobalEvents() {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            const { target } = item.dataset;
            if (!window.app || target === window.app.currentTab) return;
            if (window.app.currentTab === 'tab-month') {
                if (target === 'tab-dashboard') return window.leaveMonth();
                window.app.selectTab(target);
                window.scrollTo(0, 0);
                history.back(); // tira o mês do histórico; a aba já mudou, então nada mais acontece
                return;
            }
            window.app.selectTab(target);
        });
    });

    let lastScroll = 0;
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 60 && currentScroll > lastScroll) {
            // Scroll down
            header.classList.add('-translate-y-full', 'opacity-0');
            header.classList.remove('shadow-[0_10px_40px_-10px_rgba(0,0,0,0.04)]');
        } else {
            // Scroll up
            header.classList.remove('-translate-y-full', 'opacity-0');
            if(currentScroll > 10) header.classList.add('shadow-[0_10px_40px_-10px_rgba(0,0,0,0.04)]');
        }
        lastScroll = currentScroll;
    });
}

// Auth Lifecycle & UI State
document.addEventListener('DOMContentLoaded', () => {
    const authScreen = document.getElementById('auth-screen');
    const authLoading = document.getElementById('auth-loading');
    const authLoginBox = document.getElementById('auth-login-box');
    const btnGoogle = document.getElementById('btn-login-google');
    
    const appContainer = document.getElementById('app-container');
    const mainHeader = document.getElementById('main-header');
    const bottomNav = document.getElementById('bottom-nav');
    let splashTimer = null;

    bindGlobalEvents();

    btnGoogle.addEventListener('click', async () => {
        try {
            await login();
        } catch (error) {
            console.error("Erro no login com google:", error);
            window.showToast?.('Erro ao realizar login. Tente novamente.', 'error');
        }
    });

    onUserChanged(async (user) => {
        if (user) {
            // Logged in
            
            // Pass UID to database
            try {
                await DB.init(user.uid);
            } catch (error) {
                console.error('[DB] Erro ao carregar os dados:', error);
                window.showToast('Não foi possível carregar seus dados. Tente entrar novamente.', 'error');
                await logout();
                return;
            }
            // Saiu da conta enquanto os dados chegavam
            if (getCurrentUser()?.uid !== user.uid) return;

            // A hora de acordar passa a ser obrigatória no primeiro uso; dias anteriores não mudam
            if (!DB.getSettings().wake_rule_start) DB.saveSettings({ wake_rule_start: formatDateKey() });
            applyUserSettings();

            // Mostra o app já renderizado enquanto a splash some por cima
            appContainer.classList.remove('opacity-0', 'pointer-events-none');
            mainHeader.classList.remove('opacity-0', 'pointer-events-none');
            bottomNav.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-full');
            document.body.classList.remove('overflow-hidden');

            if (!window.app) {
                window.app = new App(user);
            } else {
                window.app.renderTab(window.app.currentTab);
            }

            authScreen.classList.add('opacity-0', 'pointer-events-none');
            splashTimer = setTimeout(() => authScreen.classList.add('hidden'), 500);

        } else {
            // Not logged in
            DB.dispose();
            
            // Show auth blocks
            clearTimeout(splashTimer);
            authScreen.classList.remove('hidden', 'opacity-0', 'pointer-events-none');
            authLoading.classList.add('hidden');
            authLoginBox.classList.remove('hidden');

            // Hide App UI
            appContainer.classList.add('opacity-0', 'pointer-events-none');
            mainHeader.classList.add('opacity-0', 'pointer-events-none');
            bottomNav.classList.add('opacity-0', 'pointer-events-none', 'translate-y-full');
            
            window.app = null;
        }
    });
});
