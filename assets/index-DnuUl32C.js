import{i as Mt,g as Ft,a as At,c as Ct,G as Ht,o as Nt,u as Pt,r as De,s as Rt,b as qt,d as Ot}from"./firebase-BO2X1JHT.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function a(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=a(s);fetch(s.href,o)}})();const zt={apiKey:"AIzaSyBIlCbxhxEucKdBNyMWEwRuFOpEo0dVQx8",authDomain:"equilibrioprodutivo-app.firebaseapp.com",databaseURL:"https://equilibrioprodutivo-app-default-rtdb.firebaseio.com",projectId:"equilibrioprodutivo-app",storageBucket:"equilibrioprodutivo-app.firebasestorage.app",messagingSenderId:"785521986199",appId:"1:785521986199:web:449d7fe7979e0aad8db7d2",measurementId:"G-2FZ69XYWZJ"},Xe=Mt(zt),he=Ft(Xe),Ee=At(Xe),Kt=e=>Nt(he,e),Gt=()=>he.currentUser,Wt=()=>Ct(he,new Ht),et=()=>Ot(he),Vt={listen:(e,t,a)=>qt(De(Ee,e),t,a),set:(e,t)=>Rt(De(Ee,e),t),update:(e,t)=>Pt(De(Ee,e),t)},Jt={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},$=e=>String(e??"").replace(/[&<>"']/g,t=>Jt[t]);function tt(e){var n;const t=(n=e.match(/^#(..)(..)(..)$/))==null?void 0:n.slice(1).map(s=>parseInt(s,16));if(!t)return;const{style:a}=document.documentElement;a.setProperty("--accent-color",e),a.setProperty("--accent-color-rgb",t.join(", "))}function A(e=new Date){const t=String(e.getMonth()+1).padStart(2,"0"),a=String(e.getDate()).padStart(2,"0");return`${e.getFullYear()}-${t}-${a}`}const H=e=>{const[t,a,n]=e.split("-").map(Number);return new Date(t,a-1,n)};function C(e,t){const a=H(e);return a.setDate(a.getDate()+t),A(a)}const se=e=>[0,6].includes(H(e).getDay()),ye=e=>C(e,-((H(e).getDay()+6)%7)),Yt="equilibrio_produtivo_data",Ke={daily_logs:{},finances:{transactions:[],balance:0},learning:[],kanban:{ideas:[],doing:[],done:[]},settings:{accent_color:"#72fe8f"}};function Qt(){const e=localStorage.getItem(Yt);if(!e)return JSON.parse(JSON.stringify(Ke));try{const t=JSON.parse(e);return{daily_logs:t.daily_logs||{},finances:t.finances||{transactions:[],balance:0},learning:Array.isArray(t.learning)?t.learning:[],kanban:t.kanban||{ideas:[],doing:[],done:[]},settings:t.settings||{accent_color:"#72fe8f"}}}catch{return JSON.parse(JSON.stringify(Ke))}}const Ut={habits:{},mood:null,sleep:null,water:0,rest_day:!1},re=e=>e?Object.values(e).filter(Boolean):[];function Zt(e){let t=null,a=null,n=null;const s=l=>a?a.child(l).val():null,o=l=>{if(!t)throw new Error("Usuário não autenticado");return`users/${t}/${l}`},i=l=>l.then(()=>!0,u=>{var p;return console.error("[DB] Erro ao gravar",u),(p=x.onWriteError)==null||p.call(x,u),!1}),c=(l,u)=>i(e.set(o(l),u)),d=(l,u)=>i(e.update(o(l),u)),x={onWriteError:null,init:async l=>{x.dispose(),t=l;const u=`users/${l}`;await new Promise((p,m)=>{n=e.listen(u,_=>{a=_,p()},m)}),t===l&&!a.exists()&&i(e.set(u,Qt()))},dispose:()=>{n==null||n(),n=null,a=null,t=null},getSettings:()=>s("settings")||{accent_color:"#72fe8f"},saveSettings:l=>d("settings",l),getHabits:()=>s("settings/habits"),saveHabits:l=>c("settings/habits",l),getDailyLog:l=>s(`daily_logs/${l}`),getDayLog:l=>({...Ut,habits:{},...x.getDailyLog(l)}),getTodayLog:()=>x.getDayLog(A()),getAllDailyLogs:()=>s("daily_logs")||{},getMonthlyLogs:l=>Object.fromEntries(Object.entries(x.getAllDailyLogs()).filter(([u])=>u.startsWith(l))),updateHabit:(l,u,p=A())=>d(`daily_logs/${p}/habits`,{[l]:u}),updateDailyMetrics:(l,u,p=A())=>d(`daily_logs/${p}`,{[l]:u}),updateDay:(l,u)=>d(`daily_logs/${l}`,u),getEmergencyFund:()=>Number(s("finances/emergency_fund")||0),saveEmergencyFund:l=>c("finances/emergency_fund",Number(l)),getLibrary:()=>re(s("learning")),saveLibraryItem:l=>{const u=x.getLibrary(),p=u.findIndex(m=>m.id===l.id);return p>=0?u[p]=l:u.push(l),c("learning",u)},deleteLibraryItem:l=>c("learning",x.getLibrary().filter(u=>u.id!==l)),getKanbanData:()=>{const l=s("kanban")||{};return{ideas:re(l.ideas),doing:re(l.doing),done:re(l.done)}},saveKanbanData:l=>c("kanban",l)};return x}const f=Zt(Vt);function Xt({todayLog:e,balances:t,snapHTML:a,DEFAULT_HABITS:n,libraryItems:s}){const o=r=>Number(r||0).toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2}),i=r=>r.length>10?"text-[min(1rem,4.2vw)]":r.length>8?"text-[min(1.25rem,5vw)]":"text-[min(1.5rem,6vw)]",c=(r,b,v,k,y)=>`
                    <button onclick="window.openFinDetailModal('${r}')" class="min-w-0 text-left rounded-3xl px-4 py-3.5 border ${k} active:scale-95 transition-transform">
                        <span class="text-xs font-bold ${y} block">${b}</span>
                        <span class="flex items-baseline gap-1 mt-0.5 h-8 leading-8 font-extrabold tracking-tight font-headline whitespace-nowrap"><span class="text-xs">R$</span><span data-money="${r}" class="${i(o(v))}">${o(v)}</span></span>
                    </button>`,d=[{card:"bg-gradient-to-br from-cyan-500/12 via-surface-container-highest to-blue-500/10",border:"border-cyan-300/25",glow:"shadow-[0_8px_22px_rgba(34,211,238,0.14)]",bar:"bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.45)]",pct:"text-cyan-300",stepper:"bg-cyan-400/10 border-cyan-300/25 text-cyan-200 hover:bg-cyan-400/20"},{card:"bg-gradient-to-br from-emerald-500/12 via-surface-container-highest to-lime-500/10",border:"border-emerald-300/25",glow:"shadow-[0_8px_22px_rgba(52,211,153,0.14)]",bar:"bg-emerald-300 shadow-[0_0_10px_rgba(110,231,183,0.45)]",pct:"text-emerald-300",stepper:"bg-emerald-400/10 border-emerald-300/25 text-emerald-200 hover:bg-emerald-400/20"},{card:"bg-gradient-to-br from-amber-500/12 via-surface-container-highest to-orange-500/10",border:"border-amber-300/25",glow:"shadow-[0_8px_22px_rgba(251,191,36,0.14)]",bar:"bg-amber-300 shadow-[0_0_10px_rgba(252,211,77,0.45)]",pct:"text-amber-300",stepper:"bg-amber-400/10 border-amber-300/25 text-amber-200 hover:bg-amber-400/20"},{card:"bg-gradient-to-br from-fuchsia-500/12 via-surface-container-highest to-pink-500/10",border:"border-fuchsia-300/25",glow:"shadow-[0_8px_22px_rgba(217,70,239,0.14)]",bar:"bg-fuchsia-300 shadow-[0_0_10px_rgba(240,171,252,0.45)]",pct:"text-fuchsia-300",stepper:"bg-fuchsia-400/10 border-fuchsia-300/25 text-fuchsia-200 hover:bg-fuchsia-400/20"},{card:"bg-gradient-to-br from-indigo-500/12 via-surface-container-highest to-violet-500/10",border:"border-indigo-300/25",glow:"shadow-[0_8px_22px_rgba(99,102,241,0.14)]",bar:"bg-indigo-300 shadow-[0_0_10px_rgba(165,180,252,0.45)]",pct:"text-indigo-300",stepper:"bg-indigo-400/10 border-indigo-300/25 text-indigo-200 hover:bg-indigo-400/20"}],x=r=>{const b=`${(r==null?void 0:r.id)||""}${(r==null?void 0:r.title)||""}${(r==null?void 0:r.type)||""}`;let v=0;for(let y=0;y<b.length;y++)v=(v<<5)-v+b.charCodeAt(y),v|=0;const k=Math.abs(v)%d.length;return d[k]},l=r=>{const b=r.total>0?Math.round(r.current/r.total*100):0,v=r.type==="book",k=x(r),y={to_do:"Para Iniciar",in_progress:"Em Andamento",done:"Concluído"},L={to_do:"text-on-surface-variant/60 bg-white/5 border-white/10",in_progress:"text-blue-400 bg-blue-400/10 border-blue-400/20",done:"text-green-400 bg-green-400/10 border-green-400/20"},S=v?"Pág":"Aula",j=L[r.status]||L.to_do,g=r.status==="in_progress",M=r.status==="done"?"opacity-60":"",h=g?"ring-2 ring-blue-400/40":"";return`
            <div class="min-w-[255px] rounded-3xl p-5 border space-y-5 flex flex-col relative cursor-pointer active:scale-95 transition-transform ${k.card} ${k.border} ${k.glow} ${h} ${M}" onclick="window.openLibraryView('${r.id}')">
                <div class="flex justify-between items-start">
                    <span class="text-3xl">${$(r.emoji)||(v?"📘":"🎓")}</span>
                    <span class="text-[8px] font-bold ${j} px-2 py-1 rounded-lg uppercase tracking-widest border${g?" animate-pulse":""}">${y[r.status]||"Para Iniciar"}</span>
                </div>
                <div>
                    <span class="inline-flex items-center px-2 py-1 rounded-lg text-[9px] font-bold uppercase tracking-widest border border-white/10 bg-black/20 text-white/80 mb-2">${v?"Livro":"Curso"}</span>
                    <h4 class="font-bold text-[var(--text-primary)] text-base leading-tight">${$(r.title)}</h4>
                    <span class="text-[10px] text-on-surface-variant/50">${$(r.author)}</span>
                </div>
                <div class="space-y-3 mt-auto">
                    <div class="h-1.5 w-full bg-surface-container rounded-full overflow-hidden border border-white/10">
                        <div class="h-full ${k.bar} rounded-full" style="width:${b}%"></div>
                    </div>
                    <div class="flex justify-between items-center">
                        <button class="text-xs font-semibold text-on-surface-variant hover:text-white transition-colors" onclick="event.stopPropagation(); window.quickSetLibraryProgress('${r.id}')">${S} ${r.current||0} / ${r.total||0}</button>
                        <span class="text-[10px] font-extrabold ${k.pct}">${b}%</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <button class="w-8 h-8 rounded-xl border text-base font-extrabold transition-colors ${k.stepper}" onclick="event.stopPropagation(); window.adjustLibraryProgress('${r.id}', -1)">-</button>
                        <button class="w-8 h-8 rounded-xl border text-base font-extrabold transition-colors ${k.stepper}" onclick="event.stopPropagation(); window.adjustLibraryProgress('${r.id}', 1)">+</button>
                        <button class="flex-1 h-8 rounded-xl border border-white/10 bg-black/20 text-[10px] font-bold uppercase tracking-widest text-white/80 hover:bg-white/10 transition-colors" onclick="event.stopPropagation(); window.quickSetLibraryProgress('${r.id}')">Atualizar</button>
                    </div>
                </div>
            </div>`},u={in_progress:0,to_do:1,done:2},p=r=>[...r].sort((b,v)=>(u[b.status]??1)-(u[v.status]??1)),m=p((s||[]).filter(r=>r.type==="course")),_=p((s||[]).filter(r=>r.type==="book")),E=r=>`<div class="min-w-[240px] bg-surface-container rounded-3xl p-5 border border-dashed border-white/10 flex items-center justify-center"><span class="text-sm text-on-surface-variant/30">Nenhum ${r} cadastrado</span></div>`;return`
        <div class="space-y-8 pb-12">
            <section class="space-y-3 pt-4 sm:pt-0">
                <div class="grid grid-cols-2 gap-3">
                    ${c("dia","Dia a Dia",t.diaBalance,"bg-amber-400/10 border-amber-300/25","text-amber-200")}
                    ${c("din","Meu Dinheiro",t.dinheiroBalance,"bg-emerald-400/10 border-emerald-300/25","text-emerald-200")}
                </div>
                ${a}
            </section>

            <!-- Learning Section — Livros -->
            <section class="space-y-4">
                <div class="flex justify-between items-center">
                    <h3 class="text-lg font-bold tracking-tight text-[var(--text-primary)] font-headline">Meus Livros</h3>
                    <span class="text-xs font-bold text-cyan-400 tracking-widest uppercase cursor-pointer hover:opacity-80 transition-opacity" onclick="window.openLibraryModal('book')">Ver Todos</span>
                </div>
                <div id="books-carousel" class="flex gap-4 overflow-x-auto hide-scrollbar -mx-6 px-6 pb-4" style="scrollbar-width: none; -ms-overflow-style: none;">
                    ${_.length>0?_.map(l).join(""):E("livro")}
                </div>
            </section>

            <!-- Learning Section — Cursos -->
            <section class="space-y-4">
                <div class="flex justify-between items-center">
                    <h3 class="text-lg font-bold tracking-tight text-[var(--text-primary)] font-headline">Meus Cursos</h3>
                    <span class="text-xs font-bold text-primary accent-text tracking-widest uppercase cursor-pointer hover:opacity-80 transition-opacity" onclick="window.openLibraryModal('course')">Ver Todos</span>
                </div>
                <div id="courses-carousel" class="flex gap-4 overflow-x-auto hide-scrollbar -mx-6 px-6 pb-4" style="scrollbar-width: none; -ms-overflow-style: none;">
                    ${m.length>0?m.map(l).join(""):E("curso")}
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
                    
                    <!-- Hora que acordou (obrigatória) -->
                    <section id="checkin-wake-section" class="bg-surface-container-highest rounded-3xl p-5 border border-white/5 focus-within:ring-2 focus-within:ring-primary/50">
                        <label for="input-wake-time" class="flex items-center justify-between">
                            <span class="text-sm font-bold">Hora que acordou</span>
                            <span class="text-[11px] font-bold text-amber-200">Obrigatória</span>
                        </label>
                        <input id="input-wake-time" type="time" value="${e.wake_time||""}" class="w-full bg-transparent border-none text-3xl font-extrabold text-[var(--text-primary)] p-0 mt-2 focus:outline-none focus:ring-0 text-left font-headline" style="color-scheme: dark;">
                    </section>

                    <!-- Qualitativos -->
                    <section class="space-y-4">
                        <h3 class="text-[11px] font-bold tracking-widest uppercase text-on-surface-variant/70 pl-2">Como você se sentiu?</h3>
                        
                        <div class="bg-surface-container-highest rounded-3xl p-5 border border-white/5 space-y-6">
                            <!-- Humor -->
                            <div class="space-y-3">
                                <span class="text-sm font-bold text-[var(--text-primary)] block">Humor Geral</span>
                                <div class="flex gap-2 overflow-x-auto hide-scrollbar pb-1 -mx-2 px-2" style="scrollbar-width: none;">
                                    ${[{label:"Nervoso",val:"nervoso",active:"border-red-500 bg-red-500/20 text-red-500"},{label:"Feliz",val:"feliz",active:"border-green-400 bg-green-400/20 text-green-400 shadow-[0_0_15px_rgba(74,222,128,0.3)]"},{label:"Produtivo",val:"produtivo",active:"border-cyan-400 bg-cyan-400/20 text-cyan-400"},{label:"Normal",val:"normal",active:"border-white/50 bg-white/10 text-white"},{label:"Ansioso",val:"ansioso",active:"border-orange-400 bg-orange-400/20 text-orange-400"},{label:"Cansado",val:"cansado",active:"border-purple-400 bg-purple-400/20 text-purple-400"},{label:"Triste",val:"triste",active:"border-blue-400 bg-blue-400/20 text-blue-400"}].map(r=>{const b=e.mood===r.val;return`<button onclick="window.selectChip(this, 'mood-btn')" data-active-class="${r.active}" class="mood-btn flex-shrink-0 px-5 py-2.5 rounded-2xl border ${b?r.active+" opacity-100":"border-transparent bg-surface-highest text-on-surface-variant opacity-60"} text-sm font-bold hover:opacity-100 transition-all">${r.label}</button>`}).join("")}
                                </div>
                            </div>
                            
                            <div class="h-px w-full bg-white/5"></div>

                            <!-- Sono -->
                            <div class="space-y-3">
                                <span class="text-sm font-bold text-[var(--text-primary)] block">Qualidade do Sono</span>
                                <div class="flex gap-2 overflow-x-auto hide-scrollbar pb-1 -mx-2 px-2" style="scrollbar-width: none;">
                                    ${[{label:"Perfeito",val:"perfeito",active:"border-purple-400 bg-purple-400/20 text-purple-400 shadow-[0_0_15px_rgba(192,132,252,0.3)]"},{label:"Muito bom",val:"muito_bom",active:"border-blue-400 bg-blue-400/20 text-blue-400"},{label:"Bom",val:"bom",active:"border-cyan-400 bg-cyan-400/20 text-cyan-400"},{label:"Mais ou menos",val:"mais_ou_menos",active:"border-orange-400 bg-orange-400/20 text-orange-400"},{label:"Ruim",val:"ruim",active:"border-red-500 bg-red-500/20 text-red-500"}].map(r=>{const b=e.sleep===r.val;return`<button onclick="window.selectChip(this, 'sleep-btn')" data-active-class="${r.active}" class="sleep-btn flex-shrink-0 px-5 py-2.5 rounded-2xl border ${b?r.active+" opacity-100":"border-transparent bg-surface-highest text-on-surface-variant opacity-60"} text-sm font-bold hover:opacity-100 transition-all">${r.label}</button>`}).join("")}
                                </div>
                            </div>
                        </div>
                    </section>

                    <!-- Quantitativos e Horários -->
                    <section class="space-y-4">
                        <h3 class="text-[11px] font-bold tracking-widest uppercase text-on-surface-variant/70 pl-2">Seu corpo</h3>
                        <div class="grid grid-cols-2 gap-4">
                            <!-- Água -->
                            <div class="col-span-2 bg-surface-container rounded-3xl p-5 border border-white/5 space-y-4 flex flex-col items-center justify-center">
                                <span class="text-xs font-bold text-on-surface-variant uppercase tracking-widest text-center">Água Consumida (1 Gota = 1 Litro)</span>
                                <div class="flex items-center gap-3">
                                    ${[1,2,3,4,5].map(r=>{const b=r<=(e.water||0);return`<button onclick="window.setWaterInput(${r})" id="water-drop-${r}" class="text-4xl transition-all duration-300 ${b?"drop-shadow-[0_0_15px_rgba(34,211,238,0.6)] filter-none":"grayscale opacity-30"} hover:scale-110 active:scale-90">💧</button>`}).join("")}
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
                            <h3 class="text-[11px] font-bold tracking-widest uppercase text-on-surface-variant/70">As ${n.length} Rotinas</h3>
                            <span class="text-[10px] font-bold text-primary accent-text" id="lbl-habit-counter">0/${n.length}</span>
                        </div>
                        <div id="checkin-habits-section" class="bg-surface-container rounded-[32px] p-2 space-y-1 border border-white/5 transition-opacity">
                            ${n.map((r,b)=>{const v=e.habits?e.habits[r.id]:!1;return`
                                <div class="flex items-center justify-between p-3 rounded-2xl hover:bg-surface-highest transition-colors cursor-pointer group active:scale-[0.98]" onclick="window.toggleHabit('${r.id}', ${!v})">
                                    <div class="flex items-center gap-4">
                                        <div class="w-10 h-10 rounded-xl bg-surface-highest flex items-center justify-center text-on-surface-variant group-hover:text-[var(--text-primary)] transition-colors">
                                            <span class="material-symbols-outlined text-lg" style="font-variation-settings: 'FILL' ${v?1:0};">${r.icon}</span>
                                        </div>
                                        <span id="txt-${r.id}" class="text-base font-bold transition-all ${v?"line-through opacity-50 text-on-surface-variant":"text-[var(--text-primary)]"}">${$(r.name)}</span>
                                    </div>
                                    <div id="circle-${r.id}" class="w-7 h-7 rounded-full border-2 ${v?"bg-primary accent-bg border-primary accent-border":"border-on-surface-variant/30 group-hover:border-on-surface-variant/60"} flex items-center justify-center transition-all">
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
                    <button class="w-full h-16 rounded-[24px] bg-primary accent-bg text-black font-extrabold text-lg shadow-[0_10px_30px_rgba(var(--accent-color-rgb),0.3)] hover:scale-[1.02] active:scale-95 transition-transform" onclick="window.saveCheckin()">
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
                    ${(()=>{const r=s||[];if(r.length===0)return'<p class="text-center text-on-surface-variant/30 text-sm py-12">Nenhuma obra cadastrada ainda.</p>';const b=(g,T=!1)=>{const M=g.total>0?Math.round(g.current/g.total*100):0,h=g.type==="book",w=x(g),I={to_do:"Para Iniciar",in_progress:"Em Andamento",done:"Concluído"},P={to_do:"text-on-surface-variant/60 bg-white/5 border-white/10",in_progress:"text-blue-400 bg-blue-400/10 border-blue-400/20",done:"text-green-400 bg-green-400/10 border-green-400/20"},_e=h?"Pág":"Aula",oe=h?"Livro":"Curso",K=P[g.status]||P.to_do,jt=g.status==="in_progress"?"ring-2 ring-blue-400/30":"",Tt=T?"opacity-60":"";return`
                            <div class="w-full rounded-[28px] p-5 border space-y-5 flex flex-col relative cursor-pointer active:scale-[0.98] transition-transform ${w.card} ${w.border} ${w.glow} ${jt} ${Tt}" data-lib-type="${g.type}" onclick="window.openLibraryView('${g.id}')">
                                <div class="flex justify-between items-start">
                                    <span class="text-3xl filter drop-shadow-md">${$(g.emoji)||(h?"📘":"🎓")}</span>
                                    <span class="text-[10px] font-bold ${K} px-3 py-1.5 rounded-xl uppercase tracking-widest border">${I[g.status]||"Para Iniciar"}</span>
                                </div>
                                <div>
                                    <span class="text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-widest mb-1 block">${oe} • ${$(g.author)}</span>
                                    <h4 class="font-bold text-[var(--text-primary)] text-[18px] leading-tight">${$(g.title)}</h4>
                                </div>
                                <div class="space-y-3 mt-auto">
                                    <div class="h-2 w-full bg-surface-container rounded-full overflow-hidden border border-white/5">
                                        <div class="h-full ${w.bar} rounded-full" style="width:${M}%"></div>
                                    </div>
                                    <div class="flex justify-between items-center">
                                        <button class="text-xs font-bold text-on-surface-variant hover:text-white transition-colors" onclick="event.stopPropagation(); window.quickSetLibraryProgress('${g.id}')">${_e} ${g.current||0} de ${g.total||0}</button>
                                        <span class="text-xs font-extrabold ${w.pct}">${M}%</span>
                                    </div>
                                    <div class="flex items-center gap-2">
                                        <button class="w-9 h-9 rounded-xl border text-lg font-extrabold transition-colors ${w.stepper}" onclick="event.stopPropagation(); window.adjustLibraryProgress('${g.id}', -1)">-</button>
                                        <button class="w-9 h-9 rounded-xl border text-lg font-extrabold transition-colors ${w.stepper}" onclick="event.stopPropagation(); window.adjustLibraryProgress('${g.id}', 1)">+</button>
                                        <button class="flex-1 h-9 rounded-xl border border-white/10 bg-black/20 text-[10px] font-bold uppercase tracking-widest text-white/80 hover:bg-white/10 transition-colors" onclick="event.stopPropagation(); window.quickSetLibraryProgress('${g.id}')">Definir atual</button>
                                    </div>
                                </div>
                            </div>`},v={in_progress:0,to_do:1,done:2},k=[...r].sort((g,T)=>(v[g.status]??1)-(v[T.status]??1)),y=k.filter(g=>g.status!=="done"),L=k.filter(g=>g.status==="done"),S=y.map(g=>b(g,!1)).join(""),j=L.length>0?`
                            <div class="pt-2">
                                <button onclick="window.toggleLibDoneSection()" class="w-full flex items-center justify-between px-2 py-3 text-on-surface-variant/60 hover:text-on-surface-variant transition-colors">
                                    <span class="text-[11px] font-bold uppercase tracking-widest flex items-center gap-2">
                                        <span class="material-symbols-outlined text-sm">check_circle</span>
                                        Concluídos (${L.length})
                                    </span>
                                    <span class="material-symbols-outlined text-sm transition-transform" id="lib-done-chevron">expand_more</span>
                                </button>
                                <div id="lib-done-section" class="hidden space-y-4 pt-2">
                                    ${L.map(g=>b(g,!0)).join("")}
                                </div>
                            </div>`:"";return S+j})()}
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
                                ${[1,2,3,4,5].map(r=>`<button class="lib-star text-4xl grayscale opacity-30 hover:scale-110 active:scale-90 transition-all text-yellow-500 drop-shadow-lg" onclick="window.setLibraryRating(${r})">⭐</button>`).join("")}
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
    `}const ea={perfeito:5,muito_bom:4,bom:3,mais_ou_menos:2,ruim:1},ta={feliz:5,produtivo:4,normal:3,cansado:2,ansioso:2,triste:1,nervoso:1};function at(e,t){const a=e.map(s=>t[s]).filter(Boolean);if(!a.length)return"—";const n=Math.round(a.reduce((s,o)=>s+o,0)/a.length);return Object.keys(t).find(s=>t[s]===n)}const aa=e=>at(e.map(t=>t.sleep),ea),na=e=>at(e.map(t=>t.mood),ta);function nt(e){const t=Object.values(e||{}),a=n=>t.reduce((s,o)=>s+Number(o[`income_${n}`]||0)-Number(o[`expense_${n}`]||0),0);return{diaBalance:a("dia"),dinheiroBalance:a("din")}}const st=[{id:"wakeup_early",name:"Acordar cedo",icon:"wb_sunny"},{id:"gym",name:"Academia",icon:"fitness_center"},{id:"breakfast",name:"Café da manhã",icon:"coffee"},{id:"lunch",name:"Almoço",icon:"restaurant"},{id:"study_dio",name:"Estudos DIO",icon:"school"},{id:"reading",name:"Leitura",icon:"menu_book"},{id:"dinner",name:"Janta",icon:"restaurant_menu"},{id:"fill_notion",name:"Preencher Notion",icon:"edit_note"}];let we=st;const sa=e=>{we=e||structuredClone(st)},Fe=()=>we,N=()=>we.filter(e=>!e.deletedAt),ot=(e,t)=>(!e.createdAt||e.createdAt<=t)&&(!e.deletedAt||t<e.deletedAt),Ae=e=>we.filter(t=>ot(t,e));function V(e,t){if(!e)return 0;if(e.rest_day)return 100;const a=Ae(t);if(!a.length)return 0;const n=a.filter(s=>{var o;return(o=e.habits)==null?void 0:o[s.id]}).length;return Math.round(n/a.length*100)}const te=80;let Se=null;const oa=e=>{Se=e||null},O=(e,t)=>!!Se&&t>=Se&&!(e!=null&&e.rest_day)&&!(e!=null&&e.wake_time),Ce=(e,t)=>!!e&&!e.rest_day&&!O(e,t)&&V(e,t)>=te,je=(e,t)=>Ce(e,t)&&V(e,t)===100;function ra(e,t){let a=0,n=0;const s=Object.keys(e).sort()[0];for(let o=s;o&&o<=t;o=C(o,1)){const i=e[o];Ce(i,o)?n=Math.max(n,++a):!(i!=null&&i.rest_day)&&!se(o)&&o!==t&&(a=0)}return{current:a,record:n}}function ia(e,t){let a=0;for(;a<t&&Math.round(a/t*100)<te;)a++;return Math.max(0,a-e)}const la=4,ca=5,da=2,Ge=20,G=e=>Array.from({length:7},(t,a)=>C(e,a));function ua(e,t,{allLogs:a,today:n,firstDate:s}){var i;const o=a[t];return ot(e,t)?o!=null&&o.rest_day?"rest":(i=o==null?void 0:o.habits)!=null&&i[e.id]?"done":t>=n?"pending":se(t)||!s||t<s?"off":"miss":"off"}function We(e,t,a){const n=t.map(o=>ua(e,o,a)),s=n.filter(o=>o==="done").length;return{states:n,done:s,total:s+n.filter(o=>o==="miss").length}}function Ve(e,{allLogs:t,today:a,firstDate:n}){const s=G(e).filter(o=>{const i=t[o];return i!=null&&i.rest_day||!n||o<n||o>a?!1:Ce(i,o)||o<a&&!se(o)});return s.length?Math.round(s.reduce((o,i)=>o+V(t[i],i),0)/s.length):null}const le=e=>{const[t,a]=e.split(":").map(Number);return t*60+a},Te=e=>`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`;function Je(e,t){const a=t.map(n=>{var s;return(s=e[n])==null?void 0:s.wake_time}).filter(Boolean).map(le);return a.length?Math.round(a.reduce((n,s)=>n+s,0)/a.length):null}function rt(e,t,a){const n={allLogs:e,today:a,firstDate:Object.keys(e).sort()[0]},s=C(t,-7),o=Array.from({length:la},(c,d)=>G(C(t,-7*(d+1)))).flat(),i=N().map(c=>{const d=We(c,G(t),n),x=We(c,o,n),l=d.total>=da&&x.total>=ca,u=l?Math.round((d.done/d.total-x.done/x.total)*100):null,p=l?u<=-Ge?"below":u>=Ge?"improved":"steady":"unknown";return{id:c.id,name:c.name,...d,change:u,status:p}});return{monday:t,pct:Ve(t,n),previousPct:Ve(s,n),wake:Je(e,G(t)),previousWake:Je(e,G(s)),habits:i,below:i.filter(c=>c.status==="below").sort((c,d)=>c.change-d.change),improved:i.filter(c=>c.status==="improved").sort((c,d)=>d.change-c.change),steady:i.filter(c=>c.status==="steady"||c.status==="unknown"),hasComparison:i.some(c=>c.status!=="unknown")}}function pa(e){const t=ye(e);return e<=C(t,1)?C(t,-7):t}const Ye=e=>e===1?"Falta 1 hábito":`Faltam ${e} hábitos`;function ba({isRestDay:e,isPerfect:t,needsWake:a,done:n,total:s,streak:o,streakDay:i,yesterdayPct:c}){if(e)return"Hoje é dia de descanso. Recuperar também é disciplina.";if(t)return"Dia perfeito! Amanhã tem mais.";const d=ia(n,s);return a&&n>0&&d===0?"Falta só a hora que você acordou para o dia contar.":n===0&&c!==null&&c<100?`Ontem você chegou a ${c}%. Hoje dá para ir além!`:n===0?"Novo dia. Que tal começar pelo primeiro hábito?":d>0&&i?`${Ye(d)} para ${o>0?"manter":"começar"} a ofensiva.`:`${Ye(s-n)} para o dia perfeito.`}let it=null;function ke(e){clearTimeout(it);let t=document.getElementById("app-sheet");t||(t=document.createElement("div"),t.id="app-sheet",t.innerHTML=`
            <div data-sheet-overlay class="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity opacity-0 duration-300" onclick="window.closeSheet()"></div>
            <div data-sheet-panel role="dialog" aria-modal="true" class="relative w-full max-w-2xl mx-auto max-h-[90vh] bg-surface-container-low rounded-t-[32px] flex flex-col transform translate-y-full transition-transform duration-300 ease-out">
                <div class="w-12 h-[5px] bg-white/10 rounded-full mx-auto mt-3 flex-none"></div>
                <div data-sheet-content class="overflow-y-auto hide-scrollbar px-5 pt-4" style="padding-bottom: calc(24px + env(safe-area-inset-bottom, 0px));"></div>
            </div>`,document.body.appendChild(t)),t.className="fixed inset-0 z-[250] flex flex-col justify-end",t.querySelector("[data-sheet-content]").innerHTML=e,requestAnimationFrame(()=>{t.querySelector("[data-sheet-overlay]").classList.remove("opacity-0"),t.querySelector("[data-sheet-panel]").classList.remove("translate-y-full")})}function He(){const e=document.getElementById("app-sheet");e&&(e.querySelector("[data-sheet-overlay]").classList.add("opacity-0"),e.querySelector("[data-sheet-panel]").classList.add("translate-y-full"),it=setTimeout(()=>{e.className="hidden"},300))}window.closeSheet=He;const $e=["D","S","T","Q","Q","S","S"],D=(e,t="",a=18)=>`<span class="material-symbols-outlined ${t}" style="font-size: ${a}px; font-variation-settings: 'FILL' 1;">${e}</span>`,Qe=2*Math.PI*16,lt=(e,t,a)=>`${e} ${e===1?t:a}`,W=e=>H(e).toLocaleDateString("pt-BR",{day:"numeric",month:"short"}).replace(".","").replace(" de "," "),xa=(e,t)=>`${W(e)} a ${W(t)}`;function ma(e){const{date:t,pct:a,isToday:n,isFuture:s,isRestDay:o,isPerfect:i,needsWake:c,hasLog:d}=e,x=$e[H(t).getDay()];let l="transparent",u=`<span class="text-[9px] font-extrabold text-on-surface-variant">${a}%</span>`,p=`<circle cx="20" cy="20" r="16" fill="transparent" stroke="var(--accent-color)" stroke-width="3" stroke-linecap="round" stroke-dasharray="${Qe}" stroke-dashoffset="${Qe*(1-a/100)}" />`;o?(l="#fbbf24",p="",u=D("hotel","text-black")):i?(l="var(--accent-color)",p="",u=D("local_fire_department","text-black",20)):s||!d&&!n&&se(t)?(p="",u=""):a===0&&(p="");const m=`${H(t).toLocaleDateString("pt-BR",{weekday:"long",day:"numeric"})}: ${o?"descanso":`${a}%`}${c?", falta a hora que acordou":""}`;return`
        <button ${s?"disabled":`onclick="window.openDaySummary('${t}')"`} aria-label="${m}" class="flex-1 min-w-0 flex flex-col items-center gap-1 py-1 active:scale-95 transition-transform">
            <span class="text-[10px] font-bold ${n?"accent-text":"text-on-surface-variant"}">${x}</span>
            <span class="relative w-9 h-9 flex items-center justify-center rounded-full ${n?"ring-2 ring-primary/40 ring-offset-2 ring-offset-surface-container-low":""}">
                <svg class="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 40 40" aria-hidden="true">
                    <circle cx="20" cy="20" r="16" fill="${l}" stroke="rgba(255,255,255,${s?"0.05":"0.1"})" stroke-width="3" />${p}
                </svg>
                <span class="relative flex items-center justify-center">${u}</span>
                ${c&&d?`<span class="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-300 flex items-center justify-center">${D("schedule","text-black",12)}</span>`:""}
            </span>
            <span class="text-[9px] ${n?"text-white font-bold":"text-on-surface-variant/60"}">${H(t).getDate()}</span>
        </button>`}function fa({summary:e,isLastWeek:t}){const[a]=e.below,n=t?"na semana passada":"nesta semana";let s=D("trending_up","text-on-surface-variant"),o="Ver sua semana por hábito";return a?(s=D("trending_down","text-amber-300"),o=`<strong class="text-white">${$(a.name)}</strong> abaixo ${n}: ${a.done} de ${lt(a.total,"dia","dias")}`):e.hasComparison&&(s=D("check_circle","accent-text"),o=`Todos os hábitos em dia ${n}`),`
        <button id="snap-alert" onclick="window.openWeekSummary()" class="w-full flex items-center gap-3 px-5 py-3.5 border-t border-white/5 text-left active:bg-white/5 transition-colors">
            ${s}
            <span class="flex-1 text-[13px] text-on-surface-variant leading-snug">${o}</span>
            ${D("chevron_right","text-on-surface-variant/60")}
        </button>`}function ga({streak:e,message:t,weeks:a,selectedWeek:n,pending:s,needsWakeChip:o,week:i}){const c=o?2:3,d=s.length-c,x="flex-shrink-0 h-10 px-3.5 rounded-full border text-[13px] font-bold flex items-center gap-1.5 active:scale-95 transition-transform";return`
        <div id="snap-card" class="bg-surface-container-low rounded-3xl border border-white/6 overflow-hidden">
            <div class="px-5 pt-5 flex items-center justify-between">
                <div class="flex items-center gap-2">
                    ${D("local_fire_department",e.current>0?"accent-text":"text-on-surface-variant/40",32)}
                    <p class="font-headline leading-none"><span id="snap-streak" class="text-3xl font-extrabold tracking-tight">${e.current}</span> <span class="text-sm font-bold text-on-surface-variant">${e.current===1?"dia":"dias"}</span></p>
                </div>
                <p class="text-xs text-on-surface-variant">Recorde <strong class="text-white">${e.record}</strong></p>
            </div>

            <div id="snap-weeks-carousel" class="flex overflow-x-auto hide-scrollbar snap-x snap-mandatory mt-3">
                ${a.map((l,u)=>`<div data-week-index="${u}" class="min-w-full snap-start px-3 flex">${l.map(ma).join("")}</div>`).join("")}
            </div>
            <div class="flex items-center justify-center gap-1 mt-2" aria-hidden="true">
                ${a.map((l,u)=>`<span data-week-dot="${u}" class="w-1.5 h-1.5 rounded-full ${u===n?"bg-primary":"bg-white/20"}"></span>`).join("")}
            </div>

            <div class="px-5 pt-3 pb-5 space-y-3">
                <p id="snap-message" class="text-[15px] font-semibold leading-snug">${t}</p>
                ${s.length||o?`
                <div class="flex gap-2 overflow-x-auto hide-scrollbar -mx-5 px-5">
                    ${o?`<button onclick="window.openWakePrompt()" class="${x} border-amber-300/40 bg-amber-300/10 text-amber-200">${D("schedule","",16)} Que horas acordou?</button>`:""}
                    ${s.slice(0,c).map(l=>`<button data-quick-habit="${l.id}" onclick="window.quickHabit('${l.id}')" class="${x} border-white/10 bg-surface-highest"><span class="w-4 h-4 rounded-full border-2 border-on-surface-variant/60 flex-none"></span>${$(l.name)}</button>`).join("")}
                    ${d>0?`<button onclick="window.openCheckinModal()" aria-label="Ver mais ${d} hábitos" class="${x} border-white/10 text-on-surface-variant">+${d}</button>`:""}
                </div>`:""}
                <button id="checkin-container" onclick="window.openCheckinModal()" class="w-full h-12 rounded-2xl bg-primary accent-bg font-extrabold text-[15px] active:scale-95 transition-transform">Abrir check-in</button>
            </div>
            ${fa(i)}
        </div>`}const ct=()=>`
    <h2 class="text-xl font-extrabold font-headline">Que horas você acordou?</h2>
    <p class="text-sm text-on-surface-variant mt-1">O dia só conta com essa informação.</p>
    <input id="input-quick-wake" type="time" class="w-full mt-5 rounded-2xl bg-surface-highest border border-white/10 text-3xl font-extrabold text-center py-4 focus:ring-2 focus:ring-primary/50" style="color-scheme: dark;">
    <button onclick="window.saveWakePrompt()" class="w-full h-14 mt-4 rounded-2xl bg-primary accent-bg font-extrabold active:scale-95 transition-transform">Salvar</button>`,va={done:"feito",miss:"não feito",rest:"descanso",pending:"ainda por vir",off:"não conta"},ha={done:'<span class="w-3 h-3 rounded-full bg-primary"></span>',miss:'<span class="w-3 h-3 rounded-full border-2 border-on-surface-variant/60"></span>',rest:'<span class="w-3 h-1 rounded-full bg-amber-300"></span>',pending:'<span class="w-1 h-1 rounded-full bg-white/20"></span>',off:'<span class="w-1 h-1 rounded-full bg-white/20"></span>'},dt="display: grid; grid-template-columns: minmax(0, 1fr) repeat(7, 18px) 48px; align-items: center; column-gap: 2px;";function ya(e){const t=e.status==="below"?D("trending_down","text-amber-300",16):e.status==="improved"?D("trending_up","accent-text",16):"",a=e.states.map((n,s)=>`${$e[(s+1)%7]} ${va[n]}`).join(", ");return`
        <div class="py-2.5" style="${dt}" aria-label="${$(e.name)}: ${e.done} de ${e.total}. ${a}">
            <span class="text-sm font-bold truncate pr-2">${$(e.name)}</span>
            ${e.states.map(n=>`<span class="flex justify-center">${ha[n]}</span>`).join("")}
            <span class="flex items-center justify-end gap-0.5 text-xs font-bold text-on-surface-variant">${e.total?`${e.done}/${e.total}`:"—"}${t}</span>
        </div>`}const Ie=(e,t)=>t.length?`
    <h3 class="text-xs font-bold text-on-surface-variant mt-5 mb-1">${e}</h3>
    <div class="divide-y divide-white/5">${t.map(ya).join("")}</div>`:"",ut=(e,t,a="")=>`
    <div class="flex items-start justify-between gap-3">
        <div class="min-w-0">
            <h2 class="text-xl font-extrabold font-headline leading-tight">${e}</h2>
            <p class="text-sm text-on-surface-variant mt-0.5">${t}</p>
        </div>
        <div class="flex items-center gap-3 flex-none">${a}
            <button onclick="window.closeSheet()" aria-label="Fechar" class="w-10 h-10 rounded-full bg-surface-highest flex items-center justify-center">${D("close","text-on-surface-variant",20)}</button>
        </div>
    </div>`;function pt({pct:e,previousPct:t}){if(e===null||t===null)return"Ainda sem semana anterior para comparar";const a=e-t;return a===0?"Igual à semana anterior":`${lt(Math.abs(a),"ponto","pontos")} ${a>0?"acima":"abaixo"} da semana anterior`}function wa({wake:e,previousWake:t}){if(e===null)return"";const a=t===null?null:e-t,n=a===null?"":a===0?", igual à semana anterior":`, ${Math.abs(a)} min mais ${a<0?"cedo":"tarde"} que na anterior`;return`<p class="flex items-center gap-2 text-sm text-on-surface-variant mt-5">${D("wb_sunny","text-amber-300")}<span>Acordou em média às <strong class="text-white">${Te(e)}</strong>${n}</span></p>`}function ka({summary:e,isLastWeek:t,sunday:a}){return`
        ${ut(t?"Sua semana passada":"Sua semana",xa(e.monday,a))}
        <p class="mt-4 flex items-baseline gap-2"><span class="text-4xl font-extrabold font-headline">${e.pct??0}%</span><span class="text-sm text-on-surface-variant">${pt(e)}</span></p>
        <div class="mt-4 text-[10px] font-bold text-on-surface-variant/70 text-center" style="${dt}" aria-hidden="true"><span></span>${[1,2,3,4,5,6,0].map(n=>`<span>${$e[n]}</span>`).join("")}<span></span></div>
        ${Ie("Abaixo do seu normal",e.below)}
        ${Ie("Melhorou",e.improved)}
        ${Ie(e.hasComparison?"No ritmo":"Seus hábitos",e.steady)}
        ${wa(e)}
        ${t?'<p class="text-xs text-on-surface-variant/70 mt-4">A semana atual aparece aqui a partir de quarta-feira.</p>':""}`}const $a={nervoso:"Nervoso",feliz:"Feliz",produtivo:"Produtivo",normal:"Normal",ansioso:"Ansioso",cansado:"Cansado",triste:"Triste"},La={perfeito:"Perfeito",muito_bom:"Muito bom",bom:"Bom",mais_ou_menos:"Mais ou menos",ruim:"Ruim"},ie=(e,t,a)=>`
    <div class="bg-surface-container rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5 min-w-0">
        ${e}<div class="min-w-0"><p class="text-[11px] text-on-surface-variant">${t}</p><p class="text-sm font-bold truncate">${a}</p></div>
    </div>`;function _a(e,t){return`
        <div class="relative flex mt-7" style="height: 80px;">
            <div class="absolute inset-x-0 border-t border-dashed border-white/20" style="bottom: ${80*te/100}px;"></div>
            ${e.map(n=>{const s=n.date===t,o=n.isRestDay?0:Math.round(80*n.pct/100);return`
                <button ${n.isFuture?"disabled":`onclick="window.openDaySummary('${n.date}')"`} aria-label="${W(n.date)}: ${n.isRestDay?"descanso":`${n.pct}%`}" class="relative flex-1 h-full flex items-end justify-center">
                    ${s?`<span class="absolute text-[11px] font-bold" style="bottom: ${o+4}px;">${n.isRestDay?"Descanso":`${n.pct}%`}</span>`:""}
                    <span class="w-5 rounded-t ${s?"bg-primary":"bg-primary/40"}" style="height: ${o}px;"></span>
                </button>`}).join("")}
        </div>
        <div class="flex border-t border-white/10 pt-1.5">
            ${e.map(n=>`<span class="flex-1 text-center text-[11px] ${n.date===t?"text-white font-bold":"text-on-surface-variant"}">${$e[H(n.date).getDay()]}</span>`).join("")}
        </div>
        <p class="text-[11px] text-on-surface-variant/70 mt-2">Linha tracejada: ${te}%, o mínimo para a ofensiva.</p>`}function Da(e){const t=e.filter(r=>r.time);if(t.length<2)return'<p class="text-sm text-on-surface-variant mt-2">O gráfico aparece quando houver pelo menos 2 dias com a hora registrada.</p>';const a=320,n=110,s=40,o=10,i=12,c=22,d=t.map(r=>le(r.time)),x=Math.min(...d),l=Math.max(...d),u=Math.round(d.reduce((r,b)=>r+b,0)/d.length),p=r=>s+r*(a-s-o)/(e.length-1),m=r=>l===x?(i+n-c)/2:n-c-(r-x)/(l-x)*(n-i-c),_=e.map((r,b)=>r.time?`${b>0&&e[b-1].time?"L":"M"}${p(b).toFixed(1)} ${m(le(r.time)).toFixed(1)}`:"").join(""),E=r=>`<text x="0" y="${m(r)+3.5}" font-size="10" fill="#adaaaa">${Te(r)}</text><line x1="${s}" x2="${a-o}" y1="${m(r)}" y2="${m(r)}" stroke="rgba(255,255,255,0.08)" />`;return`
        <p id="wake-readout" class="text-sm text-on-surface-variant mt-1">Média: <strong class="text-white">${Te(u)}</strong></p>
        <svg viewBox="0 0 ${a} ${n}" class="w-full mt-2" role="img" aria-label="Hora de acordar por dia: ${t.map(r=>`${W(r.date)} ${r.time}`).join(", ")}">
            ${E(x)}${l===x?"":E(l)}
            <path d="${_}" fill="none" stroke="var(--accent-color)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />
            ${e.map((r,b)=>r.time?`
                <circle cx="${p(b)}" cy="${m(le(r.time))}" r="4" fill="var(--accent-color)" stroke="#242424" stroke-width="2" />
                <rect x="${p(b)-11}" y="0" width="22" height="${n}" fill="transparent" onclick="window.showWakePoint('${W(r.date)}', '${r.time}')" />`:"").join("")}
            <text x="${s}" y="${n-4}" font-size="10" fill="#adaaaa">${W(e[0].date)}</text>
            <text x="${a-o}" y="${n-4}" font-size="10" fill="#adaaaa" text-anchor="end">${W(e.at(-1).date)}</text>
        </svg>`}function Ea({day:e,log:t,habits:a,days:n,wakePoints:s,summary:o}){const i=H(e.date).toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"}),c=a.filter(u=>{var p;return(p=t==null?void 0:t.habits)==null?void 0:p[u.id]}),d=a.filter(u=>{var p;return!((p=t==null?void 0:t.habits)!=null&&p[u.id])}),x=e.isRestDay?"Dia de descanso":e.hasLog?e.needsWake?"Incompleto: falta a hora que acordou":e.isPerfect?"Dia perfeito":e.pct>=te?"Contou para a ofensiva":e.isToday?"Em andamento":"Não contou para a ofensiva":"Sem registro",l=(u,p)=>u.map(m=>`<li class="flex items-center gap-2 py-1.5 text-sm">${p}<span class="min-w-0 truncate">${$(m.name)}</span></li>`).join("");return`
        ${ut(`<span class="inline-block first-letter:uppercase">${i}</span>`,x,e.isRestDay||!e.hasLog?"":`<span class="text-2xl font-extrabold font-headline">${e.pct}%</span>`)}
        ${e.hasLog?`
        <div class="grid grid-cols-2 gap-2 mt-4">
            ${ie(D("wb_sunny","text-amber-300"),"Acordou",t.wake_time||"Não informado")}
            ${ie(D("bedtime","text-purple-300"),"Sono",La[t.sleep]||"Não informado")}
            ${ie(D("favorite","text-red-300"),"Humor",$a[t.mood]||"Não informado")}
            ${ie(D("water_drop","text-cyan-300"),"Água",`${t.water||0} L`)}
        </div>`:""}
        ${e.hasLog&&!e.isRestDay?`
        <div class="grid grid-cols-2 gap-4 mt-4">
            <div class="min-w-0"><h3 class="text-xs font-bold text-on-surface-variant">Feitos (${c.length})</h3><ul>${l(c,D("check_circle","accent-text flex-none",16))||'<li class="py-1.5 text-sm text-on-surface-variant">Nenhum</li>'}</ul></div>
            <div class="min-w-0"><h3 class="text-xs font-bold text-on-surface-variant">${e.isToday?"Falta":"Faltou"} (${d.length})</h3><ul>${l(d,'<span class="w-4 h-4 rounded-full border-2 border-on-surface-variant/60 flex-none"></span>')||'<li class="py-1.5 text-sm text-on-surface-variant">Nada, tudo feito</li>'}</ul></div>
        </div>`:""}
        <button onclick="window.editDay('${e.date}')" class="w-full h-12 mt-4 rounded-2xl bg-surface-highest border border-white/10 font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform">${D("edit")} Editar dia</button>

        <h3 class="text-base font-extrabold font-headline mt-7">A semana desse dia</h3>
        <p class="text-sm text-on-surface-variant mt-0.5">Média de ${o.pct??0}%. ${pt(o)}.</p>
        ${_a(n,e.date)}

        <h3 class="text-base font-extrabold font-headline mt-7">Hora de acordar, 14 dias</h3>
        ${Da(s)}`}const de=5,Ue=14;let bt=null,Y=null,Ze=null,U=null;const B=()=>A(),xt=()=>{var e;return(e=window.app)==null?void 0:e.renderTab("tab-dashboard")};function ue(e,t){return{date:e,pct:V(t,e),hasLog:!!t,isRestDay:!!(t!=null&&t.rest_day),isPerfect:je(t,e),needsWake:O(t,e),isToday:e===B(),isFuture:e>B()}}function mt(e){const t=pa(B());return{summary:rt(e,t,B()),isLastWeek:t!==ye(B()),sunday:C(t,6)}}const Ne=()=>Array.from({length:de},(e,t)=>C(ye(B()),-7*(de-1-t))),ft=()=>{const e=Ne().indexOf(bt);return e>=0?e:de-1};function Ia(e){const t=B(),a=e[t],n=ue(t,a),s=ra(e,t),o=N(),i=n.isRestDay?[]:o.filter(l=>{var u;return!((u=a==null?void 0:a.habits)!=null&&u[l.id])}),c=C(t,-1),d=e[c],x=ba({isRestDay:n.isRestDay,isPerfect:n.isPerfect,needsWake:n.needsWake,done:o.length-i.length,total:o.length,streak:s.current,streakDay:!se(t),yesterdayPct:d&&!d.rest_day?V(d,c):null});return(Y==null?void 0:Y.date)===t&&!Y.isPerfect&&n.isPerfect&&Ze!==t&&(Ze=t,Sa(s)),Y={date:t,isPerfect:n.isPerfect},ga({streak:s,message:x,pending:i,needsWakeChip:n.needsWake,weeks:Ne().map(l=>G(l).map(u=>ue(u,e[u]))),selectedWeek:ft(),week:mt(e)})}function Ba(){const e=document.getElementById("snap-weeks-carousel"),t=Ne();e.scrollLeft=ft()*e.clientWidth;let a=null;e.addEventListener("scroll",()=>{a||(a=requestAnimationFrame(()=>{if(a=null,!e.clientWidth)return;const n=Math.round(e.scrollLeft/e.clientWidth);bt=n===de-1?null:t[n],document.querySelectorAll("[data-week-dot]").forEach((s,o)=>{s.classList.toggle("bg-primary",o===n),s.classList.toggle("bg-white/20",o!==n)})}))},{passive:!0})}function Sa({current:e,record:t}){var s;(s=document.getElementById("celebration"))==null||s.remove();const a=document.createElement("div");a.id="celebration",a.setAttribute("role","status");const n=["var(--accent-color)","#fbbf24","#ffffff"];a.innerHTML=`
        ${Array.from({length:28},(o,i)=>`<i style="left:${Math.random()*100}%;background:${n[i%3]};animation-delay:${Math.random()*.4}s"></i>`).join("")}
        <div class="celebration-card">
            <span class="material-symbols-outlined" style="font-size: 44px; font-variation-settings: 'FILL' 1;">local_fire_department</span>
            <strong>Dia perfeito!</strong>
            <span>${e>1&&e===t?`${e} dias, seu recorde!`:`Ofensiva de ${e} ${e===1?"dia":"dias"}`}</span>
        </div>`,document.body.appendChild(a),setTimeout(()=>a.remove(),2600)}window.quickHabit=e=>{if(O(f.getDailyLog(B()),B())){U=e,ke(ct());return}f.updateHabit(e,!0,B()),xt()};window.openWakePrompt=()=>{U=null,ke(ct())};window.saveWakePrompt=()=>{const e=document.getElementById("input-quick-wake");if(!e.value){window.showToast("Informe a hora que você acordou.","error"),e.focus();return}f.updateDailyMetrics("wake_time",e.value,B()),U&&f.updateHabit(U,!0,B()),U=null,He(),xt()};window.openWeekSummary=()=>ke(ka(mt(f.getAllDailyLogs())));window.openDaySummary=e=>{const t=f.getAllDailyLogs(),a=ye(e);ke(Ea({day:ue(e,t[e]),log:t[e],habits:Ae(e),days:G(a).map(n=>ue(n,t[n])),summary:rt(t,a,B()),wakePoints:Array.from({length:Ue},(n,s)=>C(e,s-Ue+1)).map(n=>{var s;return{date:n,time:((s=t[n])==null?void 0:s.wake_time)||null}})}))};window.showWakePoint=(e,t)=>{document.getElementById("wake-readout").innerHTML=`${e}: <strong class="text-white">${t}</strong>`};window.editDay=e=>{if(He(),e===B())return window.openCheckinModal();window.app.selectTab("tab-planner"),window.openDailyDetail(e,!0)};let gt=null,Pe=null;const q=()=>Pe||A(new Date);let pe=null;const vt=["books-carousel","courses-carousel"];function ja(){var e,t;return{listScroll:((e=document.getElementById("library-modal-list"))==null?void 0:e.scrollTop)||0,doneOpen:((t=document.getElementById("lib-done-section"))==null?void 0:t.classList.contains("hidden"))===!1,carousels:vt.map(a=>{var n;return((n=document.getElementById(a))==null?void 0:n.scrollLeft)||0})}}function Ta({listScroll:e,doneOpen:t,carousels:a}){if(vt.forEach((s,o)=>{document.getElementById(s).scrollLeft=a[o]}),!pe)return;document.getElementById("library-modal").classList.replace("hidden","flex"),document.getElementById("library-modal-overlay").classList.remove("opacity-0"),document.getElementById("library-modal-sheet").classList.remove("translate-y-full"),window.filterLibrary(pe),t&&window.toggleLibDoneSection(),document.getElementById("library-modal-list").scrollTop=e}function z(){const e=document.getElementById("dashboard-root");try{const t=f.getTodayLog(),a=f.getLibrary();window._libraryItems=a,gt=A();const n=f.getAllDailyLogs(),s=ja();e.innerHTML=Xt({todayLog:t,balances:nt(n),snapHTML:Ia(n),DEFAULT_HABITS:N(),libraryItems:a}),Ta(s),Ba(),ae()}catch(t){console.error(t),e.innerHTML=`<div style="color:red; padding:20px; word-break:break-all;"><h3>Erro no Dashboard:</h3><pre>${t.message}
${t.stack}</pre></div>`}}window.openCheckinModal=()=>{const e=A(new Date);gt!==e&&z(),Pe=e;const t=document.getElementById("checkin-modal"),a=document.getElementById("checkin-modal-overlay"),n=document.getElementById("checkin-modal-sheet");t.classList.remove("hidden"),t.classList.add("flex");const s=new Date,o=document.getElementById("lbl-checkin-date"),i=document.getElementById("lbl-checkin-day");o&&(o.textContent=s.toLocaleDateString("pt-BR",{day:"2-digit",month:"short"}).replace(".","").toUpperCase()),i&&(i.textContent=s.toLocaleDateString("pt-BR",{weekday:"long"}));const c=f.getTodayLog(),d={nervoso:"Nervoso",feliz:"Feliz",produtivo:"Produtivo",normal:"Normal",ansioso:"Ansioso",cansado:"Cansado",triste:"Triste"};if(c.mood){const p=d[c.mood];document.querySelectorAll(".mood-btn").forEach(m=>{m.textContent.trim()===p&&window.selectChip(m,"mood-btn",!0)})}const x={perfeito:"Perfeito",muito_bom:"Muito bom",bom:"Bom",mais_ou_menos:"Mais ou menos",ruim:"Ruim"};if(c.sleep){const p=x[c.sleep];document.querySelectorAll(".sleep-btn").forEach(m=>{m.textContent.trim()===p&&window.selectChip(m,"sleep-btn",!0)})}const l=c.water||0;if(l>0)for(let p=1;p<=5;p++){const m=document.getElementById(`water-drop-${p}`);m&&(p<=l?(m.classList.remove("grayscale","opacity-30"),m.classList.add("drop-shadow-[0_0_15px_rgba(34,211,238,0.6)]","filter-none")):(m.classList.add("grayscale","opacity-30"),m.classList.remove("drop-shadow-[0_0_15px_rgba(34,211,238,0.6)]","filter-none")))}const u=document.getElementById("input-wake-time");u&&(u.value=c.wake_time||""),window.toggleRestDay(!!c.rest_day,!0),requestAnimationFrame(()=>{a.classList.remove("opacity-0"),n.classList.remove("translate-y-full")})};window.saveCheckin=()=>{const e=document.getElementById("input-wake-time").value,t=document.getElementById("rest-day-toggle-checkin").dataset.active==="true";if(O({wake_time:e,rest_day:t},q())){const a=document.getElementById("checkin-wake-section");a.classList.add("ring-2","ring-amber-300"),a.scrollIntoView({block:"center",behavior:"smooth"}),window.showToast("Informe a hora que você acordou para concluir o dia.","error");return}window.closeCheckinModal()};window.closeCheckinModal=()=>{var i,c;const e=d=>{var x;return parseFloat((x=document.getElementById(d))==null?void 0:x.value)||0},t=q(),a={wake_time:((i=document.getElementById("input-wake-time"))==null?void 0:i.value)||"",rest_day:((c=document.getElementById("rest-day-toggle-checkin"))==null?void 0:c.dataset.active)==="true",income_dia:e("input-fluxo-dia-income"),expense_dia:e("input-fluxo-dia-expense"),income_din:e("input-fluxo-din-income"),expense_din:e("input-fluxo-din-expense")};(f.getDailyLog(t)||Object.values(a).some(Boolean))&&(f.updateDay(t,a),O(a,t)&&window.showToast("Rascunho salvo. Falta a hora que acordou para o dia contar.","info"));const n=document.getElementById("checkin-modal"),s=document.getElementById("checkin-modal-overlay"),o=document.getElementById("checkin-modal-sheet");s.classList.add("opacity-0"),o.classList.add("translate-y-full"),setTimeout(()=>{n.classList.add("hidden"),n.classList.remove("flex"),Pe=null,z()},500)};let ht=null;window.openLibraryView=e=>{const a=(window._libraryItems||[]).find(_=>_.id===e)||{id:e,emoji:"📘",title:"",author:"",type:"book",status:"",current:0,total:0};ht=a,document.getElementById("lbl-lv-emoji").innerText=a.emoji||"📘",document.getElementById("lbl-lv-title").innerText=a.title||"",document.getElementById("lbl-lv-author").innerText=a.author||"";const n=a.total>0?Math.round(a.current/a.total*100):0,s=a.type==="book",o=s?"bg-cyan-400 shadow-[0_0_10px_rgba(136,235,255,0.5)]":"bg-primary accent-bg shadow-[0_0_10px_rgba(var(--accent-color-rgb),0.4)]",i=s?"text-cyan-400":"text-primary accent-text",c=s?"Pág":"Aula",d={to_do:"Para Iniciar",in_progress:"Em Andamento",done:"Concluído"},x={to_do:"text-on-surface-variant/60 border-white/10",in_progress:"text-blue-400 border-blue-400/20 bg-blue-400/10",done:"text-green-400 border-green-400/20 bg-green-400/10"},l=[];l.push(`
        <div class="flex gap-3">
            <div class="flex-1 bg-surface-container-highest rounded-3xl px-5 py-4 border border-white/5">
                <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest block mb-1">Tipo</span>
                <p class="font-bold text-[var(--text-primary)]">${s?"📖 Livro":"📚 Curso"}</p>
            </div>
            <div class="flex-1 bg-surface-container-highest rounded-3xl px-5 py-4 border border-white/5">
                <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest block mb-1">Status</span>
                <span class="inline-block px-3 py-1 rounded-full border text-[10px] font-bold uppercase tracking-widest ${x[a.status]||""}">${d[a.status]||"—"}</span>
            </div>
        </div>`),l.push(`
        <div class="bg-surface-container-highest rounded-3xl px-5 py-5 border border-white/5 space-y-3">
            <div class="flex justify-between items-center">
                <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest">Progresso</span>
                <span class="font-extrabold text-sm ${i}">${n}%</span>
            </div>
            <div class="h-2.5 w-full bg-surface-container rounded-full overflow-hidden border border-white/5">
                <div class="h-full ${o} rounded-full transition-all" style="width:${n}%"></div>
            </div>
            <p class="text-xs font-bold text-on-surface-variant">${c} ${a.current} de ${a.total}</p>
        </div>`),a.genre&&l.push(`
        <div class="bg-surface-container-highest rounded-3xl px-5 py-4 border border-white/5">
            <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest block mb-1">Gênero</span>
            <p class="font-bold text-[var(--text-primary)]">${$(a.genre)}</p>
        </div>`),a.rating&&l.push(`
        <div class="bg-surface-container-highest rounded-3xl px-5 py-4 border border-white/5 flex items-center justify-between">
            <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest">Sua Nota</span>
            <span class="text-xl tracking-wide">${"⭐".repeat(a.rating)}${'<span class="grayscale opacity-30">⭐</span>'.repeat(5-a.rating)}</span>
        </div>`),a.review&&l.push(`
        <div class="bg-surface-container-highest rounded-3xl px-5 py-4 border border-white/5 space-y-2">
            <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest block">Suas Notas</span>
            <p class="text-[var(--text-primary)] text-sm leading-relaxed">${$(a.review)}</p>
        </div>`),document.getElementById("library-view-content").innerHTML=l.join("");const u=document.getElementById("library-view-modal"),p=document.getElementById("library-view-overlay"),m=document.getElementById("library-view-sheet");u.classList.remove("hidden"),u.classList.add("flex"),requestAnimationFrame(()=>{p.classList.remove("opacity-0"),m.classList.remove("translate-y-full")})};window.closeLibraryView=()=>{const e=document.getElementById("library-view-modal"),t=document.getElementById("library-view-overlay"),a=document.getElementById("library-view-sheet");t.classList.add("opacity-0"),a.classList.add("translate-y-full"),setTimeout(()=>{e.classList.add("hidden"),e.classList.remove("flex")},500)};window.openLibraryEditFromView=()=>{const e=ht;window.closeLibraryView(),setTimeout(()=>{window.openLibraryForm(e==null?void 0:e.id,e)},200)};window.openLibraryModal=e=>{const t=document.getElementById("library-modal"),a=document.getElementById("library-modal-overlay"),n=document.getElementById("library-modal-sheet");t.classList.remove("hidden"),t.classList.add("flex"),requestAnimationFrame(()=>{a.classList.remove("opacity-0"),n.classList.remove("translate-y-full")}),window.filterLibrary(e||"all")};window.closeLibraryModal=()=>{pe=null;const e=document.getElementById("library-modal"),t=document.getElementById("library-modal-overlay"),a=document.getElementById("library-modal-sheet");t.classList.add("opacity-0"),a.classList.add("translate-y-full"),setTimeout(()=>{e.classList.add("hidden"),e.classList.remove("flex")},500)};window.filterLibrary=e=>{pe=e,document.querySelectorAll(".lib-filter-btn").forEach(a=>{a.classList.remove("bg-primary/20","text-primary","border","border-primary/30"),a.classList.add("bg-surface-highest","text-on-surface-variant","border","border-white/10")});const t=document.querySelector(`.lib-filter-btn[data-filter="${e}"]`);t&&(t.classList.remove("bg-surface-highest","text-on-surface-variant","border-white/10"),t.classList.add("bg-primary/20","text-primary","border-primary/30")),document.querySelectorAll("#library-modal-list [data-lib-type]").forEach(a=>{e==="all"||a.dataset.libType===e?a.classList.remove("hidden"):a.classList.add("hidden")})};window.openLibraryForm=(e=null,t=null)=>{const a=document.getElementById("library-form-modal"),n=document.getElementById("library-form-overlay"),s=document.getElementById("library-form-sheet"),o=document.getElementById("lbl-lib-form-title"),i=document.getElementById("btn-lib-delete");window.setLibraryType("course"),window.setLibraryRating(0);const c=document.querySelector('.lib-status-btn[data-val="in_progress"]');if(c&&window.setLibraryStatus(c),e&&t){if(window._editingLibId=e,o.innerText="Editar Obra",i.classList.remove("hidden"),document.getElementById("lib-emoji").value=t.emoji||"",document.getElementById("lib-title").value=t.title||"",document.getElementById("lib-author").value=t.author||"",document.getElementById("lib-current").value=t.current||"",document.getElementById("lib-total").value=t.total||"",document.getElementById("lib-genre").value=t.genre||"",document.getElementById("lib-review").value=t.review||"",window.setLibraryType(t.type==="book"?"book":"course"),window.setLibraryRating(t.rating||0),t.status){const d=document.querySelector(`.lib-status-btn[data-val="${t.status}"]`);d&&window.setLibraryStatus(d)}}else window._editingLibId=null,o.innerText="Nova Obra",i.classList.add("hidden"),document.querySelectorAll("#library-form-sheet input, #library-form-sheet textarea").forEach(d=>d.value="");a.classList.remove("hidden"),a.classList.add("flex"),requestAnimationFrame(()=>{n.classList.remove("opacity-0"),s.classList.remove("translate-y-full")})};window.closeLibraryForm=()=>{const e=document.getElementById("library-form-modal"),t=document.getElementById("library-form-overlay"),a=document.getElementById("library-form-sheet");t.classList.add("opacity-0"),a.classList.add("translate-y-full"),setTimeout(()=>{e.classList.add("hidden"),e.classList.remove("flex")},300)};window.setLibraryType=e=>{const t=document.getElementById("btn-type-course"),a=document.getElementById("btn-type-book");e==="course"?(t.classList.add("bg-primary/20","text-primary","accent-text"),t.classList.remove("text-on-surface-variant","bg-transparent","hover:bg-white/5"),a.classList.remove("bg-primary/20","text-primary","accent-text"),a.classList.add("text-on-surface-variant","bg-transparent","hover:bg-white/5")):(a.classList.add("bg-primary/20","text-primary","accent-text"),a.classList.remove("text-on-surface-variant","bg-transparent","hover:bg-white/5"),t.classList.remove("bg-primary/20","text-primary","accent-text"),t.classList.add("text-on-surface-variant","bg-transparent","hover:bg-white/5"))};window.setLibraryStatus=e=>{document.querySelectorAll(".lib-status-btn").forEach(a=>{a.classList.remove("border-blue-400","bg-blue-400/20","text-blue-400","border-primary","bg-primary/20","text-primary","accent-text","accent-border"),a.classList.add("border-white/10","bg-surface-highest","text-on-surface-variant")});const t=e.getAttribute("data-val");e.classList.remove("border-white/10","bg-surface-highest","text-on-surface-variant"),t==="in_progress"?e.classList.add("border-blue-400","bg-blue-400/20","text-blue-400"):t==="done"?e.classList.add("border-primary","bg-primary/20","text-primary","accent-text","accent-border"):e.classList.add("text-white","border-white/50")};window.setLibraryRating=e=>{document.querySelectorAll(".lib-star").forEach((a,n)=>{n<e?(a.classList.remove("grayscale","opacity-30"),a.classList.add("filter-none","opacity-100")):(a.classList.add("grayscale","opacity-30"),a.classList.remove("filter-none","opacity-100"))})};window.saveLibraryForm=()=>{var i;const e=document.getElementById("lib-title").value.trim();if(!e){document.getElementById("lib-title").focus();return}const t=(i=document.getElementById("btn-type-book"))==null?void 0:i.classList.contains("text-primary"),a=document.querySelector(".lib-status-btn.text-blue-400, .lib-status-btn.text-primary, .lib-status-btn.text-white"),n=document.querySelectorAll(".lib-star");let s=0;n.forEach((c,d)=>{c.classList.contains("grayscale")||(s=d+1)});const o={id:window._editingLibId||Date.now().toString(),emoji:document.getElementById("lib-emoji").value||(t?"📘":"🎓"),title:e,author:document.getElementById("lib-author").value.trim(),type:t?"book":"course",status:(a==null?void 0:a.dataset.val)||"to_do",current:parseInt(document.getElementById("lib-current").value)||0,total:parseInt(document.getElementById("lib-total").value)||0,genre:document.getElementById("lib-genre").value.trim(),rating:s,review:document.getElementById("lib-review").value.trim()};f.saveLibraryItem(o),window.closeLibraryForm(),setTimeout(()=>z(),400)};window.adjustLibraryProgress=(e,t=1)=>{const n=(window._libraryItems||[]).find(d=>d.id===e);if(!n)return;const s=Math.max(0,parseInt(n.total,10)||0),o=Math.max(0,parseInt(n.current,10)||0);let i=o+Number(t||0);if(s>0?i=Math.max(0,Math.min(s,i)):i=Math.max(0,i),i===o)return;const c={...n,current:i};f.saveLibraryItem(c),z()};window.quickSetLibraryProgress=e=>{var l;const a=(window._libraryItems||[]).find(u=>u.id===e);if(!a)return;const n=a.type==="book"?"página atual":"aula atual",s=Math.max(0,parseInt(a.current,10)||0),o=Math.max(0,parseInt(a.total,10)||0),i=window.prompt(`Digite a ${n}:`,String(s));if(i===null)return;const c=Number.parseInt(String(i).trim(),10);if(!Number.isFinite(c)||c<0){(l=window.showToast)==null||l.call(window,"Valor invalido. Use um numero inteiro maior ou igual a 0.","error");return}let d=c;if(o>0&&(d=Math.min(o,d)),d===s)return;const x={...a,current:d};f.saveLibraryItem(x),z()};window.deleteLibraryItem=()=>{window._editingLibId&&confirm("Tem certeza que deseja excluir esta obra?")&&(f.deleteLibraryItem(window._editingLibId),window.closeLibraryForm(),setTimeout(()=>z(),400))};window.toggleLibDoneSection=()=>{const e=document.getElementById("lib-done-section"),t=document.getElementById("lib-done-chevron");if(!e||!t)return;const a=e.classList.contains("hidden");e.classList.toggle("hidden",!a),t.style.transform=a?"rotate(180deg)":""};window.setWaterInput=e=>{f.updateDailyMetrics("water",e,q());for(let t=1;t<=5;t++){const a=document.getElementById(`water-drop-${t}`);a&&(t<=e?(a.classList.remove("grayscale","opacity-30"),a.classList.add("drop-shadow-[0_0_15px_rgba(34,211,238,0.6)]","filter-none")):(a.classList.add("grayscale","opacity-30"),a.classList.remove("drop-shadow-[0_0_15px_rgba(34,211,238,0.6)]","filter-none")))}};window.selectChip=(e,t,a=!1)=>{const n={Nervoso:"nervoso",Feliz:"feliz",Produtivo:"produtivo",Normal:"normal",Ansioso:"ansioso",Cansado:"cansado",Triste:"triste"},s={Perfeito:"perfeito","Muito bom":"muito_bom",Bom:"bom","Mais ou menos":"mais_ou_menos",Ruim:"ruim"};document.querySelectorAll(`.${t}`).forEach(i=>{const c=i.getAttribute("data-active-class").split(" ");i.classList.remove(...c,"opacity-100"),i.classList.add("border-transparent","bg-surface-highest","text-on-surface-variant","opacity-60")});const o=e.getAttribute("data-active-class").split(" ");if(e.classList.remove("border-transparent","bg-surface-highest","text-on-surface-variant","opacity-60"),e.classList.add(...o,"opacity-100"),!a){const i=e.textContent.trim();t==="mood-btn"&&n[i]?(f.updateDailyMetrics("mood",n[i],q()),ae()):t==="sleep-btn"&&s[i]&&(f.updateDailyMetrics("sleep",s[i],q()),ae())}};window.toggleHabit=(e,t)=>{var o;const a=document.getElementById("rest-day-toggle-checkin");if((a==null?void 0:a.dataset.active)==="true"){(o=window.showToast)==null||o.call(window,"Dia de descanso ativo. Desative para editar hábitos.","info");return}f.updateHabit(e,t,q()),ae();const n=document.getElementById(`txt-${e}`),s=document.getElementById(`circle-${e}`);n&&s&&(t?(n.classList.add("line-through","text-on-surface-variant","opacity-50"),n.classList.remove("text-[var(--text-primary)]"),s.classList.add("border-primary","accent-border","bg-primary","accent-bg"),s.classList.remove("border-on-surface-variant/30","group-hover/habit:border-on-surface-variant/50"),s.innerHTML=`<span class="material-symbols-outlined text-black mix-blend-color-burn" style="font-size: 16px; font-variation-settings: 'FILL' 1;">check</span>`,s.parentElement.setAttribute("onclick",`window.toggleHabit('${e}', false)`)):(n.classList.remove("line-through","text-on-surface-variant","opacity-50"),n.classList.add("text-[var(--text-primary)]"),s.classList.remove("border-primary","accent-border","bg-primary","accent-bg"),s.classList.add("border-on-surface-variant/30","group-hover/habit:border-on-surface-variant/50"),s.innerHTML="",s.parentElement.setAttribute("onclick",`window.toggleHabit('${e}', true)`)))};window.toggleRestDay=(e=null,t=!1)=>{const a=document.getElementById("rest-day-toggle-checkin"),n=document.getElementById("rest-day-badge-checkin"),s=document.getElementById("checkin-habits-section");if(!a||!n||!s)return;const o=a.dataset.active==="true",i=e===null?!o:!!e;a.dataset.active=String(i),i?(a.classList.add("bg-amber-400/20","border-amber-300/40","text-amber-200"),a.classList.remove("bg-surface-highest","border-white/10","text-on-surface-variant"),n.classList.remove("hidden"),s.classList.add("opacity-40")):(a.classList.remove("bg-amber-400/20","border-amber-300/40","text-amber-200"),a.classList.add("bg-surface-highest","border-white/10","text-on-surface-variant"),n.classList.add("hidden"),s.classList.remove("opacity-40")),t||(f.updateDailyMetrics("rest_day",i,q()),ae())};function ae(){const e=f.getDayLog(q()),t=N(),a=t.filter(s=>{var o;return(o=e.habits)==null?void 0:o[s.id]}).length,n=document.getElementById("lbl-habit-counter");n&&(n.innerText=e.rest_day?"Descanso":`${a}/${t.length}`)}const be={nervoso:{label:"Nervoso",classes:"border-red-500 bg-red-500/20 text-red-500"},feliz:{label:"Feliz",classes:"border-green-400 bg-green-400/20 text-green-400 shadow-[0_0_15px_rgba(74,222,128,0.2)]"},produtivo:{label:"Produtivo",classes:"border-cyan-400 bg-cyan-400/20 text-cyan-400"},normal:{label:"Normal",classes:"border-white/50 bg-white/10 text-white"},ansioso:{label:"Ansioso",classes:"border-orange-400 bg-orange-400/20 text-orange-400"},cansado:{label:"Cansado",classes:"border-purple-400 bg-purple-400/20 text-purple-400"},triste:{label:"Triste",classes:"border-blue-400 bg-blue-400/20 text-blue-400"}},xe={perfeito:{label:"Perfeito",classes:"border-purple-400 bg-purple-400/20 text-purple-400 shadow-[0_0_15px_rgba(192,132,252,0.2)]"},muito_bom:{label:"Muito bom",classes:"border-blue-400 bg-blue-400/20 text-blue-400"},bom:{label:"Bom",classes:"border-cyan-400 bg-cyan-400/20 text-cyan-400"},mais_ou_menos:{label:"Mais ou menos",classes:"border-orange-400 bg-orange-400/20 text-orange-400"},ruim:{label:"Ruim",classes:"border-red-500 bg-red-500/20 text-red-500"}},Ma=e=>{if(!e||!be[e])return'<span class="text-xs font-bold text-on-surface-variant/60">—</span>';const t=be[e];return`<span class="inline-flex items-center justify-center px-2.5 py-1 rounded-xl border text-[10px] font-bold ${t.classes}">${t.label}</span>`},Fa=e=>{if(!e||!xe[e])return'<span class="text-xs font-bold text-on-surface-variant/60">—</span>';const t=xe[e];return`<span class="inline-flex items-center justify-center px-2.5 py-1 rounded-xl border text-[10px] font-bold ${t.classes}">${t.label}</span>`},Aa=new Intl.DateTimeFormat("pt-BR",{weekday:"long"}),Ca=e=>Aa.format(new Date(`${e}T00:00:00`)),yt=e=>`
    <button class="w-full text-left border-b border-white/5 hover:bg-white/[0.03] active:bg-white/[0.06] transition-colors"
            onclick="window.openDailyDetail('${e.rawDate}')">
        <div class="grid items-center gap-3 px-3 py-3" style="grid-template-columns: 140px 130px 110px 95px 120px 80px;">
            <div class="flex items-center gap-2 leading-none">
                <span class="text-sm font-extrabold text-[var(--text-primary)]">${e.date}</span>
                <span class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/65">${Ca(e.rawDate)}</span>
            </div>

            <div>
                <div class="h-2 w-full bg-surface-highest rounded-full overflow-hidden border border-white/5">
                    <div class="h-full ${e.restDay?"bg-amber-300":"bg-primary accent-bg"}" style="width: ${e.pct}%"></div>
                </div>
                <div class="text-[10px] font-extrabold ${e.restDay?"text-amber-300":"text-primary accent-text"} mt-1">${e.restDay?"Descanso":`${e.pct}%`}</div>
            </div>

            <div>${Ma(e.mood)}</div>

            <div class="text-xs font-bold text-[var(--text-primary)]">${e.wake_time||"--:--"}</div>

            <div>${Fa(e.sleep)}</div>

            <div class="text-xs font-bold text-cyan-300">${Number(e.water||0)}L</div>
        </div>
    </button>
`;function Ha({calendarData:e,calendarYear:t,calendarMonth:a,historyDays:n,metrics:s,kanbanData:o,habitCatalog:i=[],habitFilterMonthLabel:c="",fullHistoryMonths:d=[],isCurrentMonth:x=!0}){const l=new Date,u=t??l.getFullYear(),p=a??l.getMonth(),m=new Date(u,p,1).getDay(),E=Array.from({length:m},()=>'<div class="aspect-square w-full"></div>').join("")+e.map(b=>{const v=x&&b.day===l.getDate(),k=!b.isFuture,y=b.isPerfect;let L="";switch(b.level){case 0:L="bg-white/[0.04]";break;case 1:L="bg-primary/25 opacity-50";break;case 2:L="bg-primary/55 opacity-90 shadow-[0_0_6px_var(--accent-color)]";break;case 3:L=y?"bg-primary accent-bg ring-1 ring-white/65 shadow-[0_0_20px_var(--accent-color)]":"bg-primary/70 border border-primary/45 shadow-[0_0_6px_var(--accent-color)]";break;case 4:L="bg-amber-200/70 border border-amber-200/35";break}const S=v?"ring-2 ring-primary/80 accent-border scale-105":"",j=b.level===4?"text-amber-900/70":y?"text-black/85":b.level===3?"text-white/90":b.level>=2?"text-white/70":"text-white/25",g=y?`<span class="absolute top-1 right-1 material-symbols-outlined text-[10px] text-black/75" style="font-variation-settings: 'FILL' 1;">auto_awesome</span>`:"",T=k?"cursor-pointer hover:scale-110 hover:brightness-125":"cursor-default",M=k?`onclick="window.openDailyDetail('${b.rawDate}')"`:"";return`<div title="Dia ${b.day}" ${M} class="aspect-square w-full rounded-lg ${L} ${S} relative flex items-center justify-center text-[9px] font-extrabold ${j} select-none transition-all duration-200 ${T}">${b.day}${g}</div>`}).join(""),r=n.slice(0,6).map(b=>yt(b)).join("");return`
        <div class="space-y-6 pb-12 font-headline animate-[fadeIn_0.4s_ease-out]">

            <!-- Calendário e Métricas Integradas -->
            <section class="bg-surface-container-low rounded-[40px] p-6 border border-white/5 shadow-2xl relative overflow-hidden">
                <div class="absolute top-0 right-0 w-72 h-72 bg-emerald-400/10 blur-[100px] -mr-36 -mt-36 opacity-30 pointer-events-none"></div>

                <!-- Header da Seção -->
                <div class="flex items-center justify-between mb-5 px-1">
                    <div>
                        <h3 class="text-xl font-extrabold text-[var(--text-primary)] font-headline tracking-tighter leading-none">Consistência</h3>
                        <span class="text-[10px] font-bold tracking-widest uppercase text-on-surface-variant/60 mt-0.5 block">${["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"][p]} ${u}</span>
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
                    ${E}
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
                            <span class="px-2.5 py-1 rounded-full border text-[9px] font-bold uppercase tracking-wider ${(xe[s.avgSleep]||{classes:"border-white/20 bg-white/5 text-on-surface-variant/50"}).classes}">${(xe[s.avgSleep]||{label:s.avgSleep||"—"}).label}</span>
                        </div>
                        <div class="bg-surface-highest/40 rounded-[22px] p-3 flex flex-col items-center justify-center border border-white/5 text-center gap-1.5">
                            <span class="text-[9px] uppercase font-bold text-on-surface-variant/60 tracking-widest block">Humor</span>
                            <span class="px-2.5 py-1 rounded-full border text-[9px] font-bold uppercase tracking-wider ${(be[s.avgMood]||{classes:"border-white/20 bg-white/5 text-on-surface-variant/50"}).classes}">${(be[s.avgMood]||{label:s.avgMood||"—"}).label}</span>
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
                            ${r}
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
                    ${(()=>{const b={estudo:"text-blue-400 bg-blue-400/10 border-blue-400/20",hobbie:"text-purple-400 bg-purple-400/10 border-purple-400/20",crescimento:"text-green-400 bg-green-400/10 border-green-400/20",trabalho:"text-orange-400 bg-orange-400/10 border-orange-400/20",saude:"text-cyan-400 bg-cyan-400/10 border-cyan-400/20",outro:"text-on-surface-variant bg-white/5 border-white/10"},v=y=>{const L=b[y.type]||b.outro;return`
                    <div class="kanban-card flex-none p-4 bg-surface-container rounded-2xl shadow-[0_8px_25px_rgba(0,0,0,0.3)] border border-white/5 cursor-pointer hover:bg-surface-highest hover:border-white/10 transition-all relative overflow-hidden group" draggable="true" data-card-id="${y.id}" onclick="window.openKanbanView('${y.id}')" ondragstart="event.stopPropagation()" >
                                <div class="absolute left-0 top-0 bottom-0 w-1.5 bg-primary/40 accent-bg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <div class="flex items-start justify-between mb-2">
                                    <span class="text-2xl leading-none filter drop-shadow-sm">${$(y.emoji)||"🎯"}</span>
                                    ${y.type?`<span class="text-[8px] font-bold uppercase tracking-widest px-2 py-1 rounded-lg border ${L}">${y.type}</span>`:""}
                                </div>
                                <p class="text-[var(--text-primary)] font-bold text-[14px] leading-snug mb-1">${$(y.title)}</p>
                                ${y.objective?`<p class="text-on-surface-variant/50 text-[11px] leading-snug line-clamp-2">${$(y.objective)}</p>`:""}
                            </div>`},k=(y,L,S,j)=>`
                        <div class="flex-shrink-0 self-start w-[290px] flex flex-col gap-3">
                            <h4 class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant pl-4 flex items-center gap-2">
                                <span class="material-symbols-outlined text-sm opacity-40">${S}</span>
                                ${L} <span class="w-1 h-1 bg-white/20 rounded-full"></span> <span class="text-primary">${j.length}</span>
                            </h4>
                            <div class="kanban-column h-auto bg-surface-container-low/50 backdrop-blur rounded-[32px] p-4 min-h-[350px] border border-white/5 space-y-3 shadow-inner" data-column="${y}">
                                ${j.map(g=>v(g)).join("")}
                                ${j.length===0?'<div class="kanban-empty-state h-full flex items-center justify-center opacity-20 flex-col gap-2 mt-20"><span class="material-symbols-outlined text-4xl">inbox</span><p class="text-[10px] uppercase font-bold tracking-widest">Nada por aqui</p></div>':""}
                            </div>
                        </div>`;return`
                            ${k("ideas","A Fazer","lightbulb",o.ideas||[])}
                            ${k("doing","Em Progresso","pending",o.doing||[])}
                            ${k("done","Concluído","check_circle",o.done||[])}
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
                    ${d.map(b=>`<button
                            class="history-month-btn flex-shrink-0 px-5 py-2 rounded-2xl border font-bold text-xs transition-colors bg-white/5 text-on-surface-variant border-transparent hover:bg-white/10"
                            data-month-key="${b.key}"
                            onclick="window.filterFullHistoryMonth('${b.key}')">
                            ${b.label} <span class="opacity-70">(${b.count})</span>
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
                            ${i.map(b=>`<button data-habit="${b.id}" onclick="window.setHabitCalendarFilter('${b.id}')" class="habit-filter-chip flex-shrink-0 px-4 py-2.5 rounded-2xl border border-white/10 bg-surface-highest text-on-surface-variant text-xs font-bold transition-all hover:bg-white/5">${$(b.name)}</button>`).join("")}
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
    `}let Z=new Date().getFullYear(),R=new Date().getMonth(),me=null,Re=!1;window.prevCalMonth=()=>{R--,R<0&&(R=11,Z--),J()};window.nextCalMonth=()=>{const e=new Date;(Z<e.getFullYear()||Z===e.getFullYear()&&R<e.getMonth())&&(R++,R>11&&(R=0,Z++),J())};const Be=["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"],Na=["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"];function qe(e,t){const[,a,n]=e.split("-").map(Number);return{date:`${String(n).padStart(2,"0")} ${Na[(a||1)-1]}`,rawDate:e,pct:V(t,e),mood:(t==null?void 0:t.mood)||null,sleep:(t==null?void 0:t.sleep)||null,water:(t==null?void 0:t.water)||0,wake_time:(t==null?void 0:t.wake_time)||"",income_dia:(t==null?void 0:t.income_dia)||0,expense_dia:(t==null?void 0:t.expense_dia)||0,income_din:(t==null?void 0:t.income_din)||0,expense_din:(t==null?void 0:t.expense_din)||0,restDay:!!(t!=null&&t.rest_day),habits:Ae(e).map(s=>{var o;return{id:s.id,name:s.name,done:!!((o=t==null?void 0:t.habits)!=null&&o[s.id])}})}}function J(){var t;const e=document.getElementById("planner-root");try{let a=f.getKanbanData();window._kanbanAllCards=[...(a.ideas||[]).map(h=>({...h,progress:"ideas"})),...(a.doing||[]).map(h=>({...h,progress:"doing"})),...(a.done||[]).map(h=>({...h,progress:"done"}))];const n=new Date,s=Z,o=R,i=`${s}-${String(o+1).padStart(2,"0")}`,c=new Date(s,o+1,0).getDate(),d=s===n.getFullYear()&&o===n.getMonth(),x=d?n.getDate():c,l=new Date(s,o,1).getDay(),u=f.getMonthlyLogs(i),p=f.getAllDailyLogs(),m=[];for(let h=1;h<=c;h++){const w=`${i}-${String(h).padStart(2,"0")}`,I=u[w],P=V(I,w),_e=!!I,oe=!!(I&&I.rest_day);let K=0;oe?K=4:P>0&&P<=33?K=1:P>33&&P<=66?K=2:P>66&&(K=3),m.push({day:h,level:K,isPerfect:je(I,w),isFuture:h>x,isRestDay:oe,rawDate:w,hasLog:_e})}const _=[];for(let h=1;h<=c;h++){const w=`${i}-${String(h).padStart(2,"0")}`,I=u[w];_.push({day:h,rawDate:w,hasLog:!!I,habits:I&&I.habits?I.habits:{}})}const E=[],r={};for(const h of Object.keys(p)){const w=h.slice(0,7);r[w]=(r[w]||0)+1}Object.keys(r).sort((h,w)=>w.localeCompare(h)).forEach(h=>{const[w,I]=h.split("-").map(Number);E.push({key:h,label:`${Be[(I||1)-1]} ${w}`,count:r[h]})}),window._plannerFullHistoryCurrentMonthKey=i;const b=[],v=n.getMonth(),y=`${n.getFullYear()}-${String(v+1).padStart(2,"0")}`,L=d?u:f.getMonthlyLogs(y);for(let h=n.getDate();h>=1;h--){const w=`${y}-${String(h).padStart(2,"0")}`;b.push(qe(w,L[w]))}window._plannerHabitFilter={days:_,monthLabel:`${Be[o]} ${s}`,firstDayOffset:l,todayDate:x},window._plannerHabitFilterCurrentHabit||(window._plannerHabitFilterCurrentHabit="gym");const S=Object.values(u),j=Object.entries(u).filter(([h,w])=>je(w,h)).length,g=S.reduce((h,w)=>(h.totalGastoDia+=Number(w.expense_dia||0),h.totalGastoDinheiro+=Number(w.expense_din||0),h),{totalGastoDia:0,totalGastoDinheiro:0}),T={perfectDays:j,avgSleep:aa(S),avgMood:na(S),totalGastoDia:g.totalGastoDia,totalGastoDinheiro:g.totalGastoDinheiro},M=((t=document.getElementById("full-history-scroll"))==null?void 0:t.scrollTop)||0;fe=!1,e.innerHTML=Ha({calendarData:m,calendarYear:s,calendarMonth:o,isCurrentMonth:d,historyDays:b,metrics:T,kanbanData:a,habitCatalog:N(),habitFilterMonthLabel:`${Be[o]} ${s}`,fullHistoryMonths:E}),Ka(),Pa(M)}catch(a){console.error("Planner error:",a),e.innerHTML=`<div style="color:red; padding:20px; word-break:break-all;"><h3>Erro no Planner:</h3><pre>${a.message}
${a.stack}</pre></div>`}}function Pa(e){me&&(window.openFullHistory(me),document.getElementById("full-history-scroll").scrollTop=e),Re&&window.openHabitFilterModal()}function wt(){var u;const e=window._plannerHabitFilter;if(!e)return;const t=N(),a=window._plannerHabitFilterCurrentHabit||((u=t[0])==null?void 0:u.id)||"gym",n=t.find(p=>p.id===a)||t[0],s=document.getElementById("habit-filter-grid"),o=document.getElementById("habit-filter-summary"),i=document.getElementById("habit-filter-selected-title");if(!s||!o||!i)return;document.querySelectorAll(".habit-filter-chip").forEach(p=>{const m=p.dataset.habit===n.id;p.classList.toggle("border-primary",m),p.classList.toggle("bg-primary/20",m),p.classList.toggle("text-primary",m),p.classList.toggle("border-white/10",!m),p.classList.toggle("bg-surface-highest",!m),p.classList.toggle("text-on-surface-variant",!m)});const c=e.days.filter(p=>{var m;return p.hasLog&&!!((m=p.habits)!=null&&m[n.id])}).length,d=e.days.filter(p=>p.hasLog).length;i.textContent=n.name,o.textContent=`${c} de ${d} dias com registro concluíram este hábito.`;const x=Array.from({length:e.firstDayOffset},()=>'<div class="aspect-square w-full"></div>').join(""),l=e.days.map(p=>{var y;const m=p.hasLog&&!!((y=p.habits)!=null&&y[n.id]),_=p.day===e.todayDate,E=p.hasLog?`onclick="window.openDailyDetail('${p.rawDate}')"`:"",r=m?"bg-primary/90 border border-primary/60 text-white shadow-[0_0_10px_var(--accent-color)]":p.hasLog?"bg-surface-highest border border-white/10 text-on-surface-variant":"bg-white/[0.04] border border-transparent text-white/20",b=_?"ring-2 ring-primary/70":"",v=p.hasLog?"cursor-pointer hover:scale-105 hover:brightness-110":"cursor-default",k=m?`<span class="absolute top-1 right-1 material-symbols-outlined text-[10px] text-black/70" style="font-variation-settings: 'FILL' 1;">check_circle</span>`:"";return`<div ${E} class="aspect-square w-full rounded-xl relative flex items-center justify-center text-[10px] font-extrabold transition-all ${r} ${b} ${v}">${p.day}${k}</div>`}).join("");s.innerHTML=x+l}window.openHabitFilterModal=()=>{var s;const e=document.getElementById("habit-filter-modal"),t=document.getElementById("habit-filter-overlay"),a=document.getElementById("habit-filter-sheet");if(!e||!t||!a)return;Re=!0;const n=document.getElementById("habit-filter-month-label");n&&((s=window._plannerHabitFilter)!=null&&s.monthLabel)&&(n.textContent=window._plannerHabitFilter.monthLabel),e.classList.remove("hidden"),e.classList.add("flex"),requestAnimationFrame(()=>{t.classList.remove("opacity-0"),a.classList.remove("translate-y-full")}),wt()};window.setHabitCalendarFilter=e=>{window._plannerHabitFilterCurrentHabit=e,wt()};window.closeHabitFilterModal=()=>{Re=!1;const e=document.getElementById("habit-filter-modal"),t=document.getElementById("habit-filter-overlay"),a=document.getElementById("habit-filter-sheet");!e||!t||!a||(t.classList.add("opacity-0"),a.classList.add("translate-y-full"),setTimeout(()=>{e.classList.add("hidden"),e.classList.remove("flex")},400))};let F=null,fe=!1,kt=null,X=!1;const ce={wake_time:"input-planner-wake-time",income_dia:"input-planner-dia-income",expense_dia:"input-planner-dia-expense",income_din:"input-planner-din-income",expense_din:"input-planner-din-expense"};function Oe(e){if((F==null?void 0:F.rawDate)!==e){const t=f.getDailyLog(e);F={...qe(e,t),isNew:!t}}return F}function $t(e){for(const[t,a]of Object.entries(ce)){const n=document.getElementById(a);n&&(e[t]=n.value)}}function Ra(e){const t=e.habits.filter(a=>a.done).length;e.pct=e.restDay?100:e.habits.length?Math.round(t/e.habits.length*100):0}const Lt=e=>({wake_time:e.wake_time,rest_day:e.restDay});function Le(e,t){const a=Oe(e);t(a),Ra(a),X=!0,window.openDailyDetail(e,!0)}window.openDailyDetail=(e,t=!1)=>{const a=fe;a||(clearTimeout(kt),F=null,fe=!0);const n=Oe(e);a&&$t(n),n.isNew&&(t=!0);const s=n.date||e,o=n.rawDate||e,i=document.getElementById("day-detail-modal"),c=document.getElementById("day-detail-overlay"),d=document.getElementById("day-detail-sheet"),x=document.getElementById("day-detail-content");document.getElementById("lbl-day-title").innerText=s,document.getElementById("lbl-day-pct").innerText=n.restDay?"Dia de Descanso":`${n.pct}% Concluído${O(Lt(n),o)?" · falta a hora":""}`;const l={nervoso:"Nervoso",feliz:"Feliz",produtivo:"Produtivo",normal:"Normal",ansioso:"Ansioso",cansado:"Cansado",triste:"Triste"},u={nervoso:"border-red-500 bg-red-500/20 text-red-500",feliz:"border-green-400 bg-green-400/20 text-green-400 shadow-[0_0_15px_rgba(74,222,128,0.3)]",produtivo:"border-cyan-400 bg-cyan-400/20 text-cyan-400",normal:"border-white/50 bg-white/10 text-white",ansioso:"border-orange-400 bg-orange-400/20 text-orange-400",cansado:"border-purple-400 bg-purple-400/20 text-purple-400",triste:"border-blue-400 bg-blue-400/20 text-blue-400"},p={perfeito:"Perfeito",muito_bom:"Muito bom",bom:"Bom",mais_ou_menos:"Mais ou menos",ruim:"Ruim"},m={perfeito:"border-purple-400 bg-purple-400/20 text-purple-400 shadow-[0_0_15px_rgba(192,132,252,0.3)]",muito_bom:"border-blue-400 bg-blue-400/20 text-blue-400",bom:"border-cyan-400 bg-cyan-400/20 text-cyan-400",mais_ou_menos:"border-orange-400 bg-orange-400/20 text-orange-400",ruim:"border-red-500 bg-red-500/20 text-red-500"},_=Math.round(n.water),E=[1,2,3,4,5].map(r=>t?`<button onclick="window.setWaterForDate('${o}', ${r})" class="text-4xl transition-all duration-300 ${r<=_?"drop-shadow-[0_0_15px_rgba(34,211,238,0.6)] filter-none":"grayscale opacity-30"} hover:scale-110 active:scale-90">💧</button>`:`<span class="text-4xl transition-all duration-300 ${r<=_?"drop-shadow-[0_0_15px_rgba(34,211,238,0.6)]":"grayscale opacity-30"}">💧</span>`).join("");x.innerHTML=`
        <section class="space-y-4">
            <h3 class="text-[11px] font-bold tracking-widest uppercase ${t?"text-primary accent-text":"text-on-surface-variant/70"} pl-2">Dia</h3>
            <div class="bg-surface-container-highest rounded-3xl p-4 border border-white/5 flex items-center justify-between gap-3">
                <div>
                    <p class="font-bold text-[var(--text-primary)]">Dia de Descanso</p>
                    <p class="text-xs text-on-surface-variant">Não exige marcação das 8 rotinas.</p>
                </div>
                ${t?`<button onclick="window.setRestDayForDate('${o}', ${!n.restDay})" class="px-4 py-2 rounded-xl border font-bold text-xs uppercase tracking-widest transition-all ${n.restDay?"bg-amber-400/20 border-amber-300/40 text-amber-200":"bg-surface-highest border-white/10 text-on-surface-variant"}">${n.restDay?"Ativo":"Inativo"}</button>`:`<span class="px-3 py-2 rounded-xl border font-extrabold text-[10px] uppercase tracking-widest ${n.restDay?"bg-amber-400/20 border-amber-300/40 text-amber-200":"bg-surface-highest border-white/10 text-on-surface-variant"}">${n.restDay?"Descanso":"Normal"}</span>`}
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
                        ${Object.keys(l).map(r=>{const b=r===n.mood;return t?`<button onclick="window.setQualitativeForDate('${o}', 'mood', '${r}')" class="flex-shrink-0 px-5 py-2.5 rounded-2xl border text-sm font-bold transition-all ${b?u[r]+" opacity-100":"border-transparent bg-surface-highest text-on-surface-variant opacity-30 hover:opacity-100"}">${l[r]}</button>`:`<span class="flex-shrink-0 px-5 py-2.5 rounded-2xl border text-sm font-bold transition-all ${b?u[r]:"border-transparent bg-surface-highest text-on-surface-variant opacity-30"}">${l[r]}</span>`}).join("")}
                    </div>
                </div>

                <div class="h-px w-full bg-white/5"></div>

                <!-- Sono -->
                <div class="space-y-3">
                    <span class="text-sm font-bold text-[var(--text-primary)] block">Qualidade do Sono</span>
                    <div class="flex gap-2 overflow-x-auto hide-scrollbar pb-1 -mx-2 px-2" style="scrollbar-width:none;">
                        ${Object.keys(p).map(r=>{const b=r===n.sleep;return t?`<button onclick="window.setQualitativeForDate('${o}', 'sleep', '${r}')" class="flex-shrink-0 px-5 py-2.5 rounded-2xl border text-sm font-bold transition-all ${b?m[r]+" opacity-100":"border-transparent bg-surface-highest text-on-surface-variant opacity-30 hover:opacity-100"}">${p[r]}</button>`:`<span class="flex-shrink-0 px-5 py-2.5 rounded-2xl border text-sm font-bold transition-all ${b?m[r]:"border-transparent bg-surface-highest text-on-surface-variant opacity-30"}">${p[r]}</span>`}).join("")}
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
                        ${E}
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
                <span class="text-[10px] font-bold ${n.restDay?"text-amber-300":"text-primary accent-text"}">${n.restDay?"Descanso":`${n.habits.filter(r=>r.done).length}/${n.habits.length}`}</span>
            </div>
            <div class="bg-surface-container rounded-[32px] p-2 space-y-1 border border-white/5">
                ${n.restDay?`
                    <div class="p-4 rounded-2xl bg-amber-400/10 border border-amber-300/20 text-amber-200 text-sm font-bold text-center">
                        Dia de descanso ativo. Rotinas não são obrigatórias hoje.
                    </div>
                `:""}
                ${n.habits.map(r=>t?`
                        <div class="flex items-center justify-between p-3 rounded-2xl ${r.done?"bg-surface-highest/50":""} transition-colors cursor-pointer group active:scale-[0.98] ${n.restDay?"opacity-40 pointer-events-none":""}" onclick="window.toggleHabitForDate('${o}', '${r.id}', ${!r.done})">
                            <div class="flex items-center gap-4">
                                <div class="w-10 h-10 rounded-xl bg-surface-highest flex items-center justify-center">
                                    <span class="material-symbols-outlined text-lg ${r.done?"text-primary accent-text":"text-on-surface-variant group-hover:text-white"}" style="font-variation-settings: 'FILL' ${r.done?1:0};">task_alt</span>
                                </div>
                                <span class="text-base font-bold transition-all ${r.done?"line-through opacity-50 text-on-surface-variant":"text-[var(--text-primary)]"}">${$(r.name)}</span>
                            </div>
                            <div class="w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${r.done?"bg-primary accent-bg border-primary accent-border":"border-on-surface-variant/30 group-hover:border-white/40"}">
                                ${r.done?'<span class="material-symbols-outlined text-black font-bold mix-blend-color-burn" style="font-size:16px;">check</span>':""}
                            </div>
                        </div>`:`
                        <div class="flex items-center justify-between p-3 rounded-2xl ${r.done?"bg-surface-highest/50":"opacity-60"} transition-colors">
                            <div class="flex items-center gap-4">
                                <div class="w-10 h-10 rounded-xl bg-surface-highest flex items-center justify-center">
                                    <span class="material-symbols-outlined text-lg ${r.done?"text-primary accent-text":"text-on-surface-variant"}" style="font-variation-settings: 'FILL' ${r.done?1:0};">task_alt</span>
                                </div>
                                <span class="text-base font-bold transition-all ${r.done?"line-through text-on-surface-variant":"text-on-surface-variant"}">${$(r.name)}</span>
                            </div>
                            ${r.done?'<div class="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center"><span class="material-symbols-outlined text-primary accent-text font-bold" style="font-size:16px;">check</span></div>':""}
                        </div>`).join("")}
            </div>
        </section>

        <!-- Footer Buttons -->
        ${t?`
        <button onclick="window.saveAndCloseDailyDetail('${o}');" class="w-full h-16 rounded-[24px] bg-primary accent-bg text-black font-extrabold text-lg shadow-xl active:scale-95 transition-transform mt-6">
            Salvar e Concluir
        </button>
        `:`
        <button onclick="window.openDailyDetail('${o}', true);" class="w-full h-16 rounded-[24px] bg-surface-highest border border-white/10 text-[var(--text-primary)] font-bold text-lg active:scale-95 transition-transform mt-6 flex items-center justify-center gap-2">
            <span class="material-symbols-outlined">edit</span> Editar Dia
        </button>
        `}
    `,a||(document.getElementById("day-detail-content").scrollTop=0,i.classList.remove("hidden"),i.classList.add("flex"),requestAnimationFrame(()=>{c.classList.remove("opacity-0"),d.classList.remove("translate-y-full")}))};window.toggleHabitForDate=(e,t,a)=>{var n;if(Oe(e).restDay){(n=window.showToast)==null||n.call(window,"Dia de descanso ativo. Desative para editar hábitos.","info");return}f.updateHabit(t,a,e),Le(e,s=>{const o=s.habits.find(i=>i.id===t);o&&(o.done=a)})};window.setQualitativeForDate=(e,t,a)=>{f.updateDailyMetrics(t,a,e),Le(e,n=>{n[t]=a})};window.setWaterForDate=(e,t)=>{f.updateDailyMetrics("water",t,e),Le(e,a=>{a.water=t})};window.setRestDayForDate=(e,t)=>{f.updateDailyMetrics("rest_day",t,e),Le(e,a=>{a.restDay=t})};window.saveAndCloseDailyDetail=e=>{var a;if($t(F),O(Lt(F),e)){const n=document.getElementById(ce.wake_time);n.parentElement.classList.add("ring-2","ring-amber-300"),n.scrollIntoView({block:"center",behavior:"smooth"}),window.showToast("Informe a hora que você acordou para concluir o dia.","error");return}const t=n=>{var s;return parseFloat((s=document.getElementById(ce[n]))==null?void 0:s.value)||0};f.updateDay(e,{wake_time:((a=document.getElementById(ce.wake_time))==null?void 0:a.value)||"",income_dia:t("income_dia"),expense_dia:t("expense_dia"),income_din:t("income_din"),expense_din:t("expense_din")}),X=!0,window.closeDailyDetail()};window.closeDailyDetail=()=>{const e=F&&f.getDailyLog(F.rawDate);X&&e&&O(e,F.rawDate)&&window.showToast("Rascunho salvo. Falta a hora que acordou para o dia contar.","info");const t=document.getElementById("day-detail-modal"),a=document.getElementById("day-detail-overlay"),n=document.getElementById("day-detail-sheet");a.classList.add("opacity-0"),n.classList.add("translate-y-full"),fe=!1,kt=setTimeout(()=>{t.classList.add("hidden"),t.classList.remove("flex"),X&&J(),X=!1},500)};window.filterFullHistoryMonth=e=>{document.querySelectorAll(".history-month-btn").forEach(a=>{const n=a.dataset.monthKey===e;a.classList.toggle("bg-primary/20",n),a.classList.toggle("text-primary",n),a.classList.toggle("border-primary/30",n),a.classList.toggle("bg-white/5",!n),a.classList.toggle("text-on-surface-variant",!n)});const t=Object.entries(f.getMonthlyLogs(e)).sort((a,n)=>n[0].localeCompare(a[0])).map(([a,n])=>qe(a,n));me=e,document.getElementById("full-history-list").innerHTML=t.map(yt).join(""),document.getElementById("full-history-empty").classList.toggle("hidden",t.length>0)};window.openFullHistory=(e=window._plannerFullHistoryCurrentMonthKey)=>{const t=document.getElementById("full-history-modal"),a=document.getElementById("full-history-sheet");t.classList.remove("hidden"),t.classList.add("flex"),requestAnimationFrame(()=>{a.classList.remove("scale-95","opacity-0")}),window.filterFullHistoryMonth(e)};window.closeFullHistory=()=>{me=null;const e=document.getElementById("full-history-modal");document.getElementById("full-history-sheet").classList.add("scale-95","opacity-0"),setTimeout(()=>{e.classList.add("hidden"),e.classList.remove("flex")},300)};const qa={estudo:"📚 Estudo",hobbie:"🎮 Hobbie",crescimento:"🌱 Crescimento",trabalho:"💼 Trabalho",saude:"🏋️ Saúde",outro:"📌 Outro"},Oa={ideas:"A Iniciar",doing:"Em Progresso",done:"Feito ✅"},za={ideas:"text-on-surface-variant/60",doing:"text-blue-400",done:"text-green-400"};let ne=null,Q=null;window.openKanbanView=e=>{var d,x;const t=document.querySelector(`.kanban-card[data-card-id="${e}"]`),a=(window._kanbanAllCards||[]).find(l=>l.id===e)||{id:e,emoji:((d=t==null?void 0:t.querySelector("span.text-2xl"))==null?void 0:d.innerText)||"🎯",title:((x=t==null?void 0:t.querySelector("p"))==null?void 0:x.innerText)||"",type:"",objective:"",description:"",start:"",end:""};Q=a,document.getElementById("lbl-kv-emoji").innerText=a.emoji||"🎯",document.getElementById("lbl-kv-title").innerText=a.title||"",document.getElementById("lbl-kv-type").innerText=qa[a.type]||"";const n=[];a.objective&&n.push(`
        <div class="bg-surface-container-highest rounded-3xl px-5 py-4 border border-white/5 space-y-1">
            <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest block">Objetivo</span>
            <p class="font-bold text-[var(--text-primary)] text-base leading-snug">${$(a.objective)}</p>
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
        </div>`);const s=za[a.progress]||"text-on-surface-variant/60";n.push(`
        <div class="bg-surface-container-highest rounded-3xl px-5 py-4 border border-white/5 flex items-center justify-between">
            <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest">Progresso</span>
            <span class="font-bold text-sm ${s}">${Oa[a.progress]||"A Iniciar"}</span>
        </div>`),a.description&&n.push(`
        <div class="bg-surface-container-highest rounded-3xl px-5 py-4 border border-white/5 space-y-2">
            <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest block">Descrição</span>
            <p class="text-[var(--text-primary)] text-sm leading-relaxed">${$(a.description)}</p>
        </div>`),document.getElementById("kanban-view-content").innerHTML=n.join("")||'<p class="text-center text-on-surface-variant/30 text-sm py-8">Sem detalhes adicionados.</p>';const o=document.getElementById("kanban-view-modal"),i=document.getElementById("kanban-view-overlay"),c=document.getElementById("kanban-view-sheet");o.classList.remove("hidden"),o.classList.add("flex"),requestAnimationFrame(()=>{i.classList.remove("opacity-0"),c.classList.remove("translate-y-full")})};window.closeKanbanView=()=>{const e=document.getElementById("kanban-view-modal"),t=document.getElementById("kanban-view-overlay"),a=document.getElementById("kanban-view-sheet");t.classList.add("opacity-0"),a.classList.add("translate-y-full"),setTimeout(()=>{e.classList.add("hidden"),e.classList.remove("flex")},500)};window.openKanbanEditFromView=()=>{window.closeKanbanView(),setTimeout(()=>{window.openKanbanForm(Q==null?void 0:Q.id,Q)},200)};window.openKanbanForm=(e,t)=>{const a=document.getElementById("kanban-form-modal"),n=document.getElementById("kanban-form-overlay"),s=document.getElementById("kanban-form-sheet");if(document.querySelectorAll(".kanban-type-btn").forEach(o=>{o.classList.remove("border-primary","bg-primary/20","text-primary"),o.classList.add("border-white/10","bg-surface-highest","text-on-surface-variant")}),document.querySelectorAll(".kanban-progress-btn").forEach(o=>{o.classList.remove("border-blue-400","bg-blue-400/20","text-blue-400"),o.classList.add("border-white/10","bg-surface-highest","text-on-surface-variant")}),e&&t){if(ne=e,document.getElementById("lbl-kanban-form-title").innerText="Editar Card",document.getElementById("btn-kanban-delete").classList.remove("hidden"),document.getElementById("kanban-emoji").value=t.emoji||"",document.getElementById("kanban-title").value=t.title||"",document.getElementById("kanban-objective").value=t.objective||"",document.getElementById("kanban-description").value=t.description||"",document.getElementById("kanban-start").value=t.start||"",document.getElementById("kanban-end").value=t.end||"",t.type){const c=document.querySelector(`.kanban-type-btn[data-val="${t.type}"]`);c&&window.setKanbanType(c)}const o=t.progress||"ideas",i=document.querySelector(`.kanban-progress-btn[data-val="${o}"]`);i&&window.setKanbanProgress(i)}else{ne=null,document.getElementById("lbl-kanban-form-title").innerText="Novo Card",document.getElementById("btn-kanban-delete").classList.add("hidden"),document.getElementById("kanban-emoji").value="",document.getElementById("kanban-title").value="",document.getElementById("kanban-objective").value="",document.getElementById("kanban-description").value="",document.getElementById("kanban-start").value="",document.getElementById("kanban-end").value="";const o=document.querySelector('.kanban-progress-btn[data-val="ideas"]');o&&window.setKanbanProgress(o)}a.classList.remove("hidden"),a.classList.add("flex"),requestAnimationFrame(()=>{n.classList.remove("opacity-0"),s.classList.remove("translate-y-full")})};window.closeKanbanForm=()=>{const e=document.getElementById("kanban-form-modal"),t=document.getElementById("kanban-form-overlay"),a=document.getElementById("kanban-form-sheet");t.classList.add("opacity-0"),a.classList.add("translate-y-full"),setTimeout(()=>{e.classList.add("hidden"),e.classList.remove("flex")},400)};window.setKanbanType=e=>{document.querySelectorAll(".kanban-type-btn").forEach(t=>{t.classList.remove("border-primary","bg-primary/20","text-primary"),t.classList.add("border-white/10","bg-surface-highest","text-on-surface-variant")}),e.classList.remove("border-white/10","bg-surface-highest","text-on-surface-variant"),e.classList.add("border-primary","bg-primary/20","text-primary")};window.setKanbanProgress=e=>{document.querySelectorAll(".kanban-progress-btn").forEach(t=>{t.classList.remove("border-blue-400","bg-blue-400/20","text-blue-400"),t.classList.add("border-white/10","bg-surface-highest","text-on-surface-variant")}),e.classList.remove("border-white/10","bg-surface-highest","text-on-surface-variant"),e.classList.add("border-blue-400","bg-blue-400/20","text-blue-400")};window.saveKanbanForm=()=>{var s,o;const e=document.getElementById("kanban-title").value.trim();if(!e){document.getElementById("kanban-title").focus();return}const t={id:ne||Date.now().toString(),emoji:document.getElementById("kanban-emoji").value,title:e,type:((s=document.querySelector(".kanban-type-btn.text-primary"))==null?void 0:s.dataset.val)||"",start:document.getElementById("kanban-start").value,end:document.getElementById("kanban-end").value,objective:document.getElementById("kanban-objective").value,description:document.getElementById("kanban-description").value},a=((o=document.querySelector(".kanban-progress-btn.text-blue-400"))==null?void 0:o.dataset.val)||"ideas";let n=f.getKanbanData();["ideas","doing","done"].forEach(i=>{n[i]=n[i].filter(c=>c.id!==t.id)}),n[a].unshift(t),f.saveKanbanData(n),window.closeKanbanForm(),setTimeout(()=>J(),400)};window.deleteKanbanCard=()=>{if(ne&&confirm("Tem certeza que deseja excluir este card?")){let e=f.getKanbanData();["ideas","doing","done"].forEach(t=>{e[t]=(e[t]||[]).filter(a=>a.id!==ne)}),f.saveKanbanData(e),window.closeKanbanForm(),setTimeout(()=>J(),400)}};function Ka(){let e=null;const t=document.querySelectorAll(".kanban-card"),a=document.querySelectorAll(".kanban-column");t.forEach(n=>{n.addEventListener("dragstart",function(s){e=this,setTimeout(()=>this.classList.add("opacity-30","scale-95"),0)}),n.addEventListener("dragend",function(){setTimeout(()=>{this.classList.remove("opacity-30","scale-95"),e=null},0)})}),a.forEach(n=>{n.addEventListener("dragover",function(s){s.preventDefault()}),n.addEventListener("dragenter",function(s){s.preventDefault(),this.classList.add("border-primary/50","bg-white/5")}),n.addEventListener("dragleave",function(){this.classList.remove("border-primary/50","bg-white/5")}),n.addEventListener("drop",function(){if(this.classList.remove("border-primary/50","bg-white/5"),e){const s=this.querySelector(".kanban-empty-state");s&&s.remove(),this.prepend(e);const o=e.dataset.cardId,i=this.dataset.column;if(o&&i){let c=f.getKanbanData(),d=null;["ideas","doing","done"].forEach(x=>{const l=(c[x]||[]).findIndex(u=>u.id===o);l>=0&&(d=c[x].splice(l,1)[0])}),d&&(c[i]||(c[i]=[]),c[i].unshift(d),f.saveKanbanData(c))}}})})}let ge={},Me=0;function ee(e){return new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"}).format(e)}function ve(e){return e>0?"text-green-400":e<0?"text-red-400":"text-on-surface-variant"}function Ga(e){const[t,a,n]=e.split("-").map(Number),s=new Date(t,a-1,n),o=["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"],i=["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"];return`${o[s.getDay()]}, ${String(n).padStart(2,"0")} ${i[a-1]}`}function Wa(e,t,a){const n=ve(e),s=ve(t);return`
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
                <p class="text-2xl font-extrabold ${n}">${ee(e)}</p>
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
                <p class="text-2xl font-extrabold ${s}">${ee(t)}</p>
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
                <p class="text-2xl font-extrabold text-amber-400">${ee(a)}</p>
                <p class="text-xs text-on-surface-variant/60 mt-1">Valor definido manualmente</p>
            </div>
        </div>
    </section>
    `}function _t(){const e=document.createElement("div");e.id="fin-modals-host",e.innerHTML=`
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
    `,document.body.appendChild(e)}function Dt(e){const t=document.getElementById(e);t.classList.remove("hidden"),t.classList.add("flex"),requestAnimationFrame(()=>{document.getElementById(`${e}-overlay`).classList.remove("opacity-0"),document.getElementById(`${e}-sheet`).classList.remove("translate-y-full")})}function Et(e){document.getElementById(`${e}-overlay`).classList.add("opacity-0"),document.getElementById(`${e}-sheet`).classList.add("translate-y-full"),setTimeout(()=>{const t=document.getElementById(e);t.classList.add("hidden"),t.classList.remove("flex")},500)}function Va(e){const t=e==="dia",a=document.getElementById("fin-detail-title"),n=document.getElementById("fin-detail-icon"),s=document.getElementById("fin-detail-content");t?(a.textContent="Dia a Dia",n.className="w-9 h-9 rounded-xl bg-blue-500/15 flex items-center justify-center flex-none",n.innerHTML='<span class="material-symbols-outlined text-blue-400" style="font-size:18px">wallet</span>'):(a.textContent="Meu Dinheiro",n.className="w-9 h-9 rounded-xl bg-violet-500/15 flex items-center justify-center flex-none",n.innerHTML='<span class="material-symbols-outlined text-violet-400" style="font-size:18px">savings</span>');const o=t?"income_dia":"income_din",i=t?"expense_dia":"expense_din",c=Object.entries(ge).filter(([,b])=>Number(b[o]||0)>0||Number(b[i]||0)>0).sort((b,v)=>v[0].localeCompare(b[0]));if(c.length===0){s.innerHTML=`
            <div class="flex flex-col items-center justify-center h-48 gap-3">
                <span class="material-symbols-outlined text-on-surface-variant/30" style="font-size:44px">receipt_long</span>
                <p class="text-sm text-on-surface-variant/60">Nenhuma movimentação registrada</p>
            </div>
        `;return}const d=c.reduce((b,[,v])=>b+Number(v[o]||0),0),x=c.reduce((b,[,v])=>b+Number(v[i]||0),0),l=d-x,u=ve(l),p=t?"text-blue-400":"text-violet-400",m="1fr 80px 80px 84px",_=`
        <div class="grid items-center gap-2 px-3 py-2 border-b border-white/10 mb-1 sticky top-0 bg-surface-container-low z-10"
             style="grid-template-columns:${m}">
            <span class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/50">Data</span>
            <span class="text-[10px] font-bold uppercase tracking-widest ${p} text-right">Ganho</span>
            <span class="text-[10px] font-bold uppercase tracking-widest text-red-400 text-right">Gasto</span>
            <span class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/50 text-right">Saldo</span>
        </div>
    `,E=c.map(([b,v])=>{const k=Number(v[o]||0),y=Number(v[i]||0),L=k-y,S=ve(L),j=L>0?"+":"",g=Ga(b),T=M=>M>0?M.toLocaleString("pt-BR",{minimumFractionDigits:2}):'<span class="text-on-surface-variant/30">—</span>';return`
            <div class="grid items-center gap-2 px-3 py-3 border-b border-white/5
                        hover:bg-white/[0.03] active:bg-white/[0.06] transition-colors"
                 style="grid-template-columns:${m}">
                <span class="text-sm font-extrabold text-[var(--text-primary)] leading-none">${g}</span>
                <span class="text-xs font-bold ${p} text-right">${T(k)}</span>
                <span class="text-xs font-bold text-red-400 text-right">${T(y)}</span>
                <span class="text-xs font-extrabold ${S} text-right">${L!==0?j+ee(L).replace("R$ ",""):"—"}</span>
            </div>
        `}).join(""),r=`
        <div class="grid items-center gap-2 px-3 py-3 mt-1 bg-surface-container rounded-2xl border border-white/5"
             style="grid-template-columns:${m}">
            <span class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60">Total</span>
            <span class="text-xs font-extrabold ${p} text-right">${d>0?d.toLocaleString("pt-BR",{minimumFractionDigits:2}):"—"}</span>
            <span class="text-xs font-extrabold text-red-400 text-right">${x>0?x.toLocaleString("pt-BR",{minimumFractionDigits:2}):"—"}</span>
            <span class="text-xs font-extrabold ${u} text-right">${l!==0?(l>0?"+":"")+ee(l).replace("R$ ",""):"—"}</span>
        </div>
    `;s.innerHTML=_+E+r}window.openFinDetailModal=e=>{ge=f.getAllDailyLogs(),document.getElementById("fin-modals-host")||_t(),Va(e),Dt("fin-detail-modal")};window.closeFinDetailModal=()=>Et("fin-detail-modal");window.openEmergencyEditModal=()=>{const e=document.getElementById("input-emergency-fund");e&&(e.value=Me>0?Me.toFixed(2):""),Dt("emergency-edit-modal")};window.closeEmergencyEditModal=()=>Et("emergency-edit-modal");window.saveEmergencyFund=()=>{const e=document.getElementById("input-emergency-fund"),t=parseFloat(e==null?void 0:e.value)||0;f.saveEmergencyFund(t),window.closeEmergencyEditModal(),setTimeout(()=>It(),520),window.showToast("Reserva de emergência atualizada","success")};function It(){const e=document.getElementById("finances-root"),t=f.getAllDailyLogs(),a=f.getEmergencyFund();ge=t,Me=a;const{diaBalance:n,dinheiroBalance:s}=nt(ge);e.innerHTML=Wa(n,s,a);const o=document.getElementById("fin-modals-host");o&&o.remove(),_t()}const Ja=["wb_sunny","fitness_center","coffee","restaurant","school","menu_book","restaurant_menu","edit_note","self_improvement","directions_run","bedtime","water_drop","favorite","psychology","music_note","code","brush","local_library","sports_soccer","hiking","spa","timer"];function Bt(){const e=document.getElementById("settings-root"),t=f.getSettings(),a=[{name:"Verde (Default)",hex:"#72fe8f"},{name:"Azul",hex:"#4da6ff"},{name:"Roxo",hex:"#d48bff"},{name:"Vermelho",hex:"#ff5c5c"}];e.innerHTML=`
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
    `}function ze(){const e=N(),t=Ja.map(a=>`<button data-icon="${a}" onclick="window._habitIconPick('${a}', this)" class="habit-icon-opt w-10 h-10 rounded-xl border border-white/10 bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary/40 transition-all">
            <span class="material-symbols-outlined text-lg">${a}</span>
        </button>`).join("");return`
        <div class="space-y-4">
            <div class="space-y-2" id="habits-list-editable">
                ${e.map((a,n)=>`
                <div class="flex items-center gap-3 p-3 bg-surface-container rounded-2xl border border-white/5">
                    <div class="w-10 h-10 rounded-xl bg-surface-highest flex items-center justify-center flex-shrink-0">
                        <span class="material-symbols-outlined text-lg text-primary accent-text">${a.icon||"check_circle"}</span>
                    </div>
                    <span class="flex-1 font-bold text-sm text-[var(--text-primary)]">${$(a.name)}</span>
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
                    <span class="text-[11px] font-bold tracking-widest uppercase text-on-surface-variant/60">${N().length} hábitos ativos</span>
                </div>
                <button onclick="window.closeHabitsManager()" class="w-10 h-10 rounded-full bg-surface-highest flex items-center justify-center text-on-surface-variant hover:text-white transition-colors">
                    <span class="material-symbols-outlined">close</span>
                </button>
            </div>
            <div class="flex-1 overflow-y-auto px-6 py-6 pb-12 hide-scrollbar">
                ${ze()}
            </div>
        </div>
    `,e.classList.remove("hidden"),e.classList.add("flex"),requestAnimationFrame(()=>{document.getElementById("hm-overlay").classList.remove("opacity-0"),document.getElementById("hm-sheet").classList.remove("translate-y-full")}),window._habitIconPick("check_circle",null)};window.closeHabitsManager=()=>{const e=document.getElementById("habits-manager-modal"),t=document.getElementById("hm-overlay"),a=document.getElementById("hm-sheet");e&&(t.classList.add("opacity-0"),a.classList.add("translate-y-full"),setTimeout(()=>{e.classList.add("hidden"),e.classList.remove("flex")},500))};window._habitIconPick=(e,t)=>{document.querySelectorAll(".habit-icon-opt").forEach(s=>{s.classList.remove("border-primary","bg-primary/20","text-primary"),s.classList.add("border-white/10","bg-surface-container","text-on-surface-variant")});const a=t||document.querySelector(`.habit-icon-opt[data-icon="${e}"]`);a&&(a.classList.add("border-primary","bg-primary/20","text-primary"),a.classList.remove("border-white/10","bg-surface-container","text-on-surface-variant"));const n=document.getElementById("new-habit-icon");n&&(n.value=e)};window._addHabit=()=>{const e=document.getElementById("new-habit-name"),t=document.getElementById("new-habit-icon"),a=e==null?void 0:e.value.trim();if(!a){e==null||e.focus();return}const n=(t==null?void 0:t.value)||"check_circle",s=a.toLowerCase().replace(/\s+/g,"_").replace(/[^a-z0-9_]/g,"")+"_"+Date.now();Fe().push({id:s,name:a,icon:n,createdAt:A()}),e&&(e.value="");const o=document.getElementById("habits-manager-modal"),i=o==null?void 0:o.querySelector(".flex-1.overflow-y-auto");i&&(i.innerHTML=ze()),window._habitIconPick("check_circle",null)};window._removeHabit=e=>{var s;if(N().length<=1){(s=window.showToast)==null||s.call(window,"Você precisa ter pelo menos 1 hábito.","error");return}const t=Fe().find(o=>o.id===e);t&&(t.deletedAt=A());const a=document.getElementById("habits-manager-modal"),n=a==null?void 0:a.querySelector(".flex-1.overflow-y-auto");n&&(n.innerHTML=ze())};window._saveHabits=()=>{var e,t,a;f.saveHabits(Fe()),window.closeHabitsManager(),(e=window.showToast)==null||e.call(window,"Hábitos salvos com sucesso!","info"),((t=window.app)==null?void 0:t.currentTab)==="tab-dashboard"?z():((a=window.app)==null?void 0:a.currentTab)==="tab-planner"&&J()};window.changeAccentColor=e=>{f.saveSettings({accent_color:e}),tt(e),Bt()};function Ya(){let e=document.getElementById("app-toast-host");return e||(e=document.createElement("div"),e.id="app-toast-host",e.className="app-toast-host",document.body.appendChild(e)),e}window.showToast=(e,t="info")=>{const a=Ya(),n=document.createElement("div");n.className=`app-toast app-toast-${t}`,n.setAttribute("role","status"),n.setAttribute("aria-live","polite"),n.textContent=e,a.appendChild(n),requestAnimationFrame(()=>n.classList.add("show")),setTimeout(()=>{n.classList.remove("show"),setTimeout(()=>n.remove(),220)},2400)};class Qa{constructor(t){this.user=t,this.selectTab("tab-dashboard");const a={weekday:"short",day:"numeric",month:"short"};let n=new Date().toLocaleDateString("pt-BR",a);n=n.replace(".","").replace(" de "," ").replace(".",""),document.getElementById("header-date").textContent=n;const s=document.getElementById("user-avatar");s&&(s.innerHTML=this.user.photoURL?`<img src="${$(this.user.photoURL)}" alt="User Avatar" class="w-full h-full object-cover">`:"")}getGreetingMeta(){const t=new Date().getHours();return t>=5&&t<12?{text:"Bom dia",icon:"wb_sunny",iconClass:"text-amber-300"}:t>=12&&t<18?{text:"Boa tarde",icon:"partly_cloudy_day",iconClass:"text-orange-300"}:{text:"Boa noite",icon:"dark_mode",iconClass:"text-blue-300"}}buildDashboardTitle(){const t=this.getGreetingMeta(),a=this.user.displayName?this.user.displayName.split(" ")[0]:"Usuário";return`<span class='inline-flex items-center gap-1.5 text-xl accent-text'><span>${t.text}</span><span class='material-symbols-outlined ${t.iconClass}' style="font-size: 19px; font-variation-settings: 'FILL' 1;">${t.icon}</span></span><br/>${$(a)}`}async signOut(){confirm("Tem certeza que deseja sair da sua conta?")&&await et()}selectTab(t){this.currentTab=t,document.querySelectorAll(".tab-content").forEach(a=>a.classList.toggle("active",a.id===t)),document.querySelectorAll(".nav-item").forEach(a=>{const n=a.dataset.target===t;a.classList.toggle("accent-text",n),a.querySelector(".material-symbols-outlined").classList.toggle("filled",n),n&&(document.getElementById("header-title").innerHTML=t==="tab-dashboard"?this.buildDashboardTitle():a.dataset.title)}),this.renderTab(t)}renderTab(t){switch(t){case"tab-dashboard":z();break;case"tab-planner":J();break;case"tab-finances":It();break;case"tab-settings":Bt();break}}}function St(){sa(f.getHabits());const e=f.getSettings();tt(e.accent_color||"#72fe8f"),oa(e.wake_rule_start)}f.onWriteError=()=>{var t;St(),window.showToast("Não foi possível salvar. A alteração foi desfeita.","error"),[...document.querySelectorAll('[id$="-modal"]')].some(a=>!a.classList.contains("hidden"))||(t=window.app)==null||t.renderTab(window.app.currentTab)};function Ua(){document.querySelectorAll(".nav-item").forEach(a=>{a.addEventListener("click",()=>{const{target:n}=a.dataset;window.app&&n!==window.app.currentTab&&window.app.selectTab(n)})});let e=0;const t=document.getElementById("main-header");window.addEventListener("scroll",()=>{const a=window.pageYOffset;a>60&&a>e?(t.classList.add("-translate-y-full","opacity-0"),t.classList.remove("shadow-[0_10px_40px_-10px_rgba(0,0,0,0.04)]")):(t.classList.remove("-translate-y-full","opacity-0"),a>10&&t.classList.add("shadow-[0_10px_40px_-10px_rgba(0,0,0,0.04)]")),e=a})}document.addEventListener("DOMContentLoaded",()=>{const e=document.getElementById("auth-screen"),t=document.getElementById("auth-loading"),a=document.getElementById("auth-login-box"),n=document.getElementById("btn-login-google"),s=document.getElementById("app-container"),o=document.getElementById("main-header"),i=document.getElementById("bottom-nav");let c=null;Ua(),n.addEventListener("click",async()=>{var d;try{await Wt()}catch(x){console.error("Erro no login com google:",x),(d=window.showToast)==null||d.call(window,"Erro ao realizar login. Tente novamente.","error")}}),Kt(async d=>{var x;if(d){try{await f.init(d.uid)}catch(l){console.error("[DB] Erro ao carregar os dados:",l),window.showToast("Não foi possível carregar seus dados. Tente entrar novamente.","error"),await et();return}if(((x=Gt())==null?void 0:x.uid)!==d.uid)return;f.getSettings().wake_rule_start||f.saveSettings({wake_rule_start:A()}),St(),s.classList.remove("opacity-0","pointer-events-none"),o.classList.remove("opacity-0","pointer-events-none"),i.classList.remove("opacity-0","pointer-events-none","translate-y-full"),document.body.classList.remove("overflow-hidden"),window.app?window.app.renderTab(window.app.currentTab):window.app=new Qa(d),e.classList.add("opacity-0","pointer-events-none"),c=setTimeout(()=>e.classList.add("hidden"),500)}else f.dispose(),clearTimeout(c),e.classList.remove("hidden","opacity-0","pointer-events-none"),t.classList.add("hidden"),a.classList.remove("hidden"),s.classList.add("opacity-0","pointer-events-none"),o.classList.add("opacity-0","pointer-events-none"),i.classList.add("opacity-0","pointer-events-none","translate-y-full"),window.app=null})});
