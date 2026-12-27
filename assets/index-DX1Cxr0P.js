import{f as z}from"./firebase-CNzVcu9p.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function a(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=a(s);fetch(s.href,r)}})();const Ke={apiKey:"AIzaSyBIlCbxhxEucKdBNyMWEwRuFOpEo0dVQx8",authDomain:"equilibrioprodutivo-app.firebaseapp.com",databaseURL:"https://equilibrioprodutivo-app-default-rtdb.firebaseio.com",projectId:"equilibrioprodutivo-app",storageBucket:"equilibrioprodutivo-app.firebasestorage.app",messagingSenderId:"785521986199",appId:"1:785521986199:web:449d7fe7979e0aad8db7d2",measurementId:"G-2FZ69XYWZJ"};z.apps.length||z.initializeApp(Ke);const Ge="equilibrio_produtivo_data",_e={daily_logs:{},finances:{transactions:[],balance:0},learning:[],kanban:{ideas:[],doing:[],done:[]},settings:{accent_color:"#72fe8f"}};function Ve(){const e=localStorage.getItem(Ge);if(!e)return JSON.parse(JSON.stringify(_e));try{const t=JSON.parse(e);return{daily_logs:t.daily_logs||{},finances:t.finances||{transactions:[],balance:0},learning:Array.isArray(t.learning)?t.learning:[],kanban:t.kanban||{ideas:[],doing:[],done:[]},settings:t.settings||{accent_color:"#72fe8f"}}}catch{return JSON.parse(JSON.stringify(_e))}}const We=(e=new Date)=>{const t=e.getFullYear(),a=String(e.getMonth()+1).padStart(2,"0"),n=String(e.getDate()).padStart(2,"0");return`${t}-${a}-${n}`},pe=()=>We(new Date),Je={habits:{},mood:null,sleep:null,water:0,screen_time:0,rest_day:!1},te=e=>e?Object.values(e).filter(Boolean):[];function Ye(e){let t=null,a=null,n=null;const s=l=>a?a.child(l).val():null,r=l=>{if(!t)throw new Error("Usuário não autenticado");return e().ref(`users/${t}/${l}`)},o=l=>l.then(()=>!0,p=>{var d;return console.error("[DB] Erro ao gravar",p),(d=x.onWriteError)==null||d.call(x,p),!1}),c=(l,p)=>o(r(l).set(p)),b=(l,p)=>o(r(l).update(p)),x={onWriteError:null,init:async l=>{x.dispose(),t=l;const p=e().ref(`users/${l}`);await new Promise((d,f)=>{const E=p.on("value",B=>{a=B,d()},f);n=()=>p.off("value",E)}),t===l&&!a.exists()&&o(p.set(Ve()))},dispose:()=>{n==null||n(),n=null,a=null,t=null},getSettings:()=>s("settings")||{accent_color:"#72fe8f"},saveSettings:l=>b("settings",l),getHabits:()=>s("settings/habits"),saveHabits:l=>c("settings/habits",l),getDailyLog:l=>s(`daily_logs/${l}`),getDayLog:l=>({...Je,habits:{},...x.getDailyLog(l)}),getTodayLog:()=>x.getDayLog(pe()),getAllDailyLogs:()=>s("daily_logs")||{},getMonthlyLogs:l=>Object.fromEntries(Object.entries(x.getAllDailyLogs()).filter(([p])=>p.startsWith(l))),updateHabit:(l,p,d=pe())=>b(`daily_logs/${d}/habits`,{[l]:p}),updateDailyMetrics:(l,p,d=pe())=>b(`daily_logs/${d}`,{[l]:p}),updateDay:(l,p)=>b(`daily_logs/${l}`,p),getEmergencyFund:()=>Number(s("finances/emergency_fund")||0),saveEmergencyFund:l=>c("finances/emergency_fund",Number(l)),getLibrary:()=>te(s("learning")),saveLibraryItem:l=>{const p=x.getLibrary(),d=p.findIndex(f=>f.id===l.id);return d>=0?p[d]=l:p.push(l),c("learning",p)},deleteLibraryItem:l=>c("learning",x.getLibrary().filter(p=>p.id!==l)),getKanbanData:()=>{const l=s("kanban")||{};return{ideas:te(l.ideas),doing:te(l.doing),done:te(l.done)}},saveKanbanData:l=>c("kanban",l)};return x}const h=Ye(()=>z.database()),Qe={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},j=e=>String(e??"").replace(/[&<>"']/g,t=>Qe[t]);function De(e){var n;const t=(n=e.match(/^#(..)(..)(..)$/))==null?void 0:n.slice(1).map(s=>parseInt(s,16));if(!t)return;const{style:a}=document.documentElement;a.setProperty("--accent-color",e),a.setProperty("--accent-color-rgb",t.join(", "))}function Ue({todayLog:e,balances:t,todayPct:a,missing:n,isAllDone:s,weekData:r,snapWeeks:o=[],currentWeekIndex:c=0,DEFAULT_HABITS:b,snapMessage:x,libraryItems:l}){const p=i=>Number(i||0).toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2}),d=[{card:"bg-gradient-to-br from-cyan-500/12 via-surface-container-highest to-blue-500/10",border:"border-cyan-300/25",glow:"shadow-[0_8px_22px_rgba(34,211,238,0.14)]",bar:"bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.45)]",pct:"text-cyan-300",stepper:"bg-cyan-400/10 border-cyan-300/25 text-cyan-200 hover:bg-cyan-400/20"},{card:"bg-gradient-to-br from-emerald-500/12 via-surface-container-highest to-lime-500/10",border:"border-emerald-300/25",glow:"shadow-[0_8px_22px_rgba(52,211,153,0.14)]",bar:"bg-emerald-300 shadow-[0_0_10px_rgba(110,231,183,0.45)]",pct:"text-emerald-300",stepper:"bg-emerald-400/10 border-emerald-300/25 text-emerald-200 hover:bg-emerald-400/20"},{card:"bg-gradient-to-br from-amber-500/12 via-surface-container-highest to-orange-500/10",border:"border-amber-300/25",glow:"shadow-[0_8px_22px_rgba(251,191,36,0.14)]",bar:"bg-amber-300 shadow-[0_0_10px_rgba(252,211,77,0.45)]",pct:"text-amber-300",stepper:"bg-amber-400/10 border-amber-300/25 text-amber-200 hover:bg-amber-400/20"},{card:"bg-gradient-to-br from-fuchsia-500/12 via-surface-container-highest to-pink-500/10",border:"border-fuchsia-300/25",glow:"shadow-[0_8px_22px_rgba(217,70,239,0.14)]",bar:"bg-fuchsia-300 shadow-[0_0_10px_rgba(240,171,252,0.45)]",pct:"text-fuchsia-300",stepper:"bg-fuchsia-400/10 border-fuchsia-300/25 text-fuchsia-200 hover:bg-fuchsia-400/20"},{card:"bg-gradient-to-br from-indigo-500/12 via-surface-container-highest to-violet-500/10",border:"border-indigo-300/25",glow:"shadow-[0_8px_22px_rgba(99,102,241,0.14)]",bar:"bg-indigo-300 shadow-[0_0_10px_rgba(165,180,252,0.45)]",pct:"text-indigo-300",stepper:"bg-indigo-400/10 border-indigo-300/25 text-indigo-200 hover:bg-indigo-400/20"}],f=i=>{const w=`${(i==null?void 0:i.id)||""}${(i==null?void 0:i.title)||""}${(i==null?void 0:i.type)||""}`;let v=0;for(let k=0;k<w.length;k++)v=(v<<5)-v+w.charCodeAt(k),v|=0;const u=Math.abs(v)%d.length;return d[u]},E=i=>{const w=i.total>0?Math.round(i.current/i.total*100):0,v=i.type==="book",u=f(i),k={to_do:"Para Iniciar",in_progress:"Em Andamento",done:"Concluído"},D={to_do:"text-on-surface-variant/60 bg-white/5 border-white/10",in_progress:"text-blue-400 bg-blue-400/10 border-blue-400/20",done:"text-green-400 bg-green-400/10 border-green-400/20"},A=v?"Pág":"Aula",T=D[i.status]||D.to_do,y=i.status==="in_progress",P=i.status==="done"?"opacity-60":"",I=y?"ring-2 ring-blue-400/40":"";return`
            <div class="min-w-[255px] rounded-3xl p-5 border space-y-5 flex flex-col relative cursor-pointer active:scale-95 transition-transform ${u.card} ${u.border} ${u.glow} ${I} ${P}" onclick="window.openLibraryView('${i.id}')">
                <div class="flex justify-between items-start">
                    <span class="text-3xl">${j(i.emoji)||(v?"📘":"🎓")}</span>
                    <span class="text-[8px] font-bold ${T} px-2 py-1 rounded-lg uppercase tracking-widest border${y?" animate-pulse":""}">${k[i.status]||"Para Iniciar"}</span>
                </div>
                <div>
                    <span class="inline-flex items-center px-2 py-1 rounded-lg text-[9px] font-bold uppercase tracking-widest border border-white/10 bg-black/20 text-white/80 mb-2">${v?"Livro":"Curso"}</span>
                    <h4 class="font-bold text-[var(--text-primary)] text-base leading-tight">${j(i.title)}</h4>
                    <span class="text-[10px] text-on-surface-variant/50">${j(i.author)}</span>
                </div>
                <div class="space-y-3 mt-auto">
                    <div class="h-1.5 w-full bg-surface-container rounded-full overflow-hidden border border-white/10">
                        <div class="h-full ${u.bar} rounded-full" style="width:${w}%"></div>
                    </div>
                    <div class="flex justify-between items-center">
                        <button class="text-xs font-semibold text-on-surface-variant hover:text-white transition-colors" onclick="event.stopPropagation(); window.quickSetLibraryProgress('${i.id}')">${A} ${i.current||0} / ${i.total||0}</button>
                        <span class="text-[10px] font-extrabold ${u.pct}">${w}%</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <button class="w-8 h-8 rounded-xl border text-base font-extrabold transition-colors ${u.stepper}" onclick="event.stopPropagation(); window.adjustLibraryProgress('${i.id}', -1)">-</button>
                        <button class="w-8 h-8 rounded-xl border text-base font-extrabold transition-colors ${u.stepper}" onclick="event.stopPropagation(); window.adjustLibraryProgress('${i.id}', 1)">+</button>
                        <button class="flex-1 h-8 rounded-xl border border-white/10 bg-black/20 text-[10px] font-bold uppercase tracking-widest text-white/80 hover:bg-white/10 transition-colors" onclick="event.stopPropagation(); window.quickSetLibraryProgress('${i.id}')">Atualizar</button>
                    </div>
                </div>
            </div>`},B={in_progress:0,to_do:1,done:2},m=i=>[...i].sort((w,v)=>(B[w.status]??1)-(B[v.status]??1)),g=m((l||[]).filter(i=>i.type==="course")),S=m((l||[]).filter(i=>i.type==="book")),F=i=>`<div class="min-w-[240px] bg-surface-container rounded-3xl p-5 border border-dashed border-white/10 flex items-center justify-center"><span class="text-sm text-on-surface-variant/30">Nenhum ${i} cadastrado</span></div>`,L=(i,w,v,u,k=!1)=>{if(v==="outside")return`
            <div class="flex flex-col items-center gap-1.5 flex-shrink-0 min-w-[40px] opacity-20">
                <span class="text-[10px] font-bold text-on-surface-variant">${i}</span>
                <span class="text-[9px] text-on-surface-variant/60">${w}</span>
                <div class="relative w-10 h-10 flex items-center justify-center">
                    <svg class="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 40 40">
                        <circle cx="20" cy="20" r="16" fill="transparent" stroke="currentColor" stroke-width="3" class="text-white/5" />
                    </svg>
                </div>
            </div>`;if(v==="future")return`
            <div class="flex flex-col items-center gap-1.5 flex-shrink-0 min-w-[40px]">
                <span class="text-[10px] font-bold text-on-surface-variant">${i}</span>
                <span class="text-[9px] text-on-surface-variant/70">${w}</span>
                <div class="relative w-10 h-10 flex items-center justify-center">
                    <svg class="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 40 40">
                        <circle cx="20" cy="20" r="16" fill="transparent" stroke="currentColor" stroke-width="3" class="text-white/5" />
                    </svg>
                </div>
            </div>`;const D=100.53,A=D-D*u/100,T=u===100;let y=k?`<span class="material-symbols-outlined text-black opacity-90" style="font-size: 18px; font-variation-settings: 'FILL' 1;">hotel</span>`:T?`<span class="material-symbols-outlined text-black opacity-90" style="font-size: 20px; font-variation-settings: 'FILL' 1;">local_fire_department</span>`:`<span class="text-[9px] font-extrabold tracking-tight text-on-surface-variant">${u}%</span>`;const _=v==="today"?'id="snap-ring-today-circle"':"",P=v==="today"?'id="snap-ring-today-text"':"";let I="";return k?I='<circle cx="20" cy="20" r="16" fill="#fbbf24" stroke="transparent" />':T?I='<circle cx="20" cy="20" r="16" fill="var(--accent-color)" stroke="transparent" class="accent-bg" />':I=`
                <circle cx="20" cy="20" r="16" fill="transparent" stroke="currentColor" stroke-width="3" class="text-white/10" />
                <circle ${_} cx="20" cy="20" r="16" fill="transparent" stroke="currentColor" stroke-width="3" 
                        class="text-primary accent-text drop-shadow-[0_0_4px_currentColor]" 
                        stroke-dasharray="${D}" stroke-dashoffset="${A}" stroke-linecap="round" />
            `,`
        <div class="flex flex-col items-center gap-1.5 flex-shrink-0 min-w-[40px]">
            <span class="text-[10px] font-bold ${v==="today"?"text-primary accent-text":"text-on-surface-variant"}">${i}</span>
            <span class="text-[9px] ${v==="today"?"text-primary/90":"text-on-surface-variant/75"}">${w}</span>
            <div class="relative w-10 h-10 flex items-center justify-center rounded-full" ${k?'style="box-shadow: 0 0 15px rgba(251,191,36,0.45);"':T?'style="box-shadow: 0 0 15px var(--accent-color);"':""} ${v==="today"?'id="snap-ring-today-container"':""}>
                ${v==="today"?'<div class="absolute inset-0 rounded-full animate-[pulse_2s_cubic-bezier(0.4,0,0.6,1)_infinite] border border-primary/40 accent-border scale-125"></div>':""}
                <svg class="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 40 40">
                    ${I}
                </svg>
                <div class="z-10 flex items-center justify-center" ${P}>${y}</div>
            </div>
        </div>`},$=o&&o.length>0?o:[{index:0,label:"Semana 1",rangeLabel:"",days:r||[]}],N=$.map((i,w)=>`<span data-week-dot="${w}" class="w-1.5 h-1.5 rounded-full ${w===c?"bg-primary accent-bg":"bg-white/20"}"></span>`).join(""),C=$.map((i,w)=>{const v=i.days.filter(u=>u.state!=="outside"&&u.pct===100&&!u.isRestDay).length;return`
            <div data-week-index="${w}" class="min-w-full shrink-0 snap-start">
                <div class="flex items-center justify-between mb-4">
                    <span class="text-[10px] font-bold tracking-widest uppercase text-on-surface-variant/60">${i.label}${i.rangeLabel?` • ${i.rangeLabel}`:""}</span>
                    <span class="text-[10px] font-extrabold text-primary accent-text">${v} perfeitos</span>
                </div>
                <div class="flex flex-wrap justify-between gap-y-6 gap-x-2 w-full pb-2 px-1">
                    ${i.days.map(u=>L(u.day,u.dayNumber,u.state,u.pct,u.isRestDay)).join("")}
                </div>
            </div>
        `}).join("");return`
        <div class="space-y-8 pb-12">
            <!-- Weekly Snap & Finance Block -->
            <section class="space-y-6 pt-8 sm:pt-0 mt-2 sm:mt-0">
                <!-- Weekly Snap Card -->
                <div class="bg-surface-container-low rounded-3xl p-6 pt-7 relative overflow-hidden border border-white/6">
                        <div class="absolute top-0 right-0 w-32 h-32 bg-cyan-400/10 blur-3xl -mr-16 -mt-16 opacity-20"></div>
                        <div class="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-3 mb-5">
                            <div class="max-w-full">
                                <span class="text-[10px] font-bold tracking-widest uppercase text-on-surface-variant mb-1 block font-headline">Snap Semanal</span>
                                <p class="text-[var(--text-primary)] font-semibold tracking-tight leading-snug pr-1">${x}</p>
                            </div>
                            <div class="self-end sm:self-auto text-right shrink-0">
                                <span class="text-[9px] font-bold uppercase tracking-widest text-on-surface-variant/50 block">Semanas no mês</span>
                                <span class="text-[10px] font-extrabold text-primary accent-text">${$.length}</span>
                            </div>
                        </div>

                        <div class="flex justify-center gap-1 mb-4">
                            ${N}
                        </div>

                        <div id="snap-weeks-carousel" class="flex overflow-x-auto hide-scrollbar snap-x snap-proximity gap-4 sm:gap-6" style="scrollbar-width:none;">
                            ${C}
                        </div>
                </div>

                <!-- Finance Card -->
                <div class="grid grid-cols-2 gap-4">
                    <div class="bg-amber-400/5 rounded-3xl p-6 border border-amber-300/20 opacity-90">
                        <span class="text-[10px] font-bold tracking-widest uppercase text-amber-200/80 block mb-2 font-headline">Dia a Dia</span>
                        <div class="flex items-baseline gap-1">
                            <span class="text-sm font-medium text-amber-200/70">R$</span>
                            <span class="block w-full max-w-full truncate text-[clamp(1.1rem,4.8vw,1.85rem)] font-extrabold tracking-tighter text-[var(--text-primary)] font-headline" title="R$ ${p(t==null?void 0:t.diaBalance)}">${p(t==null?void 0:t.diaBalance)}</span>
                        </div>
                    </div>
                    <div class="bg-emerald-400/10 rounded-3xl p-6 border border-emerald-300/25 opacity-90">
                        <span class="text-[10px] font-bold tracking-widest uppercase text-emerald-200 block mb-2 font-headline">Meu Dinheiro</span>
                        <div class="flex items-baseline gap-1">
                            <span class="text-sm font-medium text-emerald-200/80">R$</span>
                            <span class="block w-full max-w-full truncate text-[clamp(1.1rem,4.8vw,1.85rem)] font-extrabold tracking-tighter text-[var(--text-primary)] font-headline" title="R$ ${p(t==null?void 0:t.dinheiroBalance)}">${p(t==null?void 0:t.dinheiroBalance)}</span>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Check-in Trigger Block -->
            <section>
                <div class="bg-surface-container-highest rounded-[32px] overflow-hidden relative group transition-all duration-700 ${s?"border border-primary/50 accent-border shadow-[0_0_20px_var(--accent-color)] accent-glow":"border border-transparent"}" id="checkin-container" onclick="window.openCheckinModal()">
                    <div class="p-6 flex items-center justify-between hover:bg-surface-highest transition-colors cursor-pointer active:scale-95 transition-transform duration-300">
                        <div class="flex items-center gap-4">
                            <div class="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                                <span class="material-symbols-outlined text-primary accent-text" style="font-variation-settings: 'FILL' 1;">edit_document</span>
                            </div>
                            <div class="flex flex-col gap-1 w-32 sm:w-40">
                                <h3 class="font-bold text-[16px] text-[var(--text-primary)] leading-tight">Check-in Diário</h3>
                                <div class="flex items-center gap-2">
                                    <div class="h-1.5 flex-1 bg-black/40 rounded-full overflow-hidden">
                                        <div id="checkin-internal-bar" class="h-full bg-primary accent-bg transition-all duration-500 ease-out" style="width: ${a}%"></div>
                                    </div>
                                    <span class="text-[10px] font-bold text-on-surface-variant" id="checkin-pct-text">${a}%</span>
                                </div>
                            </div>
                        </div>
                        <div class="flex items-center gap-2 bg-surface-highest px-4 py-2 rounded-full border border-white/5">
                            <span class="text-[10px] font-bold text-[var(--text-primary)] tracking-widest uppercase">Abrir</span>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Learning Section — Livros -->
            <section class="space-y-4">
                <div class="flex justify-between items-center">
                    <h3 class="text-lg font-bold tracking-tight text-[var(--text-primary)] font-headline">Meus Livros</h3>
                    <span class="text-xs font-bold text-cyan-400 tracking-widest uppercase cursor-pointer hover:opacity-80 transition-opacity" onclick="window.openLibraryModal('book')">Ver Todos</span>
                </div>
                <div class="flex gap-4 overflow-x-auto hide-scrollbar -mx-6 px-6 pb-4" style="scrollbar-width: none; -ms-overflow-style: none;">
                    ${S.length>0?S.map(E).join(""):F("livro")}
                </div>
            </section>

            <!-- Learning Section — Cursos -->
            <section class="space-y-4">
                <div class="flex justify-between items-center">
                    <h3 class="text-lg font-bold tracking-tight text-[var(--text-primary)] font-headline">Meus Cursos</h3>
                    <span class="text-xs font-bold text-primary accent-text tracking-widest uppercase cursor-pointer hover:opacity-80 transition-opacity" onclick="window.openLibraryModal('course')">Ver Todos</span>
                </div>
                <div class="flex gap-4 overflow-x-auto hide-scrollbar -mx-6 px-6 pb-4" style="scrollbar-width: none; -ms-overflow-style: none;">
                    ${g.length>0?g.map(E).join(""):F("curso")}
                </div>
            </section>
        </div>

        <!-- Fullscreen Daily Check-in Modal -->
        <div id="checkin-modal" class="fixed inset-0 z-[200] hidden flex-col justify-end">
            <!-- Overlay -->
            <div class="absolute inset-0 bg-[#000000]/80 backdrop-blur-md transition-opacity opacity-0 duration-500" id="checkin-modal-overlay" onclick="window.closeCheckinModal()"></div>
            
            <!-- Modal Body (Sliding up from bottom) -->
            <div class="relative w-full h-[95vh] bg-surface-container-low rounded-t-[40px] flex flex-col shadow-[0_-20px_40px_rgba(0,0,0,0.5)] transform translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]" id="checkin-modal-sheet">
                
                <!-- Fixed Header -->
                <div class="px-8 py-5 border-b border-white/5 flex flex-col gap-4">
                    <div class="w-12 h-[5px] bg-surface-highest rounded-full mx-auto mb-1"></div>
                    <div class="flex justify-between items-center">
                        <div class="flex flex-col">
                            <h2 class="text-3xl font-extrabold text-[var(--text-primary)] font-headline tracking-tight leading-none" id="lbl-checkin-date">09 ABR</h2>
                            <span class="text-[12px] font-bold tracking-widest uppercase text-primary accent-text mt-1" id="lbl-checkin-day">Domingo</span>
                        </div>
                        <button class="w-10 h-10 rounded-full bg-surface-highest flex items-center justify-center text-on-surface-variant hover:text-[var(--text-primary)] transition-colors active:scale-95" onclick="window.closeCheckinModal()">
                            <span class="material-symbols-outlined font-bold">close</span>
                        </button>
                    </div>
                </div>

                <!-- Scrollable Form Area -->
                <div class="flex-1 overflow-y-auto px-6 py-6 pb-28 space-y-10 hide-scrollbar" id="checkin-modal-scroll">
                    
                    <!-- Qualitativos -->
                    <section class="space-y-4">
                        <h3 class="text-[11px] font-bold tracking-widest uppercase text-on-surface-variant/70 pl-2">Como você se sentiu?</h3>
                        
                        <div class="bg-surface-container-highest rounded-3xl p-5 border border-white/5 space-y-6">
                            <!-- Humor -->
                            <div class="space-y-3">
                                <span class="text-sm font-bold text-[var(--text-primary)] block">Humor Geral</span>
                                <div class="flex gap-2 overflow-x-auto hide-scrollbar pb-1 -mx-2 px-2" style="scrollbar-width: none;">
                                    ${[{label:"Nervoso",val:"nervoso",active:"border-red-500 bg-red-500/20 text-red-500"},{label:"Feliz",val:"feliz",active:"border-green-400 bg-green-400/20 text-green-400 shadow-[0_0_15px_rgba(74,222,128,0.3)]"},{label:"Produtivo",val:"produtivo",active:"border-cyan-400 bg-cyan-400/20 text-cyan-400"},{label:"Normal",val:"normal",active:"border-white/50 bg-white/10 text-white"},{label:"Ansioso",val:"ansioso",active:"border-orange-400 bg-orange-400/20 text-orange-400"},{label:"Cansado",val:"cansado",active:"border-purple-400 bg-purple-400/20 text-purple-400"},{label:"Triste",val:"triste",active:"border-blue-400 bg-blue-400/20 text-blue-400"}].map(i=>{const w=e.mood===i.val;return`<button onclick="window.selectChip(this, 'mood-btn')" data-active-class="${i.active}" class="mood-btn flex-shrink-0 px-5 py-2.5 rounded-2xl border ${w?i.active+" opacity-100":"border-transparent bg-surface-highest text-on-surface-variant opacity-60"} text-sm font-bold hover:opacity-100 transition-all">${i.label}</button>`}).join("")}
                                </div>
                            </div>
                            
                            <div class="h-px w-full bg-white/5"></div>

                            <!-- Sono -->
                            <div class="space-y-3">
                                <span class="text-sm font-bold text-[var(--text-primary)] block">Qualidade do Sono</span>
                                <div class="flex gap-2 overflow-x-auto hide-scrollbar pb-1 -mx-2 px-2" style="scrollbar-width: none;">
                                    ${[{label:"Perfeito",val:"perfeito",active:"border-purple-400 bg-purple-400/20 text-purple-400 shadow-[0_0_15px_rgba(192,132,252,0.3)]"},{label:"Muito bom",val:"muito_bom",active:"border-blue-400 bg-blue-400/20 text-blue-400"},{label:"Bom",val:"bom",active:"border-cyan-400 bg-cyan-400/20 text-cyan-400"},{label:"Mais ou menos",val:"mais_ou_menos",active:"border-orange-400 bg-orange-400/20 text-orange-400"},{label:"Ruim",val:"ruim",active:"border-red-500 bg-red-500/20 text-red-500"}].map(i=>{const w=e.sleep===i.val;return`<button onclick="window.selectChip(this, 'sleep-btn')" data-active-class="${i.active}" class="sleep-btn flex-shrink-0 px-5 py-2.5 rounded-2xl border ${w?i.active+" opacity-100":"border-transparent bg-surface-highest text-on-surface-variant opacity-60"} text-sm font-bold hover:opacity-100 transition-all">${i.label}</button>`}).join("")}
                                </div>
                            </div>
                        </div>
                    </section>

                    <!-- Quantitativos e Horários -->
                    <section class="space-y-4">
                        <h3 class="text-[11px] font-bold tracking-widest uppercase text-on-surface-variant/70 pl-2">Seu corpo e tempo</h3>
                        <div class="grid grid-cols-2 gap-4">
                            <!-- Hora que acordou -->
                            <div class="col-span-2 bg-surface-container rounded-3xl p-4 border border-white/5 space-y-2 relative overflow-hidden group focus-within:ring-2 focus-within:ring-primary/50">
                                <span class="text-xs font-bold text-on-surface-variant px-1">Hora que acordou</span>
                                <input id="input-wake-time" type="time" value="${e.wake_time||""}" placeholder="00:00" class="w-full bg-transparent border-none text-2xl font-extrabold text-[var(--text-primary)] p-0 pl-1 focus:outline-none focus:ring-0 text-left font-headline" style="color-scheme: dark;">
                            </div>
                            <!-- Água -->
                            <div class="col-span-2 bg-surface-container rounded-3xl p-5 border border-white/5 space-y-4 flex flex-col items-center justify-center">
                                <span class="text-xs font-bold text-on-surface-variant uppercase tracking-widest text-center">Água Consumida (1 Gota = 1 Litro)</span>
                                <div class="flex items-center gap-3">
                                    ${[1,2,3,4,5].map(i=>{const w=i<=(e.water||0);return`<button onclick="window.setWaterInput(${i})" id="water-drop-${i}" class="text-4xl transition-all duration-300 ${w?"drop-shadow-[0_0_15px_rgba(34,211,238,0.6)] filter-none":"grayscale opacity-30"} hover:scale-110 active:scale-90">💧</button>`}).join("")}
                                </div>
                            </div>
                        </div>
                    </section>

                    <!-- Hábitos Base -->
                    <section class="space-y-4">
                        <div class="flex items-center justify-between gap-3 px-2">
                            <button id="rest-day-toggle-checkin" data-active="false" onclick="window.toggleRestDay()" class="w-full h-12 rounded-2xl border border-white/10 bg-surface-highest text-on-surface-variant font-bold text-sm transition-all active:scale-95">
                                Dia de Descanso
                            </button>
                            <span id="rest-day-badge-checkin" class="hidden flex-shrink-0 px-3 py-2 rounded-xl bg-amber-400/20 border border-amber-300/30 text-amber-200 text-[10px] font-extrabold uppercase tracking-widest">Descanso</span>
                        </div>
                        <div class="flex justify-between items-center pl-2 pr-1">
                            <h3 class="text-[11px] font-bold tracking-widest uppercase text-on-surface-variant/70">As ${b.length} Rotinas</h3>
                            <span class="text-[10px] font-bold text-primary accent-text" id="lbl-habit-counter">0/${b.length}</span>
                        </div>
                        <div id="checkin-habits-section" class="bg-surface-container rounded-[32px] p-2 space-y-1 border border-white/5 transition-opacity">
                            ${b.map((i,w)=>{const v=e.habits?e.habits[i.id]:!1;return`
                                <div class="flex items-center justify-between p-3 rounded-2xl hover:bg-surface-highest transition-colors cursor-pointer group active:scale-[0.98]" onclick="window.toggleHabit('${i.id}', ${!v})">
                                    <div class="flex items-center gap-4">
                                        <div class="w-10 h-10 rounded-xl bg-surface-highest flex items-center justify-center text-on-surface-variant group-hover:text-[var(--text-primary)] transition-colors">
                                            <span class="material-symbols-outlined text-lg" style="font-variation-settings: 'FILL' ${v?1:0};">${i.icon}</span>
                                        </div>
                                        <span id="txt-${i.id}" class="text-base font-bold transition-all ${v?"line-through opacity-50 text-on-surface-variant":"text-[var(--text-primary)]"}">${j(i.name)}</span>
                                    </div>
                                    <div id="circle-${i.id}" class="w-7 h-7 rounded-full border-2 ${v?"bg-primary accent-bg border-primary accent-border":"border-on-surface-variant/30 group-hover:border-on-surface-variant/60"} flex items-center justify-center transition-all">
                                        ${v?'<span class="material-symbols-outlined text-black font-bold mix-blend-color-burn" style="font-size:16px;">check</span>':""}
                                    </div>
                                </div>
                                `}).join("")}
                        </div>
                    </section>

                    <!-- Fluxo Financeiro Diário -->
                    <section class="space-y-4">
                        <h3 class="text-[11px] font-bold tracking-widest uppercase text-on-surface-variant/70 pl-2">Fluxo do Caixa</h3>
                        <div class="grid grid-cols-2 gap-4">
                            <!-- Dia a dia -->
                            <div class="col-span-2 space-y-3">
                                <span class="text-sm font-bold text-[var(--text-primary)] px-2">Carteira "Dia a Dia"</span>
                                <div class="grid grid-cols-2 gap-4">
                                    <div class="bg-surface-container rounded-3xl p-4 border border-white/5 space-y-2 relative overflow-hidden group focus-within:ring-2 focus-within:ring-red-400">
                                        <span class="text-xs font-bold text-on-surface-variant">Gasto Hoje</span>
                                        <div class="flex items-center">
                                            <span class="text-red-400 font-bold mr-1">R$</span>
                                            <input id="input-fluxo-dia-expense" value="${e.expense_dia||""}" type="number" step="0.01" placeholder="0.00" class="w-full bg-transparent border-none text-xl font-extrabold text-[var(--text-primary)] p-0 focus:outline-none focus:ring-0 appearance-none font-headline">
                                        </div>
                                    </div>
                                    <div class="bg-surface-container rounded-3xl p-4 border border-white/5 space-y-2 relative overflow-hidden group focus-within:ring-2 focus-within:ring-primary/50">
                                        <span class="text-xs font-bold text-on-surface-variant">Ganho Hoje</span>
                                        <div class="flex items-center">
                                            <span class="text-primary accent-text font-bold mr-1">R$</span>
                                            <input id="input-fluxo-dia-income" value="${e.income_dia||""}" type="number" step="0.01" placeholder="0.00" class="w-full bg-transparent border-none text-xl font-extrabold text-[var(--text-primary)] p-0 focus:outline-none focus:ring-0 appearance-none font-headline">
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Meu Dinheiro -->
                            <div class="col-span-2 space-y-3 mt-4">
                                <span class="text-sm font-bold text-[var(--text-primary)] px-2">Carteira "Meu Dinheiro"</span>
                                <div class="grid grid-cols-2 gap-4">
                                    <div class="bg-surface-container rounded-3xl p-4 border border-white/5 space-y-2 relative overflow-hidden group focus-within:ring-2 focus-within:ring-red-400">
                                        <span class="text-xs font-bold text-on-surface-variant">Gasto Hoje</span>
                                        <div class="flex items-center">
                                            <span class="text-red-400 font-bold mr-1">R$</span>
                                            <input id="input-fluxo-din-expense" value="${e.expense_din||""}" type="number" step="0.01" placeholder="0.00" class="w-full bg-transparent border-none text-xl font-extrabold text-[var(--text-primary)] p-0 focus:outline-none focus:ring-0 appearance-none font-headline">
                                        </div>
                                    </div>
                                    <div class="bg-surface-container rounded-3xl p-4 border border-white/5 space-y-2 relative overflow-hidden group focus-within:ring-2 focus-within:ring-primary/50">
                                        <span class="text-xs font-bold text-on-surface-variant">Ganho Hoje</span>
                                        <div class="flex items-center">
                                            <span class="text-primary accent-text font-bold mr-1">R$</span>
                                            <input id="input-fluxo-din-income" value="${e.income_din||""}" type="number" step="0.01" placeholder="0.00" class="w-full bg-transparent border-none text-xl font-extrabold text-[var(--text-primary)] p-0 focus:outline-none focus:ring-0 appearance-none font-headline">
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
                
                <!-- Fixed Footer Area -->
                <div class="absolute bottom-0 left-0 w-full px-6 pt-10 pb-6 bg-gradient-to-t from-surface-container-low via-surface-container-low to-transparent" style="padding-bottom: env(safe-area-inset-bottom, 24px);">
                    <button class="w-full h-16 rounded-[24px] bg-primary accent-bg text-black font-extrabold text-lg shadow-[0_10px_30px_rgba(var(--accent-color-rgb),0.3)] hover:scale-[1.02] active:scale-95 transition-transform" onclick="window.closeCheckinModal()">
                        Salvar e Concluir Diário
                    </button>
                </div>
            </div>
        </div>

        <!-- Library VIEW Modal (bottom sheet, read-only) -->
        <div id="library-view-modal" class="fixed inset-0 z-[200] hidden flex-col justify-end">
            <div class="absolute inset-0 bg-[#000000]/80 backdrop-blur-md transition-opacity opacity-0 duration-500" id="library-view-overlay" onclick="window.closeLibraryView()"></div>
            <div class="relative w-full h-[80vh] bg-surface-container-low rounded-t-[40px] flex flex-col shadow-[0_-20px_40px_rgba(0,0,0,0.5)] transform translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]" id="library-view-sheet">
                <!-- Handle + Header -->
                <div class="px-8 py-5 border-b border-white/5 flex flex-col gap-4">
                    <div class="w-12 h-[5px] bg-surface-highest rounded-full mx-auto mb-1"></div>
                    <div class="flex justify-between items-start">
                        <div class="flex items-center gap-3">
                            <span class="text-4xl" id="lbl-lv-emoji">📘</span>
                            <div>
                                <h2 class="text-2xl font-extrabold text-[var(--text-primary)] font-headline tracking-tight leading-tight" id="lbl-lv-title">Título</h2>
                                <span id="lbl-lv-author" class="text-[11px] font-bold text-on-surface-variant/50">Autor</span>
                            </div>
                        </div>
                        <button class="w-10 h-10 rounded-full bg-surface-highest flex items-center justify-center text-on-surface-variant hover:text-[var(--text-primary)] transition-colors active:scale-95" onclick="window.closeLibraryView()">
                            <span class="material-symbols-outlined font-bold">close</span>
                        </button>
                    </div>
                </div>
                <!-- Content -->
                <div class="flex-1 overflow-y-auto px-6 py-6 pb-28 space-y-4 hide-scrollbar" id="library-view-content"></div>
                <!-- Footer -->
                <div class="absolute bottom-0 left-0 w-full px-6 pt-10 pb-6 bg-gradient-to-t from-surface-container-low via-surface-container-low to-transparent" style="padding-bottom: env(safe-area-inset-bottom, 24px);">
                    <button class="w-full h-16 rounded-[24px] bg-primary accent-bg text-black font-extrabold text-lg shadow-[0_10px_30px_rgba(var(--accent-color-rgb),0.3)] hover:scale-[1.02] active:scale-95 transition-transform flex items-center justify-center gap-2" onclick="window.openLibraryEditFromView()">
                        <span class="material-symbols-outlined">edit</span> Editar Obra
                    </button>
                </div>
            </div>
        </div>

        <!-- Library List Modal -->
        <div id="library-modal" class="fixed inset-0 z-[200] hidden flex-col justify-end">
            <div class="absolute inset-0 bg-[#000000]/80 backdrop-blur-md transition-opacity opacity-0 duration-500" id="library-modal-overlay" onclick="window.closeLibraryModal()"></div>
            
            <div class="relative w-full h-[95vh] bg-surface-container-low rounded-t-[40px] flex flex-col shadow-[0_-20px_40px_rgba(0,0,0,0.5)] transform translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]" id="library-modal-sheet">
                <!-- Header -->
                <div class="px-8 py-5 border-b border-white/5 flex flex-col gap-4">
                    <div class="w-12 h-[5px] bg-surface-highest rounded-full mx-auto mb-1"></div>
                    <div class="flex justify-between items-center">
                        <div class="flex flex-col">
                            <h2 class="text-3xl font-extrabold text-[var(--text-primary)] font-headline tracking-tight leading-none">Minha Biblioteca</h2>
                            <span class="text-[12px] font-bold tracking-widest uppercase text-on-surface-variant mt-1">Seus livros e cursos</span>
                        </div>
                        <button class="w-10 h-10 rounded-full bg-surface-highest flex items-center justify-center text-on-surface-variant hover:text-[var(--text-primary)] transition-colors active:scale-95" onclick="window.closeLibraryModal()">
                            <span class="material-symbols-outlined font-bold">close</span>
                        </button>
                    </div>
                    <!-- Filter tabs -->
                    <div class="flex gap-2 pt-2">
                        <button class="lib-filter-btn px-5 py-2 rounded-2xl font-bold text-xs transition-all active:scale-95" data-filter="all" onclick="window.filterLibrary('all')">Todos</button>
                        <button class="lib-filter-btn px-5 py-2 rounded-2xl font-bold text-xs transition-all active:scale-95" data-filter="course" onclick="window.filterLibrary('course')">📚 Cursos</button>
                        <button class="lib-filter-btn px-5 py-2 rounded-2xl font-bold text-xs transition-all active:scale-95" data-filter="book" onclick="window.filterLibrary('book')">📖 Livros</button>
                    </div>
                </div>

                <!-- Scrollable List Area -->
                <div class="flex-1 overflow-y-auto px-6 py-6 pb-32 space-y-4 hide-scrollbar" id="library-modal-list">
                    ${(()=>{const i=l||[];if(i.length===0)return'<p class="text-center text-on-surface-variant/30 text-sm py-12">Nenhuma obra cadastrada ainda.</p>';const w=(y,_=!1)=>{const P=y.total>0?Math.round(y.current/y.total*100):0,I=y.type==="book",M=f(y),R={to_do:"Para Iniciar",in_progress:"Em Andamento",done:"Concluído"},q={to_do:"text-on-surface-variant/60 bg-white/5 border-white/10",in_progress:"text-blue-400 bg-blue-400/10 border-blue-400/20",done:"text-green-400 bg-green-400/10 border-green-400/20"},H=I?"Pág":"Aula",O=I?"Livro":"Curso",J=q[y.status]||q.to_do,de=y.status==="in_progress"?"ring-2 ring-blue-400/30":"",ze=_?"opacity-60":"";return`
                            <div class="w-full rounded-[28px] p-5 border space-y-5 flex flex-col relative cursor-pointer active:scale-[0.98] transition-transform ${M.card} ${M.border} ${M.glow} ${de} ${ze}" data-lib-type="${y.type}" onclick="window.openLibraryView('${y.id}')">
                                <div class="flex justify-between items-start">
                                    <span class="text-3xl filter drop-shadow-md">${j(y.emoji)||(I?"📘":"🎓")}</span>
                                    <span class="text-[10px] font-bold ${J} px-3 py-1.5 rounded-xl uppercase tracking-widest border">${R[y.status]||"Para Iniciar"}</span>
                                </div>
                                <div>
                                    <span class="text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-widest mb-1 block">${O} • ${j(y.author)}</span>
                                    <h4 class="font-bold text-[var(--text-primary)] text-[18px] leading-tight">${j(y.title)}</h4>
                                </div>
                                <div class="space-y-3 mt-auto">
                                    <div class="h-2 w-full bg-surface-container rounded-full overflow-hidden border border-white/5">
                                        <div class="h-full ${M.bar} rounded-full" style="width:${P}%"></div>
                                    </div>
                                    <div class="flex justify-between items-center">
                                        <button class="text-xs font-bold text-on-surface-variant hover:text-white transition-colors" onclick="event.stopPropagation(); window.quickSetLibraryProgress('${y.id}')">${H} ${y.current||0} de ${y.total||0}</button>
                                        <span class="text-xs font-extrabold ${M.pct}">${P}%</span>
                                    </div>
                                    <div class="flex items-center gap-2">
                                        <button class="w-9 h-9 rounded-xl border text-lg font-extrabold transition-colors ${M.stepper}" onclick="event.stopPropagation(); window.adjustLibraryProgress('${y.id}', -1)">-</button>
                                        <button class="w-9 h-9 rounded-xl border text-lg font-extrabold transition-colors ${M.stepper}" onclick="event.stopPropagation(); window.adjustLibraryProgress('${y.id}', 1)">+</button>
                                        <button class="flex-1 h-9 rounded-xl border border-white/10 bg-black/20 text-[10px] font-bold uppercase tracking-widest text-white/80 hover:bg-white/10 transition-colors" onclick="event.stopPropagation(); window.quickSetLibraryProgress('${y.id}')">Definir atual</button>
                                    </div>
                                </div>
                            </div>`},v={in_progress:0,to_do:1,done:2},u=[...i].sort((y,_)=>(v[y.status]??1)-(v[_.status]??1)),k=u.filter(y=>y.status!=="done"),D=u.filter(y=>y.status==="done"),A=k.map(y=>w(y,!1)).join(""),T=D.length>0?`
                            <div class="pt-2">
                                <button onclick="window.toggleLibDoneSection()" class="w-full flex items-center justify-between px-2 py-3 text-on-surface-variant/60 hover:text-on-surface-variant transition-colors">
                                    <span class="text-[11px] font-bold uppercase tracking-widest flex items-center gap-2">
                                        <span class="material-symbols-outlined text-sm">check_circle</span>
                                        Concluídos (${D.length})
                                    </span>
                                    <span class="material-symbols-outlined text-sm transition-transform" id="lib-done-chevron">expand_more</span>
                                </button>
                                <div id="lib-done-section" class="hidden space-y-4 pt-2">
                                    ${D.map(y=>w(y,!0)).join("")}
                                </div>
                            </div>`:"";return A+T})()}
                </div>

                <!-- Floating Bottom Button -->
                <div class="absolute bottom-0 left-0 w-full px-6 pt-10 pb-6 bg-gradient-to-t from-surface-container-low via-surface-container-low to-transparent" style="padding-bottom: env(safe-area-inset-bottom, 24px);">
                    <button class="w-full h-16 rounded-[24px] bg-surface-highest border border-white/10 text-[var(--text-primary)] font-extrabold text-lg shadow-xl hover:bg-white/5 active:scale-95 transition-all flex items-center justify-center gap-2" onclick="window.openLibraryForm()">
                        <span class="material-symbols-outlined">add</span> Adicionar Obra
                    </button>
                </div>
            </div>
        </div>

        <!-- Library CRUD Form Modal (Overlays Library List) -->
        <div id="library-form-modal" class="fixed inset-0 z-[300] hidden flex-col justify-end">
            <div class="absolute inset-0 bg-[#000000]/80 backdrop-blur-md transition-opacity opacity-0 duration-500" id="library-form-overlay" onclick="window.closeLibraryForm()"></div>
            
            <div class="relative w-full h-[90vh] bg-surface-container rounded-t-[40px] flex flex-col shadow-[0_-20px_50px_rgba(0,0,0,0.8)] transform translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)]" id="library-form-sheet">
                
                <div class="px-6 py-4 flex justify-between items-center border-b border-white/5 bg-surface-container/50 backdrop-blur top-0 z-10 sticky rounded-t-[40px]">
                    <h3 class="font-extrabold text-xl text-[var(--text-primary)] font-headline" id="lbl-lib-form-title">Nova Obra</h3>
                    <button class="w-10 h-10 rounded-full bg-surface-highest flex items-center justify-center text-on-surface-variant hover:text-[var(--text-primary)] transition-colors active:scale-95" onclick="window.closeLibraryForm()">
                        <span class="material-symbols-outlined text-xl">close</span>
                    </button>
                </div>

                <!-- Form Scroll -->
                <div class="flex-1 overflow-y-auto px-6 py-6 pb-36 space-y-6 hide-scrollbar">
                    
                    <div class="flex gap-4">
                        <!-- Emoji -->
                        <div class="bg-surface-highest rounded-[24px] w-20 flex flex-col items-center justify-center border border-white/5 p-2 focus-within:ring-2 focus-within:ring-primary/50 transition-all">
                            <span class="text-[9px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Ícone</span>
                            <input type="text" id="lib-emoji" placeholder="🎓" maxlength="2" class="w-full bg-transparent text-center text-4xl p-0 border-none focus:ring-0">
                        </div>
                        <!-- Tipo -->
                        <div class="bg-surface-highest p-1.5 flex flex-1 rounded-[24px] border border-white/5 relative">
                            <button class="flex-1 rounded-2xl py-2 font-bold text-sm bg-primary/20 text-primary accent-text transition-all" id="btn-type-course" onclick="window.setLibraryType('course')">Curso</button>
                            <button class="flex-1 rounded-2xl py-2 font-bold text-sm text-on-surface-variant transition-all hover:bg-white/5" id="btn-type-book" onclick="window.setLibraryType('book')">Livro</button>
                        </div>
                    </div>

                    <!-- Texts -->
                    <div class="space-y-4">
                        <div class="bg-surface-highest rounded-[24px] px-5 py-4 border border-white/5 focus-within:border-primary/50 transition-colors">
                            <span class="text-[10px] uppercase font-bold text-on-surface-variant tracking-widest block mb-1">Título</span>
                            <input type="text" id="lib-title" placeholder="Ex: Hábitos Atômicos" class="w-full bg-transparent border-none text-[var(--text-primary)] font-bold text-lg p-0 focus:ring-0">
                        </div>
                        <div class="bg-surface-highest rounded-[24px] px-5 py-4 border border-white/5 focus-within:border-primary/50 transition-colors">
                            <span class="text-[10px] uppercase font-bold text-on-surface-variant tracking-widest block mb-1">Autor / Instrutor</span>
                            <input type="text" id="lib-author" placeholder="Ex: James Clear" class="w-full bg-transparent border-none text-[var(--text-primary)] font-bold text-lg p-0 focus:ring-0">
                        </div>
                    </div>

                    <!-- Progress & Numbers -->
                    <div class="grid grid-cols-2 gap-4">
                        <div class="bg-surface-highest rounded-[24px] p-4 flex flex-col items-center border border-white/5 focus-within:ring-2 focus-within:ring-primary/50 transition-all">
                            <span class="text-[10px] uppercase font-bold text-on-surface-variant tracking-widest mb-2 text-center">Já li/Fiz</span>
                            <input type="number" id="lib-current" placeholder="0" class="w-full text-center bg-transparent border-none text-3xl font-extrabold text-[var(--text-primary)] p-0 focus:ring-0 font-headline">
                        </div>
                        <div class="bg-surface-highest rounded-[24px] p-4 flex flex-col items-center border border-white/5 focus-within:ring-2 focus-within:ring-primary/50 transition-all">
                            <span class="text-[10px] uppercase font-bold text-on-surface-variant tracking-widest mb-2 text-center">Total (Págs/Aulas)</span>
                            <input type="number" id="lib-total" placeholder="100" class="w-full text-center bg-transparent border-none text-3xl font-extrabold text-[var(--text-primary)] p-0 focus:ring-0 font-headline">
                        </div>
                    </div>

                    <!-- Status -->
                    <div class="space-y-2">
                        <span class="text-[10px] uppercase font-bold text-on-surface-variant tracking-widest block px-2">Status da Obra</span>
                        <div class="flex gap-2 pb-1 overflow-x-auto hide-scrollbar -mx-2 px-2" style="scrollbar-width:none;">
                            <button class="lib-status-btn flex-shrink-0 px-4 py-3 rounded-2xl border border-white/10 bg-surface-highest text-on-surface-variant text-sm font-bold transition-all hover:bg-white/5 active:scale-95" data-val="to_do" onclick="window.setLibraryStatus(this)">Para Iniciar</button>
                            <button class="lib-status-btn flex-shrink-0 px-4 py-3 rounded-2xl border border-blue-400 bg-blue-400/20 text-blue-400 shadow-[0_4px_15px_rgba(96,165,250,0.15)] text-sm font-bold transition-all hover:bg-blue-400/30 active:scale-95" data-val="in_progress" onclick="window.setLibraryStatus(this)">Em Andamento</button>
                            <button class="lib-status-btn flex-shrink-0 px-4 py-3 rounded-2xl border border-white/10 bg-surface-highest text-on-surface-variant text-sm font-bold transition-all hover:bg-white/5 active:scale-95" data-val="done" onclick="window.setLibraryStatus(this)">Concluído</button>
                        </div>
                    </div>

                    <!-- Gênero e Opinião -->
                    <div class="space-y-4 pt-2">
                        <div class="bg-surface-highest rounded-[24px] px-5 py-4 border border-white/5 focus-within:border-primary/50 transition-colors">
                            <span class="text-[10px] uppercase font-bold text-on-surface-variant tracking-widest block mb-1">Gênero</span>
                            <input type="text" id="lib-genre" placeholder="Ex: Produtividade" class="w-full bg-transparent border-none text-[var(--text-primary)] font-bold text-base p-0 focus:ring-0">
                        </div>
                        
                        <!-- Rating 5 Stars -->
                        <div class="bg-surface-highest rounded-[24px] p-5 border border-white/5 flex flex-col items-center gap-4">
                            <span class="text-[10px] uppercase font-bold text-on-surface-variant tracking-widest">Sua Nota Pessoal</span>
                            <div class="flex gap-1 sm:gap-4">
                                ${[1,2,3,4,5].map(i=>`<button class="lib-star text-4xl grayscale opacity-30 hover:scale-110 active:scale-90 transition-all text-yellow-500 drop-shadow-lg" onclick="window.setLibraryRating(${i})">⭐</button>`).join("")}
                            </div>
                        </div>

                        <!-- Review Textarea -->
                        <div class="bg-surface-highest rounded-[24px] px-5 py-4 border border-white/5 focus-within:border-primary/50 transition-colors">
                            <span class="text-[10px] uppercase font-bold text-on-surface-variant tracking-widest block mb-2">Suas Notas e Resumo</span>
                            <textarea id="lib-review" placeholder="Quais os principais aprendizados que você teve com essa obra?" class="w-full bg-transparent border-none text-[var(--text-primary)] text-sm p-0 focus:ring-0 resize-none min-h-[120px] leading-relaxed"></textarea>
                        </div>
                    </div>

                </div>

                <!-- Footer Action Buttons -->
                <div class="absolute bottom-0 left-0 w-full px-6 pt-10 pb-6 bg-gradient-to-t from-surface-container via-surface-container to-transparent flex gap-4" style="padding-bottom: env(safe-area-inset-bottom, 24px);">
                    <button class="w-16 h-16 rounded-[24px] bg-red-500/10 text-red-500 font-extrabold flex items-center justify-center border border-red-500/20 active:scale-95 transition-transform hidden" id="btn-lib-delete" onclick="window.deleteLibraryItem()">
                        <span class="material-symbols-outlined">delete_forever</span>
                    </button>
                    <button class="flex-1 h-16 rounded-[24px] bg-[var(--text-primary)] text-surface-highest font-extrabold text-lg shadow-xl active:scale-95 transition-transform cursor-pointer flex items-center justify-center gap-2" onclick="window.saveLibraryForm()">
                        <span class="material-symbols-outlined">save</span> Salvar Obra
                    </button>
                </div>
            </div>
        </div>
    `}const Ze=[{id:"wakeup_early",name:"Acordar cedo",icon:"wb_sunny"},{id:"gym",name:"Academia",icon:"fitness_center"},{id:"breakfast",name:"Café da manhã",icon:"coffee"},{id:"lunch",name:"Almoço",icon:"restaurant"},{id:"study_dio",name:"Estudos DIO",icon:"school"},{id:"reading",name:"Leitura",icon:"menu_book"},{id:"dinner",name:"Janta",icon:"restaurant_menu"},{id:"fill_notion",name:"Preencher Notion",icon:"edit_note"}],Ie=()=>window.APP_HABITS||Ze,be=()=>Ie().filter(e=>!e.deletedAt),Xe=e=>Ie().filter(t=>(!t.createdAt||t.createdAt<=e)&&(!t.deletedAt||e<t.deletedAt));function et(e,t){const a=Object.values(e||{}),n=a.reduce((r,o)=>r+Number(o.income_dia||0)-Number(o.expense_dia||0),0),s=a.reduce((r,o)=>r+Number(o.income_din||0)-Number(o.expense_din||0),0);return{diaBalance:n,dinheiroBalance:s}}function $e(e,t){if(!e)return 0;if(e.rest_day)return 100;const a=Xe(t);if(!a.length)return 0;let n=0;const s=e.habits||{};for(const r of a)s[r.id]&&n++;return Math.round(n/a.length*100)}function ae(e=new Date){const t=e.getFullYear(),a=String(e.getMonth()+1).padStart(2,"0"),n=String(e.getDate()).padStart(2,"0");return`${t}-${a}-${n}`}function tt(e){const t=new Date(e),a=t.getDay(),n=a===0?-6:-(a-1);return t.setDate(t.getDate()+n),t.setHours(0,0,0,0),t}let Ee=null,ve=null;const V=()=>ve||ae(new Date);function G(){var t;const e=document.getElementById("dashboard-root");try{const a=h.getTodayLog(),n=h.getLibrary();window._libraryItems=n;const s=new Date,r=ae(s);Ee=r;const o=be();let c=0;a.habits||(a.habits={});for(const _ of o)a.habits[_.id]&&c++;const b=!!a.rest_day,x=$e(a,r),l=o.length-c,p=b||c===o.length,d=["D","S","T","Q","Q","S","S"],f=h.getAllDailyLogs(),E=et(f,r),B=s.getMonth(),m=s.getFullYear(),g=`${m}-${String(B+1).padStart(2,"0")}`,S=new Date(m,B,1),F=new Date(m,B+1,0),L=[];let $=0,N=!1,C=0,i=tt(S);for(;i<=F;){const _=[];let P=!1;for(let I=0;I<5;I++){const M=new Date(i);M.setDate(i.getDate()+I);const q=M.getMonth()===B,H=ae(M);q&&(P=!0);const O=q?f==null?void 0:f[H]:null,J=q?$e(O,H):0,Le=!!(O&&O.rest_day),de=q?H===r?"today":H<r?"past":"future":"outside";_.push({day:d[M.getDay()],dayNumber:M.getDate(),dateKey:H,state:de,pct:J,isRestDay:Le}),H===r&&($=C,N=!0)}if(P){const I=_.find(q=>q.state!=="outside"),R=[..._].reverse().find(q=>q.state!=="outside");L.push({index:C,label:`Semana ${C+1}`,rangeLabel:I&&R?`${String(I.dayNumber).padStart(2,"0")} - ${String(R.dayNumber).padStart(2,"0")}`:"",days:_}),C++}i.setDate(i.getDate()+7)}if(!N&&L.length>0){const _=L.findLastIndex(P=>P.days.some(I=>I.state!=="outside"&&I.dateKey<=r));$=_>=0?_:0}let w=$;window._snapWeekMonthKey===g&&Number.isInteger(window._snapWeekIndex)&&(w=Math.max(0,Math.min(window._snapWeekIndex,L.length-1))),window._snapWeekMonthKey=g;const v=((t=L[w])==null?void 0:t.days)||[],u=v.filter(_=>_.pct===100&&!_.isRestDay).length,k=s.getDay()===1,D=v.findIndex(_=>_.state==="today");let A=`${u} dias perfeitos. <span class="text-primary accent-text">Não quebre a sequência hoje!</span>`;b&&(A="Hoje é dia de descanso. Recuperar também é disciplina."),u===5?A="Semana Lendária concluída! Descanse nos fins de semana.":k&&x===0?A="Tela em branco. Vamos desenhar uma semana perfeita?":D>0&&v[D-1].pct<100?A="Ontem foi dia de descanso, mas hoje é foco total!":x===0&&(A="O dia está voando. Hora do primeiro check-in!"),e.innerHTML=Ue({todayLog:a,balances:E,todayPct:x,missing:l,isAllDone:p,weekData:v,snapWeeks:L,currentWeekIndex:w,DEFAULT_HABITS:be(),snapMessage:A,libraryItems:n});const T=document.getElementById("snap-weeks-carousel"),y=T==null?void 0:T.querySelector(`[data-week-index="${w}"]`);if(T&&y){requestAnimationFrame(()=>{T.scrollTo({left:y.offsetLeft,behavior:"auto"})});const _=()=>{const I=Array.from(T.querySelectorAll("[data-week-index]")),M=Array.from(document.querySelectorAll("[data-week-dot]"));if(!I.length||!M.length)return;let R=0,q=Number.POSITIVE_INFINITY;for(const H of I){const O=Number(H.getAttribute("data-week-index")),J=Math.abs(H.offsetLeft-T.scrollLeft);J<q&&(q=J,R=O)}window._snapWeekIndex=R,M.forEach(H=>{const O=Number(H.getAttribute("data-week-dot"))===R;H.classList.toggle("bg-primary",O),H.classList.toggle("accent-bg",O),H.classList.toggle("bg-white/20",!O)})};let P=null;T.addEventListener("scroll",()=>{P||(P=requestAnimationFrame(()=>{_(),P=null}))},{passive:!0}),_()}X()}catch(a){console.error(a),e.innerHTML=`<div style="color:red; padding:20px; word-break:break-all;"><h3>Erro no Dashboard:</h3><pre>${a.message}
${a.stack}</pre></div>`}}window.openCheckinModal=()=>{const e=ae(new Date);Ee!==e&&G(),ve=e;const t=document.getElementById("checkin-modal"),a=document.getElementById("checkin-modal-overlay"),n=document.getElementById("checkin-modal-sheet");t.classList.remove("hidden"),t.classList.add("flex");const s=new Date,r=document.getElementById("lbl-checkin-date"),o=document.getElementById("lbl-checkin-day");r&&(r.textContent=s.toLocaleDateString("pt-BR",{day:"2-digit",month:"short"}).replace(".","").toUpperCase()),o&&(o.textContent=s.toLocaleDateString("pt-BR",{weekday:"long"}));const c=h.getTodayLog(),b={nervoso:"Nervoso",feliz:"Feliz",produtivo:"Produtivo",normal:"Normal",ansioso:"Ansioso",cansado:"Cansado",triste:"Triste"};if(c.mood){const d=b[c.mood];document.querySelectorAll(".mood-btn").forEach(f=>{f.textContent.trim()===d&&window.selectChip(f,"mood-btn",!0)})}const x={perfeito:"Perfeito",muito_bom:"Muito bom",bom:"Bom",mais_ou_menos:"Mais ou menos",ruim:"Ruim"};if(c.sleep){const d=x[c.sleep];document.querySelectorAll(".sleep-btn").forEach(f=>{f.textContent.trim()===d&&window.selectChip(f,"sleep-btn",!0)})}const l=c.water||0;if(l>0)for(let d=1;d<=5;d++){const f=document.getElementById(`water-drop-${d}`);f&&(d<=l?(f.classList.remove("grayscale","opacity-30"),f.classList.add("drop-shadow-[0_0_15px_rgba(34,211,238,0.6)]","filter-none")):(f.classList.add("grayscale","opacity-30"),f.classList.remove("drop-shadow-[0_0_15px_rgba(34,211,238,0.6)]","filter-none")))}const p=document.getElementById("input-wake-time");p&&(p.value=c.wake_time||""),window.toggleRestDay(!!c.rest_day,!0),requestAnimationFrame(()=>{a.classList.remove("opacity-0"),n.classList.remove("translate-y-full")})};window.closeCheckinModal=()=>{var s,r;const e=o=>{var c;return parseFloat((c=document.getElementById(o))==null?void 0:c.value)||0};h.updateDay(V(),{wake_time:((s=document.getElementById("input-wake-time"))==null?void 0:s.value)||"",rest_day:((r=document.getElementById("rest-day-toggle-checkin"))==null?void 0:r.dataset.active)==="true",income_dia:e("input-fluxo-dia-income"),expense_dia:e("input-fluxo-dia-expense"),income_din:e("input-fluxo-din-income"),expense_din:e("input-fluxo-din-expense")});const t=document.getElementById("checkin-modal"),a=document.getElementById("checkin-modal-overlay"),n=document.getElementById("checkin-modal-sheet");a.classList.add("opacity-0"),n.classList.add("translate-y-full"),setTimeout(()=>{t.classList.add("hidden"),t.classList.remove("flex"),ve=null,G()},500)};let Be=null;window.openLibraryView=e=>{const a=(window._libraryItems||[]).find(E=>E.id===e)||{id:e,emoji:"📘",title:"",author:"",type:"book",status:"",current:0,total:0};Be=a,document.getElementById("lbl-lv-emoji").innerText=a.emoji||"📘",document.getElementById("lbl-lv-title").innerText=a.title||"",document.getElementById("lbl-lv-author").innerText=a.author||"";const n=a.total>0?Math.round(a.current/a.total*100):0,s=a.type==="book",r=s?"bg-cyan-400 shadow-[0_0_10px_rgba(136,235,255,0.5)]":"bg-primary accent-bg shadow-[0_0_10px_rgba(var(--accent-color-rgb),0.4)]",o=s?"text-cyan-400":"text-primary accent-text",c=s?"Pág":"Aula",b={to_do:"Para Iniciar",in_progress:"Em Andamento",done:"Concluído"},x={to_do:"text-on-surface-variant/60 border-white/10",in_progress:"text-blue-400 border-blue-400/20 bg-blue-400/10",done:"text-green-400 border-green-400/20 bg-green-400/10"},l=[];l.push(`
        <div class="flex gap-3">
            <div class="flex-1 bg-surface-container-highest rounded-3xl px-5 py-4 border border-white/5">
                <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest block mb-1">Tipo</span>
                <p class="font-bold text-[var(--text-primary)]">${s?"📖 Livro":"📚 Curso"}</p>
            </div>
            <div class="flex-1 bg-surface-container-highest rounded-3xl px-5 py-4 border border-white/5">
                <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest block mb-1">Status</span>
                <span class="inline-block px-3 py-1 rounded-full border text-[10px] font-bold uppercase tracking-widest ${x[a.status]||""}">${b[a.status]||"—"}</span>
            </div>
        </div>`),l.push(`
        <div class="bg-surface-container-highest rounded-3xl px-5 py-5 border border-white/5 space-y-3">
            <div class="flex justify-between items-center">
                <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest">Progresso</span>
                <span class="font-extrabold text-sm ${o}">${n}%</span>
            </div>
            <div class="h-2.5 w-full bg-surface-container rounded-full overflow-hidden border border-white/5">
                <div class="h-full ${r} rounded-full transition-all" style="width:${n}%"></div>
            </div>
            <p class="text-xs font-bold text-on-surface-variant">${c} ${a.current} de ${a.total}</p>
        </div>`),a.genre&&l.push(`
        <div class="bg-surface-container-highest rounded-3xl px-5 py-4 border border-white/5">
            <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest block mb-1">Gênero</span>
            <p class="font-bold text-[var(--text-primary)]">${j(a.genre)}</p>
        </div>`),a.rating&&l.push(`
        <div class="bg-surface-container-highest rounded-3xl px-5 py-4 border border-white/5 flex items-center justify-between">
            <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest">Sua Nota</span>
            <span class="text-xl tracking-wide">${"⭐".repeat(a.rating)}${'<span class="grayscale opacity-30">⭐</span>'.repeat(5-a.rating)}</span>
        </div>`),a.review&&l.push(`
        <div class="bg-surface-container-highest rounded-3xl px-5 py-4 border border-white/5 space-y-2">
            <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest block">Suas Notas</span>
            <p class="text-[var(--text-primary)] text-sm leading-relaxed">${j(a.review)}</p>
        </div>`),document.getElementById("library-view-content").innerHTML=l.join("");const p=document.getElementById("library-view-modal"),d=document.getElementById("library-view-overlay"),f=document.getElementById("library-view-sheet");p.classList.remove("hidden"),p.classList.add("flex"),requestAnimationFrame(()=>{d.classList.remove("opacity-0"),f.classList.remove("translate-y-full")})};window.closeLibraryView=()=>{const e=document.getElementById("library-view-modal"),t=document.getElementById("library-view-overlay"),a=document.getElementById("library-view-sheet");t.classList.add("opacity-0"),a.classList.add("translate-y-full"),setTimeout(()=>{e.classList.add("hidden"),e.classList.remove("flex")},500)};window.openLibraryEditFromView=()=>{const e=Be;window.closeLibraryView(),setTimeout(()=>{window.openLibraryForm(e==null?void 0:e.id,e)},200)};window.openLibraryModal=e=>{const t=document.getElementById("library-modal"),a=document.getElementById("library-modal-overlay"),n=document.getElementById("library-modal-sheet");t.classList.remove("hidden"),t.classList.add("flex"),requestAnimationFrame(()=>{a.classList.remove("opacity-0"),n.classList.remove("translate-y-full")}),window.filterLibrary(e||"all")};window.closeLibraryModal=()=>{const e=document.getElementById("library-modal"),t=document.getElementById("library-modal-overlay"),a=document.getElementById("library-modal-sheet");t.classList.add("opacity-0"),a.classList.add("translate-y-full"),setTimeout(()=>{e.classList.add("hidden"),e.classList.remove("flex")},500)};window.filterLibrary=e=>{document.querySelectorAll(".lib-filter-btn").forEach(a=>{a.classList.remove("bg-primary/20","text-primary","border","border-primary/30"),a.classList.add("bg-surface-highest","text-on-surface-variant","border","border-white/10")});const t=document.querySelector(`.lib-filter-btn[data-filter="${e}"]`);t&&(t.classList.remove("bg-surface-highest","text-on-surface-variant","border-white/10"),t.classList.add("bg-primary/20","text-primary","border-primary/30")),document.querySelectorAll("#library-modal-list [data-lib-type]").forEach(a=>{e==="all"||a.dataset.libType===e?a.classList.remove("hidden"):a.classList.add("hidden")})};window.openLibraryForm=(e=null,t=null)=>{const a=document.getElementById("library-form-modal"),n=document.getElementById("library-form-overlay"),s=document.getElementById("library-form-sheet"),r=document.getElementById("lbl-lib-form-title"),o=document.getElementById("btn-lib-delete");window.setLibraryType("course"),window.setLibraryRating(0);const c=document.querySelector('.lib-status-btn[data-val="in_progress"]');if(c&&window.setLibraryStatus(c),e&&t){if(window._editingLibId=e,r.innerText="Editar Obra",o.classList.remove("hidden"),document.getElementById("lib-emoji").value=t.emoji||"",document.getElementById("lib-title").value=t.title||"",document.getElementById("lib-author").value=t.author||"",document.getElementById("lib-current").value=t.current||"",document.getElementById("lib-total").value=t.total||"",document.getElementById("lib-genre").value=t.genre||"",document.getElementById("lib-review").value=t.review||"",window.setLibraryType(t.type==="book"?"book":"course"),window.setLibraryRating(t.rating||0),t.status){const b=document.querySelector(`.lib-status-btn[data-val="${t.status}"]`);b&&window.setLibraryStatus(b)}}else window._editingLibId=null,r.innerText="Nova Obra",o.classList.add("hidden"),document.querySelectorAll("#library-form-sheet input, #library-form-sheet textarea").forEach(b=>b.value="");a.classList.remove("hidden"),a.classList.add("flex"),requestAnimationFrame(()=>{n.classList.remove("opacity-0"),s.classList.remove("translate-y-full")})};window.closeLibraryForm=()=>{const e=document.getElementById("library-form-modal"),t=document.getElementById("library-form-overlay"),a=document.getElementById("library-form-sheet");t.classList.add("opacity-0"),a.classList.add("translate-y-full"),setTimeout(()=>{e.classList.add("hidden"),e.classList.remove("flex")},300)};window.setLibraryType=e=>{const t=document.getElementById("btn-type-course"),a=document.getElementById("btn-type-book");e==="course"?(t.classList.add("bg-primary/20","text-primary","accent-text"),t.classList.remove("text-on-surface-variant","bg-transparent","hover:bg-white/5"),a.classList.remove("bg-primary/20","text-primary","accent-text"),a.classList.add("text-on-surface-variant","bg-transparent","hover:bg-white/5")):(a.classList.add("bg-primary/20","text-primary","accent-text"),a.classList.remove("text-on-surface-variant","bg-transparent","hover:bg-white/5"),t.classList.remove("bg-primary/20","text-primary","accent-text"),t.classList.add("text-on-surface-variant","bg-transparent","hover:bg-white/5"))};window.setLibraryStatus=e=>{document.querySelectorAll(".lib-status-btn").forEach(a=>{a.classList.remove("border-blue-400","bg-blue-400/20","text-blue-400","border-primary","bg-primary/20","text-primary","accent-text","accent-border"),a.classList.add("border-white/10","bg-surface-highest","text-on-surface-variant")});const t=e.getAttribute("data-val");e.classList.remove("border-white/10","bg-surface-highest","text-on-surface-variant"),t==="in_progress"?e.classList.add("border-blue-400","bg-blue-400/20","text-blue-400"):t==="done"?e.classList.add("border-primary","bg-primary/20","text-primary","accent-text","accent-border"):e.classList.add("text-white","border-white/50")};window.setLibraryRating=e=>{document.querySelectorAll(".lib-star").forEach((a,n)=>{n<e?(a.classList.remove("grayscale","opacity-30"),a.classList.add("filter-none","opacity-100")):(a.classList.add("grayscale","opacity-30"),a.classList.remove("filter-none","opacity-100"))})};window.saveLibraryForm=()=>{var o;const e=document.getElementById("lib-title").value.trim();if(!e){document.getElementById("lib-title").focus();return}const t=(o=document.getElementById("btn-type-book"))==null?void 0:o.classList.contains("text-primary"),a=document.querySelector(".lib-status-btn.text-blue-400, .lib-status-btn.text-primary, .lib-status-btn.text-white"),n=document.querySelectorAll(".lib-star");let s=0;n.forEach((c,b)=>{c.classList.contains("grayscale")||(s=b+1)});const r={id:window._editingLibId||Date.now().toString(),emoji:document.getElementById("lib-emoji").value||(t?"📘":"🎓"),title:e,author:document.getElementById("lib-author").value.trim(),type:t?"book":"course",status:(a==null?void 0:a.dataset.val)||"to_do",current:parseInt(document.getElementById("lib-current").value)||0,total:parseInt(document.getElementById("lib-total").value)||0,genre:document.getElementById("lib-genre").value.trim(),rating:s,review:document.getElementById("lib-review").value.trim()};h.saveLibraryItem(r),window.closeLibraryForm(),setTimeout(()=>G(),400)};window.adjustLibraryProgress=(e,t=1)=>{const n=(window._libraryItems||[]).find(b=>b.id===e);if(!n)return;const s=Math.max(0,parseInt(n.total,10)||0),r=Math.max(0,parseInt(n.current,10)||0);let o=r+Number(t||0);if(s>0?o=Math.max(0,Math.min(s,o)):o=Math.max(0,o),o===r)return;const c={...n,current:o};h.saveLibraryItem(c),G()};window.quickSetLibraryProgress=e=>{var l;const a=(window._libraryItems||[]).find(p=>p.id===e);if(!a)return;const n=a.type==="book"?"página atual":"aula atual",s=Math.max(0,parseInt(a.current,10)||0),r=Math.max(0,parseInt(a.total,10)||0),o=window.prompt(`Digite a ${n}:`,String(s));if(o===null)return;const c=Number.parseInt(String(o).trim(),10);if(!Number.isFinite(c)||c<0){(l=window.showToast)==null||l.call(window,"Valor invalido. Use um numero inteiro maior ou igual a 0.","error");return}let b=c;if(r>0&&(b=Math.min(r,b)),b===s)return;const x={...a,current:b};h.saveLibraryItem(x),G()};window.deleteLibraryItem=()=>{window._editingLibId&&confirm("Tem certeza que deseja excluir esta obra?")&&(h.deleteLibraryItem(window._editingLibId),window.closeLibraryForm(),setTimeout(()=>G(),400))};window.toggleLibDoneSection=()=>{const e=document.getElementById("lib-done-section"),t=document.getElementById("lib-done-chevron");if(!e||!t)return;const a=e.classList.contains("hidden");e.classList.toggle("hidden",!a),t.style.transform=a?"rotate(180deg)":""};window.setWaterInput=e=>{h.updateDailyMetrics("water",e,V());for(let t=1;t<=5;t++){const a=document.getElementById(`water-drop-${t}`);a&&(t<=e?(a.classList.remove("grayscale","opacity-30"),a.classList.add("drop-shadow-[0_0_15px_rgba(34,211,238,0.6)]","filter-none")):(a.classList.add("grayscale","opacity-30"),a.classList.remove("drop-shadow-[0_0_15px_rgba(34,211,238,0.6)]","filter-none")))}};window.selectChip=(e,t,a=!1)=>{const n={Nervoso:"nervoso",Feliz:"feliz",Produtivo:"produtivo",Normal:"normal",Ansioso:"ansioso",Cansado:"cansado",Triste:"triste"},s={Perfeito:"perfeito","Muito bom":"muito_bom",Bom:"bom","Mais ou menos":"mais_ou_menos",Ruim:"ruim"};document.querySelectorAll(`.${t}`).forEach(o=>{const c=o.getAttribute("data-active-class").split(" ");o.classList.remove(...c,"opacity-100"),o.classList.add("border-transparent","bg-surface-highest","text-on-surface-variant","opacity-60")});const r=e.getAttribute("data-active-class").split(" ");if(e.classList.remove("border-transparent","bg-surface-highest","text-on-surface-variant","opacity-60"),e.classList.add(...r,"opacity-100"),!a){const o=e.textContent.trim();t==="mood-btn"&&n[o]?(h.updateDailyMetrics("mood",n[o],V()),X()):t==="sleep-btn"&&s[o]&&(h.updateDailyMetrics("sleep",s[o],V()),X())}};window.toggleHabit=(e,t)=>{var r;const a=document.getElementById("rest-day-toggle-checkin");if((a==null?void 0:a.dataset.active)==="true"){(r=window.showToast)==null||r.call(window,"Dia de descanso ativo. Desative para editar hábitos.","info");return}h.updateHabit(e,t,V()),X();const n=document.getElementById(`txt-${e}`),s=document.getElementById(`circle-${e}`);n&&s&&(t?(n.classList.add("line-through","text-on-surface-variant","opacity-50"),n.classList.remove("text-[var(--text-primary)]"),s.classList.add("border-primary","accent-border","bg-primary","accent-bg"),s.classList.remove("border-on-surface-variant/30","group-hover/habit:border-on-surface-variant/50"),s.innerHTML=`<span class="material-symbols-outlined text-black mix-blend-color-burn" style="font-size: 16px; font-variation-settings: 'FILL' 1;">check</span>`,s.parentElement.setAttribute("onclick",`window.toggleHabit('${e}', false)`)):(n.classList.remove("line-through","text-on-surface-variant","opacity-50"),n.classList.add("text-[var(--text-primary)]"),s.classList.remove("border-primary","accent-border","bg-primary","accent-bg"),s.classList.add("border-on-surface-variant/30","group-hover/habit:border-on-surface-variant/50"),s.innerHTML="",s.parentElement.setAttribute("onclick",`window.toggleHabit('${e}', true)`)))};window.toggleRestDay=(e=null,t=!1)=>{const a=document.getElementById("rest-day-toggle-checkin"),n=document.getElementById("rest-day-badge-checkin"),s=document.getElementById("checkin-habits-section");if(!a||!n||!s)return;const r=a.dataset.active==="true",o=e===null?!r:!!e;a.dataset.active=String(o),o?(a.classList.add("bg-amber-400/20","border-amber-300/40","text-amber-200"),a.classList.remove("bg-surface-highest","border-white/10","text-on-surface-variant"),n.classList.remove("hidden"),s.classList.add("opacity-40")):(a.classList.remove("bg-amber-400/20","border-amber-300/40","text-amber-200"),a.classList.add("bg-surface-highest","border-white/10","text-on-surface-variant"),n.classList.add("hidden"),s.classList.remove("opacity-40")),t||(h.updateDailyMetrics("rest_day",o,V()),X())};function X(){const e=h.getDayLog(V()),t=be();let a=0;e.habits||(e.habits={});for(const f of t)e.habits[f.id]&&a++;const n=t.length,s=!!e.rest_day,r=s?100:a/n*100,o=document.getElementById("lbl-habit-counter");o&&(o.innerText=s?"Descanso":`${a}/${n}`);const c=document.getElementById("checkin-internal-bar");c&&(c.style.width=`${r}%`);const b=document.getElementById("checkin-pct-text");b&&(b.innerText=`${Math.round(r)}%`);const x=document.getElementById("checkin-container");s||a===n?x&&(x.classList.remove("border-transparent"),x.classList.add("border","border-primary/50","accent-border","shadow-[0_0_20px_var(--accent-color)]","accent-glow")):x&&(x.classList.add("border-transparent"),x.classList.remove("border","border-primary/50","accent-border","shadow-[0_0_20px_var(--accent-color)]","accent-glow"));const l=document.getElementById("snap-ring-today-circle"),p=document.getElementById("snap-ring-today-text"),d=document.getElementById("snap-ring-today-container");if(l&&p&&d){const f=Math.round(r),E=2*Math.PI*16,B=E-r/100*E;s?(d.style.boxShadow="0 0 15px rgba(251,191,36,0.45)",d.querySelector("svg").innerHTML='<circle cx="20" cy="20" r="16" fill="#fbbf24" stroke="transparent" />',p.innerHTML=`<span class="material-symbols-outlined text-black opacity-90" style="font-size: 20px; font-variation-settings: 'FILL' 1;">hotel</span>`):f===100?(d.style.boxShadow="0 0 15px var(--accent-color)",d.querySelector("svg").innerHTML='<circle cx="20" cy="20" r="16" fill="var(--accent-color)" stroke="transparent" class="accent-bg" />',p.innerHTML=`<span class="material-symbols-outlined text-black opacity-90" style="font-size: 20px; font-variation-settings: 'FILL' 1;">local_fire_department</span>`):(d.style.boxShadow="none",l.style.strokeDashoffset=B,p.innerHTML=`<span class="text-[9px] font-extrabold tracking-tight text-on-surface-variant">${f}%</span>`)}}const ne={nervoso:{label:"Nervoso",classes:"border-red-500 bg-red-500/20 text-red-500"},feliz:{label:"Feliz",classes:"border-green-400 bg-green-400/20 text-green-400 shadow-[0_0_15px_rgba(74,222,128,0.2)]"},produtivo:{label:"Produtivo",classes:"border-cyan-400 bg-cyan-400/20 text-cyan-400"},normal:{label:"Normal",classes:"border-white/50 bg-white/10 text-white"},ansioso:{label:"Ansioso",classes:"border-orange-400 bg-orange-400/20 text-orange-400"},cansado:{label:"Cansado",classes:"border-purple-400 bg-purple-400/20 text-purple-400"},triste:{label:"Triste",classes:"border-blue-400 bg-blue-400/20 text-blue-400"}},se={perfeito:{label:"Perfeito",classes:"border-purple-400 bg-purple-400/20 text-purple-400 shadow-[0_0_15px_rgba(192,132,252,0.2)]"},muito_bom:{label:"Muito bom",classes:"border-blue-400 bg-blue-400/20 text-blue-400"},bom:{label:"Bom",classes:"border-cyan-400 bg-cyan-400/20 text-cyan-400"},mais_ou_menos:{label:"Mais ou menos",classes:"border-orange-400 bg-orange-400/20 text-orange-400"},ruim:{label:"Ruim",classes:"border-red-500 bg-red-500/20 text-red-500"}},at=e=>{if(!e||!ne[e])return'<span class="text-xs font-bold text-on-surface-variant/60">—</span>';const t=ne[e];return`<span class="inline-flex items-center justify-center px-2.5 py-1 rounded-xl border text-[10px] font-bold ${t.classes}">${t.label}</span>`},nt=e=>{if(!e||!se[e])return'<span class="text-xs font-bold text-on-surface-variant/60">—</span>';const t=se[e];return`<span class="inline-flex items-center justify-center px-2.5 py-1 rounded-xl border text-[10px] font-bold ${t.classes}">${t.label}</span>`},st=new Intl.DateTimeFormat("pt-BR",{weekday:"long"}),rt=e=>st.format(new Date(`${e}T00:00:00`)),Se=e=>`
    <button class="w-full text-left border-b border-white/5 hover:bg-white/[0.03] active:bg-white/[0.06] transition-colors"
            onclick="window.openDailyDetail('${e.rawDate}')">
        <div class="grid items-center gap-3 px-3 py-3" style="grid-template-columns: 140px 130px 110px 95px 120px 80px;">
            <div class="flex items-center gap-2 leading-none">
                <span class="text-sm font-extrabold text-[var(--text-primary)]">${e.date}</span>
                <span class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/65">${rt(e.rawDate)}</span>
            </div>

            <div>
                <div class="h-2 w-full bg-surface-highest rounded-full overflow-hidden border border-white/5">
                    <div class="h-full ${e.restDay?"bg-amber-300":"bg-primary accent-bg"}" style="width: ${e.pct}%"></div>
                </div>
                <div class="text-[10px] font-extrabold ${e.restDay?"text-amber-300":"text-primary accent-text"} mt-1">${e.restDay?"Descanso":`${e.pct}%`}</div>
            </div>

            <div>${at(e.mood)}</div>

            <div class="text-xs font-bold text-[var(--text-primary)]">${e.wake_time||"--:--"}</div>

            <div>${nt(e.sleep)}</div>

            <div class="text-xs font-bold text-cyan-300">${Number(e.water||0)}L</div>
        </div>
    </button>
`;function ot({calendarData:e,calendarYear:t,calendarMonth:a,historyDays:n,metrics:s,kanbanData:r,habitCatalog:o=[],habitFilterMonthLabel:c="",fullHistoryMonths:b=[],isCurrentMonth:x=!0}){const l=new Date,p=t??l.getFullYear(),d=a??l.getMonth(),f=new Date(p,d,1).getDay(),B=Array.from({length:f},()=>'<div class="aspect-square w-full"></div>').join("")+e.map(g=>{const S=x&&g.day===l.getDate(),F=!g.isFuture,L=g.level===3&&g.pct===100;let $="";switch(g.level){case 0:$="bg-white/[0.04]";break;case 1:$="bg-primary/25 opacity-50";break;case 2:$="bg-primary/55 opacity-90 shadow-[0_0_6px_var(--accent-color)]";break;case 3:$=L?"bg-primary accent-bg ring-1 ring-white/65 shadow-[0_0_20px_var(--accent-color)]":"bg-primary/70 border border-primary/45 shadow-[0_0_6px_var(--accent-color)]";break;case 4:$="bg-amber-200/70 border border-amber-200/35";break}const N=S?"ring-2 ring-primary/80 accent-border scale-105":"",C=g.level===4?"text-amber-900/70":L?"text-black/85":g.level===3?"text-white/90":g.level>=2?"text-white/70":"text-white/25",i=L?`<span class="absolute top-1 right-1 material-symbols-outlined text-[10px] text-black/75" style="font-variation-settings: 'FILL' 1;">auto_awesome</span>`:"",w=F?"cursor-pointer hover:scale-110 hover:brightness-125":"cursor-default",v=F?`onclick="window.openDailyDetail('${g.rawDate}')"`:"";return`<div title="Dia ${g.day}" ${v} class="aspect-square w-full rounded-lg ${$} ${N} relative flex items-center justify-center text-[9px] font-extrabold ${C} select-none transition-all duration-200 ${w}">${g.day}${i}</div>`}).join(""),m=n.slice(0,6).map(g=>Se(g)).join("");return`
        <div class="space-y-6 pb-12 font-headline animate-[fadeIn_0.4s_ease-out]">

            <!-- Calendário e Métricas Integradas -->
            <section class="bg-surface-container-low rounded-[40px] p-6 border border-white/5 shadow-2xl relative overflow-hidden">
                <div class="absolute top-0 right-0 w-72 h-72 bg-emerald-400/10 blur-[100px] -mr-36 -mt-36 opacity-30 pointer-events-none"></div>

                <!-- Header da Seção -->
                <div class="flex items-center justify-between mb-5 px-1">
                    <div>
                        <h3 class="text-xl font-extrabold text-[var(--text-primary)] font-headline tracking-tighter leading-none">Consistência</h3>
                        <span class="text-[10px] font-bold tracking-widest uppercase text-on-surface-variant/60 mt-0.5 block">${["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"][d]} ${p}</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <button onclick="window.openHabitFilterModal()" class="h-8 sm:h-10 px-2.5 sm:px-3 rounded-lg sm:rounded-xl border border-white/10 bg-surface-highest text-[9px] sm:text-[10px] font-extrabold tracking-[0.08em] sm:tracking-widest uppercase text-on-surface-variant hover:text-primary transition-colors">
                            Filtrar hábitos
                        </button>
                        <button onclick="window.prevCalMonth()" class="w-9 h-9 rounded-xl border border-white/10 bg-surface-highest flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors active:scale-90">
                            <span class="material-symbols-outlined text-lg">chevron_left</span>
                        </button>
                        <button onclick="window.nextCalMonth()" class="w-9 h-9 rounded-xl border border-white/10 flex items-center justify-center transition-colors active:scale-90 ${x?"bg-surface-highest/30 text-on-surface-variant/30 cursor-not-allowed":"bg-surface-highest text-on-surface-variant hover:text-primary"}" ${x?"disabled":""}>
                            <span class="material-symbols-outlined text-lg">chevron_right</span>
                        </button>
                    </div>
                </div>

                <!-- Cabeçalho dias da semana -->
                <div class="grid grid-cols-7 text-[10px] font-bold text-on-surface-variant/30 text-center uppercase tracking-widest mb-2">
                    <div>D</div><div>S</div><div>T</div><div>Q</div><div>Q</div><div>S</div><div>S</div>
                </div>

                <!-- Grade do Calendário -->
                <div class="grid grid-cols-7 gap-[5px] mb-6">
                    ${B}
                </div>

                <!-- Legenda de Níveis -->
                <div class="flex items-center gap-2 mb-6 px-1">
                    <span class="text-[9px] font-bold text-on-surface-variant/40 uppercase tracking-widest">Nada</span>
                    <div class="flex gap-1 items-center">
                        <div class="w-4 h-4 rounded-sm bg-white/[0.04]"></div>
                        <div class="w-4 h-4 rounded-sm bg-primary/25 opacity-50"></div>
                        <div class="w-4 h-4 rounded-sm bg-primary/55 opacity-90"></div>
                        <div class="w-4 h-4 rounded-sm bg-primary/70 border border-primary/45"></div>
                        <div class="w-4 h-4 rounded-sm bg-primary accent-bg ring-1 ring-white/70 relative"><span class="material-symbols-outlined text-[8px] text-black/75 absolute inset-0 flex items-center justify-center" style="font-variation-settings: 'FILL' 1;">auto_awesome</span></div>
                        <div class="w-4 h-4 rounded-sm bg-amber-300"></div>
                    </div>
                    <span class="text-[9px] font-bold text-white/60 uppercase tracking-widest">67-99%</span>
                    <span class="text-[9px] font-bold text-primary accent-text uppercase tracking-widest">100%</span>
                    <span class="text-[9px] font-bold text-amber-300 uppercase tracking-widest">Descanso</span>
                </div>

                <!-- Divisória elegante -->
                <div class="h-px w-full bg-white/5 mb-5"></div>

                <!-- Métricas Integradas -->
                <div class="space-y-3 relative z-10">
                    <div class="grid grid-cols-3 gap-3">
                        <div class="bg-surface-highest/40 rounded-[22px] p-4 border border-white/5 text-center">
                            <span class="text-[9px] uppercase font-bold text-on-surface-variant/60 tracking-widest mb-1.5 block">Perfeitos</span>
                            <div class="text-2xl font-extrabold tracking-tighter text-emerald-300 font-headline leading-none">${s.perfectDays}</div>
                            <div class="text-[9px] text-on-surface-variant/40 font-bold mt-0.5">dias</div>
                        </div>
                        <div class="bg-surface-highest/40 rounded-[22px] p-3 flex flex-col items-center justify-center border border-white/5 text-center gap-1.5">
                            <span class="text-[9px] uppercase font-bold text-on-surface-variant/60 tracking-widest block">Sono</span>
                            <span class="px-2.5 py-1 rounded-full border text-[9px] font-bold uppercase tracking-wider ${(se[s.avgSleep]||{classes:"border-white/20 bg-white/5 text-on-surface-variant/50"}).classes}">${(se[s.avgSleep]||{label:s.avgSleep||"—"}).label}</span>
                        </div>
                        <div class="bg-surface-highest/40 rounded-[22px] p-3 flex flex-col items-center justify-center border border-white/5 text-center gap-1.5">
                            <span class="text-[9px] uppercase font-bold text-on-surface-variant/60 tracking-widest block">Humor</span>
                            <span class="px-2.5 py-1 rounded-full border text-[9px] font-bold uppercase tracking-wider ${(ne[s.avgMood]||{classes:"border-white/20 bg-white/5 text-on-surface-variant/50"}).classes}">${(ne[s.avgMood]||{label:s.avgMood||"—"}).label}</span>
                        </div>
                    </div>

                    <!-- Financeiro -->
                    <div class="grid grid-cols-2 gap-3">
                        <div class="bg-surface-highest/40 rounded-[22px] p-4 border border-white/5 flex items-center justify-between">
                            <div>
                                <span class="text-[9px] uppercase font-bold text-on-surface-variant/50 tracking-widest block mb-1">Gasto Dia a Dia</span>
                                <div class="text-base font-extrabold tracking-tighter text-red-500 font-headline leading-none">R$ ${s.totalGastoDia.toLocaleString("pt-BR",{minimumFractionDigits:2})}</div>
                            </div>
                            <span class="material-symbols-outlined text-red-500/25 text-2xl">payments</span>
                        </div>
                        <div class="bg-surface-highest/40 rounded-[22px] p-4 border border-white/5 flex items-center justify-between">
                            <div>
                                <span class="text-[9px] uppercase font-bold text-on-surface-variant/50 tracking-widest block mb-1">Gasto Meu Dinheiro</span>
                                <div class="text-base font-extrabold tracking-tighter text-red-400 font-headline leading-none">R$ ${s.totalGastoDinheiro.toLocaleString("pt-BR",{minimumFractionDigits:2})}</div>
                            </div>
                            <span class="material-symbols-outlined text-red-400/25 text-2xl">account_balance_wallet</span>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Diário de Bordo Compacto -->
            <section class="space-y-4">
                <div class="flex justify-between items-center px-1">
                    <h3 class="text-xl font-extrabold text-[var(--text-primary)] font-headline tracking-tighter leading-none">Diário de <span class="text-on-surface-variant">Bordo</span></h3>
                    <span class="text-[10px] text-cyan-300 font-bold uppercase tracking-widest bg-cyan-400/10 px-3 py-1 rounded-full">${["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"][l.getMonth()]}</span>
                </div>
                
                <div class="bg-surface-container-low rounded-[32px] p-2 border border-white/5 flex flex-col">
                    <div class="overflow-x-auto rounded-2xl border border-white/5" style="scrollbar-width:none;">
                        <div class="min-w-[760px] bg-surface-container-low/70 backdrop-blur">
                            <div class="grid items-center gap-3 px-3 py-3 border-b border-white/8 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/70" style="grid-template-columns: 140px 130px 110px 95px 120px 80px;">
                                <span>Data</span>
                                <span>Progresso</span>
                                <span>Humor</span>
                                <span>Acordou</span>
                                <span>Sono</span>
                                <span>Água</span>
                            </div>
                            ${m}
                        </div>
                    </div>
                    <button class="w-full py-4 text-[10px] font-extrabold uppercase tracking-[0.2em] text-on-surface-variant/60 hover:text-primary transition-colors flex items-center justify-center gap-2" onclick="window.openFullHistory()">
                        Ver Tudo <span class="material-symbols-outlined text-sm">expand_more</span>
                    </button>
                </div>
            </section>

            <!-- Kanban Cérebro -->
            <section class="space-y-4 pt-6">
                 <div class="flex justify-between items-end px-2 mb-2">
                    <h3 class="text-xl font-extrabold text-[var(--text-primary)] font-headline tracking-tighter leading-none">Brain <span class="text-on-surface-variant">Kanban</span></h3>
                    <button class="w-10 h-10 rounded-full bg-surface-highest flex items-center justify-center text-on-surface-variant border border-white/5 hover:text-emerald-300 active:scale-90 transition-all" onclick="window.openKanbanForm()">
                        <span class="material-symbols-outlined text-lg font-bold">add</span>
                    </button>
                 </div>
                 <div class="flex items-start gap-4 overflow-x-auto hide-scrollbar -mx-6 px-6 pb-6 pt-2 snap-x" style="scrollbar-width: none;">
                    ${(()=>{const g={estudo:"text-blue-400 bg-blue-400/10 border-blue-400/20",hobbie:"text-purple-400 bg-purple-400/10 border-purple-400/20",crescimento:"text-green-400 bg-green-400/10 border-green-400/20",trabalho:"text-orange-400 bg-orange-400/10 border-orange-400/20",saude:"text-cyan-400 bg-cyan-400/10 border-cyan-400/20",outro:"text-on-surface-variant bg-white/5 border-white/10"},S=L=>{const $=g[L.type]||g.outro;return`
                    <div class="kanban-card flex-none p-4 bg-surface-container rounded-2xl shadow-[0_8px_25px_rgba(0,0,0,0.3)] border border-white/5 cursor-pointer hover:bg-surface-highest hover:border-white/10 transition-all relative overflow-hidden group" draggable="true" data-card-id="${L.id}" onclick="window.openKanbanView('${L.id}')" ondragstart="event.stopPropagation()" >
                                <div class="absolute left-0 top-0 bottom-0 w-1.5 bg-primary/40 accent-bg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <div class="flex items-start justify-between mb-2">
                                    <span class="text-2xl leading-none filter drop-shadow-sm">${j(L.emoji)||"🎯"}</span>
                                    ${L.type?`<span class="text-[8px] font-bold uppercase tracking-widest px-2 py-1 rounded-lg border ${$}">${L.type}</span>`:""}
                                </div>
                                <p class="text-[var(--text-primary)] font-bold text-[14px] leading-snug mb-1">${j(L.title)}</p>
                                ${L.objective?`<p class="text-on-surface-variant/50 text-[11px] leading-snug line-clamp-2">${j(L.objective)}</p>`:""}
                            </div>`},F=(L,$,N,C)=>`
                        <div class="flex-shrink-0 self-start w-[290px] flex flex-col gap-3">
                            <h4 class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant pl-4 flex items-center gap-2">
                                <span class="material-symbols-outlined text-sm opacity-40">${N}</span>
                                ${$} <span class="w-1 h-1 bg-white/20 rounded-full"></span> <span class="text-primary">${C.length}</span>
                            </h4>
                            <div class="kanban-column h-auto bg-surface-container-low/50 backdrop-blur rounded-[32px] p-4 min-h-[350px] border border-white/5 space-y-3 shadow-inner" data-column="${L}">
                                ${C.map(i=>S(i)).join("")}
                                ${C.length===0?'<div class="kanban-empty-state h-full flex items-center justify-center opacity-20 flex-col gap-2 mt-20"><span class="material-symbols-outlined text-4xl">inbox</span><p class="text-[10px] uppercase font-bold tracking-widest">Nada por aqui</p></div>':""}
                            </div>
                        </div>`;return`
                            ${F("ideas","A Fazer","lightbulb",r.ideas||[])}
                            ${F("doing","Em Progresso","pending",r.doing||[])}
                            ${F("done","Concluído","check_circle",r.done||[])}
                        `})()}
                 </div>
            </section>
        </div>

        <!-- Kanban VIEW Modal (click card) -->
        <div id="kanban-view-modal" class="fixed inset-0 z-[600] hidden flex-col justify-end">
            <div class="absolute inset-0 bg-[#000000]/80 backdrop-blur-md transition-opacity opacity-0 duration-500" id="kanban-view-overlay" onclick="window.closeKanbanView()"></div>
            <div class="relative w-full h-[80vh] bg-surface-container-low rounded-t-[40px] flex flex-col shadow-[0_-20px_40px_rgba(0,0,0,0.5)] transform translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]" id="kanban-view-sheet">
                <!-- Handle + Header -->
                <div class="px-8 py-5 border-b border-white/5 flex flex-col gap-4">
                    <div class="w-12 h-[5px] bg-surface-highest rounded-full mx-auto mb-1"></div>
                    <div class="flex justify-between items-start">
                        <div class="flex items-center gap-3">
                            <span class="text-4xl" id="lbl-kv-emoji">🎯</span>
                            <div>
                                <h2 class="text-2xl font-extrabold text-[var(--text-primary)] font-headline tracking-tight leading-tight" id="lbl-kv-title">Título</h2>
                                <span id="lbl-kv-type" class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60"></span>
                            </div>
                        </div>
                        <button class="w-10 h-10 rounded-full bg-surface-highest flex items-center justify-center text-on-surface-variant hover:text-[var(--text-primary)] transition-colors active:scale-95" onclick="window.closeKanbanView()">
                            <span class="material-symbols-outlined font-bold">close</span>
                        </button>
                    </div>
                </div>
                <!-- Content -->
                <div class="flex-1 overflow-y-auto px-6 py-6 pb-28 space-y-4 hide-scrollbar" id="kanban-view-content"></div>
                <!-- Footer -->
                <div class="absolute bottom-0 left-0 w-full px-6 pt-10 pb-6 bg-gradient-to-t from-surface-container-low via-surface-container-low to-transparent" style="padding-bottom: env(safe-area-inset-bottom, 24px);">
                    <button class="w-full h-16 rounded-[24px] bg-primary accent-bg text-black font-extrabold text-lg shadow-[0_10px_30px_rgba(var(--accent-color-rgb),0.3)] hover:scale-[1.02] active:scale-95 transition-transform flex items-center justify-center gap-2" onclick="window.openKanbanEditFromView()">
                        <span class="material-symbols-outlined">edit</span> Editar Card
                    </button>
                </div>
            </div>
        </div>

        <!-- Kanban CRUD Form Modal -->
        <div id="kanban-form-modal" class="fixed inset-0 z-[700] hidden flex-col justify-end">
            <div class="absolute inset-0 bg-[#000000]/80 backdrop-blur-md transition-opacity opacity-0 duration-500" id="kanban-form-overlay" onclick="window.closeKanbanForm()"></div>
            
            <div class="relative w-full h-[90vh] bg-surface-container rounded-t-[40px] flex flex-col shadow-[0_-20px_50px_rgba(0,0,0,0.8)] transform translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)]" id="kanban-form-sheet">
                
                <!-- Header -->
                <div class="px-6 py-4 flex justify-between items-center border-b border-white/5 bg-surface-container/50 backdrop-blur top-0 z-10 sticky rounded-t-[40px]">
                    <h3 class="font-extrabold text-xl text-[var(--text-primary)] font-headline" id="lbl-kanban-form-title">Novo Card</h3>
                    <button class="w-10 h-10 rounded-full bg-surface-highest flex items-center justify-center text-on-surface-variant hover:text-[var(--text-primary)] transition-colors active:scale-95" onclick="window.closeKanbanForm()">
                        <span class="material-symbols-outlined text-xl">close</span>
                    </button>
                </div>

                <!-- Scrollable Form -->
                <div class="flex-1 overflow-y-auto px-6 py-6 pb-36 space-y-6 hide-scrollbar">
                    
                    <!-- Emoji + Título -->
                    <div class="flex gap-4">
                        <div class="bg-surface-highest rounded-[24px] w-20 flex flex-col items-center justify-center border border-white/5 p-2 focus-within:ring-2 focus-within:ring-primary/50 transition-all">
                            <span class="text-[9px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Ícone</span>
                            <input type="text" id="kanban-emoji" placeholder="🎯" maxlength="2" class="w-full bg-transparent text-center text-4xl p-0 border-none focus:ring-0">
                        </div>
                        <div class="flex-1 bg-surface-highest rounded-[24px] px-5 py-4 border border-white/5 focus-within:border-primary/50 transition-colors flex flex-col justify-center">
                            <span class="text-[10px] uppercase font-bold text-on-surface-variant tracking-widest block mb-1">Título</span>
                            <input type="text" id="kanban-title" placeholder="Ex: Aprender Node.js" class="w-full bg-transparent border-none text-[var(--text-primary)] font-bold text-lg p-0 focus:ring-0">
                        </div>
                    </div>

                    <!-- Tipo / Área -->
                    <div class="space-y-2">
                        <span class="text-[10px] uppercase font-bold text-on-surface-variant tracking-widest block px-2">Área</span>
                        <div class="flex gap-2 overflow-x-auto hide-scrollbar pb-1 -mx-2 px-2" style="scrollbar-width:none;">
                            <button class="kanban-type-btn flex-shrink-0 px-4 py-3 rounded-2xl border border-white/10 bg-surface-highest text-on-surface-variant text-sm font-bold transition-all hover:bg-white/5 active:scale-95" data-val="estudo" onclick="window.setKanbanType(this)">📚 Estudo</button>
                            <button class="kanban-type-btn flex-shrink-0 px-4 py-3 rounded-2xl border border-white/10 bg-surface-highest text-on-surface-variant text-sm font-bold transition-all hover:bg-white/5 active:scale-95" data-val="hobbie" onclick="window.setKanbanType(this)">🎮 Hobbie</button>
                            <button class="kanban-type-btn flex-shrink-0 px-4 py-3 rounded-2xl border border-white/10 bg-surface-highest text-on-surface-variant text-sm font-bold transition-all hover:bg-white/5 active:scale-95" data-val="crescimento" onclick="window.setKanbanType(this)">🌱 Crescimento</button>
                            <button class="kanban-type-btn flex-shrink-0 px-4 py-3 rounded-2xl border border-white/10 bg-surface-highest text-on-surface-variant text-sm font-bold transition-all hover:bg-white/5 active:scale-95" data-val="trabalho" onclick="window.setKanbanType(this)">💼 Trabalho</button>
                            <button class="kanban-type-btn flex-shrink-0 px-4 py-3 rounded-2xl border border-white/10 bg-surface-highest text-on-surface-variant text-sm font-bold transition-all hover:bg-white/5 active:scale-95" data-val="saude" onclick="window.setKanbanType(this)">🏋️ Saúde</button>
                            <button class="kanban-type-btn flex-shrink-0 px-4 py-3 rounded-2xl border border-white/10 bg-surface-highest text-on-surface-variant text-sm font-bold transition-all hover:bg-white/5 active:scale-95" data-val="outro" onclick="window.setKanbanType(this)">📌 Outro</button>
                        </div>
                    </div>

                    <!-- Progresso (coluna do kanban) -->
                    <div class="space-y-2">
                        <span class="text-[10px] uppercase font-bold text-on-surface-variant tracking-widest block px-2">Progresso</span>
                        <div class="flex gap-2 pb-1 -mx-2 px-2">
                            <button class="kanban-progress-btn flex-1 py-3 rounded-2xl border border-white/10 bg-surface-highest text-on-surface-variant text-sm font-bold transition-all active:scale-95" data-val="ideas" onclick="window.setKanbanProgress(this)">A Iniciar</button>
                            <button class="kanban-progress-btn flex-1 py-3 rounded-2xl border border-blue-400 bg-blue-400/20 text-blue-400 text-sm font-bold transition-all active:scale-95" data-val="doing" onclick="window.setKanbanProgress(this)">Em Progresso</button>
                            <button class="kanban-progress-btn flex-1 py-3 rounded-2xl border border-white/10 bg-surface-highest text-on-surface-variant text-sm font-bold transition-all active:scale-95" data-val="done" onclick="window.setKanbanProgress(this)">Feito</button>
                        </div>
                    </div>

                    <!-- Datas -->
                    <div class="grid grid-cols-2 gap-4">
                        <div class="bg-surface-highest rounded-[24px] p-4 border border-white/5 space-y-2 focus-within:ring-2 focus-within:ring-primary/50 transition-all">
                            <span class="text-[10px] uppercase font-bold text-on-surface-variant tracking-widest">Início</span>
                            <input type="date" id="kanban-start" class="w-full bg-transparent border-none text-[var(--text-primary)] font-bold text-base p-0 focus:ring-0" style="color-scheme: dark;">
                        </div>
                        <div class="bg-surface-highest rounded-[24px] p-4 border border-white/5 space-y-2 focus-within:ring-2 focus-within:ring-primary/50 transition-all">
                            <span class="text-[10px] uppercase font-bold text-on-surface-variant tracking-widest">Término</span>
                            <input type="date" id="kanban-end" class="w-full bg-transparent border-none text-[var(--text-primary)] font-bold text-base p-0 focus:ring-0" style="color-scheme: dark;">
                        </div>
                    </div>

                    <!-- Objetivo -->
                    <div class="bg-surface-highest rounded-[24px] px-5 py-4 border border-white/5 focus-within:border-primary/50 transition-colors">
                        <span class="text-[10px] uppercase font-bold text-on-surface-variant tracking-widest block mb-1">Objetivo</span>
                        <input type="text" id="kanban-objective" placeholder="O que você quer alcançar?" class="w-full bg-transparent border-none text-[var(--text-primary)] font-bold text-base p-0 focus:ring-0">
                    </div>

                    <!-- Descrição -->
                    <div class="bg-surface-highest rounded-[24px] px-5 py-4 border border-white/5 focus-within:border-primary/50 transition-colors">
                        <span class="text-[10px] uppercase font-bold text-on-surface-variant tracking-widest block mb-2">Descrição</span>
                        <textarea id="kanban-description" placeholder="Detalhe o card: etapas, links, anotações..." class="w-full bg-transparent border-none text-[var(--text-primary)] text-sm p-0 focus:ring-0 resize-none min-h-[120px] leading-relaxed"></textarea>
                    </div>

                </div>

                <!-- Footer -->
                <div class="absolute bottom-0 left-0 w-full px-6 pt-10 pb-6 bg-gradient-to-t from-surface-container via-surface-container to-transparent flex gap-4" style="padding-bottom: env(safe-area-inset-bottom, 24px);">
                    <button class="w-16 h-16 rounded-[24px] bg-red-500/10 text-red-500 font-extrabold flex items-center justify-center border border-red-500/20 active:scale-95 transition-transform hidden" id="btn-kanban-delete" onclick="window.deleteKanbanCard()">
                        <span class="material-symbols-outlined">delete_forever</span>
                    </button>
                    <button class="flex-1 h-16 rounded-[24px] bg-primary accent-bg text-black font-extrabold text-lg shadow-xl active:scale-95 transition-transform cursor-pointer flex items-center justify-center gap-2" onclick="window.saveKanbanForm()">
                        <span class="material-symbols-outlined">save</span> Salvar Card
                    </button>
                </div>
            </div>
        </div>

        <!-- Daily Detail Modal -->
        <div id="day-detail-modal" class="fixed inset-0 z-[500] hidden flex-col justify-end">
            <div class="absolute inset-0 bg-[#000000]/80 backdrop-blur-md transition-opacity opacity-0 duration-500" id="day-detail-overlay" onclick="window.closeDailyDetail()"></div>
            <div class="relative w-full h-[95vh] bg-surface-container-low rounded-t-[40px] flex flex-col shadow-[0_-20px_40px_rgba(0,0,0,0.5)] transform translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]" id="day-detail-sheet">
                <!-- Header — igual ao check-in -->
                <div class="px-8 py-5 border-b border-white/5 flex flex-col gap-4">
                    <div class="w-12 h-[5px] bg-surface-highest rounded-full mx-auto mb-1"></div>
                    <div class="flex justify-between items-center">
                        <div class="flex flex-col">
                            <h2 class="text-3xl font-extrabold text-[var(--text-primary)] font-headline tracking-tight leading-none" id="lbl-day-title">15 ABR</h2>
                            <span id="lbl-day-pct" class="text-[12px] font-bold tracking-widest uppercase text-primary accent-text mt-1">100% Concluído</span>
                        </div>
                        <button class="w-10 h-10 rounded-full bg-surface-highest flex items-center justify-center text-on-surface-variant hover:text-[var(--text-primary)] transition-colors active:scale-95" onclick="window.closeDailyDetail()">
                            <span class="material-symbols-outlined font-bold">close</span>
                        </button>
                    </div>
                </div>
                <!-- Scrollable Content -->
                <div class="flex-1 overflow-y-auto px-6 py-6 pb-12 space-y-10 hide-scrollbar" id="day-detail-content">
                    <!-- Dinamicamente preenchido -->
                </div>
            </div>
        </div>

        <!-- Full History Modal -->
        <div id="full-history-modal" class="fixed inset-0 z-[400] hidden flex-col">
            <div class="relative w-full h-full bg-surface-container-low flex flex-col pt-10 transform scale-95 opacity-0 transition-all duration-300" id="full-history-sheet">
                <div class="px-8 py-4 flex justify-between items-center">
                    <div class="flex items-center gap-4">
                        <button class="w-10 h-10 rounded-full bg-surface-highest flex items-center justify-center text-on-surface-variant" onclick="window.closeFullHistory()">
                            <span class="material-symbols-outlined">arrow_back</span>
                        </button>
                        <h3 class="text-2xl font-extrabold text-[var(--text-primary)] font-headline">Histórico Completo</h3>
                    </div>
                </div>
                <!-- Filter bar -->
                <div class="px-8 py-4 flex gap-3 overflow-x-auto hide-scrollbar">
                    ${b.map(g=>`<button
                            class="history-month-btn flex-shrink-0 px-5 py-2 rounded-2xl border font-bold text-xs transition-colors bg-white/5 text-on-surface-variant border-transparent hover:bg-white/10"
                            data-month-key="${g.key}"
                            onclick="window.filterFullHistoryMonth('${g.key}')">
                            ${g.label} <span class="opacity-70">(${g.count})</span>
                        </button>`).join("")}
                </div>
                <!-- List -->
                <div id="full-history-scroll" class="flex-1 overflow-y-auto px-6 py-2 hide-scrollbar">
                    <div class="overflow-x-auto rounded-2xl border border-white/5" style="scrollbar-width:none;">
                        <div class="min-w-[760px] bg-surface-container-low/70 backdrop-blur">
                            <div class="grid items-center gap-3 px-3 py-3 border-b border-white/8 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/70" style="grid-template-columns: 140px 130px 110px 95px 120px 80px;">
                                <span>Data</span>
                                <span>Progresso</span>
                                <span>Humor</span>
                                <span>Acordou</span>
                                <span>Sono</span>
                                <span>Água</span>
                            </div>
                            <div id="full-history-list">
                                <!-- Preenchido ao abrir, um mês por vez -->
                            </div>
                        </div>
                    </div>
                    <div id="full-history-empty" class="hidden text-center py-10 text-on-surface-variant/40 text-sm font-bold">
                        Nenhum dia encontrado para este mês.
                    </div>
                </div>
            </div>
        </div>

        <!-- Habit Filter Calendar Modal -->
        <div id="habit-filter-modal" class="fixed inset-0 z-[450] hidden flex-col justify-end">
            <div id="habit-filter-overlay" class="absolute inset-0 bg-[#000000]/80 backdrop-blur-md transition-opacity opacity-0 duration-400" onclick="window.closeHabitFilterModal()"></div>
            <div id="habit-filter-sheet" class="relative w-full h-[92vh] bg-surface-container-low rounded-t-[40px] flex flex-col shadow-[0_-20px_40px_rgba(0,0,0,0.55)] transform translate-y-full transition-transform duration-400 ease-[cubic-bezier(0.2,0.8,0.2,1)]">
                <div class="px-8 py-5 border-b border-white/5 flex flex-col gap-4">
                    <div class="w-12 h-[5px] bg-surface-highest rounded-full mx-auto mb-1"></div>
                    <div class="flex items-center justify-between gap-4">
                        <div>
                            <h3 class="text-2xl font-extrabold text-[var(--text-primary)] font-headline tracking-tight leading-none">Filtro de Hábitos</h3>
                            <span id="habit-filter-month-label" class="text-[10px] font-bold tracking-widest uppercase text-on-surface-variant/60 mt-1 block">${c}</span>
                        </div>
                        <button class="w-10 h-10 rounded-full bg-surface-highest flex items-center justify-center text-on-surface-variant hover:text-[var(--text-primary)] transition-colors active:scale-95" onclick="window.closeHabitFilterModal()">
                            <span class="material-symbols-outlined">close</span>
                        </button>
                    </div>
                </div>

                <div class="flex-1 overflow-y-auto px-6 py-6 pb-12 space-y-5 hide-scrollbar">
                    <div class="space-y-3">
                        <span class="text-[10px] font-bold tracking-widest uppercase text-on-surface-variant/70 px-2 block">Escolha o hábito</span>
                        <div class="flex gap-2 overflow-x-auto hide-scrollbar pb-1 -mx-2 px-2" style="scrollbar-width:none;">
                            ${o.map(g=>`<button data-habit="${g.id}" onclick="window.setHabitCalendarFilter('${g.id}')" class="habit-filter-chip flex-shrink-0 px-4 py-2.5 rounded-2xl border border-white/10 bg-surface-highest text-on-surface-variant text-xs font-bold transition-all hover:bg-white/5">${j(g.name)}</button>`).join("")}
                        </div>
                    </div>

                    <div class="bg-surface-highest/40 rounded-3xl p-4 border border-white/5">
                        <span class="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant/50 block">Hábito selecionado</span>
                        <div class="flex items-center justify-between gap-4 mt-2">
                            <span id="habit-filter-selected-title" class="text-lg font-extrabold text-[var(--text-primary)]">Academia</span>
                            <span id="habit-filter-summary" class="text-[11px] font-bold text-primary accent-text text-right">0 de 0 dias</span>
                        </div>
                    </div>

                    <div class="bg-surface-container rounded-3xl p-4 border border-white/5">
                        <div class="grid grid-cols-7 text-[10px] font-bold text-on-surface-variant/30 text-center uppercase tracking-widest mb-2">
                            <div>D</div><div>S</div><div>T</div><div>Q</div><div>Q</div><div>S</div><div>S</div>
                        </div>
                        <div id="habit-filter-grid" class="grid grid-cols-7 gap-[5px]"></div>
                    </div>
                    <p class="text-[11px] text-on-surface-variant/60 text-center">
                        Dica: toque em um dia destacado para abrir o Diário de Bordo desse dia.
                    </p>
                </div>
            </div>
        </div>
    `}const it={perfeito:5,muito_bom:4,bom:3,mais_ou_menos:2,ruim:1},lt={feliz:5,produtivo:4,normal:3,cansado:2,ansioso:2,triste:1,nervoso:1};function je(e,t){const a=e.map(s=>t[s]).filter(Boolean);if(!a.length)return"—";const n=Math.round(a.reduce((s,r)=>s+r,0)/a.length);return Object.keys(t).find(s=>t[s]===n)}const ct=e=>je(e.map(t=>t.sleep),it),dt=e=>je(e.map(t=>t.mood),lt);let U=new Date().getFullYear(),K=new Date().getMonth(),re=null,he=!1;window.prevCalMonth=()=>{K--,K<0&&(K=11,U--),W()};window.nextCalMonth=()=>{const e=new Date;(U<e.getFullYear()||U===e.getFullYear()&&K<e.getMonth())&&(K++,K>11&&(K=0,U++),W())};const pt=[{id:"wakeup_early",name:"Acordar cedo"},{id:"gym",name:"Academia"},{id:"breakfast",name:"Café da manhã"},{id:"lunch",name:"Almoço"},{id:"study_dio",name:"Estudos DIO"},{id:"reading",name:"Leitura"},{id:"dinner",name:"Janta"},{id:"fill_notion",name:"Preencher Notion"}],Ae=()=>window.APP_HABITS||pt,Te=()=>Ae().filter(e=>!e.deletedAt),Me=e=>Ae().filter(t=>(!t.createdAt||t.createdAt<=e)&&(!t.deletedAt||e<t.deletedAt)),ue=["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"],ut=["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"];function xe(e,t){if(!e)return 0;if(e.rest_day)return 100;const a=Me(t);if(!a.length)return 0;let n=0;const s=e.habits||{};for(const r of a)s[r.id]&&n++;return Math.round(n/a.length*100)}function ye(e,t){const[,a,n]=e.split("-").map(Number);return{date:`${String(n).padStart(2,"0")} ${ut[(a||1)-1]}`,rawDate:e,pct:xe(t,e),mood:(t==null?void 0:t.mood)||null,sleep:(t==null?void 0:t.sleep)||null,water:(t==null?void 0:t.water)||0,wake_time:(t==null?void 0:t.wake_time)||"",telas:(t==null?void 0:t.screen_time)||0,income_dia:(t==null?void 0:t.income_dia)||0,expense_dia:(t==null?void 0:t.expense_dia)||0,income_din:(t==null?void 0:t.income_din)||0,expense_din:(t==null?void 0:t.expense_din)||0,restDay:!!(t!=null&&t.rest_day),habits:Me(e).map(s=>{var r;return{id:s.id,name:s.name,done:!!((r=t==null?void 0:t.habits)!=null&&r[s.id])}})}}function W(){var t;const e=document.getElementById("planner-root");try{let a=h.getKanbanData();window._kanbanAllCards=[...(a.ideas||[]).map(u=>({...u,progress:"ideas"})),...(a.doing||[]).map(u=>({...u,progress:"doing"})),...(a.done||[]).map(u=>({...u,progress:"done"}))];const n=new Date,s=U,r=K,o=`${s}-${String(r+1).padStart(2,"0")}`,c=new Date(s,r+1,0).getDate(),b=s===n.getFullYear()&&r===n.getMonth(),x=b?n.getDate():c,l=new Date(s,r,1).getDay(),p=h.getMonthlyLogs(o),d=h.getAllDailyLogs(),f=[];for(let u=1;u<=c;u++){const k=`${o}-${String(u).padStart(2,"0")}`,D=p[k],A=xe(D,k),T=!!D,y=!!(D&&D.rest_day);let _=0;y?_=4:A>0&&A<=33?_=1:A>33&&A<=66?_=2:A>66&&(_=3),f.push({day:u,level:_,pct:A,isFuture:u>x,isRestDay:y,rawDate:k,hasLog:T})}const E=[];for(let u=1;u<=c;u++){const k=`${o}-${String(u).padStart(2,"0")}`,D=p[k];E.push({day:u,rawDate:k,hasLog:!!D,habits:D&&D.habits?D.habits:{}})}const B=[],m={};for(const u of Object.keys(d)){const k=u.slice(0,7);m[k]=(m[k]||0)+1}Object.keys(m).sort((u,k)=>k.localeCompare(u)).forEach(u=>{const[k,D]=u.split("-").map(Number);B.push({key:u,label:`${ue[(D||1)-1]} ${k}`,count:m[u]})}),window._plannerFullHistoryCurrentMonthKey=o;const g=[],S=n.getMonth(),L=`${n.getFullYear()}-${String(S+1).padStart(2,"0")}`,$=b?p:h.getMonthlyLogs(L);for(let u=n.getDate();u>=1;u--){const k=`${L}-${String(u).padStart(2,"0")}`;g.push(ye(k,$[k]))}window._plannerHabitFilter={days:E,monthLabel:`${ue[r]} ${s}`,firstDayOffset:l,todayDate:x},window._plannerHabitFilterCurrentHabit||(window._plannerHabitFilterCurrentHabit="gym");const N=Object.values(p),C=Object.entries(p).filter(([u,k])=>xe(k,u)===100&&!k.rest_day).length,i=N.reduce((u,k)=>(u.totalGastoDia+=Number(k.expense_dia||0),u.totalGastoDinheiro+=Number(k.expense_din||0),u),{totalGastoDia:0,totalGastoDinheiro:0}),w={perfectDays:C,avgSleep:ct(N),avgMood:dt(N),totalGastoDia:i.totalGastoDia,totalGastoDinheiro:i.totalGastoDinheiro},v=((t=document.getElementById("full-history-scroll"))==null?void 0:t.scrollTop)||0;oe=!1,e.innerHTML=ot({calendarData:f,calendarYear:s,calendarMonth:r,isCurrentMonth:b,historyDays:g,metrics:w,kanbanData:a,habitCatalog:Te(),habitFilterMonthLabel:`${ue[r]} ${s}`,fullHistoryMonths:B}),ht(),bt(v)}catch(a){console.error("Planner error:",a),e.innerHTML=`<div style="color:red; padding:20px; word-break:break-all;"><h3>Erro no Planner:</h3><pre>${a.message}
${a.stack}</pre></div>`}}function bt(e){re&&(window.openFullHistory(re),document.getElementById("full-history-scroll").scrollTop=e),he&&window.openHabitFilterModal()}function Fe(){var p;const e=window._plannerHabitFilter;if(!e)return;const t=Te(),a=window._plannerHabitFilterCurrentHabit||((p=t[0])==null?void 0:p.id)||"gym",n=t.find(d=>d.id===a)||t[0],s=document.getElementById("habit-filter-grid"),r=document.getElementById("habit-filter-summary"),o=document.getElementById("habit-filter-selected-title");if(!s||!r||!o)return;document.querySelectorAll(".habit-filter-chip").forEach(d=>{const f=d.dataset.habit===n.id;d.classList.toggle("border-primary",f),d.classList.toggle("bg-primary/20",f),d.classList.toggle("text-primary",f),d.classList.toggle("border-white/10",!f),d.classList.toggle("bg-surface-highest",!f),d.classList.toggle("text-on-surface-variant",!f)});const c=e.days.filter(d=>{var f;return d.hasLog&&!!((f=d.habits)!=null&&f[n.id])}).length,b=e.days.filter(d=>d.hasLog).length;o.textContent=n.name,r.textContent=`${c} de ${b} dias com registro concluíram este hábito.`;const x=Array.from({length:e.firstDayOffset},()=>'<div class="aspect-square w-full"></div>').join(""),l=e.days.map(d=>{var L;const f=d.hasLog&&!!((L=d.habits)!=null&&L[n.id]),E=d.day===e.todayDate,B=d.hasLog?`onclick="window.openDailyDetail('${d.rawDate}')"`:"",m=f?"bg-primary/90 border border-primary/60 text-white shadow-[0_0_10px_var(--accent-color)]":d.hasLog?"bg-surface-highest border border-white/10 text-on-surface-variant":"bg-white/[0.04] border border-transparent text-white/20",g=E?"ring-2 ring-primary/70":"",S=d.hasLog?"cursor-pointer hover:scale-105 hover:brightness-110":"cursor-default",F=f?`<span class="absolute top-1 right-1 material-symbols-outlined text-[10px] text-black/70" style="font-variation-settings: 'FILL' 1;">check_circle</span>`:"";return`<div ${B} class="aspect-square w-full rounded-xl relative flex items-center justify-center text-[10px] font-extrabold transition-all ${m} ${g} ${S}">${d.day}${F}</div>`}).join("");s.innerHTML=x+l}window.openHabitFilterModal=()=>{var s;const e=document.getElementById("habit-filter-modal"),t=document.getElementById("habit-filter-overlay"),a=document.getElementById("habit-filter-sheet");if(!e||!t||!a)return;he=!0;const n=document.getElementById("habit-filter-month-label");n&&((s=window._plannerHabitFilter)!=null&&s.monthLabel)&&(n.textContent=window._plannerHabitFilter.monthLabel),e.classList.remove("hidden"),e.classList.add("flex"),requestAnimationFrame(()=>{t.classList.remove("opacity-0"),a.classList.remove("translate-y-full")}),Fe()};window.setHabitCalendarFilter=e=>{window._plannerHabitFilterCurrentHabit=e,Fe()};window.closeHabitFilterModal=()=>{he=!1;const e=document.getElementById("habit-filter-modal"),t=document.getElementById("habit-filter-overlay"),a=document.getElementById("habit-filter-sheet");!e||!t||!a||(t.classList.add("opacity-0"),a.classList.add("translate-y-full"),setTimeout(()=>{e.classList.add("hidden"),e.classList.remove("flex")},400))};let Y=null,oe=!1,Ce=null,ie=!1;const fe={wake_time:"input-planner-wake-time",income_dia:"input-planner-dia-income",expense_dia:"input-planner-dia-expense",income_din:"input-planner-din-income",expense_din:"input-planner-din-expense"};function we(e){if((Y==null?void 0:Y.rawDate)!==e){const t=h.getDailyLog(e);Y={...ye(e,t),isNew:!t}}return Y}function xt(e){for(const[t,a]of Object.entries(fe)){const n=document.getElementById(a);n&&(e[t]=n.value)}}function ft(e){const t=e.habits.filter(a=>a.done).length;e.pct=e.restDay?100:e.habits.length?Math.round(t/e.habits.length*100):0}function ce(e,t){const a=we(e);t(a),ft(a),ie=!0,window.openDailyDetail(e,!0)}window.openDailyDetail=(e,t=!1)=>{const a=oe;a||(clearTimeout(Ce),Y=null,oe=!0);const n=we(e);a&&xt(n),n.isNew&&(t=!0);const s=n.date||e,r=n.rawDate||e,o=document.getElementById("day-detail-modal"),c=document.getElementById("day-detail-overlay"),b=document.getElementById("day-detail-sheet"),x=document.getElementById("day-detail-content");document.getElementById("lbl-day-title").innerText=s,document.getElementById("lbl-day-pct").innerText=n.restDay?"Dia de Descanso":`${n.pct}% Concluído`;const l={nervoso:"Nervoso",feliz:"Feliz",produtivo:"Produtivo",normal:"Normal",ansioso:"Ansioso",cansado:"Cansado",triste:"Triste"},p={nervoso:"border-red-500 bg-red-500/20 text-red-500",feliz:"border-green-400 bg-green-400/20 text-green-400 shadow-[0_0_15px_rgba(74,222,128,0.3)]",produtivo:"border-cyan-400 bg-cyan-400/20 text-cyan-400",normal:"border-white/50 bg-white/10 text-white",ansioso:"border-orange-400 bg-orange-400/20 text-orange-400",cansado:"border-purple-400 bg-purple-400/20 text-purple-400",triste:"border-blue-400 bg-blue-400/20 text-blue-400"},d={perfeito:"Perfeito",muito_bom:"Muito bom",bom:"Bom",mais_ou_menos:"Mais ou menos",ruim:"Ruim"},f={perfeito:"border-purple-400 bg-purple-400/20 text-purple-400 shadow-[0_0_15px_rgba(192,132,252,0.3)]",muito_bom:"border-blue-400 bg-blue-400/20 text-blue-400",bom:"border-cyan-400 bg-cyan-400/20 text-cyan-400",mais_ou_menos:"border-orange-400 bg-orange-400/20 text-orange-400",ruim:"border-red-500 bg-red-500/20 text-red-500"},E=Math.round(n.water),B=[1,2,3,4,5].map(m=>t?`<button onclick="window.setWaterForDate('${r}', ${m})" class="text-4xl transition-all duration-300 ${m<=E?"drop-shadow-[0_0_15px_rgba(34,211,238,0.6)] filter-none":"grayscale opacity-30"} hover:scale-110 active:scale-90">💧</button>`:`<span class="text-4xl transition-all duration-300 ${m<=E?"drop-shadow-[0_0_15px_rgba(34,211,238,0.6)]":"grayscale opacity-30"}">💧</span>`).join("");x.innerHTML=`
        <section class="space-y-4">
            <h3 class="text-[11px] font-bold tracking-widest uppercase ${t?"text-primary accent-text":"text-on-surface-variant/70"} pl-2">Dia</h3>
            <div class="bg-surface-container-highest rounded-3xl p-4 border border-white/5 flex items-center justify-between gap-3">
                <div>
                    <p class="font-bold text-[var(--text-primary)]">Dia de Descanso</p>
                    <p class="text-xs text-on-surface-variant">Não exige marcação das 8 rotinas.</p>
                </div>
                ${t?`<button onclick="window.setRestDayForDate('${r}', ${!n.restDay})" class="px-4 py-2 rounded-xl border font-bold text-xs uppercase tracking-widest transition-all ${n.restDay?"bg-amber-400/20 border-amber-300/40 text-amber-200":"bg-surface-highest border-white/10 text-on-surface-variant"}">${n.restDay?"Ativo":"Inativo"}</button>`:`<span class="px-3 py-2 rounded-xl border font-extrabold text-[10px] uppercase tracking-widest ${n.restDay?"bg-amber-400/20 border-amber-300/40 text-amber-200":"bg-surface-highest border-white/10 text-on-surface-variant"}">${n.restDay?"Descanso":"Normal"}</span>`}
            </div>
        </section>

        <section class="space-y-4">
            <h3 class="text-[11px] font-bold tracking-widest uppercase ${t?"text-primary accent-text":"text-on-surface-variant/70"} pl-2 flex items-center gap-2">
                Como você se sentiu? ${t?'<span class="material-symbols-outlined text-[14px]">edit</span>':""}
            </h3>
            <div class="bg-surface-container-highest rounded-3xl p-5 border border-white/5 space-y-6">

                <!-- Humor -->
                <div class="space-y-3">
                    <span class="text-sm font-bold text-[var(--text-primary)] block">Humor Geral</span>
                    <div class="flex gap-2 overflow-x-auto hide-scrollbar pb-1 -mx-2 px-2" style="scrollbar-width:none;">
                        ${Object.keys(l).map(m=>{const g=m===n.mood;return t?`<button onclick="window.setQualitativeForDate('${r}', 'mood', '${m}')" class="flex-shrink-0 px-5 py-2.5 rounded-2xl border text-sm font-bold transition-all ${g?p[m]+" opacity-100":"border-transparent bg-surface-highest text-on-surface-variant opacity-30 hover:opacity-100"}">${l[m]}</button>`:`<span class="flex-shrink-0 px-5 py-2.5 rounded-2xl border text-sm font-bold transition-all ${g?p[m]:"border-transparent bg-surface-highest text-on-surface-variant opacity-30"}">${l[m]}</span>`}).join("")}
                    </div>
                </div>

                <div class="h-px w-full bg-white/5"></div>

                <!-- Sono -->
                <div class="space-y-3">
                    <span class="text-sm font-bold text-[var(--text-primary)] block">Qualidade do Sono</span>
                    <div class="flex gap-2 overflow-x-auto hide-scrollbar pb-1 -mx-2 px-2" style="scrollbar-width:none;">
                        ${Object.keys(d).map(m=>{const g=m===n.sleep;return t?`<button onclick="window.setQualitativeForDate('${r}', 'sleep', '${m}')" class="flex-shrink-0 px-5 py-2.5 rounded-2xl border text-sm font-bold transition-all ${g?f[m]+" opacity-100":"border-transparent bg-surface-highest text-on-surface-variant opacity-30 hover:opacity-100"}">${d[m]}</button>`:`<span class="flex-shrink-0 px-5 py-2.5 rounded-2xl border text-sm font-bold transition-all ${g?f[m]:"border-transparent bg-surface-highest text-on-surface-variant opacity-30"}">${d[m]}</span>`}).join("")}
                    </div>
                </div>
            </div>
        </section>

        <!-- Corpo e Tempo -->
        <section class="space-y-4">
            <h3 class="text-[11px] font-bold tracking-widest uppercase ${t?"text-primary accent-text":"text-on-surface-variant/70"} pl-2 flex items-center gap-2">
                Seu corpo e tempo ${t?'<span class="material-symbols-outlined text-[14px]">edit</span>':""}
            </h3>
            <div class="grid grid-cols-2 gap-4">
                <div class="col-span-2 bg-surface-container rounded-3xl p-4 border border-white/5 space-y-2 ${t?"focus-within:ring-2 focus-within:ring-primary/50":""}">
                    <span class="text-xs font-bold text-on-surface-variant px-1">Hora que acordou</span>
                    ${t?`<input id="input-planner-wake-time" type="time" value="${n.wake_time||""}" placeholder="00:00" class="w-full bg-transparent border-none text-2xl font-extrabold text-[var(--text-primary)] p-0 pl-1 focus:outline-none focus:ring-0 text-left font-headline" style="color-scheme: dark;">`:`<span class="text-2xl font-extrabold text-[var(--text-primary)] pl-1 font-headline">${n.wake_time||"--:--"}</span>`}
                </div>

                <div class="col-span-2 bg-surface-container rounded-3xl p-5 border border-white/5 flex flex-col items-center gap-4">
                    <span class="text-xs font-bold text-on-surface-variant uppercase tracking-widest text-center">Água Consumida (1 Gota = 1 Litro)</span>
                    <div class="flex items-center gap-3">
                        ${B}
                    </div>
                    <span class="text-[10px] font-bold text-cyan-400 tracking-widest">${n.water}L no total</span>
                </div>
                
                <!-- Fluxo Financeiro Diário -->
                <div class="col-span-2 space-y-4 pt-2">
                    <h3 class="text-[11px] font-bold tracking-widest uppercase ${t?"text-primary accent-text":"text-on-surface-variant/70"} flex items-center gap-2">
                        Fluxo do Caixa ${t?'<span class="material-symbols-outlined text-[14px]">edit</span>':""}
                    </h3>
                    
                    <!-- Carteira Dia a Dia -->
                    <div class="space-y-3">
                        <span class="text-sm font-bold text-[var(--text-primary)] px-2">Carteira "Dia a Dia"</span>
                        <div class="grid grid-cols-2 gap-4">
                            <div class="bg-surface-container rounded-3xl p-4 border border-white/5 space-y-2 relative overflow-hidden group ${t?"focus-within:ring-2 focus-within:ring-red-400":""}">
                                <span class="text-xs font-bold text-on-surface-variant">Gasto do Dia</span>
                                <div class="flex items-center">
                                    <span class="text-red-400 font-bold mr-1">R$</span>
                                    ${t?`<input id="input-planner-dia-expense" value="${n.expense_dia||""}" type="number" step="0.01" placeholder="0.00" class="w-full bg-transparent border-none text-xl font-extrabold text-[var(--text-primary)] p-0 focus:outline-none focus:ring-0 appearance-none font-headline">`:`<span class="text-xl font-extrabold text-[var(--text-primary)] font-headline">${Number(n.expense_dia||0).toLocaleString("pt-BR",{minimumFractionDigits:2})}</span>`}
                                </div>
                            </div>
                            <div class="bg-surface-container rounded-3xl p-4 border border-white/5 space-y-2 relative overflow-hidden group ${t?"focus-within:ring-2 focus-within:ring-primary/50":""}">
                                <span class="text-xs font-bold text-on-surface-variant">Ganho do Dia</span>
                                <div class="flex items-center">
                                    <span class="text-primary accent-text font-bold mr-1">R$</span>
                                    ${t?`<input id="input-planner-dia-income" value="${n.income_dia||""}" type="number" step="0.01" placeholder="0.00" class="w-full bg-transparent border-none text-xl font-extrabold text-[var(--text-primary)] p-0 focus:outline-none focus:ring-0 appearance-none font-headline">`:`<span class="text-xl font-extrabold text-[var(--text-primary)] font-headline">${Number(n.income_dia||0).toLocaleString("pt-BR",{minimumFractionDigits:2})}</span>`}
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Carteira Meu Dinheiro -->
                    <div class="space-y-3 pt-2">
                        <span class="text-sm font-bold text-[var(--text-primary)] px-2">Carteira "Meu Dinheiro"</span>
                        <div class="grid grid-cols-2 gap-4">
                            <div class="bg-surface-container rounded-3xl p-4 border border-white/5 space-y-2 relative overflow-hidden group ${t?"focus-within:ring-2 focus-within:ring-red-400":""}">
                                <span class="text-xs font-bold text-on-surface-variant">Gasto do Dia</span>
                                <div class="flex items-center">
                                    <span class="text-red-400 font-bold mr-1">R$</span>
                                    ${t?`<input id="input-planner-din-expense" value="${n.expense_din||""}" type="number" step="0.01" placeholder="0.00" class="w-full bg-transparent border-none text-xl font-extrabold text-[var(--text-primary)] p-0 focus:outline-none focus:ring-0 appearance-none font-headline">`:`<span class="text-xl font-extrabold text-[var(--text-primary)] font-headline">${Number(n.expense_din||0).toLocaleString("pt-BR",{minimumFractionDigits:2})}</span>`}
                                </div>
                            </div>
                            <div class="bg-surface-container rounded-3xl p-4 border border-white/5 space-y-2 relative overflow-hidden group ${t?"focus-within:ring-2 focus-within:ring-primary/50":""}">
                                <span class="text-xs font-bold text-on-surface-variant">Ganho do Dia</span>
                                <div class="flex items-center">
                                    <span class="text-primary accent-text font-bold mr-1">R$</span>
                                    ${t?`<input id="input-planner-din-income" value="${n.income_din||""}" type="number" step="0.01" placeholder="0.00" class="w-full bg-transparent border-none text-xl font-extrabold text-[var(--text-primary)] p-0 focus:outline-none focus:ring-0 appearance-none font-headline">`:`<span class="text-xl font-extrabold text-[var(--text-primary)] font-headline">${Number(n.income_din||0).toLocaleString("pt-BR",{minimumFractionDigits:2})}</span>`}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>

        <!-- As 8 Rotinas -->
        <section class="space-y-4">
            <div class="flex justify-between items-center pl-2 pr-1">
                <h3 class="text-[11px] font-bold tracking-widest uppercase ${t?"text-primary accent-text":"text-on-surface-variant/70"} flex items-center gap-2">
                    As ${n.habits.length} Rotinas ${t?'<span class="material-symbols-outlined text-[14px]">edit</span>':""}
                </h3>
                <span class="text-[10px] font-bold ${n.restDay?"text-amber-300":"text-primary accent-text"}">${n.restDay?"Descanso":`${n.habits.filter(m=>m.done).length}/${n.habits.length}`}</span>
            </div>
            <div class="bg-surface-container rounded-[32px] p-2 space-y-1 border border-white/5">
                ${n.restDay?`
                    <div class="p-4 rounded-2xl bg-amber-400/10 border border-amber-300/20 text-amber-200 text-sm font-bold text-center">
                        Dia de descanso ativo. Rotinas não são obrigatórias hoje.
                    </div>
                `:""}
                ${n.habits.map(m=>t?`
                        <div class="flex items-center justify-between p-3 rounded-2xl ${m.done?"bg-surface-highest/50":""} transition-colors cursor-pointer group active:scale-[0.98] ${n.restDay?"opacity-40 pointer-events-none":""}" onclick="window.toggleHabitForDate('${r}', '${m.id}', ${!m.done})">
                            <div class="flex items-center gap-4">
                                <div class="w-10 h-10 rounded-xl bg-surface-highest flex items-center justify-center">
                                    <span class="material-symbols-outlined text-lg ${m.done?"text-primary accent-text":"text-on-surface-variant group-hover:text-white"}" style="font-variation-settings: 'FILL' ${m.done?1:0};">task_alt</span>
                                </div>
                                <span class="text-base font-bold transition-all ${m.done?"line-through opacity-50 text-on-surface-variant":"text-[var(--text-primary)]"}">${j(m.name)}</span>
                            </div>
                            <div class="w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${m.done?"bg-primary accent-bg border-primary accent-border":"border-on-surface-variant/30 group-hover:border-white/40"}">
                                ${m.done?'<span class="material-symbols-outlined text-black font-bold mix-blend-color-burn" style="font-size:16px;">check</span>':""}
                            </div>
                        </div>`:`
                        <div class="flex items-center justify-between p-3 rounded-2xl ${m.done?"bg-surface-highest/50":"opacity-60"} transition-colors">
                            <div class="flex items-center gap-4">
                                <div class="w-10 h-10 rounded-xl bg-surface-highest flex items-center justify-center">
                                    <span class="material-symbols-outlined text-lg ${m.done?"text-primary accent-text":"text-on-surface-variant"}" style="font-variation-settings: 'FILL' ${m.done?1:0};">task_alt</span>
                                </div>
                                <span class="text-base font-bold transition-all ${m.done?"line-through text-on-surface-variant":"text-on-surface-variant"}">${j(m.name)}</span>
                            </div>
                            ${m.done?'<div class="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center"><span class="material-symbols-outlined text-primary accent-text font-bold" style="font-size:16px;">check</span></div>':""}
                        </div>`).join("")}
            </div>
        </section>

        <!-- Footer Buttons -->
        ${t?`
        <button onclick="window.saveAndCloseDailyDetail('${r}');" class="w-full h-16 rounded-[24px] bg-primary accent-bg text-black font-extrabold text-lg shadow-xl active:scale-95 transition-transform mt-6">
            Salvar e Concluir
        </button>
        `:`
        <button onclick="window.openDailyDetail('${r}', true);" class="w-full h-16 rounded-[24px] bg-surface-highest border border-white/10 text-[var(--text-primary)] font-bold text-lg active:scale-95 transition-transform mt-6 flex items-center justify-center gap-2">
            <span class="material-symbols-outlined">edit</span> Editar Dia
        </button>
        `}
    `,a||(document.getElementById("day-detail-content").scrollTop=0,o.classList.remove("hidden"),o.classList.add("flex"),requestAnimationFrame(()=>{c.classList.remove("opacity-0"),b.classList.remove("translate-y-full")}))};window.toggleHabitForDate=(e,t,a)=>{var n;if(we(e).restDay){(n=window.showToast)==null||n.call(window,"Dia de descanso ativo. Desative para editar hábitos.","info");return}h.updateHabit(t,a,e),ce(e,s=>{const r=s.habits.find(o=>o.id===t);r&&(r.done=a)})};window.setQualitativeForDate=(e,t,a)=>{h.updateDailyMetrics(t,a,e),ce(e,n=>{n[t]=a})};window.setWaterForDate=(e,t)=>{h.updateDailyMetrics("water",t,e),ce(e,a=>{a.water=t})};window.setRestDayForDate=(e,t)=>{h.updateDailyMetrics("rest_day",t,e),ce(e,a=>{a.restDay=t})};window.saveAndCloseDailyDetail=e=>{var a;const t=n=>{var s;return parseFloat((s=document.getElementById(fe[n]))==null?void 0:s.value)||0};h.updateDay(e,{wake_time:((a=document.getElementById(fe.wake_time))==null?void 0:a.value)||"",income_dia:t("income_dia"),expense_dia:t("expense_dia"),income_din:t("income_din"),expense_din:t("expense_din")}),ie=!0,window.closeDailyDetail()};window.closeDailyDetail=()=>{const e=document.getElementById("day-detail-modal"),t=document.getElementById("day-detail-overlay"),a=document.getElementById("day-detail-sheet");t.classList.add("opacity-0"),a.classList.add("translate-y-full"),oe=!1,Ce=setTimeout(()=>{e.classList.add("hidden"),e.classList.remove("flex"),ie&&W(),ie=!1},500)};window.filterFullHistoryMonth=e=>{document.querySelectorAll(".history-month-btn").forEach(a=>{const n=a.dataset.monthKey===e;a.classList.toggle("bg-primary/20",n),a.classList.toggle("text-primary",n),a.classList.toggle("border-primary/30",n),a.classList.toggle("bg-white/5",!n),a.classList.toggle("text-on-surface-variant",!n)});const t=Object.entries(h.getMonthlyLogs(e)).sort((a,n)=>n[0].localeCompare(a[0])).map(([a,n])=>ye(a,n));re=e,document.getElementById("full-history-list").innerHTML=t.map(Se).join(""),document.getElementById("full-history-empty").classList.toggle("hidden",t.length>0)};window.openFullHistory=(e=window._plannerFullHistoryCurrentMonthKey)=>{const t=document.getElementById("full-history-modal"),a=document.getElementById("full-history-sheet");t.classList.remove("hidden"),t.classList.add("flex"),requestAnimationFrame(()=>{a.classList.remove("scale-95","opacity-0")}),window.filterFullHistoryMonth(e)};window.closeFullHistory=()=>{re=null;const e=document.getElementById("full-history-modal");document.getElementById("full-history-sheet").classList.add("scale-95","opacity-0"),setTimeout(()=>{e.classList.add("hidden"),e.classList.remove("flex")},300)};const mt={estudo:"📚 Estudo",hobbie:"🎮 Hobbie",crescimento:"🌱 Crescimento",trabalho:"💼 Trabalho",saude:"🏋️ Saúde",outro:"📌 Outro"},gt={ideas:"A Iniciar",doing:"Em Progresso",done:"Feito ✅"},vt={ideas:"text-on-surface-variant/60",doing:"text-blue-400",done:"text-green-400"};let ee=null,Q=null;window.openKanbanView=e=>{var b,x;const t=document.querySelector(`.kanban-card[data-card-id="${e}"]`),a=(window._kanbanAllCards||[]).find(l=>l.id===e)||{id:e,emoji:((b=t==null?void 0:t.querySelector("span.text-2xl"))==null?void 0:b.innerText)||"🎯",title:((x=t==null?void 0:t.querySelector("p"))==null?void 0:x.innerText)||"",type:"",objective:"",description:"",start:"",end:""};Q=a,document.getElementById("lbl-kv-emoji").innerText=a.emoji||"🎯",document.getElementById("lbl-kv-title").innerText=a.title||"",document.getElementById("lbl-kv-type").innerText=mt[a.type]||"";const n=[];a.objective&&n.push(`
        <div class="bg-surface-container-highest rounded-3xl px-5 py-4 border border-white/5 space-y-1">
            <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest block">Objetivo</span>
            <p class="font-bold text-[var(--text-primary)] text-base leading-snug">${j(a.objective)}</p>
        </div>`),(a.start||a.end)&&n.push(`
        <div class="grid grid-cols-2 gap-3">
            <div class="bg-surface-container-highest rounded-3xl px-5 py-4 border border-white/5">
                <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest block mb-1">Início</span>
                <p class="font-bold text-[var(--text-primary)]">${a.start||"—"}</p>
            </div>
            <div class="bg-surface-container-highest rounded-3xl px-5 py-4 border border-white/5">
                <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest block mb-1">Término</span>
                <p class="font-bold text-[var(--text-primary)]">${a.end||"—"}</p>
            </div>
        </div>`);const s=vt[a.progress]||"text-on-surface-variant/60";n.push(`
        <div class="bg-surface-container-highest rounded-3xl px-5 py-4 border border-white/5 flex items-center justify-between">
            <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest">Progresso</span>
            <span class="font-bold text-sm ${s}">${gt[a.progress]||"A Iniciar"}</span>
        </div>`),a.description&&n.push(`
        <div class="bg-surface-container-highest rounded-3xl px-5 py-4 border border-white/5 space-y-2">
            <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest block">Descrição</span>
            <p class="text-[var(--text-primary)] text-sm leading-relaxed">${j(a.description)}</p>
        </div>`),document.getElementById("kanban-view-content").innerHTML=n.join("")||'<p class="text-center text-on-surface-variant/30 text-sm py-8">Sem detalhes adicionados.</p>';const r=document.getElementById("kanban-view-modal"),o=document.getElementById("kanban-view-overlay"),c=document.getElementById("kanban-view-sheet");r.classList.remove("hidden"),r.classList.add("flex"),requestAnimationFrame(()=>{o.classList.remove("opacity-0"),c.classList.remove("translate-y-full")})};window.closeKanbanView=()=>{const e=document.getElementById("kanban-view-modal"),t=document.getElementById("kanban-view-overlay"),a=document.getElementById("kanban-view-sheet");t.classList.add("opacity-0"),a.classList.add("translate-y-full"),setTimeout(()=>{e.classList.add("hidden"),e.classList.remove("flex")},500)};window.openKanbanEditFromView=()=>{window.closeKanbanView(),setTimeout(()=>{window.openKanbanForm(Q==null?void 0:Q.id,Q)},200)};window.openKanbanForm=(e,t)=>{const a=document.getElementById("kanban-form-modal"),n=document.getElementById("kanban-form-overlay"),s=document.getElementById("kanban-form-sheet");if(document.querySelectorAll(".kanban-type-btn").forEach(r=>{r.classList.remove("border-primary","bg-primary/20","text-primary"),r.classList.add("border-white/10","bg-surface-highest","text-on-surface-variant")}),document.querySelectorAll(".kanban-progress-btn").forEach(r=>{r.classList.remove("border-blue-400","bg-blue-400/20","text-blue-400"),r.classList.add("border-white/10","bg-surface-highest","text-on-surface-variant")}),e&&t){if(ee=e,document.getElementById("lbl-kanban-form-title").innerText="Editar Card",document.getElementById("btn-kanban-delete").classList.remove("hidden"),document.getElementById("kanban-emoji").value=t.emoji||"",document.getElementById("kanban-title").value=t.title||"",document.getElementById("kanban-objective").value=t.objective||"",document.getElementById("kanban-description").value=t.description||"",document.getElementById("kanban-start").value=t.start||"",document.getElementById("kanban-end").value=t.end||"",t.type){const c=document.querySelector(`.kanban-type-btn[data-val="${t.type}"]`);c&&window.setKanbanType(c)}const r=t.progress||"ideas",o=document.querySelector(`.kanban-progress-btn[data-val="${r}"]`);o&&window.setKanbanProgress(o)}else{ee=null,document.getElementById("lbl-kanban-form-title").innerText="Novo Card",document.getElementById("btn-kanban-delete").classList.add("hidden"),document.getElementById("kanban-emoji").value="",document.getElementById("kanban-title").value="",document.getElementById("kanban-objective").value="",document.getElementById("kanban-description").value="",document.getElementById("kanban-start").value="",document.getElementById("kanban-end").value="";const r=document.querySelector('.kanban-progress-btn[data-val="ideas"]');r&&window.setKanbanProgress(r)}a.classList.remove("hidden"),a.classList.add("flex"),requestAnimationFrame(()=>{n.classList.remove("opacity-0"),s.classList.remove("translate-y-full")})};window.closeKanbanForm=()=>{const e=document.getElementById("kanban-form-modal"),t=document.getElementById("kanban-form-overlay"),a=document.getElementById("kanban-form-sheet");t.classList.add("opacity-0"),a.classList.add("translate-y-full"),setTimeout(()=>{e.classList.add("hidden"),e.classList.remove("flex")},400)};window.setKanbanType=e=>{document.querySelectorAll(".kanban-type-btn").forEach(t=>{t.classList.remove("border-primary","bg-primary/20","text-primary"),t.classList.add("border-white/10","bg-surface-highest","text-on-surface-variant")}),e.classList.remove("border-white/10","bg-surface-highest","text-on-surface-variant"),e.classList.add("border-primary","bg-primary/20","text-primary")};window.setKanbanProgress=e=>{document.querySelectorAll(".kanban-progress-btn").forEach(t=>{t.classList.remove("border-blue-400","bg-blue-400/20","text-blue-400"),t.classList.add("border-white/10","bg-surface-highest","text-on-surface-variant")}),e.classList.remove("border-white/10","bg-surface-highest","text-on-surface-variant"),e.classList.add("border-blue-400","bg-blue-400/20","text-blue-400")};window.saveKanbanForm=()=>{var s,r;const e=document.getElementById("kanban-title").value.trim();if(!e){document.getElementById("kanban-title").focus();return}const t={id:ee||Date.now().toString(),emoji:document.getElementById("kanban-emoji").value,title:e,type:((s=document.querySelector(".kanban-type-btn.text-primary"))==null?void 0:s.dataset.val)||"",start:document.getElementById("kanban-start").value,end:document.getElementById("kanban-end").value,objective:document.getElementById("kanban-objective").value,description:document.getElementById("kanban-description").value},a=((r=document.querySelector(".kanban-progress-btn.text-blue-400"))==null?void 0:r.dataset.val)||"ideas";let n=h.getKanbanData();["ideas","doing","done"].forEach(o=>{n[o]=n[o].filter(c=>c.id!==t.id)}),n[a].unshift(t),h.saveKanbanData(n),window.closeKanbanForm(),setTimeout(()=>W(),400)};window.deleteKanbanCard=()=>{if(ee&&confirm("Tem certeza que deseja excluir este card?")){let e=h.getKanbanData();["ideas","doing","done"].forEach(t=>{e[t]=(e[t]||[]).filter(a=>a.id!==ee)}),h.saveKanbanData(e),window.closeKanbanForm(),setTimeout(()=>W(),400)}};function ht(){let e=null;const t=document.querySelectorAll(".kanban-card"),a=document.querySelectorAll(".kanban-column");t.forEach(n=>{n.addEventListener("dragstart",function(s){e=this,setTimeout(()=>this.classList.add("opacity-30","scale-95"),0)}),n.addEventListener("dragend",function(){setTimeout(()=>{this.classList.remove("opacity-30","scale-95"),e=null},0)})}),a.forEach(n=>{n.addEventListener("dragover",function(s){s.preventDefault()}),n.addEventListener("dragenter",function(s){s.preventDefault(),this.classList.add("border-primary/50","bg-white/5")}),n.addEventListener("dragleave",function(){this.classList.remove("border-primary/50","bg-white/5")}),n.addEventListener("drop",function(){if(this.classList.remove("border-primary/50","bg-white/5"),e){const s=this.querySelector(".kanban-empty-state");s&&s.remove(),this.prepend(e);const r=e.dataset.cardId,o=this.dataset.column;if(r&&o){let c=h.getKanbanData(),b=null;["ideas","doing","done"].forEach(x=>{const l=(c[x]||[]).findIndex(p=>p.id===r);l>=0&&(b=c[x].splice(l,1)[0])}),b&&(c[o]||(c[o]=[]),c[o].unshift(b),h.saveKanbanData(c))}}})})}let me={},ge=0;function Z(e){return new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"}).format(e)}function le(e){return e>0?"text-green-400":e<0?"text-red-400":"text-on-surface-variant"}function yt(e){const t=Object.values(e||{}),a=t.reduce((s,r)=>s+Number(r.income_dia||0)-Number(r.expense_dia||0),0),n=t.reduce((s,r)=>s+Number(r.income_din||0)-Number(r.expense_din||0),0);return{diaBalance:a,dinheiroBalance:n}}function wt(e){const[t,a,n]=e.split("-").map(Number),s=new Date(t,a-1,n),r=["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"],o=["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"];return`${r[s.getDay()]}, ${String(n).padStart(2,"0")} ${o[a-1]}`}function kt(e,t,a){const n=le(e),s=le(t);return`
    <section class="px-4 pt-6 pb-10 space-y-4">
        <div class="px-1 mb-2">
            <h2 class="text-2xl font-extrabold">Finanças</h2>
            <p class="text-xs text-on-surface-variant mt-1">Visão geral das suas carteiras</p>
        </div>

        <!-- Card Dia a Dia -->
        <button onclick="window.openFinDetailModal('dia')"
            class="w-full text-left rounded-3xl bg-surface-container-low border border-white/[0.08] p-5 active:scale-[0.98] transition-transform cursor-pointer">
            <div class="flex items-center justify-between mb-4">
                <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-xl bg-blue-500/15 flex items-center justify-center flex-none">
                        <span class="material-symbols-outlined text-blue-400" style="font-size:18px">wallet</span>
                    </div>
                    <span class="text-sm font-bold text-on-surface-variant">Dia a Dia</span>
                </div>
                <span class="material-symbols-outlined text-on-surface-variant/40" style="font-size:20px">chevron_right</span>
            </div>
            <div class="px-1">
                <p class="text-2xl font-extrabold ${n}">${Z(e)}</p>
                <p class="text-xs text-on-surface-variant/60 mt-1">Saldo acumulado · toque para detalhes</p>
            </div>
        </button>

        <!-- Card Meu Dinheiro -->
        <button onclick="window.openFinDetailModal('din')"
            class="w-full text-left rounded-3xl bg-surface-container-low border border-white/[0.08] p-5 active:scale-[0.98] transition-transform cursor-pointer">
            <div class="flex items-center justify-between mb-4">
                <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-xl bg-violet-500/15 flex items-center justify-center flex-none">
                        <span class="material-symbols-outlined text-violet-400" style="font-size:18px">savings</span>
                    </div>
                    <span class="text-sm font-bold text-on-surface-variant">Meu Dinheiro</span>
                </div>
                <span class="material-symbols-outlined text-on-surface-variant/40" style="font-size:20px">chevron_right</span>
            </div>
            <div class="px-1">
                <p class="text-2xl font-extrabold ${s}">${Z(t)}</p>
                <p class="text-xs text-on-surface-variant/60 mt-1">Saldo acumulado · toque para detalhes</p>
            </div>
        </button>

        <!-- Card Reserva de Emergência -->
        <div class="rounded-3xl bg-surface-container-low border border-white/[0.08] p-5">
            <div class="flex items-center justify-between mb-4">
                <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-xl bg-amber-500/15 flex items-center justify-center flex-none">
                        <span class="material-symbols-outlined text-amber-400" style="font-size:18px">shield</span>
                    </div>
                    <span class="text-sm font-bold text-on-surface-variant">Reserva de Emergência</span>
                </div>
                <button onclick="window.openEmergencyEditModal()"
                    class="w-9 h-9 rounded-xl bg-white/[0.06] flex items-center justify-center active:scale-90 transition-transform">
                    <span class="material-symbols-outlined text-on-surface-variant" style="font-size:18px">edit</span>
                </button>
            </div>
            <div class="px-1">
                <p class="text-2xl font-extrabold text-amber-400">${Z(a)}</p>
                <p class="text-xs text-on-surface-variant/60 mt-1">Valor definido manualmente</p>
            </div>
        </div>
    </section>
    `}function Lt(){const e=document.createElement("div");e.id="fin-modals-host",e.innerHTML=`
    <!-- Finance Detail Modal -->
    <div id="fin-detail-modal" class="fixed inset-0 z-[200] hidden flex-col justify-end">
        <div id="fin-detail-modal-overlay"
            class="absolute inset-0 bg-[#000000]/80 backdrop-blur-md transition-opacity opacity-0 duration-500"
            onclick="window.closeFinDetailModal()"></div>
        <div id="fin-detail-modal-sheet"
            class="relative w-full h-[88vh] bg-surface-container-low rounded-t-[40px] flex flex-col shadow-[0_-20px_40px_rgba(0,0,0,0.5)] transform translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]">
            <div class="w-12 h-[5px] bg-white/10 rounded-full mx-auto mt-3 mb-1 flex-none"></div>
            <div class="px-6 py-4 border-b border-white/5 flex items-center justify-between flex-none">
                <div class="flex items-center gap-3">
                    <div id="fin-detail-icon" class="w-9 h-9 rounded-xl flex items-center justify-center flex-none"></div>
                    <h3 id="fin-detail-title" class="text-lg font-extrabold"></h3>
                </div>
                <button onclick="window.closeFinDetailModal()"
                    class="w-9 h-9 rounded-xl bg-white/[0.06] flex items-center justify-center active:scale-90 transition-transform">
                    <span class="material-symbols-outlined text-on-surface-variant" style="font-size:20px">close</span>
                </button>
            </div>
            <div id="fin-detail-content" class="flex-1 overflow-y-auto px-6 py-4 pb-10 hide-scrollbar"></div>
        </div>
    </div>

    <!-- Emergency Fund Edit Modal -->
    <div id="emergency-edit-modal" class="fixed inset-0 z-[200] hidden flex-col justify-end">
        <div id="emergency-edit-modal-overlay"
            class="absolute inset-0 bg-[#000000]/80 backdrop-blur-md transition-opacity opacity-0 duration-500"
            onclick="window.closeEmergencyEditModal()"></div>
        <div id="emergency-edit-modal-sheet"
            class="relative w-full bg-surface-container-low rounded-t-[40px] flex flex-col shadow-[0_-20px_40px_rgba(0,0,0,0.5)] transform translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]">
            <div class="w-12 h-[5px] bg-white/10 rounded-full mx-auto mt-3 mb-1 flex-none"></div>
            <div class="px-6 py-4 border-b border-white/5 flex items-center justify-between flex-none">
                <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-xl bg-amber-500/15 flex items-center justify-center flex-none">
                        <span class="material-symbols-outlined text-amber-400" style="font-size:18px">shield</span>
                    </div>
                    <h3 class="text-lg font-extrabold">Reserva de Emergência</h3>
                </div>
                <button onclick="window.closeEmergencyEditModal()"
                    class="w-9 h-9 rounded-xl bg-white/[0.06] flex items-center justify-center active:scale-90 transition-transform">
                    <span class="material-symbols-outlined text-on-surface-variant" style="font-size:20px">close</span>
                </button>
            </div>
            <div class="px-6 py-6 space-y-5">
                <div class="space-y-2">
                    <label class="text-xs font-bold tracking-widest uppercase text-on-surface-variant/70">Valor da Reserva</label>
                    <div class="flex items-center gap-3 bg-surface-container-highest rounded-2xl px-4 py-3 border border-white/[0.06]">
                        <span class="text-on-surface-variant font-bold text-sm">R$</span>
                        <input id="input-emergency-fund" type="number" step="0.01" min="0" inputmode="decimal"
                            class="flex-1 bg-transparent border-none outline-none text-xl font-extrabold text-on-surface placeholder:text-on-surface-variant/40 focus:ring-0"
                            placeholder="0,00">
                    </div>
                </div>
                <button onclick="window.saveEmergencyFund()"
                    class="w-full h-14 rounded-[20px] bg-amber-400 text-black font-extrabold text-base active:scale-95 transition-transform">
                    Salvar
                </button>
            </div>
            <div class="h-8 flex-none"></div>
        </div>
    </div>
    `,document.body.appendChild(e)}function He(e){const t=document.getElementById(e);t.classList.remove("hidden"),t.classList.add("flex"),requestAnimationFrame(()=>{document.getElementById(`${e}-overlay`).classList.remove("opacity-0"),document.getElementById(`${e}-sheet`).classList.remove("translate-y-full")})}function Pe(e){document.getElementById(`${e}-overlay`).classList.add("opacity-0"),document.getElementById(`${e}-sheet`).classList.add("translate-y-full"),setTimeout(()=>{const t=document.getElementById(e);t.classList.add("hidden"),t.classList.remove("flex")},500)}function _t(e){const t=e==="dia",a=document.getElementById("fin-detail-title"),n=document.getElementById("fin-detail-icon"),s=document.getElementById("fin-detail-content");t?(a.textContent="Dia a Dia",n.className="w-9 h-9 rounded-xl bg-blue-500/15 flex items-center justify-center flex-none",n.innerHTML='<span class="material-symbols-outlined text-blue-400" style="font-size:18px">wallet</span>'):(a.textContent="Meu Dinheiro",n.className="w-9 h-9 rounded-xl bg-violet-500/15 flex items-center justify-center flex-none",n.innerHTML='<span class="material-symbols-outlined text-violet-400" style="font-size:18px">savings</span>');const r=t?"income_dia":"income_din",o=t?"expense_dia":"expense_din",c=Object.entries(me).filter(([,g])=>Number(g[r]||0)>0||Number(g[o]||0)>0).sort((g,S)=>S[0].localeCompare(g[0]));if(c.length===0){s.innerHTML=`
            <div class="flex flex-col items-center justify-center h-48 gap-3">
                <span class="material-symbols-outlined text-on-surface-variant/30" style="font-size:44px">receipt_long</span>
                <p class="text-sm text-on-surface-variant/60">Nenhuma movimentação registrada</p>
            </div>
        `;return}const b=c.reduce((g,[,S])=>g+Number(S[r]||0),0),x=c.reduce((g,[,S])=>g+Number(S[o]||0),0),l=b-x,p=le(l),d=t?"text-blue-400":"text-violet-400",f="1fr 80px 80px 84px",E=`
        <div class="grid items-center gap-2 px-3 py-2 border-b border-white/10 mb-1 sticky top-0 bg-surface-container-low z-10"
             style="grid-template-columns:${f}">
            <span class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/50">Data</span>
            <span class="text-[10px] font-bold uppercase tracking-widest ${d} text-right">Ganho</span>
            <span class="text-[10px] font-bold uppercase tracking-widest text-red-400 text-right">Gasto</span>
            <span class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/50 text-right">Saldo</span>
        </div>
    `,B=c.map(([g,S])=>{const F=Number(S[r]||0),L=Number(S[o]||0),$=F-L,N=le($),C=$>0?"+":"",i=wt(g),w=v=>v>0?v.toLocaleString("pt-BR",{minimumFractionDigits:2}):'<span class="text-on-surface-variant/30">—</span>';return`
            <div class="grid items-center gap-2 px-3 py-3 border-b border-white/5
                        hover:bg-white/[0.03] active:bg-white/[0.06] transition-colors"
                 style="grid-template-columns:${f}">
                <span class="text-sm font-extrabold text-[var(--text-primary)] leading-none">${i}</span>
                <span class="text-xs font-bold ${d} text-right">${w(F)}</span>
                <span class="text-xs font-bold text-red-400 text-right">${w(L)}</span>
                <span class="text-xs font-extrabold ${N} text-right">${$!==0?C+Z($).replace("R$ ",""):"—"}</span>
            </div>
        `}).join(""),m=`
        <div class="grid items-center gap-2 px-3 py-3 mt-1 bg-surface-container rounded-2xl border border-white/5"
             style="grid-template-columns:${f}">
            <span class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60">Total</span>
            <span class="text-xs font-extrabold ${d} text-right">${b>0?b.toLocaleString("pt-BR",{minimumFractionDigits:2}):"—"}</span>
            <span class="text-xs font-extrabold text-red-400 text-right">${x>0?x.toLocaleString("pt-BR",{minimumFractionDigits:2}):"—"}</span>
            <span class="text-xs font-extrabold ${p} text-right">${l!==0?(l>0?"+":"")+Z(l).replace("R$ ",""):"—"}</span>
        </div>
    `;s.innerHTML=E+B+m}window.openFinDetailModal=e=>{_t(e),He("fin-detail-modal")};window.closeFinDetailModal=()=>Pe("fin-detail-modal");window.openEmergencyEditModal=()=>{const e=document.getElementById("input-emergency-fund");e&&(e.value=ge>0?ge.toFixed(2):""),He("emergency-edit-modal")};window.closeEmergencyEditModal=()=>Pe("emergency-edit-modal");window.saveEmergencyFund=()=>{const e=document.getElementById("input-emergency-fund"),t=parseFloat(e==null?void 0:e.value)||0;h.saveEmergencyFund(t),window.closeEmergencyEditModal(),setTimeout(()=>Ne(),520),window.showToast("Reserva de emergência atualizada","success")};function Ne(){const e=document.getElementById("finances-root"),t=h.getAllDailyLogs(),a=h.getEmergencyFund();me=t,ge=a;const{diaBalance:n,dinheiroBalance:s}=yt(me);e.innerHTML=kt(n,s,a);const r=document.getElementById("fin-modals-host");r&&r.remove(),Lt()}const $t=["wb_sunny","fitness_center","coffee","restaurant","school","menu_book","restaurant_menu","edit_note","self_improvement","directions_run","bedtime","water_drop","favorite","psychology","music_note","code","brush","local_library","sports_soccer","hiking","spa","timer"],qe=()=>{const e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`};function Oe(){const e=document.getElementById("settings-root"),t=h.getSettings(),a=[{name:"Verde (Default)",hex:"#72fe8f"},{name:"Azul",hex:"#4da6ff"},{name:"Roxo",hex:"#d48bff"},{name:"Vermelho",hex:"#ff5c5c"}];e.innerHTML=`
        <section class="mb-12 mt-2">
            <h2 class="text-xl font-bold font-headline mb-6">Configurações</h2>
            
            <div class="glass-card p-6 rounded-2xl bg-[#2A2A2A] mb-6">
                <h3 class="text-sm font-bold uppercase tracking-widest text-on-surface-variant mb-4 font-headline">Tema e Cores</h3>
                
                <p class="text-xs text-on-surface-variant mb-4">Escolha a cor de destaque principal do aplicativo (Accent Color):</p>
                
                <div class="flex flex-wrap gap-4">
                    ${a.map(n=>`
                        <button onclick="window.changeAccentColor('${n.hex}')" 
                            class="w-12 h-12 rounded-full border-2 transition-transform active:scale-90 hover:scale-105 ${t.accent_color===n.hex?"border-white scale-110":"border-transparent"}"
                            style="background-color: ${n.hex};"
                            title="${n.name}"></button>
                    `).join("")}
                </div>
            </div>

            <div class="glass-card p-6 rounded-2xl bg-[#2A2A2A]">
                <h3 class="text-sm font-bold uppercase tracking-widest text-on-surface-variant mb-4 font-headline">Dados</h3>
                <button onclick="window.openHabitsManager()" class="w-full text-left p-4 rounded-xl bg-surface-container-highest flex items-center justify-between group hover:bg-surface-highest transition-colors">
                    <span class="text-sm font-bold">Gerenciar Hábitos Diários</span>
                    <span class="material-symbols-outlined text-on-surface-variant group-hover:text-white">chevron_right</span>
                </button>
            </div>
        </section>
    `}function ke(){const e=(window.APP_HABITS||[]).filter(a=>!a.deletedAt),t=$t.map(a=>`<button data-icon="${a}" onclick="window._habitIconPick('${a}', this)" class="habit-icon-opt w-10 h-10 rounded-xl border border-white/10 bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary/40 transition-all">
            <span class="material-symbols-outlined text-lg">${a}</span>
        </button>`).join("");return`
        <div class="space-y-4">
            <div class="space-y-2" id="habits-list-editable">
                ${e.map((a,n)=>`
                <div class="flex items-center gap-3 p-3 bg-surface-container rounded-2xl border border-white/5">
                    <div class="w-10 h-10 rounded-xl bg-surface-highest flex items-center justify-center flex-shrink-0">
                        <span class="material-symbols-outlined text-lg text-primary accent-text">${a.icon||"check_circle"}</span>
                    </div>
                    <span class="flex-1 font-bold text-sm text-[var(--text-primary)]">${j(a.name)}</span>
                    <button onclick="window._removeHabit('${a.id}')" class="w-8 h-8 rounded-lg bg-red-500/10 text-red-400 flex items-center justify-center hover:bg-red-500/20 transition-colors flex-shrink-0">
                        <span class="material-symbols-outlined text-sm">remove</span>
                    </button>
                </div>`).join("")}
            </div>

            <div class="bg-surface-container rounded-3xl p-4 border border-white/5 space-y-3">
                <span class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/70 block">Adicionar hábito</span>
                <input id="new-habit-name" type="text" placeholder="Nome do hábito..." class="w-full bg-surface-highest rounded-xl px-4 py-3 border border-white/10 text-[var(--text-primary)] font-bold text-sm focus:outline-none focus:ring-2 focus:ring-primary/40">
                <div>
                    <span class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60 block mb-2">Ícone</span>
                    <div class="flex flex-wrap gap-2" id="habit-icon-grid">
                        ${t}
                    </div>
                    <input type="hidden" id="new-habit-icon" value="check_circle">
                </div>
                <button onclick="window._addHabit()" class="w-full h-12 rounded-2xl bg-primary/20 border border-primary/30 text-primary font-bold text-sm hover:bg-primary/30 transition-colors flex items-center justify-center gap-2">
                    <span class="material-symbols-outlined">add</span> Adicionar
                </button>
            </div>

            <button onclick="window._saveHabits()" class="w-full h-14 rounded-[24px] bg-primary accent-bg text-black font-extrabold text-base shadow-xl active:scale-95 transition-transform">
                Salvar Hábitos
            </button>
            <p class="text-[11px] text-on-surface-variant/50 text-center">Os percentuais do dia serão calculados automaticamente com base nos hábitos ativos.</p>
        </div>
    `}window.openHabitsManager=()=>{let e=document.getElementById("habits-manager-modal");e||(e=document.createElement("div"),e.id="habits-manager-modal",e.className="fixed inset-0 z-[600] hidden flex-col justify-end",document.body.appendChild(e)),e.innerHTML=`
        <div class="absolute inset-0 bg-[#000000]/80 backdrop-blur-md transition-opacity opacity-0 duration-500" id="hm-overlay" onclick="window.closeHabitsManager()"></div>
        <div class="relative w-full h-[90vh] bg-surface-container-low rounded-t-[40px] flex flex-col shadow-[0_-20px_40px_rgba(0,0,0,0.5)] transform translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]" id="hm-sheet">
            <div class="px-8 py-5 border-b border-white/5 flex items-center justify-between">
                <div>
                    <div class="w-12 h-[5px] bg-surface-highest rounded-full mx-auto mb-3"></div>
                    <h2 class="text-2xl font-extrabold text-[var(--text-primary)] font-headline">Gerenciar Hábitos</h2>
                    <span class="text-[11px] font-bold tracking-widest uppercase text-on-surface-variant/60">${(window.APP_HABITS||[]).filter(t=>!t.deletedAt).length} hábitos ativos</span>
                </div>
                <button onclick="window.closeHabitsManager()" class="w-10 h-10 rounded-full bg-surface-highest flex items-center justify-center text-on-surface-variant hover:text-white transition-colors">
                    <span class="material-symbols-outlined">close</span>
                </button>
            </div>
            <div class="flex-1 overflow-y-auto px-6 py-6 pb-12 hide-scrollbar">
                ${ke()}
            </div>
        </div>
    `,e.classList.remove("hidden"),e.classList.add("flex"),requestAnimationFrame(()=>{document.getElementById("hm-overlay").classList.remove("opacity-0"),document.getElementById("hm-sheet").classList.remove("translate-y-full")}),window._habitIconPick("check_circle",null)};window.closeHabitsManager=()=>{const e=document.getElementById("habits-manager-modal"),t=document.getElementById("hm-overlay"),a=document.getElementById("hm-sheet");e&&(t.classList.add("opacity-0"),a.classList.add("translate-y-full"),setTimeout(()=>{e.classList.add("hidden"),e.classList.remove("flex")},500))};window._habitIconPick=(e,t)=>{document.querySelectorAll(".habit-icon-opt").forEach(s=>{s.classList.remove("border-primary","bg-primary/20","text-primary"),s.classList.add("border-white/10","bg-surface-container","text-on-surface-variant")});const a=t||document.querySelector(`.habit-icon-opt[data-icon="${e}"]`);a&&(a.classList.add("border-primary","bg-primary/20","text-primary"),a.classList.remove("border-white/10","bg-surface-container","text-on-surface-variant"));const n=document.getElementById("new-habit-icon");n&&(n.value=e)};window._addHabit=()=>{const e=document.getElementById("new-habit-name"),t=document.getElementById("new-habit-icon"),a=e==null?void 0:e.value.trim();if(!a){e==null||e.focus();return}const n=(t==null?void 0:t.value)||"check_circle",s=a.toLowerCase().replace(/\s+/g,"_").replace(/[^a-z0-9_]/g,"")+"_"+Date.now(),r=window.APP_HABITS||[];r.push({id:s,name:a,icon:n,createdAt:qe()}),window.APP_HABITS=r,e&&(e.value="");const o=document.getElementById("habits-manager-modal"),c=o==null?void 0:o.querySelector(".flex-1.overflow-y-auto");c&&(c.innerHTML=ke()),window._habitIconPick("check_circle",null)};window._removeHabit=e=>{var r;const t=window.APP_HABITS||[];if(t.filter(o=>!o.deletedAt).length<=1){(r=window.showToast)==null||r.call(window,"Você precisa ter pelo menos 1 hábito.","error");return}const a=t.find(o=>o.id===e);a&&(a.deletedAt=qe()),window.APP_HABITS=t;const n=document.getElementById("habits-manager-modal"),s=n==null?void 0:n.querySelector(".flex-1.overflow-y-auto");s&&(s.innerHTML=ke())};window._saveHabits=()=>{var t,a,n;const e=window.APP_HABITS||[];e.length!==0&&(h.saveHabits(e),window.closeHabitsManager(),(t=window.showToast)==null||t.call(window,"Hábitos salvos com sucesso!","info"),((a=window.app)==null?void 0:a.currentTab)==="tab-dashboard"?G():((n=window.app)==null?void 0:n.currentTab)==="tab-planner"&&W())};window.changeAccentColor=e=>{h.saveSettings({accent_color:e}),De(e),Oe()};function Dt(){let e=document.getElementById("app-toast-host");return e||(e=document.createElement("div"),e.id="app-toast-host",e.className="app-toast-host",document.body.appendChild(e)),e}window.showToast=(e,t="info")=>{const a=Dt(),n=document.createElement("div");n.className=`app-toast app-toast-${t}`,n.setAttribute("role","status"),n.setAttribute("aria-live","polite"),n.textContent=e,a.appendChild(n),requestAnimationFrame(()=>n.classList.add("show")),setTimeout(()=>{n.classList.remove("show"),setTimeout(()=>n.remove(),220)},2400)};class It{constructor(t){this.user=t,this.selectTab("tab-dashboard");const a={weekday:"short",day:"numeric",month:"short"};let n=new Date().toLocaleDateString("pt-BR",a);n=n.replace(".","").replace(" de "," ").replace(".",""),document.getElementById("header-date").textContent=n;const s=document.getElementById("user-avatar");s&&(s.innerHTML=this.user.photoURL?`<img src="${j(this.user.photoURL)}" alt="User Avatar" class="w-full h-full object-cover">`:"")}getGreetingMeta(){const t=new Date().getHours();return t>=5&&t<12?{text:"Bom dia",icon:"wb_sunny",iconClass:"text-amber-300"}:t>=12&&t<18?{text:"Boa tarde",icon:"partly_cloudy_day",iconClass:"text-orange-300"}:{text:"Boa noite",icon:"dark_mode",iconClass:"text-blue-300"}}buildDashboardTitle(){const t=this.getGreetingMeta(),a=this.user.displayName?this.user.displayName.split(" ")[0]:"Usuário";return`<span class='inline-flex items-center gap-1.5 text-xl accent-text'><span>${t.text}</span><span class='material-symbols-outlined ${t.iconClass}' style="font-size: 19px; font-variation-settings: 'FILL' 1;">${t.icon}</span></span><br/>${j(a)}`}async signOut(){confirm("Tem certeza que deseja sair da sua conta?")&&await z.auth().signOut()}selectTab(t){this.currentTab=t,document.querySelectorAll(".tab-content").forEach(a=>a.classList.toggle("active",a.id===t)),document.querySelectorAll(".nav-item").forEach(a=>{const n=a.dataset.target===t;a.classList.toggle("accent-text",n),a.querySelector(".material-symbols-outlined").classList.toggle("filled",n),n&&(document.getElementById("header-title").innerHTML=t==="tab-dashboard"?this.buildDashboardTitle():a.dataset.title)}),this.renderTab(t)}renderTab(t){switch(t){case"tab-dashboard":G();break;case"tab-planner":W();break;case"tab-finances":Ne();break;case"tab-settings":Oe();break}}}const Et=[{id:"wakeup_early",name:"Acordar cedo",icon:"wb_sunny"},{id:"gym",name:"Academia",icon:"fitness_center"},{id:"breakfast",name:"Café da manhã",icon:"coffee"},{id:"lunch",name:"Almoço",icon:"restaurant"},{id:"study_dio",name:"Estudos DIO",icon:"school"},{id:"reading",name:"Leitura",icon:"menu_book"},{id:"dinner",name:"Janta",icon:"restaurant_menu"},{id:"fill_notion",name:"Preencher Notion",icon:"edit_note"}];function Re(){window.APP_HABITS=h.getHabits()||structuredClone(Et),De(h.getSettings().accent_color||"#72fe8f")}h.onWriteError=()=>{var t;Re(),window.showToast("Não foi possível salvar. A alteração foi desfeita.","error"),[...document.querySelectorAll('[id$="-modal"]')].some(a=>!a.classList.contains("hidden"))||(t=window.app)==null||t.renderTab(window.app.currentTab)};function Bt(){document.querySelectorAll(".nav-item").forEach(a=>{a.addEventListener("click",()=>{const{target:n}=a.dataset;window.app&&n!==window.app.currentTab&&window.app.selectTab(n)})});let e=0;const t=document.getElementById("main-header");window.addEventListener("scroll",()=>{const a=window.pageYOffset;a>60&&a>e?(t.classList.add("-translate-y-full","opacity-0"),t.classList.remove("shadow-[0_10px_40px_-10px_rgba(0,0,0,0.04)]")):(t.classList.remove("-translate-y-full","opacity-0"),a>10&&t.classList.add("shadow-[0_10px_40px_-10px_rgba(0,0,0,0.04)]")),e=a})}document.addEventListener("DOMContentLoaded",()=>{const e=document.getElementById("auth-screen"),t=document.getElementById("auth-loading"),a=document.getElementById("auth-login-box"),n=document.getElementById("btn-login-google"),s=document.getElementById("app-container"),r=document.getElementById("main-header"),o=document.getElementById("bottom-nav");let c=null;Bt(),n.addEventListener("click",async()=>{var b;try{const x=new z.auth.GoogleAuthProvider;await z.auth().signInWithPopup(x)}catch(x){console.error("Erro no login com google:",x),(b=window.showToast)==null||b.call(window,"Erro ao realizar login. Tente novamente.","error")}}),z.auth().onAuthStateChanged(async b=>{var x;if(b){try{await h.init(b.uid)}catch(l){console.error("[DB] Erro ao carregar os dados:",l),window.showToast("Não foi possível carregar seus dados. Tente entrar novamente.","error"),await z.auth().signOut();return}if(((x=z.auth().currentUser)==null?void 0:x.uid)!==b.uid)return;Re(),s.classList.remove("opacity-0","pointer-events-none"),r.classList.remove("opacity-0","pointer-events-none"),o.classList.remove("opacity-0","pointer-events-none","translate-y-full"),document.body.classList.remove("overflow-hidden"),window.app?window.app.renderTab(window.app.currentTab):window.app=new It(b),e.classList.add("opacity-0","pointer-events-none"),c=setTimeout(()=>e.classList.add("hidden"),500)}else h.dispose(),clearTimeout(c),e.classList.remove("hidden","opacity-0","pointer-events-none"),t.classList.add("hidden"),a.classList.remove("hidden"),s.classList.add("opacity-0","pointer-events-none"),r.classList.add("opacity-0","pointer-events-none"),o.classList.add("opacity-0","pointer-events-none","translate-y-full"),window.app=null})});
