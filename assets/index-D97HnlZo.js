import{i as ba,g as fa,a as xa,c as ga,G as ha,o as va,u as wa,r as Fe,s as ya,b as $a,d as ka}from"./firebase-BO2X1JHT.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function a(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=a(s);fetch(s.href,o)}})();const La={apiKey:"AIzaSyBIlCbxhxEucKdBNyMWEwRuFOpEo0dVQx8",authDomain:"equilibrioprodutivo-app.firebaseapp.com",databaseURL:"https://equilibrioprodutivo-app-default-rtdb.firebaseio.com",projectId:"equilibrioprodutivo-app",storageBucket:"equilibrioprodutivo-app.firebasestorage.app",messagingSenderId:"785521986199",appId:"1:785521986199:web:449d7fe7979e0aad8db7d2",measurementId:"G-2FZ69XYWZJ"},vt=ba(La),_e=fa(vt),Ne=xa(vt),_a=e=>va(_e,e),Ea=()=>_e.currentUser,Sa=()=>ga(_e,new ha),wt=()=>ka(_e),Da={listen:(e,t,a)=>$a(Fe(Ne,e),t,a),set:(e,t)=>ya(Fe(Ne,e),t),update:(e,t)=>wa(Fe(Ne,e),t)},Ma={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},f=e=>String(e??"").replace(/[&<>"']/g,t=>Ma[t]);function yt(e){var n;const t=(n=e.match(/^#(..)(..)(..)$/))==null?void 0:n.slice(1).map(s=>parseInt(s,16));if(!t)return;const{style:a}=document.documentElement;a.setProperty("--accent-color",e),a.setProperty("--accent-color-rgb",t.join(", "))}function D(e=new Date){const t=String(e.getMonth()+1).padStart(2,"0"),a=String(e.getDate()).padStart(2,"0");return`${e.getFullYear()}-${t}-${a}`}const F=e=>{const[t,a,n]=e.split("-").map(Number);return new Date(t,a-1,n)};function _(e,t){const a=F(e);return a.setDate(a.getDate()+t),D(a)}const G=e=>[0,6].includes(F(e).getDay()),N=e=>_(e,-((F(e).getDay()+6)%7)),Ta="equilibrio_produtivo_data",st={daily_logs:{},finances:{transactions:[],balance:0},learning:[],kanban:{ideas:[],doing:[],done:[]},settings:{accent_color:"#72fe8f"}};function ja(){const e=localStorage.getItem(Ta);if(!e)return JSON.parse(JSON.stringify(st));try{const t=JSON.parse(e);return{daily_logs:t.daily_logs||{},finances:t.finances||{transactions:[],balance:0},learning:Array.isArray(t.learning)?t.learning:[],kanban:t.kanban||{ideas:[],doing:[],done:[]},settings:t.settings||{accent_color:"#72fe8f"}}}catch{return JSON.parse(JSON.stringify(st))}}const Ia={habits:{},mood:null,sleep:null,water:0,rest_day:!1},de=e=>e?Object.values(e).filter(Boolean):[];function Ba(e){let t=null,a=null,n=null;const s=l=>a?a.child(l).val():null,o=l=>{if(!t)throw new Error("Usuário não autenticado");return`users/${t}/${l}`},r=l=>l.then(()=>!0,p=>{var b;return console.error("[DB] Erro ao gravar",p),(b=c.onWriteError)==null||b.call(c,p),!1}),i=(l,p)=>r(e.set(o(l),p)),u=(l,p)=>r(e.update(o(l),p)),c={onWriteError:null,init:async l=>{c.dispose(),t=l;const p=`users/${l}`;await new Promise((b,g)=>{n=e.listen(p,$=>{a=$,b()},g)}),t===l&&!a.exists()&&r(e.set(p,ja()))},dispose:()=>{n==null||n(),n=null,a=null,t=null},getSettings:()=>s("settings")||{accent_color:"#72fe8f"},saveSettings:l=>u("settings",l),getHabits:()=>s("settings/habits"),saveHabits:l=>i("settings/habits",l),getDailyLog:l=>s(`daily_logs/${l}`),getDayLog:l=>({...Ia,habits:{},...c.getDailyLog(l)}),getAllDailyLogs:()=>s("daily_logs")||{},getMonthlyLogs:l=>Object.fromEntries(Object.entries(c.getAllDailyLogs()).filter(([p])=>p.startsWith(l))),updateHabit:(l,p,b=D())=>u(`daily_logs/${b}/habits`,{[l]:p}),updateDailyMetrics:(l,p,b=D())=>u(`daily_logs/${b}`,{[l]:p}),updateDay:(l,p)=>u(`daily_logs/${l}`,p),getEmergencyFund:()=>Number(s("finances/emergency_fund")||0),saveEmergencyFund:l=>i("finances/emergency_fund",Number(l)),getLibrary:()=>de(s("learning")),saveLibraryItem:l=>{const p=c.getLibrary(),b=p.findIndex(g=>g.id===l.id);return b>=0?p[b]=l:p.push(l),i("learning",p)},deleteLibraryItem:l=>i("learning",c.getLibrary().filter(p=>p.id!==l)),getKanbanData:()=>{const l=s("kanban")||{};return{ideas:de(l.ideas),doing:de(l.doing),done:de(l.done)}},saveKanbanData:l=>i("kanban",l)};return c}const x=Ba(Da),$t=[{id:"wakeup_early",name:"Acordar cedo",icon:"wb_sunny"},{id:"gym",name:"Academia",icon:"fitness_center"},{id:"breakfast",name:"Café da manhã",icon:"coffee"},{id:"lunch",name:"Almoço",icon:"restaurant"},{id:"study_dio",name:"Estudos DIO",icon:"school"},{id:"reading",name:"Leitura",icon:"menu_book"},{id:"dinner",name:"Janta",icon:"restaurant_menu"},{id:"fill_notion",name:"Preencher Notion",icon:"edit_note"}];let Ee=$t;const Aa=e=>{Ee=e||structuredClone($t)},Ke=()=>Ee,re=()=>Ee.filter(e=>!e.deletedAt),kt=(e,t)=>(!e.createdAt||e.createdAt<=t)&&(!e.deletedAt||t<e.deletedAt),Ve=e=>Ee.filter(t=>kt(t,e));function U(e,t){if(!e)return 0;if(e.rest_day)return 100;const a=Ve(t);if(!a.length)return 0;const n=a.filter(s=>{var o;return(o=e.habits)==null?void 0:o[s.id]}).length;return Math.round(n/a.length*100)}const P=80;let Ce=null;const Fa=e=>{Ce=e||null},ie=(e,t)=>!!Ce&&t>=Ce&&!(e!=null&&e.rest_day)&&!(e!=null&&e.wake_time),Se=(e,t)=>!!e&&!e.rest_day&&!ie(e,t)&&U(e,t)>=P,Lt=(e,t)=>Se(e,t)&&U(e,t)===100;function Na(e,t){let a=0,n=0;const s=Object.keys(e).sort()[0];for(let o=s;o&&o<=t;o=_(o,1)){const r=e[o];Se(r,o)?n=Math.max(n,++a):!(r!=null&&r.rest_day)&&!G(o)&&o!==t&&(a=0)}return{current:a,record:n}}function Ca(e,t){let a=0;for(;a<t&&Math.round(a/t*100)<P;)a++;return Math.max(0,a-e)}const Ha={perfeito:5,muito_bom:4,bom:3,mais_ou_menos:2,ruim:1},Oa={feliz:5,produtivo:4,normal:3,cansado:2,ansioso:2,triste:1,nervoso:1};function _t(e,t){const a=e.map(s=>t[s]).filter(Boolean);if(!a.length)return"—";const n=Math.round(a.reduce((s,o)=>s+o,0)/a.length);return Object.keys(t).find(s=>t[s]===n)}const Pa=e=>_t(e.map(t=>t.sleep),Ha),Ra=e=>_t(e.map(t=>t.mood),Oa);function Et(e){const t=Object.values(e||{}),a=n=>t.reduce((s,o)=>s+Number(o[`income_${n}`]||0)-Number(o[`expense_${n}`]||0),0);return{diaBalance:a("dia"),dinheiroBalance:a("din")}}function ot(e,t){const a=o=>t.reduce((r,i)=>{var u;return r+Number(((u=e[i])==null?void 0:u[`expense_${o}`])||0)},0),n=a("dia"),s=a("din");return{dia:n,din:s,total:n+s}}const qa=4,za=5,rt=2,St=20,W=80,xe=50,R=e=>Array.from({length:7},(t,a)=>_(e,a));function Wa(e,t,{allLogs:a,today:n,firstDate:s}){var r;const o=a[t];return kt(e,t)?o!=null&&o.rest_day?"rest":(r=o==null?void 0:o.habits)!=null&&r[e.id]?"done":t>=n?"pending":G(t)||!s||t<s?"off":"miss":"off"}function it(e,t,a){const n=t.map(o=>Wa(e,o,a)),s=n.filter(o=>o==="done").length;return{states:n,done:s,total:s+n.filter(o=>o==="miss").length}}function He(e,{allLogs:t,today:a,firstDate:n}){return e.filter(s=>{const o=t[s];return o!=null&&o.rest_day||!n||s<n||s>a?!1:Se(o,s)||s<a&&!G(s)})}function Oe(e,t){return e.length?Math.round(e.reduce((a,n)=>a+U(t[n],n),0)/e.length):null}const pe=e=>{const[t,a]=e.split(":").map(Number);return t*60+a},Pe=e=>`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`;function Ka(e,t){const a=t.map(n=>{var s;return(s=e[n])==null?void 0:s.wake_time}).filter(Boolean).map(pe);return a.length?Math.round(a.reduce((n,s)=>n+s,0)/a.length):null}function Va(e,t){const a=t.map(n=>{var s;return Number(((s=e[n])==null?void 0:s.water)||0)}).filter(Boolean);return a.length?Math.round(a.reduce((n,s)=>n+s,0)/a.length*10)/10:null}function lt(e,t){const a=t.map(s=>e[s]).filter(Boolean),n=s=>s==="—"?null:s;return{wake:Ka(e,t),sleep:n(Pa(a)),mood:n(Ra(a)),water:Va(e,t)}}function Ga({done:e,total:t},a){if(!t)return"unknown";const n=e/t*100;return n>=W?"good":n<xe||a!==null&&a<=-St?"below":"medium"}const Dt=(e,t)=>({allLogs:e,today:t,firstDate:Object.keys(e).sort()[0]});function Mt(e,{dates:t,previousDates:a,baselineDates:n},s){const o=Dt(e,s),r=re().map(d=>{const v=it(d,t,o),S=it(d,n,o),T=S.total>=za?Math.round(S.done/S.total*100):null,k=T!==null&&v.total>=rt?Math.round((v.done/v.total-S.done/S.total)*100):null;return{id:d.id,name:d.name,...v,baselinePct:T,change:k,status:Ga(v,k),daysLeft:t.filter((Z,q)=>v.states[q]==="pending"&&!G(Z)).length,canMarkToday:v.states[t.indexOf(s)]==="pending"}}),i=d=>r.filter(v=>v.status===d),u=d=>d.done/d.total,c=(d,v)=>u(d)-u(v)||(d.change??0)-(v.change??0),l=i("below").sort(c),p=i("medium").sort(c),b=He(t,o),[g]=b.map(d=>({date:d,pct:U(e[d],d)})).filter(d=>d.pct>=P).sort((d,v)=>v.pct-d.pct),[$]=r.filter(d=>d.change>=St).sort((d,v)=>v.change-d.change),M=t.at(-1)>s,h=M?t.filter(d=>d<=s).length:a.length;return{pct:Oe(b,e),previousPct:Oe(He(a,o),e),habits:r,below:l,medium:p,good:i("good"),unknown:i("unknown"),focus:l[0]||p[0]||null,countedDays:b.length,streakDays:b.filter(d=>Se(e[d],d)).length,perfectDays:b.filter(d=>Lt(e[d],d)).length,bestDay:g||null,everyDay:r.filter(d=>d.total>=rt&&d.done===d.total),mostImproved:$||null,routine:lt(e,t),previousRoutine:lt(e,a),money:ot(e,t),previousMoney:ot(e,a.slice(0,h)),inProgress:M}}function Ge(e,t,a){const n=Array.from({length:qa},(s,o)=>R(_(t,-7*(o+1))));return{monday:t,...Mt(e,{dates:R(t),previousDates:n[0],baselineDates:n.flat()},a)}}const Ua=(e,t,a)=>Oe(He(R(t),Dt(e,a)),e);function Tt(e){const t=N(e);return e<=_(t,1)?_(t,-7):t}const Ya=e=>e.length===1?e[0].name:e.length===2?`${e[0].name} e ${e[1].name}`:`${e[0].name} e mais ${e.length-1}`,Ja=5,Y={week:{inThis:"nesta semana",previous:"semana anterior",ofPrevious:"da semana anterior",toPrevious:"à semana anterior",average:"Média da semana, comparada à anterior.",perfect:"Semana perfeita!",strong:"Semana forte.",almost:"Falta pouco para uma semana forte.",hard:"Foi uma semana difícil. A próxima começa do zero.",inCurrent:"Na semana atual",inNext:"Na próxima semana",countsFor:"para esta semana",close:"fecha a semana"},month:{inThis:"neste mês",previous:"mês anterior",ofPrevious:"do mês anterior",toPrevious:"ao mês anterior",average:"Média do mês, comparada à do anterior.",perfect:"Mês perfeito!",strong:"Mês forte.",almost:"Falta pouco para um mês forte.",hard:"Foi um mês difícil. O próximo começa do zero.",inCurrent:"No mês atual",inNext:"No próximo mês",countsFor:"para este mês",close:"fecha o mês"}};function Qa({pct:e,previousPct:t,focus:a},n,s="week"){const o=Y[s],r=a?`${a.name} é o que mais pode subir.`:"";return e===null?n?"Ainda não há dias para avaliar. Comece por um hábito hoje.":`Sem dias para avaliar ${o.inThis}.`:e===100?n?"Tudo feito até aqui. Mantenha assim!":o.perfect:e>=80?`${o.strong} ${r||"Continue nesse ritmo."}`:t!==null&&e-t>=5?`Você está melhorando. ${r||"Continue nesse ritmo."}`:e>=50?`Você está no caminho. ${r||o.almost}`:n?a?`Ainda dá para melhorar. Comece por ${a.name}.`:"Ainda dá para melhorar. Comece por um hábito.":o.hard}function Za({done:e,total:t,daysLeft:a,canMarkToday:n},s,o="week"){const r=Y[o];if(!s)return`${r.inCurrent}, um dia a mais já é melhora.`;if(!a)return n?`Feito hoje, ainda conta ${r.countsFor}.`:`${r.inNext}, um dia a mais já é melhora.`;const i=t+a,u=Math.ceil(i*W/100)-e;if(a>Ja&&u<a)return`Fazendo ${u} dos ${a} dias que faltam, você ${r.close} em ${W}%.`;const c=`${e+a} de ${i}`;return a===1?`Fazendo ${n?"hoje":"no próximo dia"}, você ${r.close} com ${c}.`:`Fazendo nos ${a} dias que faltam, você ${r.close} com ${c}.`}function Xa({bestDay:e,everyDay:t,mostImproved:a}){const n=[];return e&&n.push({type:"day",label:"Melhor dia",date:e.date,pct:e.pct}),t.length&&n.push({type:"every",label:"Todos os dias",text:Ya(t)}),a&&n.push({type:"up",label:"Maior evolução",text:`${a.name}, +${a.change} pontos`}),n}const m=(e,t="",a=18)=>`<span class="material-symbols-outlined ${t}" style="font-size: ${a}px; font-variation-settings: 'FILL' 1;">${e}</span>`,De=["D","S","T","Q","Q","S","S"],Me={feliz:"Feliz",produtivo:"Produtivo",normal:"Normal",cansado:"Cansado",ansioso:"Ansioso",triste:"Triste",nervoso:"Nervoso"},oe={perfeito:"Perfeito",muito_bom:"Muito bom",bom:"Bom",mais_ou_menos:"Mais ou menos",ruim:"Ruim"},B=(e,t,a)=>`${e} ${e===1?t:a}`,A=(e,t)=>F(e).toLocaleDateString("pt-BR",t),I=e=>A(e,{day:"numeric",month:"short"}).replace(".","").replace(" de "," "),ue=e=>`R$ ${Number(e||0).toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2})}`,Te=e=>`${String(e).replace(".",",")} L`,C=e=>`<h3 class="text-base font-extrabold font-headline mt-7">${e}</h3>`,te=(e,t,a,n="")=>`
    <div class="bg-surface-container rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5 min-w-0">
        ${e}<div class="min-w-0"><p class="text-[11px] text-on-surface-variant">${t}</p><p class="text-sm font-bold truncate">${a}</p>${n?`<p class="text-[11px] text-on-surface-variant truncate">${n}</p>`:""}</div>
    </div>`;function jt(e,{selected:t=null,labeled:a=t,showAll:n=!1}={}){return`
        <div class="relative flex mt-7" style="height: 80px;">
            <div class="absolute inset-x-0 border-t border-dashed border-white/20" style="bottom: ${80*P/100}px;"></div>
            ${e.map(o=>{const r=o.isRestDay?0:Math.round(80*(o.pct||0)/100),i=(n?o.pct!==null:o.key===a)&&!o.isRestDay;return`
                <button data-bar="${o.key}" ${o.action?`onclick="${o.action}"`:"disabled"} aria-label="${o.title}: ${o.isRestDay?"descanso":o.pct===null?"sem dados":`${o.pct}%`}" class="relative flex-1 h-full flex items-end justify-center">
                    ${i?`<span class="absolute text-[11px] font-bold" style="bottom: ${r+4}px;">${o.pct}%</span>`:""}
                    ${o.isRestDay?`<span class="pb-1">${m("hotel","text-amber-300",16)}</span>`:`<span class="w-5 rounded-t ${!t||o.key===t?"bg-primary":"bg-primary/40"}" style="height: ${r}px;"></span>`}
                </button>`}).join("")}
        </div>
        <div class="flex border-t border-white/10 pt-1.5">
            ${e.map(o=>`<span class="flex-1 text-center text-[11px] ${o.key===t||!t&&o.isStrong?"text-white font-bold":"text-on-surface-variant"}">${o.label}</span>`).join("")}
        </div>
        <p class="text-[11px] text-on-surface-variant mt-2">Linha tracejada: ${P}%, o mínimo para a ofensiva.</p>`}function It({pct:e,previousPct:t},a="week"){const n=Y[a];if(e===null||t===null)return`Ainda sem ${n.previous} para comparar`;const s=e-t;return s===0?`Igual ${n.toPrevious}`:`${B(Math.abs(s),"ponto","pontos")} ${s>0?"acima":"abaixo"} ${n.ofPrevious}`}function Bt(e,t,a="week"){const{pct:n,countedDays:s,streakDays:o,perfectDays:r}=e,i=(u,c)=>`<span class="flex items-center gap-1.5 rounded-full bg-surface-highest px-3 h-8 text-xs font-bold">${u}${c}</span>`;return`
        ${n===null?"":`<p class="mt-4 flex items-baseline gap-2"><span class="text-4xl font-extrabold font-headline">${n}%</span><span class="text-sm text-on-surface-variant">${It(e,a)}</span></p>`}
        <p data-summary-message class="text-[15px] font-semibold leading-snug mt-2">${f(Qa(e,t,a))}</p>
        ${s?`<div class="flex flex-wrap gap-2 mt-3">
            ${i(m("local_fire_department",o?"accent-text":"text-on-surface-variant",16),`${o} de ${B(s,"dia","dias")} na ofensiva`)}
            ${r?i(m("check_circle","accent-text",16),B(r,"dia perfeito","dias perfeitos")):""}
        </div>`:""}`}function At({focus:e,below:t,good:a},n,s,o="week"){if(!e)return a.length?`
        <section data-focus class="rounded-3xl border border-primary/30 bg-primary/10 p-4 mt-6 flex items-center gap-3">
            ${m("check_circle","accent-text",28)}
            <div><h3 class="font-extrabold">Todos os hábitos em dia</h3><p class="text-sm text-on-surface-variant">Nada abaixo ${n?"até aqui":Y[o].inThis}. Você merece reconhecer isso.</p></div>
        </section>`:"";const r=t.length>0;return`
        <section data-focus class="rounded-3xl border p-4 mt-6 ${r?"border-amber-300/40 bg-amber-300/10":"border-white/10 bg-surface-container"}">
            <p class="flex items-center gap-1.5 text-xs font-bold ${r?"text-amber-200":"text-on-surface-variant"}">${m(r?"trending_down":"trending_up","",16)}${r?"Precisa de atenção":"Pode subir"}</p>
            <div class="flex items-baseline justify-between gap-3 mt-1">
                <h3 class="text-lg font-extrabold font-headline min-w-0 truncate">${f(e.name)}</h3>
                <span class="flex-none text-sm font-bold">${e.done} de ${B(e.total,"dia","dias")}</span>
            </div>
            <p class="text-sm text-on-surface-variant mt-1">${e.change<=-10?`Seu normal é ${e.baselinePct}%. `:""}${Za(e,n,o)}</p>
            ${e.canMarkToday?`<button onclick="${s(e.id)}" class="w-full h-11 mt-3 rounded-2xl bg-primary accent-bg font-extrabold text-sm active:scale-95 transition-transform">Marcar como feito hoje</button>`:""}
        </section>`}function Ft({change:e,baselinePct:t}){return!e||Math.abs(e)<10?"":`${Math.abs(e)} pontos ${e>0?"acima":"abaixo"} do seu normal (${t}%)`}const en=(e,t,a,n,s,{row:o,header:r})=>n.length?`
    <section data-group="${e}" class="rounded-2xl border px-3.5 pt-3 pb-1 mt-3 ${s}">
        <h4 class="flex items-center gap-2 text-sm font-extrabold mb-2">${a}${t}<span class="text-on-surface-variant font-bold">${n.length}</span></h4>
        ${r}
        <div class="divide-y divide-white/5">${n.map(o).join("")}</div>
    </section>`:"",Nt=({below:e,medium:t,good:a,unknown:n},s,o="")=>[["below","Abaixo",m("trending_down","text-amber-300"),e,"border-amber-300/40 bg-amber-300/10"],["medium","Mais ou menos",m("remove","text-on-surface-variant"),t,"border-white/10 bg-surface-container"],["good","Bom",m("check_circle","accent-text"),a,"border-primary/20 bg-surface-container"],["unknown","Ainda sem dados","",n,"border-white/5"]].map(r=>en(...r,{row:s,header:o})).join("");function Ct({money:e,previousMoney:t,inProgress:a},n="week"){if(!e.total&&!t.total)return"";const o=Y[n].previous.replace(/^./,r=>r.toUpperCase());return`
        ${C("Dinheiro gasto")}
        <section data-money-spent class="bg-surface-container rounded-2xl p-4 mt-3">
            <p class="text-2xl font-extrabold font-headline">${ue(e.total)}</p>
            <p class="text-xs text-on-surface-variant mt-0.5">${o}${a?", até o mesmo dia":""}: ${ue(t.total)}</p>
            <dl class="grid grid-cols-2 gap-3 mt-3 pt-3 border-t border-white/5">
                <div class="min-w-0"><dt class="text-[11px] text-amber-200">Dia a Dia</dt><dd class="text-sm font-bold truncate">${ue(e.dia)}</dd></div>
                <div class="min-w-0"><dt class="text-[11px] text-emerald-200">Meu Dinheiro</dt><dd class="text-sm font-bold truncate">${ue(e.din)}</dd></div>
            </dl>
        </section>`}const tn={day:m("local_fire_department","accent-text",20),every:m("check_circle","accent-text",20),up:m("trending_up","accent-text",20)};function Ht(e,t={weekday:"long"}){const a=Xa(e);return a.length?`
        ${C("Conquistas")}
        <ul data-highlights class="mt-2 space-y-2">${a.map(({type:n,label:s,text:o,date:r,pct:i})=>`
            <li class="flex items-center gap-3 bg-surface-container rounded-2xl px-3.5 py-2.5">${tn[n]}
                <div class="min-w-0"><p class="text-[11px] text-on-surface-variant">${s}</p><p class="text-sm font-bold break-words first-letter:uppercase">${f(o||`${A(r,t)}, ${i}%`)}</p></div>
            </li>`).join("")}</ul>`:""}function Ot({routine:e,previousRoutine:t},a="week"){const n=[["wake",m("wb_sunny","text-amber-300"),"Acordou",Pe],["sleep",m("bedtime","text-purple-300"),"Sono",s=>oe[s]],["mood",m("favorite","text-red-300"),"Humor",s=>Me[s]],["water",m("water_drop","text-cyan-300"),"Água por dia",Te]].filter(([s])=>e[s]!==null);return n.length?`
        ${C("Sua rotina")}
        <p class="text-sm text-on-surface-variant mt-0.5">${Y[a].average}</p>
        <div class="grid grid-cols-2 gap-2 mt-3">${n.map(([s,o,r,i])=>te(o,r,i(e[s]),t[s]===null?"":`Antes: ${i(t[s])}`)).join("")}</div>`:""}const J=(e,t,a="")=>`
    <div class="flex items-start justify-between gap-3">
        <div class="min-w-0">
            <h2 class="text-xl font-extrabold font-headline leading-tight break-words">${e}</h2>
            <p class="text-sm text-on-surface-variant mt-0.5">${t}</p>
        </div>
        <div class="flex items-center gap-3 flex-none">${a}
            <button onclick="window.closeSheet()" aria-label="Fechar" class="w-10 h-10 rounded-full bg-surface-highest flex items-center justify-center">${m("close","text-on-surface-variant",20)}</button>
        </div>
    </div>`,K={ideas:"A fazer",doing:"Em progresso",done:"Concluído"},Ue=Object.keys(K),Ye=(e,t)=>Ue.find(a=>e[a].some(n=>n.id===t))||null,Pt=(e,t)=>Object.fromEntries(Ue.map(a=>[a,e[a].filter(n=>n.id!==t)]));function Rt(e,t,a){if(Ye(e,t.id)===a)return{...e,[a]:e[a].map(s=>s.id===t.id?t:s)};const n=Pt(e,t.id);return{...n,[a]:[t,...n[a]]}}function qt(e,t,a){const n=Ue.flatMap(s=>e[s]).find(s=>s.id===t);return n&&a in K?Rt(e,n,a):e}const Je={estudo:"Estudo",trabalho:"Trabalho",crescimento:"Crescimento",saude:"Saúde",hobbie:"Hobby",outro:"Outro"},an=5,nn={ideas:"Nenhuma ideia por aqui ainda.",doing:"Nada em andamento.",done:"Nada concluído ainda."},sn="h-10 px-3.5 rounded-full border text-[13px] font-bold active:scale-95 transition-transform",zt=e=>e?"border-primary bg-primary/20 text-white":"border-white/10 bg-surface-container-low text-on-surface-variant",ge=(e,t,a,n="")=>`<button ${n} onclick="${a}" aria-pressed="${t}" class="flex-none ${sn} ${zt(t)}">${e}</button>`,on="flex-1 h-14 rounded-2xl bg-primary accent-bg font-extrabold active:scale-95 transition-transform";function rn(e){const t=[Je[e.type],e.objective].filter(Boolean).map(f).join(" · ");return`
        <li data-card="${f(e.id)}" draggable="true" class="flex items-stretch rounded-2xl bg-surface-container border border-white/5 lg:cursor-grab">
            <button data-card-action="open" class="flex-1 min-w-0 flex items-center gap-3 pl-3.5 py-3 text-left">
                <span class="text-2xl leading-none flex-none">${f(e.emoji)||"🎯"}</span>
                <span class="min-w-0"><span class="text-[15px] font-bold leading-snug line-clamp-2 break-words">${f(e.title)}</span>${t?`<span class="block text-xs text-on-surface-variant truncate mt-0.5">${t}</span>`:""}</span>
            </button>
            <button data-card-action="move" aria-label="Mover ${f(e.title)} de coluna" class="w-12 flex-none flex items-center justify-center active:scale-90 transition-transform">${m("swap_horiz","text-on-surface-variant",20)}</button>
        </li>`}function ln({board:e,column:t,showAllDone:a}){return`
        <div class="flex items-center justify-between gap-3">
            <h2 class="text-lg font-extrabold font-headline">Kanban</h2>
            <button onclick="window.openKanbanEditor()" class="h-10 pl-3 pr-4 rounded-full bg-surface-highest border border-white/10 text-sm font-bold flex items-center gap-1.5 active:scale-95 transition-transform">${m("add","",18)}Novo cartão</button>
        </div>
        <div class="flex gap-1.5 overflow-x-auto hide-scrollbar -mx-6 px-6 mt-3 lg:hidden">
            ${Object.entries(K).map(([n,s])=>ge(`${s} <span class="font-extrabold">${e[n].length}</span>`,n===t,`window.selectKanbanColumn('${n}')`,`data-kanban-tab="${n}"`)).join("")}
        </div>
        <div class="mt-3 lg:grid lg:grid-cols-3 lg:gap-4 lg:items-start">
            ${Object.entries(K).map(([n,s])=>{const o=n==="done"&&!a?e[n].slice(0,an):e[n],r=e[n].length-o.length;return`
            <section data-column="${n}" class="${n===t?"":"hidden"} lg:block lg:min-h-[180px] lg:rounded-3xl lg:border lg:border-white/6 lg:bg-surface-container-low lg:p-4 transition-colors">
                <h3 class="hidden lg:block text-sm font-extrabold mb-3">${s} <span class="text-on-surface-variant">${e[n].length}</span></h3>
                <ul class="space-y-2">${o.map(rn).join("")}</ul>
                ${o.length?"":`<p class="rounded-2xl border border-dashed border-white/10 px-4 py-6 text-sm text-center text-on-surface-variant">${nn[n]}</p>`}
                ${r>0?`<button onclick="window.showAllDoneCards()" class="w-full h-11 mt-1 text-sm font-bold text-on-surface-variant">Ver mais ${r}</button>`:""}
            </section>`}).join("")}
        </div>`}const Wt=(e,t)=>`
    <div class="grid grid-cols-3 gap-2">${Object.entries(K).map(([a,n])=>`
        <button data-choose-column="${a}" onclick="${t(a)}" aria-pressed="${a===e}" class="h-11 px-1 rounded-2xl border text-[13px] font-bold active:scale-95 transition-transform ${zt(a===e)}">${n}</button>`).join("")}
    </div>`,cn=(e,t)=>`
    ${J("Mover cartão",f(e.title))}
    <div class="mt-5">${Wt(t,a=>`window.moveKanbanCard('${a}')`)}</div>`;function dn(e,t){const a=(o,r)=>r?`<div class="mt-5"><h3 class="text-xs font-bold text-on-surface-variant">${o}</h3><p class="text-[15px] leading-relaxed mt-1 whitespace-pre-line break-words">${r}</p></div>`:"",n=o=>o?A(o,{day:"numeric",month:"long",year:"numeric"}):"",s=[e.start&&`De ${n(e.start)}`,e.end&&`até ${n(e.end)}`].filter(Boolean).join(" ").replace(/^até/,"Até");return`
        ${J(`${f(e.emoji)||"🎯"} ${f(e.title)}`,Je[e.type]||"Sem área")}
        <div class="mt-5">${Wt(t,o=>`window.moveKanbanCard('${o}')`)}</div>
        ${a("Objetivo",f(e.objective))}
        ${a("Prazo",s)}
        ${a("Descrição",f(e.description))}`}const un=`<button onclick="window.openKanbanEditor(true)" class="flex-1 h-14 rounded-2xl bg-surface-highest border border-white/10 font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform">${m("edit")}Editar cartão</button>`,ct="w-full rounded-2xl bg-surface-container border border-white/10 px-4 text-[15px] font-semibold focus:border-primary focus:ring-1 focus:ring-primary",z=(e,t,a="")=>`<label class="block min-w-0 ${a}"><span class="block text-xs font-bold text-on-surface-variant mb-1.5">${e}</span>${t}</label>`;function pn({card:e,column:t,isNew:a}){const n=(o,r="")=>`<input name="${o}" value="${f(e[o]||"")}" ${r} class="${ct} h-12">`,s=(o,r,i)=>Object.entries(r).map(([u,c])=>`
        <label class="flex-none cursor-pointer"><input type="radio" name="${o}" value="${u}" ${u===i?"checked":""} class="peer sr-only"><span class="h-10 px-4 rounded-full border border-white/10 bg-surface-container text-sm font-bold text-on-surface-variant flex items-center peer-checked:border-primary peer-checked:bg-primary/20 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-primary">${c}</span></label>`).join("");return`
        ${J(a?"Novo cartão":"Editar cartão","Só o título é obrigatório.")}
        <form id="kanban-form" onsubmit="event.preventDefault(); window.saveKanbanCard()" class="space-y-5 mt-5">
            <div class="flex gap-3">
                ${z("Ícone",n("emoji",'maxlength="8" placeholder="🎯" style="text-align: center; font-size: 22px;"'),"w-16 flex-none")}
                ${z("Título",n("title",'placeholder="Ex.: Aprender Node.js" autocomplete="off"'),"flex-1")}
            </div>
            <fieldset><legend class="text-xs font-bold text-on-surface-variant mb-1.5">Coluna</legend><div class="flex flex-wrap gap-2">${s("column",K,t)}</div></fieldset>
            <fieldset><legend class="text-xs font-bold text-on-surface-variant mb-1.5">Área</legend><div class="flex flex-wrap gap-2">${s("type",Je,e.type)}</div></fieldset>
            ${z("Objetivo",n("objective",'placeholder="O que você quer alcançar?" autocomplete="off"'))}
            <div class="grid grid-cols-2 gap-3">
                ${z("Início",n("start",'type="date" style="color-scheme: dark;"'))}
                ${z("Término",n("end",'type="date" style="color-scheme: dark;"'))}
            </div>
            ${z("Descrição",`<textarea name="description" rows="5" placeholder="Etapas, links, anotações..." class="${ct} py-3 resize-none">${f(e.description||"")}</textarea>`)}
        </form>`}const mn=e=>`
    ${e?"":`<button onclick="window.deleteKanbanCardNow()" aria-label="Excluir cartão" class="w-14 h-14 flex-none rounded-2xl border border-red-400/30 bg-red-400/10 flex items-center justify-center active:scale-95 transition-transform">${m("delete_forever","text-red-400",22)}</button>`}
    <button onclick="window.saveKanbanCard()" class="${on}">Salvar</button>`,dt={in_progress:{label:"Em andamento",order:0},to_do:{label:"Para iniciar",order:1},done:{label:"Concluído",order:2}},me={book:{tab:"Livros",unit:"Página",emoji:"📘",empty:"Nenhum livro cadastrado.",add:"Adicionar livro"},course:{tab:"Cursos",unit:"Aula",emoji:"🎓",empty:"Nenhum curso cadastrado.",add:"Adicionar curso"}},Re=e=>dt[e.status]||dt.to_do;function bn(e){const{unit:t,emoji:a}=me[e.type],n=f(e.id),s=e.total>0?Math.min(100,Math.round(e.current/e.total*100)):0,o="h-10 rounded-xl bg-surface-highest border border-white/10 font-bold active:scale-95 transition-transform";return`
        <article data-library-card="${n}" class="flex-none w-[250px] lg:w-auto lg:[&:nth-child(n+5)]:hidden flex flex-col rounded-3xl bg-surface-container-low border border-white/6 p-4 ${e.status==="done"?"opacity-60":""}">
            <button onclick="window.openLibraryView('${n}')" class="flex-1 flex items-start gap-3 text-left min-w-0">
                <span class="text-3xl leading-none flex-none">${f(e.emoji)||a}</span>
                <span class="min-w-0">
                    <span class="block text-[11px] font-bold ${e.status==="in_progress"?"accent-text":"text-on-surface-variant"}">${Re(e).label}</span>
                    <span class="text-[15px] font-bold leading-snug line-clamp-2 break-words">${f(e.title)}</span>
                    ${e.author?`<span class="block text-xs text-on-surface-variant truncate">${f(e.author)}</span>`:""}
                </span>
            </button>
            <div class="h-1.5 rounded-full bg-surface-highest overflow-hidden mt-4"><div class="h-full rounded-full bg-primary" style="width: ${s}%"></div></div>
            <p class="flex justify-between text-xs mt-1.5"><span class="text-on-surface-variant">${t} ${Number(e.current)||0} de ${Number(e.total)||0}</span><strong>${s}%</strong></p>
            <div class="flex gap-2 mt-3">
                <button onclick="window.adjustLibraryProgress('${n}', -1)" aria-label="Voltar 1" class="${o} w-10 flex items-center justify-center">${m("remove")}</button>
                <button onclick="window.adjustLibraryProgress('${n}', 1)" aria-label="Avançar 1" class="${o} w-10 flex items-center justify-center">${m("add")}</button>
                <button onclick="window.quickSetLibraryProgress('${n}')" class="${o} flex-1 text-xs">Atualizar</button>
            </div>
        </article>`}function fn(e,t){const a=s=>e.filter(o=>(o.type==="book"?"book":"course")===s),n=a(t).map(s=>({...s,type:t})).sort((s,o)=>Re(s).order-Re(o).order);return`
        <section id="library-section" class="min-w-0">
            <div class="flex items-center justify-between gap-3">
                <h2 class="text-lg font-extrabold font-headline">Biblioteca</h2>
                <button onclick="window.openLibraryModal('${t}')" class="h-10 px-2 -mr-2 text-sm font-bold accent-text">Ver todos</button>
            </div>
            <div class="flex gap-2 mt-3">${Object.entries(me).map(([s,o])=>ge(`${o.tab} <span class="font-extrabold">${a(s).length}</span>`,s===t,`window.selectLibraryKind('${s}')`,`data-library-tab="${s}"`)).join("")}</div>
            <div id="library-carousel" class="flex gap-3 overflow-x-auto hide-scrollbar -mx-6 px-6 mt-3 lg:mx-0 lg:px-0 lg:grid lg:grid-cols-2 lg:overflow-visible">
                ${n.map(bn).join("")||`
                <div class="flex-1 lg:col-span-2 rounded-3xl border border-dashed border-white/10 px-4 py-6 text-center">
                    <p class="text-sm text-on-surface-variant">${me[t].empty}</p>
                    <button onclick="window.openLibraryForm(); window.setLibraryType('${t}')" class="h-10 mt-1 text-sm font-bold accent-text">${me[t].add}</button>
                </div>`}
            </div>
        </section>`}function xn({balances:e,snapHTML:t,libraryItems:a,libraryKind:n}){const s=c=>Number(c||0).toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2}),o=c=>c.length>10?"text-[min(1rem,4.2vw)]":c.length>8?"text-[min(1.25rem,5vw)]":"text-[min(1.5rem,6vw)]",r=(c,l,p,b,g)=>`
                    <button onclick="window.openFinDetailModal('${c}')" class="min-w-0 text-left rounded-3xl px-4 py-3.5 border ${b} active:scale-95 transition-transform">
                        <span class="text-xs font-bold ${g} block">${l}</span>
                        <span class="flex items-baseline gap-1 mt-0.5 h-8 leading-8 font-extrabold tracking-tight font-headline whitespace-nowrap"><span class="text-xs">R$</span><span data-money="${c}" class="${o(s(p))}">${s(p)}</span></span>
                    </button>`,i=[{card:"bg-gradient-to-br from-cyan-500/12 via-surface-container-highest to-blue-500/10",border:"border-cyan-300/25",glow:"shadow-[0_8px_22px_rgba(34,211,238,0.14)]",bar:"bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.45)]",pct:"text-cyan-300",stepper:"bg-cyan-400/10 border-cyan-300/25 text-cyan-200 hover:bg-cyan-400/20"},{card:"bg-gradient-to-br from-emerald-500/12 via-surface-container-highest to-lime-500/10",border:"border-emerald-300/25",glow:"shadow-[0_8px_22px_rgba(52,211,153,0.14)]",bar:"bg-emerald-300 shadow-[0_0_10px_rgba(110,231,183,0.45)]",pct:"text-emerald-300",stepper:"bg-emerald-400/10 border-emerald-300/25 text-emerald-200 hover:bg-emerald-400/20"},{card:"bg-gradient-to-br from-amber-500/12 via-surface-container-highest to-orange-500/10",border:"border-amber-300/25",glow:"shadow-[0_8px_22px_rgba(251,191,36,0.14)]",bar:"bg-amber-300 shadow-[0_0_10px_rgba(252,211,77,0.45)]",pct:"text-amber-300",stepper:"bg-amber-400/10 border-amber-300/25 text-amber-200 hover:bg-amber-400/20"},{card:"bg-gradient-to-br from-fuchsia-500/12 via-surface-container-highest to-pink-500/10",border:"border-fuchsia-300/25",glow:"shadow-[0_8px_22px_rgba(217,70,239,0.14)]",bar:"bg-fuchsia-300 shadow-[0_0_10px_rgba(240,171,252,0.45)]",pct:"text-fuchsia-300",stepper:"bg-fuchsia-400/10 border-fuchsia-300/25 text-fuchsia-200 hover:bg-fuchsia-400/20"},{card:"bg-gradient-to-br from-indigo-500/12 via-surface-container-highest to-violet-500/10",border:"border-indigo-300/25",glow:"shadow-[0_8px_22px_rgba(99,102,241,0.14)]",bar:"bg-indigo-300 shadow-[0_0_10px_rgba(165,180,252,0.45)]",pct:"text-indigo-300",stepper:"bg-indigo-400/10 border-indigo-300/25 text-indigo-200 hover:bg-indigo-400/20"}],u=c=>{const l=`${(c==null?void 0:c.id)||""}${(c==null?void 0:c.title)||""}${(c==null?void 0:c.type)||""}`;let p=0;for(let g=0;g<l.length;g++)p=(p<<5)-p+l.charCodeAt(g),p|=0;const b=Math.abs(p)%i.length;return i[b]};return`
        <div class="space-y-10 pb-12 lg:pt-6">
            <div class="grid gap-10 lg:grid-cols-2 lg:gap-8 lg:items-start">
                <section class="min-w-0 space-y-3 pt-4 sm:pt-0">
                    <div class="grid grid-cols-2 gap-3">
                        ${r("dia","Dia a Dia",e.diaBalance,"bg-amber-400/10 border-amber-300/25","text-amber-200")}
                        ${r("din","Meu Dinheiro",e.dinheiroBalance,"bg-emerald-400/10 border-emerald-300/25","text-emerald-200")}
                    </div>
                    ${t}
                </section>
                ${fn(a,n)}
            </div>
            <section id="kanban-root"></section>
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
                    ${(()=>{const c=a||[];if(c.length===0)return'<p class="text-center text-on-surface-variant/30 text-sm py-12">Nenhuma obra cadastrada ainda.</p>';const l=(d,v=!1)=>{const S=d.total>0?Math.round(d.current/d.total*100):0,T=d.type==="book",k=u(d),Z={to_do:"Para Iniciar",in_progress:"Em Andamento",done:"Concluído"},q={to_do:"text-on-surface-variant/60 bg-white/5 border-white/10",in_progress:"text-blue-400 bg-blue-400/10 border-blue-400/20",done:"text-green-400 bg-green-400/10 border-green-400/20"},Ae=T?"Pág":"Aula",le=T?"Livro":"Curso",ce=q[d.status]||q.to_do,pa=d.status==="in_progress"?"ring-2 ring-blue-400/30":"",ma=v?"opacity-60":"";return`
                            <div class="w-full rounded-[28px] p-5 border space-y-5 flex flex-col relative cursor-pointer active:scale-[0.98] transition-transform ${k.card} ${k.border} ${k.glow} ${pa} ${ma}" data-lib-type="${d.type}" onclick="window.openLibraryView('${d.id}')">
                                <div class="flex justify-between items-start">
                                    <span class="text-3xl filter drop-shadow-md">${f(d.emoji)||(T?"📘":"🎓")}</span>
                                    <span class="text-[10px] font-bold ${ce} px-3 py-1.5 rounded-xl uppercase tracking-widest border">${Z[d.status]||"Para Iniciar"}</span>
                                </div>
                                <div>
                                    <span class="text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-widest mb-1 block">${le} • ${f(d.author)}</span>
                                    <h4 class="font-bold text-[var(--text-primary)] text-[18px] leading-tight">${f(d.title)}</h4>
                                </div>
                                <div class="space-y-3 mt-auto">
                                    <div class="h-2 w-full bg-surface-container rounded-full overflow-hidden border border-white/5">
                                        <div class="h-full ${k.bar} rounded-full" style="width:${S}%"></div>
                                    </div>
                                    <div class="flex justify-between items-center">
                                        <button class="text-xs font-bold text-on-surface-variant hover:text-white transition-colors" onclick="event.stopPropagation(); window.quickSetLibraryProgress('${d.id}')">${Ae} ${d.current||0} de ${d.total||0}</button>
                                        <span class="text-xs font-extrabold ${k.pct}">${S}%</span>
                                    </div>
                                    <div class="flex items-center gap-2">
                                        <button class="w-9 h-9 rounded-xl border text-lg font-extrabold transition-colors ${k.stepper}" onclick="event.stopPropagation(); window.adjustLibraryProgress('${d.id}', -1)">-</button>
                                        <button class="w-9 h-9 rounded-xl border text-lg font-extrabold transition-colors ${k.stepper}" onclick="event.stopPropagation(); window.adjustLibraryProgress('${d.id}', 1)">+</button>
                                        <button class="flex-1 h-9 rounded-xl border border-white/10 bg-black/20 text-[10px] font-bold uppercase tracking-widest text-white/80 hover:bg-white/10 transition-colors" onclick="event.stopPropagation(); window.quickSetLibraryProgress('${d.id}')">Definir atual</button>
                                    </div>
                                </div>
                            </div>`},p={in_progress:0,to_do:1,done:2},b=[...c].sort((d,v)=>(p[d.status]??1)-(p[v.status]??1)),g=b.filter(d=>d.status!=="done"),$=b.filter(d=>d.status==="done"),M=g.map(d=>l(d,!1)).join(""),h=$.length>0?`
                            <div class="pt-2">
                                <button onclick="window.toggleLibDoneSection()" class="w-full flex items-center justify-between px-2 py-3 text-on-surface-variant/60 hover:text-on-surface-variant transition-colors">
                                    <span class="text-[11px] font-bold uppercase tracking-widest flex items-center gap-2">
                                        <span class="material-symbols-outlined text-sm">check_circle</span>
                                        Concluídos (${$.length})
                                    </span>
                                    <span class="material-symbols-outlined text-sm transition-transform" id="lib-done-chevron">expand_more</span>
                                </button>
                                <div id="lib-done-section" class="hidden space-y-4 pt-2">
                                    ${$.map(d=>l(d,!0)).join("")}
                                </div>
                            </div>`:"";return M+h})()}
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
                                ${[1,2,3,4,5].map(c=>`<button class="lib-star text-4xl grayscale opacity-30 hover:scale-110 active:scale-90 transition-all text-yellow-500 drop-shadow-lg" onclick="window.setLibraryRating(${c})">⭐</button>`).join("")}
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
    `}let Kt=null,qe=null;const j=e=>document.querySelector(`#app-sheet [data-sheet-${e}]`),Qe=()=>{var e;return((e=document.getElementById("app-sheet"))==null?void 0:e.dataset.open)==="true"};function H(e,{footer:t="",onClose:a=null}={}){clearTimeout(Kt);let n=document.getElementById("app-sheet");n||(n=document.createElement("div"),n.id="app-sheet",n.innerHTML=`
            <div data-sheet-overlay class="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity opacity-0 duration-300" onclick="window.closeSheet()"></div>
            <div data-sheet-panel role="dialog" aria-modal="true" class="relative w-full max-w-2xl mx-auto max-h-[90vh] lg:max-h-[86vh] bg-surface-container-low rounded-t-[32px] lg:rounded-[32px] flex flex-col overflow-hidden transform translate-y-full lg:translate-y-8 lg:opacity-0 transition duration-300 ease-out">
                <div class="w-12 h-[5px] bg-white/10 rounded-full mx-auto mt-3 flex-none lg:invisible"></div>
                <div data-sheet-content class="flex-1 overflow-y-auto overscroll-contain hide-scrollbar px-5 pt-4 lg:px-7 pb-[calc(24px+env(safe-area-inset-bottom,0px))]"></div>
                <div data-sheet-footer class="flex-none flex gap-3 px-5 pt-3 lg:px-7 border-t border-white/5 pb-[calc(16px+env(safe-area-inset-bottom,0px))]"></div>
            </div>`,document.body.appendChild(n)),n.className="fixed inset-0 z-[250] flex flex-col justify-end lg:justify-center lg:p-6",n.dataset.open="true",qe=a,j("footer").innerHTML=t,j("footer").classList.toggle("hidden",!t),j("content").innerHTML=e,j("content").scrollTop=0,requestAnimationFrame(()=>{j("overlay").classList.remove("opacity-0"),j("panel").classList.remove("translate-y-full","lg:translate-y-8","lg:opacity-0")})}function gn(e){const t=j("content"),{scrollTop:a}=t;t.innerHTML=e,t.scrollTop=a}function O(){if(!Qe())return;j("overlay").classList.add("opacity-0"),j("panel").classList.add("translate-y-full","lg:translate-y-8","lg:opacity-0");const e=document.getElementById("app-sheet");e.dataset.open="false",e.classList.add("pointer-events-none"),Kt=setTimeout(()=>{e.className="hidden"},300);const t=qe;qe=null,t==null||t()}window.closeSheet=O;document.addEventListener("keydown",e=>{e.key==="Escape"&&O()});const X=(e,t="")=>`<h3 class="flex items-center justify-between gap-3 text-sm font-extrabold font-headline mt-7 mb-2.5">${e}${t?`<span class="font-bold text-on-surface-variant">${t}</span>`:""}</h3>`,ut=(e,t,a)=>`
    <div class="flex flex-wrap gap-2">${Object.entries(t).map(([n,s])=>`
        <button data-choice="${e}:${n}" onclick="window.setDayChoice('${e}', '${n}')" aria-pressed="${n===a}" class="h-10 px-4 rounded-full border text-sm font-bold active:scale-95 transition-transform ${n===a?"border-primary bg-primary/20 text-white":"border-white/10 bg-surface-container text-on-surface-variant"}">${s}</button>`).join("")}
    </div>`,hn=e=>`
    <button data-day-habit="${e.id}" onclick="window.toggleDayHabit('${e.id}')" aria-pressed="${e.done}" class="w-full flex items-center gap-3 px-4 py-3 text-left active:bg-white/5 transition-colors">
        <span class="material-symbols-outlined flex-none ${e.done?"accent-text":"text-on-surface-variant"}" style="font-size: 20px;">${e.icon||"check_circle"}</span>
        <span class="flex-1 min-w-0 truncate text-[15px] font-bold ${e.done?"text-on-surface-variant":""}">${f(e.name)}</span>
        ${e.done?`<span class="w-6 h-6 flex-none rounded-full bg-primary accent-bg flex items-center justify-center">${m("check","",16)}</span>`:'<span class="w-6 h-6 flex-none rounded-full border-2 border-on-surface-variant/50"></span>'}
    </button>`,pt=(e,t,a)=>`
    <label class="min-w-0 rounded-2xl bg-surface-container border border-white/5 px-4 py-3 focus-within:ring-2 focus-within:ring-primary/50">
        <span class="text-xs text-on-surface-variant">${t}</span>
        <span class="flex items-center gap-1.5"><span class="text-sm font-bold text-on-surface-variant">R$</span>
        <input data-day-field="${e}" value="${f(a||"")}" type="number" inputmode="decimal" step="0.01" placeholder="0,00" class="w-full min-w-0 bg-transparent border-none p-0 text-lg font-extrabold font-headline focus:ring-0"></span>
    </label>`;function Vt(e,t){const a=e.habits.filter(i=>i.done).length,n=e.habits.length,s=n?Math.round(a/n*100):0,o=e.rest_day?"Dia de descanso":`${a} de ${n} hábitos`,r=[["dia","Dia a Dia","text-amber-200"],["din","Meu Dinheiro","text-emerald-200"]];return`
        ${J(t?"Check-in de hoje":"Editar dia",`<span class="inline-block first-letter:uppercase">${A(e.date,{weekday:"long",day:"numeric",month:"long"})}</span>`)}
        <p class="flex items-center justify-between text-sm font-bold mt-4"><span id="day-form-status">${o}</span>${e.rest_day?"":`<span>${s}%</span>`}</p>
        <div class="h-2 rounded-full bg-surface-highest overflow-hidden mt-1.5"><div class="h-full rounded-full ${e.rest_day?"bg-amber-300":"bg-primary"}" style="width: ${e.rest_day?100:s}%"></div></div>

        <label id="day-form-wake" class="flex items-center justify-between gap-3 rounded-2xl bg-surface-container border border-white/5 pl-4 pr-3 py-2.5 mt-5 focus-within:ring-2 focus-within:ring-primary/50">
            <span><span class="block text-sm font-bold">Hora que acordou</span><span class="text-xs ${e.rest_day?"text-on-surface-variant":"text-amber-200"}">${e.rest_day?"Opcional no descanso":"Obrigatória"}</span></span>
            <input data-day-field="wake_time" type="time" value="${f(e.wake_time)}" class="bg-transparent border-none p-1 text-2xl font-extrabold font-headline text-right focus:ring-0" style="color-scheme: dark;">
        </label>
        <button id="day-form-rest" onclick="window.toggleDayRest()" role="switch" aria-checked="${e.rest_day}" class="w-full flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 mt-2 text-left ${e.rest_day?"border-amber-300/40 bg-amber-300/10":"border-white/5 bg-surface-container"}">
            <span class="flex items-center gap-2.5 text-sm font-bold">${m("hotel","text-amber-300",20)}Dia de descanso</span>
            <span class="w-11 h-6 rounded-full p-0.5 flex-none transition-colors ${e.rest_day?"bg-amber-300":"bg-white/15"}"><span class="block w-5 h-5 rounded-full bg-white transition-transform ${e.rest_day?"translate-x-5":""}"></span></span>
        </button>

        ${X("Hábitos",e.rest_day?"Livres hoje":`${a}/${n}`)}
        <div class="rounded-2xl bg-surface-container border border-white/5 divide-y divide-white/5 overflow-hidden ${e.rest_day?"opacity-40":""}">${e.habits.map(hn).join("")}</div>

        ${X("Humor")}${ut("mood",Me,e.mood)}
        ${X("Sono")}${ut("sleep",oe,e.sleep)}

        ${X("Água",Te(e.water))}
        <div class="grid grid-cols-5 gap-2">${[1,2,3,4,5].map(i=>`
            <button data-water="${i}" onclick="window.setDayWater(${i})" aria-label="${i} L" aria-pressed="${i<=e.water}" class="h-12 rounded-2xl border flex items-center justify-center active:scale-95 transition-transform ${i<=e.water?"border-cyan-300/40 bg-cyan-300/10":"border-white/5 bg-surface-container"}">${m("water_drop",i<=e.water?"text-cyan-300":"text-on-surface-variant/40",22)}</button>`).join("")}
        </div>

        ${r.map(([i,u,c])=>`
            ${X(`<span class="${c}">${u}</span>`)}
            <div class="grid grid-cols-2 gap-2">
                ${pt(`expense_${i}`,"Gasto",e[`expense_${i}`])}
                ${pt(`income_${i}`,"Ganho",e[`income_${i}`])}
            </div>`).join("")}`}const vn='<button id="day-form-save" onclick="window.saveDayForm()" class="w-full h-14 rounded-2xl bg-primary accent-bg font-extrabold active:scale-95 transition-transform">Salvar e concluir</button>',wn=["income_dia","expense_dia","income_din","expense_din"];let w=null,Ze=!1;const Gt=()=>w.date===D(),yn=()=>gn(Vt(w,Gt()));function Xe(){document.querySelectorAll("[data-day-field]").forEach(e=>{w[e.dataset.dayField]=e.value})}function Ut(e){Xe(),e(),Ze=!0,yn()}function et(e,t){x.updateDailyMetrics(e,t,w.date),Ut(()=>{w[e]=t})}window.openDayForm=e=>{const t=x.getDayLog(e);w={...t,date:e,rest_day:!!t.rest_day,water:Number(t.water||0),wake_time:t.wake_time||"",habits:Ve(e).map(a=>{var n;return{id:a.id,name:a.name,icon:a.icon,done:!!((n=t.habits)!=null&&n[a.id])}})},Ze=!1,H(Vt(w,Gt()),{footer:vn,onClose:$n})};window.openCheckinModal=()=>window.openDayForm(D());window.toggleDayHabit=e=>{if(w.rest_day){window.showToast("Dia de descanso ativo. Desative para editar hábitos.","info");return}const t=w.habits.find(a=>a.id===e);x.updateHabit(e,!t.done,w.date),Ut(()=>{t.done=!t.done})};window.setDayChoice=(e,t)=>et(e,t);window.toggleDayRest=()=>et("rest_day",!w.rest_day);window.setDayWater=e=>et("water",e===w.water?e-1:e);window.saveDayForm=()=>{if(Xe(),ie(w,w.date)){const e=document.getElementById("day-form-wake");e.classList.add("ring-2","ring-amber-300"),e.scrollIntoView({block:"center",behavior:"smooth"}),window.showToast("Informe a hora que você acordou para concluir o dia.","error");return}O()};function $n(){var n;Xe();const e=x.getDailyLog(w.date),t={wake_time:w.wake_time};for(const s of wn)t[s]=parseFloat(w[s])||0;const a=Object.keys(t).filter(s=>t[s]!==((e==null?void 0:e[s])||(s==="wake_time"?"":0)));a.length&&x.updateDay(w.date,Object.fromEntries(a.map(s=>[s,t[s]]))),(a.length||Ze)&&ie(w,w.date)&&window.showToast("Rascunho salvo. Falta a hora que acordou para o dia contar.","info"),(n=window.app)==null||n.renderTab(window.app.currentTab)}let he=null,Yt=!1,L=null;const kn=e=>Object.values(x.getKanbanData()).flat().find(t=>t.id===e);function je(){const e=document.getElementById("kanban-root");if(!e)return;const t=x.getKanbanData();he??(he=t.doing.length?"doing":"ideas"),e.innerHTML=ln({board:t,column:he,showAllDone:Yt}),Ln(e)}function Ie(e){x.saveKanbanData(e),je()}function Ln(e){if(e.dataset.bound)return;e.dataset.bound="true",e.addEventListener("click",s=>{var i;const o=(i=s.target.closest("[data-card-action]"))==null?void 0:i.dataset.cardAction;if(!o)return;L=kn(s.target.closest("[data-card]").dataset.card);const r=Ye(x.getKanbanData(),L.id);o==="move"?H(cn(L,r)):H(dn(L,r),{footer:un})});let t=null,a=null;const n=s=>{s!==a&&(a==null||a.classList.remove("lg:border-primary/50"),s==null||s.classList.add("lg:border-primary/50"),a=s)};e.addEventListener("dragstart",s=>{var r,i;const o=(i=(r=s.target).closest)==null?void 0:i.call(r,"[data-card]");o&&(t=o.dataset.card,s.dataTransfer.setData("text/plain",t),s.dataTransfer.effectAllowed="move",o.classList.add("opacity-40"))}),e.addEventListener("dragover",s=>{const o=t&&s.target.closest("[data-column]");o&&s.preventDefault(),n(o||null)}),e.addEventListener("drop",s=>{const o=t&&s.target.closest("[data-column]");o&&(s.preventDefault(),Ie(qt(x.getKanbanData(),t,o.dataset.column)))}),e.addEventListener("dragend",s=>{var o,r,i;(i=(r=(o=s.target).closest)==null?void 0:r.call(o,"[data-card]"))==null||i.classList.remove("opacity-40"),n(null),t=null})}window.selectKanbanColumn=e=>{he=e,je()};window.showAllDoneCards=()=>{Yt=!0,je()};window.moveKanbanCard=e=>{O(),Ie(qt(x.getKanbanData(),L.id,e))};window.openKanbanEditor=(e=!1)=>{e||(L=null);const t=x.getKanbanData(),a=!L;H(pn({card:L||{},column:a?"ideas":Ye(t,L.id),isNew:a}),{footer:mn(a)})};window.saveKanbanCard=()=>{const e=document.getElementById("kanban-form"),{column:t,...a}=Object.fromEntries(new FormData(e)),n=a.title.trim();if(!n){window.showToast("Dê um título ao cartão.","error"),e.elements.title.focus();return}const s={type:"",...L,...a,title:n,id:(L==null?void 0:L.id)||Date.now().toString()};he=t,O(),Ie(Rt(x.getKanbanData(),s,t))};window.deleteKanbanCardNow=()=>{confirm("Tem certeza que deseja excluir este cartão?")&&(O(),Ie(Pt(x.getKanbanData(),L.id)))};const mt=e=>e===1?"Falta 1 hábito":`Faltam ${e} hábitos`;function _n({isRestDay:e,isPerfect:t,needsWake:a,done:n,total:s,streak:o,streakDay:r,yesterdayPct:i}){if(e)return"Hoje é dia de descanso. Recuperar também é disciplina.";if(t)return"Dia perfeito! Amanhã tem mais.";const u=Ca(n,s);return a&&n>0&&u===0?"Falta só a hora que você acordou para o dia contar.":n===0&&i!==null&&i<100?`Ontem você chegou a ${i}%. Hoje dá para ir além!`:n===0?"Novo dia. Que tal começar pelo primeiro hábito?":u>0&&r?`${mt(u)} para ${o>0?"manter":"começar"} a ofensiva.`:`${mt(s-n)} para o dia perfeito.`}const bt=2*Math.PI*16,Jt=(e,{selected:t,labeled:a,fromWeek:n=!1})=>jt(e.map(s=>({key:s.date,pct:s.pct,label:De[F(s.date).getDay()],title:I(s.date),isRestDay:s.isRestDay,isStrong:s.isToday,action:s.isFuture?"":`window.openDaySummary('${s.date}', ${n})`})),{selected:t,labeled:a});function En(e){const{date:t,pct:a,isToday:n,isFuture:s,isRestDay:o,isPerfect:r,needsWake:i,hasLog:u}=e,c=De[F(t).getDay()];let l="transparent",p=`<span class="text-[9px] font-extrabold text-on-surface-variant">${a}%</span>`,b=`<circle cx="20" cy="20" r="16" fill="transparent" stroke="var(--accent-color)" stroke-width="3" stroke-linecap="round" stroke-dasharray="${bt}" stroke-dashoffset="${bt*(1-a/100)}" />`;o?(l="#fbbf24",b="",p=m("hotel","text-black")):r?(l="var(--accent-color)",b="",p=m("local_fire_department","text-black",20)):s||!u&&!n&&G(t)?(b="",p=""):a===0&&(b="");const g=`${A(t,{weekday:"long",day:"numeric"})}: ${o?"descanso":`${a}%`}${i?", falta a hora que acordou":""}`;return`
        <button ${s?"disabled":`onclick="window.openDaySummary('${t}')"`} aria-label="${g}" class="flex-1 min-w-0 flex flex-col items-center gap-1 py-1 active:scale-95 transition-transform">
            <span class="text-[10px] font-bold ${n?"accent-text":"text-on-surface-variant"}">${c}</span>
            <span class="relative w-9 h-9 flex items-center justify-center rounded-full ${n?"ring-2 ring-primary/40 ring-offset-2 ring-offset-surface-container-low":""}">
                <svg class="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 40 40" aria-hidden="true">
                    <circle cx="20" cy="20" r="16" fill="${l}" stroke="rgba(255,255,255,${s?"0.05":"0.1"})" stroke-width="3" />${b}
                </svg>
                <span class="relative flex items-center justify-center">${p}</span>
                ${i&&u?`<span class="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-300 flex items-center justify-center">${m("schedule","text-black",12)}</span>`:""}
            </span>
            <span class="text-[9px] ${n?"text-white font-bold":"text-on-surface-variant/60"}">${F(t).getDate()}</span>
        </button>`}function Sn({summary:e,isLastWeek:t}){const[a]=e.below,n=t?"na semana passada":"nesta semana";let s=m("trending_up","text-on-surface-variant"),o="Ver sua semana por hábito";return a?(s=m("trending_down","text-amber-300"),o=`<strong class="text-white">${f(a.name)}</strong> abaixo ${n}: ${a.done} de ${B(a.total,"dia","dias")}`):e.medium.length?o=`<strong class="text-white">${f(e.medium[0].name)}</strong> pode subir ${n}: ${e.medium[0].done} de ${B(e.medium[0].total,"dia","dias")}`:e.good.length&&(s=m("check_circle","accent-text"),o=`Todos os hábitos em dia ${n}`),`
        <button id="snap-alert" onclick="window.openWeekSummary()" class="w-full flex items-center gap-3 px-5 py-3.5 border-t border-white/5 text-left active:bg-white/5 transition-colors">
            ${s}
            <span class="flex-1 text-[13px] text-on-surface-variant leading-snug">${o}</span>
            ${m("chevron_right","text-on-surface-variant/60")}
        </button>`}function Dn({streak:e,message:t,weeks:a,selectedWeek:n,pending:s,needsWakeChip:o,week:r}){const i=o?2:3,u=s.length-i,c="flex-shrink-0 h-10 px-3.5 rounded-full border text-[13px] font-bold flex items-center gap-1.5 active:scale-95 transition-transform";return`
        <div id="snap-card" class="bg-surface-container-low rounded-3xl border border-white/6 overflow-hidden">
            <button onclick="window.openMonth()" aria-label="Ofensiva de ${B(e.current,"dia","dias")}, recorde ${e.record}. Ver mês completo" class="w-full px-5 pt-5 flex items-center justify-between text-left">
                <span class="flex items-center gap-2">
                    ${m("local_fire_department",e.current>0?"accent-text":"text-on-surface-variant/40",32)}
                    <span class="font-headline leading-none"><span id="snap-streak" class="text-3xl font-extrabold tracking-tight">${e.current}</span> <span class="text-sm font-bold text-on-surface-variant">${e.current===1?"dia":"dias"}</span></span>
                </span>
                <span class="flex items-center gap-1 text-xs text-on-surface-variant">Recorde <strong class="text-white">${e.record}</strong>${m("chevron_right","text-on-surface-variant/60")}</span>
            </button>

            <div id="snap-weeks-carousel" class="flex overflow-x-auto hide-scrollbar snap-x snap-mandatory mt-3">
                ${a.map((l,p)=>`<div data-week-index="${p}" class="min-w-full snap-start px-3 flex">${l.map(En).join("")}</div>`).join("")}
            </div>
            <div class="flex items-center justify-center gap-1 mt-2" aria-hidden="true">
                ${a.map((l,p)=>`<span data-week-dot="${p}" class="w-1.5 h-1.5 rounded-full ${p===n?"bg-primary":"bg-white/20"}"></span>`).join("")}
            </div>

            <div class="px-5 pt-3 pb-5 space-y-3">
                <p id="snap-message" class="text-[15px] font-semibold leading-snug">${t}</p>
                ${s.length||o?`
                <div class="flex gap-2 overflow-x-auto hide-scrollbar -mx-5 px-5">
                    ${o?`<button onclick="window.openWakePrompt()" class="${c} border-amber-300/40 bg-amber-300/10 text-amber-200">${m("schedule","",16)} Que horas acordou?</button>`:""}
                    ${s.slice(0,i).map(l=>`<button data-quick-habit="${l.id}" onclick="window.quickHabit('${l.id}')" class="${c} border-white/10 bg-surface-highest"><span class="w-4 h-4 rounded-full border-2 border-on-surface-variant/60 flex-none"></span>${f(l.name)}</button>`).join("")}
                    ${u>0?`<button onclick="window.openCheckinModal()" aria-label="Ver mais ${u} hábitos" class="${c} border-white/10 text-on-surface-variant">+${u}</button>`:""}
                </div>`:""}
                <button id="checkin-container" onclick="window.openCheckinModal()" class="w-full h-12 rounded-2xl bg-primary accent-bg font-extrabold text-[15px] active:scale-95 transition-transform">Abrir check-in</button>
            </div>
            ${Sn(r)}
            <button id="snap-month" onclick="window.openMonth()" class="w-full flex items-center gap-3 px-5 py-3.5 border-t border-white/5 text-left active:bg-white/5 transition-colors">
                ${m("calendar_month","text-on-surface-variant")}
                <span class="flex-1 text-[13px] font-bold">Ver mês completo</span>
                ${m("chevron_right","text-on-surface-variant/60")}
            </button>
        </div>`}const Qt=()=>`
    <h2 class="text-xl font-extrabold font-headline">Que horas você acordou?</h2>
    <p class="text-sm text-on-surface-variant mt-1">O dia só conta com essa informação.</p>
    <input id="input-quick-wake" type="time" class="w-full mt-5 rounded-2xl bg-surface-highest border border-white/10 text-3xl font-extrabold text-center py-4 focus:ring-2 focus:ring-primary/50" style="color-scheme: dark;">
    <button onclick="window.saveWakePrompt()" class="w-full h-14 mt-4 rounded-2xl bg-primary accent-bg font-extrabold active:scale-95 transition-transform">Salvar</button>`,Mn={done:"feito",miss:"não feito",rest:"descanso",pending:"ainda por vir",off:"não conta"},be={done:'<span class="w-3 h-3 rounded-full bg-primary"></span>',miss:'<span class="w-3 h-3 rounded-full border-2 border-on-surface-variant/60"></span>',rest:'<span class="w-3 h-1 rounded-full bg-amber-300"></span>',pending:'<span class="w-1 h-1 rounded-full bg-white/20"></span>',off:'<span class="w-1 h-1 rounded-full bg-white/20"></span>'},Zt="display: grid; grid-template-columns: minmax(0, 1fr) repeat(7, 16px) 28px; align-items: center; column-gap: 2px;";function Tn(e){const t=Ft(e),a=e.states.map((n,s)=>`${De[(s+1)%7]} ${Mn[n]}`).join(", ");return`
        <div class="py-2.5">
            <div style="${Zt}" role="img" aria-label="${f(e.name)}: ${e.done} de ${e.total}. ${a}">
                <span class="text-sm font-bold truncate pr-2">${f(e.name)}</span>
                ${e.states.map(n=>`<span class="flex justify-center">${be[n]}</span>`).join("")}
                <span class="text-right text-xs font-bold text-on-surface-variant">${e.total?`${e.done}/${e.total}`:"—"}</span>
            </div>
            ${t?`<p class="text-[11px] text-on-surface-variant mt-0.5">${t}</p>`:""}
        </div>`}const jn=`<div class="text-[10px] font-bold text-on-surface-variant/70 text-center" style="${Zt}" aria-hidden="true"><span></span>${[1,2,3,4,5,6,0].map(e=>`<span>${De[e]}</span>`).join("")}<span></span></div>`,ft=(e,t,a)=>`
    <button ${e?`onclick="window.openWeekSummary('${e}')"`:"disabled"} aria-label="${a}" class="w-10 h-10 rounded-full flex items-center justify-center ${e?"bg-surface-highest":"opacity-30"}">${t}</button>`;function In({summary:e,days:t,isCurrent:a,isLastWeek:n,olderMonday:s,newerMonday:o}){var u;const r=a?"Sua semana":n?"Semana passada":"Outra semana",i=`<div class="flex gap-1">${ft(s,m("chevron_left","text-on-surface-variant",20),"Semana anterior")}${ft(o,m("chevron_right","text-on-surface-variant",20),"Semana seguinte")}</div>`;return`
        ${J(r,`${I(e.monday)} a ${I(t.at(-1).date)}`,i)}
        ${Bt(e,a)}
        ${Jt(t,{labeled:(u=e.bestDay)==null?void 0:u.date,fromWeek:!0})}
        ${At(e,a,c=>`window.markFocusToday('${c}')`)}

        ${C("Seus hábitos")}
        <p class="flex items-center gap-4 text-[11px] text-on-surface-variant mt-1" aria-hidden="true">
            <span class="flex items-center gap-1.5">${be.done}Feito</span><span class="flex items-center gap-1.5">${be.miss}Não feito</span><span class="flex items-center gap-1.5">${be.rest}Descanso</span>
        </p>
        ${Nt(e,Tn,jn)}
        ${Ct(e)}
        ${Ht(e)}
        ${Ot(e)}`}function Bn(e){const t=e.filter(h=>h.time);if(t.length<2)return'<p class="text-sm text-on-surface-variant mt-2">O gráfico aparece quando houver pelo menos 2 dias com a hora registrada.</p>';const a=320,n=110,s=40,o=10,r=12,i=22,u=t.map(h=>pe(h.time)),c=Math.min(...u),l=Math.max(...u),p=Math.round(u.reduce((h,d)=>h+d,0)/u.length),b=h=>s+h*(a-s-o)/(e.length-1),g=h=>l===c?(r+n-i)/2:n-i-(h-c)/(l-c)*(n-r-i),$=e.map((h,d)=>h.time?`${d>0&&e[d-1].time?"L":"M"}${b(d).toFixed(1)} ${g(pe(h.time)).toFixed(1)}`:"").join(""),M=h=>`<text x="0" y="${g(h)+3.5}" font-size="10" fill="#adaaaa">${Pe(h)}</text><line x1="${s}" x2="${a-o}" y1="${g(h)}" y2="${g(h)}" stroke="rgba(255,255,255,0.08)" />`;return`
        <p id="wake-readout" class="text-sm text-on-surface-variant mt-1">Média: <strong class="text-white">${Pe(p)}</strong></p>
        <svg viewBox="0 0 ${a} ${n}" class="w-full mt-2" role="img" aria-label="Hora de acordar por dia: ${t.map(h=>`${I(h.date)} ${h.time}`).join(", ")}">
            ${M(c)}${l===c?"":M(l)}
            <path d="${$}" fill="none" stroke="var(--accent-color)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />
            ${e.map((h,d)=>h.time?`
                <circle cx="${b(d)}" cy="${g(pe(h.time))}" r="4" fill="var(--accent-color)" stroke="#242424" stroke-width="2" />
                <rect x="${b(d)-11}" y="0" width="22" height="${n}" fill="transparent" onclick="window.showWakePoint('${I(h.date)}', '${h.time}')" />`:"").join("")}
            <text x="${s}" y="${n-4}" font-size="10" fill="#adaaaa">${I(e[0].date)}</text>
            <text x="${a-o}" y="${n-4}" font-size="10" fill="#adaaaa" text-anchor="end">${I(e.at(-1).date)}</text>
        </svg>`}function An({day:e,log:t,habits:a,days:n,wakePoints:s,summary:o,fromWeek:r}){const i=A(e.date,{weekday:"long",day:"numeric",month:"long"}),u=a.filter(b=>{var g;return(g=t==null?void 0:t.habits)==null?void 0:g[b.id]}),c=a.filter(b=>{var g;return!((g=t==null?void 0:t.habits)!=null&&g[b.id])}),l=e.isRestDay?"Dia de descanso":e.hasLog?e.needsWake?"Incompleto: falta a hora que acordou":e.isPerfect?"Dia perfeito":e.pct>=P?"Contou para a ofensiva":e.isToday?"Em andamento":"Não contou para a ofensiva":"Sem registro",p=(b,g)=>b.map($=>`<li class="flex items-center gap-2 py-1.5 text-sm">${g}<span class="min-w-0 truncate">${f($.name)}</span></li>`).join("");return`
        ${r?`<button onclick="window.openWeekSummary('${o.monday}')" class="h-10 -mt-2 mb-1 flex items-center gap-1 text-sm font-bold accent-text">${m("chevron_left","",20)}Voltar para a semana</button>`:""}
        ${J(`<span class="inline-block first-letter:uppercase">${i}</span>`,l,e.isRestDay||!e.hasLog?"":`<span class="text-2xl font-extrabold font-headline">${e.pct}%</span>`)}
        ${e.hasLog?`
        <div class="grid grid-cols-2 gap-2 mt-4">
            ${te(m("wb_sunny","text-amber-300"),"Acordou",t.wake_time||"Não informado")}
            ${te(m("bedtime","text-purple-300"),"Sono",oe[t.sleep]||"Não informado")}
            ${te(m("favorite","text-red-300"),"Humor",Me[t.mood]||"Não informado")}
            ${te(m("water_drop","text-cyan-300"),"Água",Te(t.water||0))}
        </div>`:""}
        ${e.hasLog&&!e.isRestDay?`
        <div class="grid grid-cols-2 gap-4 mt-4">
            <div class="min-w-0"><h3 class="text-xs font-bold text-on-surface-variant">Feitos (${u.length})</h3><ul>${p(u,m("check_circle","accent-text flex-none",16))||'<li class="py-1.5 text-sm text-on-surface-variant">Nenhum</li>'}</ul></div>
            <div class="min-w-0"><h3 class="text-xs font-bold text-on-surface-variant">${e.isToday?"Falta":"Faltou"} (${c.length})</h3><ul>${p(c,'<span class="w-4 h-4 rounded-full border-2 border-on-surface-variant/60 flex-none"></span>')||'<li class="py-1.5 text-sm text-on-surface-variant">Nada, tudo feito</li>'}</ul></div>
        </div>`:""}
        <button onclick="window.openDayForm('${e.date}')" class="w-full h-12 mt-4 rounded-2xl bg-surface-highest border border-white/10 font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform">${m("edit")} Editar dia</button>

        ${C("A semana desse dia")}
        <p class="text-sm text-on-surface-variant mt-0.5">Média de ${o.pct??0}%. ${It(o)}.</p>
        ${Jt(n,{selected:e.date,fromWeek:r})}

        ${C("Hora de acordar, 14 dias")}
        ${Bn(s)}`}const ve=5,xt=14;let Xt=null,ee=null,gt=null,ae=null,ne=null;const y=()=>D(),ea=()=>{var e;return(e=window.app)==null?void 0:e.renderTab(window.app.currentTab)};function V(e,t){return{date:e,pct:U(t,e),hasLog:!!t,isRestDay:!!(t!=null&&t.rest_day),isPerfect:Lt(t,e),needsWake:ie(t,e),isToday:e===y(),isFuture:e>y()}}function Fn(e){const t=Tt(y());return{summary:Ge(e,t,y()),isLastWeek:t!==N(y())}}const tt=()=>Array.from({length:ve},(e,t)=>_(N(y()),-7*(ve-1-t))),ta=()=>{const e=tt().indexOf(Xt);return e>=0?e:ve-1};function Nn(e){const t=y(),a=e[t],n=V(t,a),s=Na(e,t),o=re(),r=n.isRestDay?[]:o.filter(l=>{var p;return!((p=a==null?void 0:a.habits)!=null&&p[l.id])}),i=_(t,-1),u=e[i],c=_n({isRestDay:n.isRestDay,isPerfect:n.isPerfect,needsWake:n.needsWake,done:o.length-r.length,total:o.length,streak:s.current,streakDay:!G(t),yesterdayPct:u&&!u.rest_day?U(u,i):null});return(ee==null?void 0:ee.date)===t&&!ee.isPerfect&&n.isPerfect&&gt!==t&&(gt=t,Hn(s)),ee={date:t,isPerfect:n.isPerfect},Dn({streak:s,message:c,pending:r,needsWakeChip:n.needsWake,weeks:tt().map(l=>R(l).map(p=>V(p,e[p]))),selectedWeek:ta(),week:Fn(e)})}function Cn(){const e=document.getElementById("snap-weeks-carousel"),t=tt();e.scrollLeft=ta()*e.clientWidth;let a=null;e.addEventListener("scroll",()=>{a||(a=requestAnimationFrame(()=>{if(a=null,!e.clientWidth)return;const n=Math.round(e.scrollLeft/e.clientWidth);Xt=n===ve-1?null:t[n],document.querySelectorAll("[data-week-dot]").forEach((s,o)=>{s.classList.toggle("bg-primary",o===n),s.classList.toggle("bg-white/20",o!==n)})}))},{passive:!0})}function Hn({current:e,record:t}){var s;(s=document.getElementById("celebration"))==null||s.remove();const a=document.createElement("div");a.id="celebration",a.setAttribute("role","status");const n=["var(--accent-color)","#fbbf24","#ffffff"];a.innerHTML=`
        ${Array.from({length:28},(o,r)=>`<i style="left:${Math.random()*100}%;background:${n[r%3]};animation-delay:${Math.random()*.4}s"></i>`).join("")}
        <div class="celebration-card">
            <span class="material-symbols-outlined" style="font-size: 44px; font-variation-settings: 'FILL' 1;">local_fire_department</span>
            <strong>Dia perfeito!</strong>
            <span>${e>1&&e===t?`${e} dias, seu recorde!`:`Ofensiva de ${e} ${e===1?"dia":"dias"}`}</span>
        </div>`,document.body.appendChild(a),setTimeout(()=>a.remove(),2600)}window.quickHabit=(e,t=null)=>{if(ie(x.getDailyLog(y()),y())){ne=e,ae=t,H(Qt());return}x.updateHabit(e,!0,y()),ea(),t&&window.openWeekSummary(t)};window.openWakePrompt=()=>{ne=null,ae=null,H(Qt())};window.saveWakePrompt=()=>{const e=document.getElementById("input-quick-wake");if(!e.value){window.showToast("Informe a hora que você acordou.","error"),e.focus();return}x.updateDailyMetrics("wake_time",e.value,y()),ne&&x.updateHabit(ne,!0,y()),ne=null,O(),ea(),ae&&window.openWeekSummary(ae),ae=null};window.markFocusToday=e=>window.quickHabit(e,N(y()));window.openWeekSummary=(e=Tt(y()))=>{const t=x.getAllDailyLogs(),a=N(y()),n=Object.keys(t).sort()[0]||y();H(In({summary:Ge(t,e,y()),days:R(e).map(s=>V(s,t[s])),isCurrent:e===a,isLastWeek:e===_(a,-7),olderMonday:e>N(n)?_(e,-7):null,newerMonday:e<a?_(e,7):null}))};window.openDaySummary=(e,t=!1)=>{const a=x.getAllDailyLogs(),n=N(e);H(An({fromWeek:t,day:V(e,a[e]),log:a[e],habits:Ve(e),days:R(n).map(s=>V(s,a[s])),summary:Ge(a,n,y()),wakePoints:Array.from({length:xt},(s,o)=>_(e,o-xt+1)).map(s=>{var o;return{date:s,time:((o=a[s])==null?void 0:o.wake_time)||null}})}))};window.showWakePoint=(e,t)=>{document.getElementById("wake-readout").innerHTML=`${e}: <strong class="text-white">${t}</strong>`};let we=null,ze=null;function On(){var e,t,a;return{listScroll:((e=document.getElementById("library-modal-list"))==null?void 0:e.scrollTop)||0,doneOpen:((t=document.getElementById("lib-done-section"))==null?void 0:t.classList.contains("hidden"))===!1,carousel:((a=document.getElementById("library-carousel"))==null?void 0:a.scrollLeft)||0}}function Pn({listScroll:e,doneOpen:t,carousel:a}){if(document.getElementById("library-carousel").scrollLeft=a,!we)return;document.getElementById("library-modal").classList.replace("hidden","flex"),document.getElementById("library-modal-overlay").classList.remove("opacity-0"),document.getElementById("library-modal-sheet").classList.remove("translate-y-full"),window.filterLibrary(we),t&&window.toggleLibDoneSection(),document.getElementById("library-modal-list").scrollTop=e}function Q(){const e=document.getElementById("dashboard-root");try{const t=x.getLibrary();window._libraryItems=t,ze??(ze=t.length&&!t.some(s=>s.type==="book")?"course":"book");const a=x.getAllDailyLogs(),n=On();e.innerHTML=xn({balances:Et(a),snapHTML:Nn(a),libraryItems:t,libraryKind:ze}),Pn(n),Cn(),je()}catch(t){console.error(t),e.innerHTML=`<div style="color:red; padding:20px; word-break:break-all;"><h3>Erro no Dashboard:</h3><pre>${t.message}
${t.stack}</pre></div>`}}let aa=null;window.selectLibraryKind=e=>{ze=e,Q(),document.getElementById("library-carousel").scrollLeft=0};window.openLibraryView=e=>{const a=(window._libraryItems||[]).find($=>$.id===e)||{id:e,emoji:"📘",title:"",author:"",type:"book",status:"",current:0,total:0};aa=a,document.getElementById("lbl-lv-emoji").innerText=a.emoji||"📘",document.getElementById("lbl-lv-title").innerText=a.title||"",document.getElementById("lbl-lv-author").innerText=a.author||"";const n=a.total>0?Math.round(a.current/a.total*100):0,s=a.type==="book",o=s?"bg-cyan-400 shadow-[0_0_10px_rgba(136,235,255,0.5)]":"bg-primary accent-bg shadow-[0_0_10px_rgba(var(--accent-color-rgb),0.4)]",r=s?"text-cyan-400":"text-primary accent-text",i=s?"Pág":"Aula",u={to_do:"Para Iniciar",in_progress:"Em Andamento",done:"Concluído"},c={to_do:"text-on-surface-variant/60 border-white/10",in_progress:"text-blue-400 border-blue-400/20 bg-blue-400/10",done:"text-green-400 border-green-400/20 bg-green-400/10"},l=[];l.push(`
        <div class="flex gap-3">
            <div class="flex-1 bg-surface-container-highest rounded-3xl px-5 py-4 border border-white/5">
                <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest block mb-1">Tipo</span>
                <p class="font-bold text-[var(--text-primary)]">${s?"📖 Livro":"📚 Curso"}</p>
            </div>
            <div class="flex-1 bg-surface-container-highest rounded-3xl px-5 py-4 border border-white/5">
                <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest block mb-1">Status</span>
                <span class="inline-block px-3 py-1 rounded-full border text-[10px] font-bold uppercase tracking-widest ${c[a.status]||""}">${u[a.status]||"—"}</span>
            </div>
        </div>`),l.push(`
        <div class="bg-surface-container-highest rounded-3xl px-5 py-5 border border-white/5 space-y-3">
            <div class="flex justify-between items-center">
                <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest">Progresso</span>
                <span class="font-extrabold text-sm ${r}">${n}%</span>
            </div>
            <div class="h-2.5 w-full bg-surface-container rounded-full overflow-hidden border border-white/5">
                <div class="h-full ${o} rounded-full transition-all" style="width:${n}%"></div>
            </div>
            <p class="text-xs font-bold text-on-surface-variant">${i} ${a.current} de ${a.total}</p>
        </div>`),a.genre&&l.push(`
        <div class="bg-surface-container-highest rounded-3xl px-5 py-4 border border-white/5">
            <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest block mb-1">Gênero</span>
            <p class="font-bold text-[var(--text-primary)]">${f(a.genre)}</p>
        </div>`),a.rating&&l.push(`
        <div class="bg-surface-container-highest rounded-3xl px-5 py-4 border border-white/5 flex items-center justify-between">
            <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest">Sua Nota</span>
            <span class="text-xl tracking-wide">${"⭐".repeat(a.rating)}${'<span class="grayscale opacity-30">⭐</span>'.repeat(5-a.rating)}</span>
        </div>`),a.review&&l.push(`
        <div class="bg-surface-container-highest rounded-3xl px-5 py-4 border border-white/5 space-y-2">
            <span class="text-[10px] uppercase font-bold text-on-surface-variant/50 tracking-widest block">Suas Notas</span>
            <p class="text-[var(--text-primary)] text-sm leading-relaxed">${f(a.review)}</p>
        </div>`),document.getElementById("library-view-content").innerHTML=l.join("");const p=document.getElementById("library-view-modal"),b=document.getElementById("library-view-overlay"),g=document.getElementById("library-view-sheet");p.classList.remove("hidden"),p.classList.add("flex"),requestAnimationFrame(()=>{b.classList.remove("opacity-0"),g.classList.remove("translate-y-full")})};window.closeLibraryView=()=>{const e=document.getElementById("library-view-modal"),t=document.getElementById("library-view-overlay"),a=document.getElementById("library-view-sheet");t.classList.add("opacity-0"),a.classList.add("translate-y-full"),setTimeout(()=>{e.classList.add("hidden"),e.classList.remove("flex")},500)};window.openLibraryEditFromView=()=>{const e=aa;window.closeLibraryView(),setTimeout(()=>{window.openLibraryForm(e==null?void 0:e.id,e)},200)};window.openLibraryModal=e=>{const t=document.getElementById("library-modal"),a=document.getElementById("library-modal-overlay"),n=document.getElementById("library-modal-sheet");t.classList.remove("hidden"),t.classList.add("flex"),requestAnimationFrame(()=>{a.classList.remove("opacity-0"),n.classList.remove("translate-y-full")}),window.filterLibrary(e||"all")};window.closeLibraryModal=()=>{we=null;const e=document.getElementById("library-modal"),t=document.getElementById("library-modal-overlay"),a=document.getElementById("library-modal-sheet");t.classList.add("opacity-0"),a.classList.add("translate-y-full"),setTimeout(()=>{e.classList.add("hidden"),e.classList.remove("flex")},500)};window.filterLibrary=e=>{we=e,document.querySelectorAll(".lib-filter-btn").forEach(a=>{a.classList.remove("bg-primary/20","text-primary","border","border-primary/30"),a.classList.add("bg-surface-highest","text-on-surface-variant","border","border-white/10")});const t=document.querySelector(`.lib-filter-btn[data-filter="${e}"]`);t&&(t.classList.remove("bg-surface-highest","text-on-surface-variant","border-white/10"),t.classList.add("bg-primary/20","text-primary","border-primary/30")),document.querySelectorAll("#library-modal-list [data-lib-type]").forEach(a=>{e==="all"||a.dataset.libType===e?a.classList.remove("hidden"):a.classList.add("hidden")})};window.openLibraryForm=(e=null,t=null)=>{const a=document.getElementById("library-form-modal"),n=document.getElementById("library-form-overlay"),s=document.getElementById("library-form-sheet"),o=document.getElementById("lbl-lib-form-title"),r=document.getElementById("btn-lib-delete");window.setLibraryType("course"),window.setLibraryRating(0);const i=document.querySelector('.lib-status-btn[data-val="in_progress"]');if(i&&window.setLibraryStatus(i),e&&t){if(window._editingLibId=e,o.innerText="Editar Obra",r.classList.remove("hidden"),document.getElementById("lib-emoji").value=t.emoji||"",document.getElementById("lib-title").value=t.title||"",document.getElementById("lib-author").value=t.author||"",document.getElementById("lib-current").value=t.current||"",document.getElementById("lib-total").value=t.total||"",document.getElementById("lib-genre").value=t.genre||"",document.getElementById("lib-review").value=t.review||"",window.setLibraryType(t.type==="book"?"book":"course"),window.setLibraryRating(t.rating||0),t.status){const u=document.querySelector(`.lib-status-btn[data-val="${t.status}"]`);u&&window.setLibraryStatus(u)}}else window._editingLibId=null,o.innerText="Nova Obra",r.classList.add("hidden"),document.querySelectorAll("#library-form-sheet input, #library-form-sheet textarea").forEach(u=>u.value="");a.classList.remove("hidden"),a.classList.add("flex"),requestAnimationFrame(()=>{n.classList.remove("opacity-0"),s.classList.remove("translate-y-full")})};window.closeLibraryForm=()=>{const e=document.getElementById("library-form-modal"),t=document.getElementById("library-form-overlay"),a=document.getElementById("library-form-sheet");t.classList.add("opacity-0"),a.classList.add("translate-y-full"),setTimeout(()=>{e.classList.add("hidden"),e.classList.remove("flex")},300)};window.setLibraryType=e=>{const t=document.getElementById("btn-type-course"),a=document.getElementById("btn-type-book");e==="course"?(t.classList.add("bg-primary/20","text-primary","accent-text"),t.classList.remove("text-on-surface-variant","bg-transparent","hover:bg-white/5"),a.classList.remove("bg-primary/20","text-primary","accent-text"),a.classList.add("text-on-surface-variant","bg-transparent","hover:bg-white/5")):(a.classList.add("bg-primary/20","text-primary","accent-text"),a.classList.remove("text-on-surface-variant","bg-transparent","hover:bg-white/5"),t.classList.remove("bg-primary/20","text-primary","accent-text"),t.classList.add("text-on-surface-variant","bg-transparent","hover:bg-white/5"))};window.setLibraryStatus=e=>{document.querySelectorAll(".lib-status-btn").forEach(a=>{a.classList.remove("border-blue-400","bg-blue-400/20","text-blue-400","border-primary","bg-primary/20","text-primary","accent-text","accent-border"),a.classList.add("border-white/10","bg-surface-highest","text-on-surface-variant")});const t=e.getAttribute("data-val");e.classList.remove("border-white/10","bg-surface-highest","text-on-surface-variant"),t==="in_progress"?e.classList.add("border-blue-400","bg-blue-400/20","text-blue-400"):t==="done"?e.classList.add("border-primary","bg-primary/20","text-primary","accent-text","accent-border"):e.classList.add("text-white","border-white/50")};window.setLibraryRating=e=>{document.querySelectorAll(".lib-star").forEach((a,n)=>{n<e?(a.classList.remove("grayscale","opacity-30"),a.classList.add("filter-none","opacity-100")):(a.classList.add("grayscale","opacity-30"),a.classList.remove("filter-none","opacity-100"))})};window.saveLibraryForm=()=>{var r;const e=document.getElementById("lib-title").value.trim();if(!e){document.getElementById("lib-title").focus();return}const t=(r=document.getElementById("btn-type-book"))==null?void 0:r.classList.contains("text-primary"),a=document.querySelector(".lib-status-btn.text-blue-400, .lib-status-btn.text-primary, .lib-status-btn.text-white"),n=document.querySelectorAll(".lib-star");let s=0;n.forEach((i,u)=>{i.classList.contains("grayscale")||(s=u+1)});const o={id:window._editingLibId||Date.now().toString(),emoji:document.getElementById("lib-emoji").value||(t?"📘":"🎓"),title:e,author:document.getElementById("lib-author").value.trim(),type:t?"book":"course",status:(a==null?void 0:a.dataset.val)||"to_do",current:parseInt(document.getElementById("lib-current").value)||0,total:parseInt(document.getElementById("lib-total").value)||0,genre:document.getElementById("lib-genre").value.trim(),rating:s,review:document.getElementById("lib-review").value.trim()};x.saveLibraryItem(o),window.closeLibraryForm(),setTimeout(()=>Q(),400)};window.adjustLibraryProgress=(e,t=1)=>{const n=(window._libraryItems||[]).find(u=>u.id===e);if(!n)return;const s=Math.max(0,parseInt(n.total,10)||0),o=Math.max(0,parseInt(n.current,10)||0);let r=o+Number(t||0);if(s>0?r=Math.max(0,Math.min(s,r)):r=Math.max(0,r),r===o)return;const i={...n,current:r};x.saveLibraryItem(i),Q()};window.quickSetLibraryProgress=e=>{var l;const a=(window._libraryItems||[]).find(p=>p.id===e);if(!a)return;const n=a.type==="book"?"página atual":"aula atual",s=Math.max(0,parseInt(a.current,10)||0),o=Math.max(0,parseInt(a.total,10)||0),r=window.prompt(`Digite a ${n}:`,String(s));if(r===null)return;const i=Number.parseInt(String(r).trim(),10);if(!Number.isFinite(i)||i<0){(l=window.showToast)==null||l.call(window,"Valor invalido. Use um numero inteiro maior ou igual a 0.","error");return}let u=i;if(o>0&&(u=Math.min(o,u)),u===s)return;const c={...a,current:u};x.saveLibraryItem(c),Q()};window.deleteLibraryItem=()=>{window._editingLibId&&confirm("Tem certeza que deseja excluir esta obra?")&&(x.deleteLibraryItem(window._editingLibId),window.closeLibraryForm(),setTimeout(()=>Q(),400))};window.toggleLibDoneSection=()=>{const e=document.getElementById("lib-done-section"),t=document.getElementById("lib-done-chevron");if(!e||!t)return;const a=e.classList.contains("hidden");e.classList.toggle("hidden",!a),t.style.transform=a?"rotate(180deg)":""};const fe=e=>e.slice(0,7);function na(e,t){const[a,n]=e.split("-").map(Number),s=a*12+n-1+t;return`${Math.floor(s/12)}-${String(s%12+1).padStart(2,"0")}`}function ye(e){const[t,a]=e.split("-").map(Number);return Array.from({length:new Date(t,a,0).getDate()},(n,s)=>`${e}-${String(s+1).padStart(2,"0")}`)}const Rn=e=>(F(`${e}-01`).getDay()+6)%7;function qn(e,t){const a=fe(t),n=Object.keys(e).sort()[0];return{first:n&&fe(n)<a?fe(n):a,last:a}}function zn(e,t,a){const n=ye(na(t,-1));return Mt(e,{dates:ye(t),previousDates:n,baselineDates:n},a)}function Wn(e,t,a){const n=ye(t),s=[];for(let o=N(n[0]);o<=n.at(-1);o=_(o,7))s.push({monday:o,sunday:R(o).at(-1),pct:Ua(e,o,a),isFuture:o>a});return s}const Kn=["S","T","Q","Q","S","S","D"],Vn=e=>A(`${e}-01`,{month:"long",year:"numeric"}).replace(" de "," ").replace(/^./,t=>t.toUpperCase()),sa={empty:"bg-white/[0.04] text-on-surface-variant",low:"bg-primary/20 text-white",medium:"bg-primary/40 text-white",good:"bg-primary/75 text-black",full:"bg-primary text-black",rest:"bg-amber-300 text-black",miss:"border border-white/25 text-on-surface-variant",future:"text-on-surface-variant/40"};function Gn(e){return e.isFuture?{level:"future",label:"ainda por vir"}:e.isRestDay?{level:"rest",mark:m("hotel","",13),label:"descanso"}:e.isPerfect?{level:"full",mark:m("local_fire_department","",13),label:"dia perfeito"}:!e.hasLog||!e.pct?{level:"empty",label:e.hasLog?"0%":"sem registro"}:{level:e.pct>=W?"good":e.pct>=xe?"medium":"low",label:`${e.pct}%`}}const ht={done:{level:"full",mark:m("check","",13),label:"feito"},miss:{level:"miss",label:"não feito"},rest:{level:"rest",mark:m("hotel","",13),label:"descanso"},off:{level:"empty",label:"não conta"}};function Un(e,t){const{level:a,mark:n="",label:s}=t&&!e.isFuture?ht[t]||ht.off:Gn(e),o=!t&&e.needsWake&&e.hasLog;return`
        <button data-day="${e.date}" data-level="${a}" ${e.isFuture?"disabled":`onclick="window.openDaySummary('${e.date}')"`} aria-label="${A(e.date,{day:"numeric",month:"long"})}: ${s}${o?", falta a hora que acordou":""}" class="relative aspect-square rounded-xl flex flex-col items-center justify-center leading-none text-[13px] font-bold active:scale-95 transition-transform lg:hover:ring-2 lg:hover:ring-white/40 ${sa[a]} ${e.isToday?"ring-2 ring-white":""}">
            <span>${Number(e.date.slice(8))}</span>${n}
            ${o?`<span class="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-300 text-black flex items-center justify-center">${m("schedule","",12)}</span>`:""}
        </button>`}function Yn(e){return`<p class="flex flex-wrap gap-x-3 gap-y-1.5 mt-4 text-[11px] text-on-surface-variant" aria-hidden="true">${(e?[["full","Feito",m("check","",11)],["miss","Não feito"],["rest","Descanso",m("hotel","",11)]]:[["low",`Até ${xe-1}%`],["medium",`${xe} a ${W-1}%`],["good",`${W}% ou mais`],["full","Perfeito",m("local_fire_department","",11)],["rest","Descanso",m("hotel","",11)]]).map(([a,n,s=""])=>`<span class="flex items-center gap-1.5"><span class="w-4 h-4 rounded flex items-center justify-center ${sa[a]}">${s}</span>${n}</span>`).join("")}</p>`}function Jn({days:e,offset:t,summary:a,habit:n}){return`
        <section id="month-calendar" class="bg-surface-container-low rounded-3xl border border-white/6 p-4 sm:p-5">
            ${n?`
            <div class="flex items-baseline justify-between gap-3 mb-3">
                <h2 class="text-base font-extrabold font-headline min-w-0 truncate">${f(n.name)}</h2>
                <p id="month-habit-count" class="flex-none text-sm font-bold">${n.total?`${n.done} de ${B(n.total,"dia","dias")}`:"Sem dias para avaliar"}</p>
            </div>`:""}
            <div class="grid grid-cols-7 text-center text-[11px] font-bold text-on-surface-variant mb-2" aria-hidden="true">${Kn.map(s=>`<span>${s}</span>`).join("")}</div>
            <div class="grid grid-cols-7 gap-1.5">${"<span></span>".repeat(t)}${e.map((s,o)=>Un(s,n==null?void 0:n.states[o])).join("")}</div>
            ${Yn(!!n)}
            ${a.countedDays||n?"":'<p class="text-sm text-on-surface-variant mt-3">Toque em um dia para ver ou preencher.</p>'}
        </section>`}function Qn(e){const t=e.total?Math.round(e.done/e.total*100):0,a=Ft(e);return`
        <button data-month-habit="${e.id}" onclick="window.filterMonth('${e.id}', true)" aria-label="${f(e.name)}: ${e.done} de ${e.total} dias. Ver no calendário" class="w-full py-2.5 text-left">
            <span class="flex items-baseline justify-between gap-3"><span class="text-sm font-bold min-w-0 truncate">${f(e.name)}</span><span class="flex-none text-xs font-bold text-on-surface-variant">${e.total?`${e.done}/${e.total}`:"—"}</span></span>
            ${e.total?`<span class="relative block h-1.5 rounded-full bg-white/10 overflow-hidden mt-1.5"><span class="absolute inset-y-0 left-0 rounded-full bg-primary" style="width: ${t}%"></span></span>`:""}
            ${a?`<span class="block text-[11px] text-on-surface-variant mt-1">${a}</span>`:""}
        </button>`}const Zn=({monday:e,sunday:t})=>`${Number(e.slice(8))}–${Number(t.slice(8))}`,Xn=({summary:e,weeks:t,isCurrent:a})=>`
    <section id="month-summary" class="min-w-0">
        <h2 class="text-lg font-extrabold font-headline">${a?"Seu mês":"Como foi o mês"}</h2>
        ${Bt(e,a,"month")}
        ${e.countedDays?`
        ${C("Semana a semana")}
        ${jt(t.map(n=>({key:n.monday,pct:n.pct,label:Zn(n),title:`${I(n.monday)} a ${I(n.sunday)}`,action:n.isFuture?"":`window.openWeekSummary('${n.monday}')`})),{showAll:!0})}`:""}
        ${At(e,a,n=>`window.quickHabit('${n}')`,"month")}
        ${C("Seus hábitos")}
        <p class="text-sm text-on-surface-variant mt-0.5">Toque em um hábito para ver os dias no calendário.</p>
        ${Nt(e,Qn)}
        ${Ct(e,"month")}
        ${Ht(e,{day:"numeric",month:"long"})}
        ${Ot(e,"month")}
    </section>`;function es({day:e,log:t}){const a=[t.wake_time,oe[t.sleep]&&`Sono ${oe[t.sleep].toLowerCase()}`,Me[t.mood],Number(t.water)?Te(t.water):""].filter(Boolean).map(f).join(" · "),n=e.isRestDay?"text-amber-200":e.pct>=P?"accent-text":"text-white";return`
        <li><button data-diary="${e.date}" onclick="window.openDaySummary('${e.date}')" class="w-full flex items-center gap-3 px-4 py-3 text-left active:bg-white/5 transition-colors">
            <span class="w-9 flex-none text-center leading-none"><span class="block text-lg font-extrabold font-headline">${Number(e.date.slice(8))}</span><span class="block text-[11px] text-on-surface-variant mt-1">${A(e.date,{weekday:"short"}).replace(".","")}</span></span>
            <span class="flex-1 min-w-0"><span class="block text-sm leading-snug ${a?"":"text-on-surface-variant"}">${a||"Sem detalhes"}</span>${e.needsWake?'<span class="block text-[11px] text-amber-200 mt-0.5">Falta a hora que acordou</span>':""}</span>
            <span class="flex-none text-sm font-extrabold ${n}">${e.isRestDay?"Descanso":`${e.pct}%`}</span>
            ${m("chevron_right","text-on-surface-variant/60")}
        </button></li>`}const ts=({entries:e,isOpen:t})=>`
    <section id="month-diary" class="rounded-3xl bg-surface-container-low border border-white/6 overflow-hidden mt-8">
        <button onclick="window.toggleMonthDiary()" aria-expanded="${t}" class="w-full flex items-center gap-3 px-5 py-4 text-left">
            <span class="flex-1 min-w-0"><span class="block text-base font-extrabold font-headline">Diário de bordo</span><span class="block text-sm text-on-surface-variant">${e.length?B(e.length,"dia registrado","dias registrados"):"Nenhum dia registrado"}</span></span>
            <span class="material-symbols-outlined text-on-surface-variant transition-transform ${t?"rotate-180":""}">expand_more</span>
        </button>
        ${t&&e.length?`<ul class="divide-y divide-white/5 border-t border-white/5">${e.map(es).join("")}</ul>`:""}
    </section>`;function as(e){const{month:t,summary:a,habit:n,hasOlder:s,hasNewer:o}=e,r=(i,u,c,l)=>`
        <button ${i?`onclick="window.changeMonth(${u})"`:"disabled"} aria-label="${l}" class="w-10 h-10 rounded-full flex items-center justify-center ${i?"bg-surface-highest":"opacity-30"}">${c}</button>`;return`
        <div class="pt-4 sm:pt-0 pb-12">
            <button onclick="window.leaveMonth()" class="h-10 -ml-1 flex items-center gap-1 text-sm font-bold accent-text">${m("chevron_left","",20)}Voltar</button>
            <div class="flex items-center justify-between gap-3 mt-1">
                <h1 id="month-title" class="text-xl min-[360px]:text-2xl font-extrabold font-headline tracking-tight">${Vn(t)}</h1>
                <div class="flex gap-1">${r(s,-1,m("chevron_left","text-on-surface-variant",20),"Mês anterior")}${r(o,1,m("chevron_right","text-on-surface-variant",20),"Mês seguinte")}</div>
            </div>
            <div id="month-filters" class="flex gap-2 overflow-x-auto hide-scrollbar -mx-6 px-6 mt-4 lg:mx-0 lg:px-0 lg:flex-wrap">
                ${ge("Todos",!n,"window.filterMonth(null)",'data-filter="all"')}
                ${a.habits.map(i=>ge(f(i.name),i.id===(n==null?void 0:n.id),`window.filterMonth('${i.id}')`,`data-filter="${i.id}"`)).join("")}
            </div>
            <div class="grid mt-4 gap-8 lg:grid-cols-2 lg:items-start">
                <div class="min-w-0 lg:sticky lg:top-28">${Jn(e)}</div>
                <div class="min-w-0">${Xn(e)}${ts(e)}</div>
            </div>
        </div>`}let E=null,at=null,$e=!1;function ns(){E=fe(D()),at=null,$e=!1}function Be(){var u;const e=D(),t=x.getAllDailyLogs(),{first:a,last:n}=qn(t,e);E??(E=n);const s=zn(t,E,e),o=ye(E).map(c=>V(c,t[c])),r=document.getElementById("month-root"),i=((u=document.getElementById("month-filters"))==null?void 0:u.scrollLeft)||0;r.innerHTML=as({month:E,summary:s,days:o,offset:Rn(E),weeks:Wn(t,E,e),habit:s.habits.find(c=>c.id===at)||null,isCurrent:E===n,hasOlder:E>a,hasNewer:E<n,entries:o.filter(c=>c.hasLog).reverse().map(c=>({day:c,log:t[c.date]})),isOpen:$e}),document.getElementById("month-filters").scrollLeft=i}window.changeMonth=e=>{E=na(E,e),Be()};window.filterMonth=(e,t=!1)=>{var a;at=e,Be(),(a=document.querySelector(`[data-filter="${e||"all"}"]`))==null||a.scrollIntoView({inline:"center",block:"nearest"}),t&&document.getElementById("month-calendar").getBoundingClientRect().top<0&&window.scrollTo(0,0)};window.toggleMonthDiary=()=>{$e=!$e,Be()};let ke={},We=0;function se(e){return new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"}).format(e)}function Le(e){return e>0?"text-green-400":e<0?"text-red-400":"text-on-surface-variant"}function ss(e){const[t,a,n]=e.split("-").map(Number),s=new Date(t,a-1,n),o=["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"],r=["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"];return`${o[s.getDay()]}, ${String(n).padStart(2,"0")} ${r[a-1]}`}function os(e,t,a){const n=Le(e),s=Le(t);return`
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
                <p class="text-2xl font-extrabold ${n}">${se(e)}</p>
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
                <p class="text-2xl font-extrabold ${s}">${se(t)}</p>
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
                <p class="text-2xl font-extrabold text-amber-400">${se(a)}</p>
                <p class="text-xs text-on-surface-variant/60 mt-1">Valor definido manualmente</p>
            </div>
        </div>
    </section>
    `}function oa(){const e=document.createElement("div");e.id="fin-modals-host",e.innerHTML=`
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
    `,document.body.appendChild(e)}function ra(e){const t=document.getElementById(e);t.classList.remove("hidden"),t.classList.add("flex"),requestAnimationFrame(()=>{document.getElementById(`${e}-overlay`).classList.remove("opacity-0"),document.getElementById(`${e}-sheet`).classList.remove("translate-y-full")})}function ia(e){document.getElementById(`${e}-overlay`).classList.add("opacity-0"),document.getElementById(`${e}-sheet`).classList.add("translate-y-full"),setTimeout(()=>{const t=document.getElementById(e);t.classList.add("hidden"),t.classList.remove("flex")},500)}function rs(e){const t=e==="dia",a=document.getElementById("fin-detail-title"),n=document.getElementById("fin-detail-icon"),s=document.getElementById("fin-detail-content");t?(a.textContent="Dia a Dia",n.className="w-9 h-9 rounded-xl bg-blue-500/15 flex items-center justify-center flex-none",n.innerHTML='<span class="material-symbols-outlined text-blue-400" style="font-size:18px">wallet</span>'):(a.textContent="Meu Dinheiro",n.className="w-9 h-9 rounded-xl bg-violet-500/15 flex items-center justify-center flex-none",n.innerHTML='<span class="material-symbols-outlined text-violet-400" style="font-size:18px">savings</span>');const o=t?"income_dia":"income_din",r=t?"expense_dia":"expense_din",i=Object.entries(ke).filter(([,d])=>Number(d[o]||0)>0||Number(d[r]||0)>0).sort((d,v)=>v[0].localeCompare(d[0]));if(i.length===0){s.innerHTML=`
            <div class="flex flex-col items-center justify-center h-48 gap-3">
                <span class="material-symbols-outlined text-on-surface-variant/30" style="font-size:44px">receipt_long</span>
                <p class="text-sm text-on-surface-variant/60">Nenhuma movimentação registrada</p>
            </div>
        `;return}const u=i.reduce((d,[,v])=>d+Number(v[o]||0),0),c=i.reduce((d,[,v])=>d+Number(v[r]||0),0),l=u-c,p=Le(l),b=t?"text-blue-400":"text-violet-400",g="1fr 80px 80px 84px",$=`
        <div class="grid items-center gap-2 px-3 py-2 border-b border-white/10 mb-1 sticky top-0 bg-surface-container-low z-10"
             style="grid-template-columns:${g}">
            <span class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/50">Data</span>
            <span class="text-[10px] font-bold uppercase tracking-widest ${b} text-right">Ganho</span>
            <span class="text-[10px] font-bold uppercase tracking-widest text-red-400 text-right">Gasto</span>
            <span class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/50 text-right">Saldo</span>
        </div>
    `,M=i.map(([d,v])=>{const S=Number(v[o]||0),T=Number(v[r]||0),k=S-T,Z=Le(k),q=k>0?"+":"",Ae=ss(d),le=ce=>ce>0?ce.toLocaleString("pt-BR",{minimumFractionDigits:2}):'<span class="text-on-surface-variant/30">—</span>';return`
            <div class="grid items-center gap-2 px-3 py-3 border-b border-white/5
                        hover:bg-white/[0.03] active:bg-white/[0.06] transition-colors"
                 style="grid-template-columns:${g}">
                <span class="text-sm font-extrabold text-[var(--text-primary)] leading-none">${Ae}</span>
                <span class="text-xs font-bold ${b} text-right">${le(S)}</span>
                <span class="text-xs font-bold text-red-400 text-right">${le(T)}</span>
                <span class="text-xs font-extrabold ${Z} text-right">${k!==0?q+se(k).replace("R$ ",""):"—"}</span>
            </div>
        `}).join(""),h=`
        <div class="grid items-center gap-2 px-3 py-3 mt-1 bg-surface-container rounded-2xl border border-white/5"
             style="grid-template-columns:${g}">
            <span class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60">Total</span>
            <span class="text-xs font-extrabold ${b} text-right">${u>0?u.toLocaleString("pt-BR",{minimumFractionDigits:2}):"—"}</span>
            <span class="text-xs font-extrabold text-red-400 text-right">${c>0?c.toLocaleString("pt-BR",{minimumFractionDigits:2}):"—"}</span>
            <span class="text-xs font-extrabold ${p} text-right">${l!==0?(l>0?"+":"")+se(l).replace("R$ ",""):"—"}</span>
        </div>
    `;s.innerHTML=$+M+h}window.openFinDetailModal=e=>{ke=x.getAllDailyLogs(),document.getElementById("fin-modals-host")||oa(),rs(e),ra("fin-detail-modal")};window.closeFinDetailModal=()=>ia("fin-detail-modal");window.openEmergencyEditModal=()=>{const e=document.getElementById("input-emergency-fund");e&&(e.value=We>0?We.toFixed(2):""),ra("emergency-edit-modal")};window.closeEmergencyEditModal=()=>ia("emergency-edit-modal");window.saveEmergencyFund=()=>{const e=document.getElementById("input-emergency-fund"),t=parseFloat(e==null?void 0:e.value)||0;x.saveEmergencyFund(t),window.closeEmergencyEditModal(),setTimeout(()=>la(),520),window.showToast("Reserva de emergência atualizada","success")};function la(){const e=document.getElementById("finances-root"),t=x.getAllDailyLogs(),a=x.getEmergencyFund();ke=t,We=a;const{diaBalance:n,dinheiroBalance:s}=Et(ke);e.innerHTML=os(n,s,a);const o=document.getElementById("fin-modals-host");o&&o.remove(),oa()}const is=["wb_sunny","fitness_center","coffee","restaurant","school","menu_book","restaurant_menu","edit_note","self_improvement","directions_run","bedtime","water_drop","favorite","psychology","music_note","code","brush","local_library","sports_soccer","hiking","spa","timer"];function ca(){const e=document.getElementById("settings-root"),t=x.getSettings(),a=[{name:"Verde (Default)",hex:"#72fe8f"},{name:"Azul",hex:"#4da6ff"},{name:"Roxo",hex:"#d48bff"},{name:"Vermelho",hex:"#ff5c5c"}];e.innerHTML=`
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
    `}function nt(){const e=re(),t=is.map(a=>`<button data-icon="${a}" onclick="window._habitIconPick('${a}', this)" class="habit-icon-opt w-10 h-10 rounded-xl border border-white/10 bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary/40 transition-all">
            <span class="material-symbols-outlined text-lg">${a}</span>
        </button>`).join("");return`
        <div class="space-y-4">
            <div class="space-y-2" id="habits-list-editable">
                ${e.map((a,n)=>`
                <div class="flex items-center gap-3 p-3 bg-surface-container rounded-2xl border border-white/5">
                    <div class="w-10 h-10 rounded-xl bg-surface-highest flex items-center justify-center flex-shrink-0">
                        <span class="material-symbols-outlined text-lg text-primary accent-text">${a.icon||"check_circle"}</span>
                    </div>
                    <span class="flex-1 font-bold text-sm text-[var(--text-primary)]">${f(a.name)}</span>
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
                    <span class="text-[11px] font-bold tracking-widest uppercase text-on-surface-variant/60">${re().length} hábitos ativos</span>
                </div>
                <button onclick="window.closeHabitsManager()" class="w-10 h-10 rounded-full bg-surface-highest flex items-center justify-center text-on-surface-variant hover:text-white transition-colors">
                    <span class="material-symbols-outlined">close</span>
                </button>
            </div>
            <div class="flex-1 overflow-y-auto px-6 py-6 pb-12 hide-scrollbar">
                ${nt()}
            </div>
        </div>
    `,e.classList.remove("hidden"),e.classList.add("flex"),requestAnimationFrame(()=>{document.getElementById("hm-overlay").classList.remove("opacity-0"),document.getElementById("hm-sheet").classList.remove("translate-y-full")}),window._habitIconPick("check_circle",null)};window.closeHabitsManager=()=>{const e=document.getElementById("habits-manager-modal"),t=document.getElementById("hm-overlay"),a=document.getElementById("hm-sheet");e&&(t.classList.add("opacity-0"),a.classList.add("translate-y-full"),setTimeout(()=>{e.classList.add("hidden"),e.classList.remove("flex")},500))};window._habitIconPick=(e,t)=>{document.querySelectorAll(".habit-icon-opt").forEach(s=>{s.classList.remove("border-primary","bg-primary/20","text-primary"),s.classList.add("border-white/10","bg-surface-container","text-on-surface-variant")});const a=t||document.querySelector(`.habit-icon-opt[data-icon="${e}"]`);a&&(a.classList.add("border-primary","bg-primary/20","text-primary"),a.classList.remove("border-white/10","bg-surface-container","text-on-surface-variant"));const n=document.getElementById("new-habit-icon");n&&(n.value=e)};window._addHabit=()=>{const e=document.getElementById("new-habit-name"),t=document.getElementById("new-habit-icon"),a=e==null?void 0:e.value.trim();if(!a){e==null||e.focus();return}const n=(t==null?void 0:t.value)||"check_circle",s=a.toLowerCase().replace(/\s+/g,"_").replace(/[^a-z0-9_]/g,"")+"_"+Date.now();Ke().push({id:s,name:a,icon:n,createdAt:D()}),e&&(e.value="");const o=document.getElementById("habits-manager-modal"),r=o==null?void 0:o.querySelector(".flex-1.overflow-y-auto");r&&(r.innerHTML=nt()),window._habitIconPick("check_circle",null)};window._removeHabit=e=>{var s;if(re().length<=1){(s=window.showToast)==null||s.call(window,"Você precisa ter pelo menos 1 hábito.","error");return}const t=Ke().find(o=>o.id===e);t&&(t.deletedAt=D());const a=document.getElementById("habits-manager-modal"),n=a==null?void 0:a.querySelector(".flex-1.overflow-y-auto");n&&(n.innerHTML=nt())};window._saveHabits=()=>{var e;x.saveHabits(Ke()),window.closeHabitsManager(),(e=window.showToast)==null||e.call(window,"Hábitos salvos com sucesso!","info")};window.changeAccentColor=e=>{x.saveSettings({accent_color:e}),yt(e),ca()};function ls(){let e=document.getElementById("app-toast-host");return e||(e=document.createElement("div"),e.id="app-toast-host",e.className="app-toast-host",document.body.appendChild(e)),e}window.showToast=(e,t="info")=>{const a=ls(),n=document.createElement("div");n.className=`app-toast app-toast-${t}`,n.setAttribute("role","status"),n.setAttribute("aria-live","polite"),n.textContent=e,a.appendChild(n),requestAnimationFrame(()=>n.classList.add("show")),setTimeout(()=>{n.classList.remove("show"),setTimeout(()=>n.remove(),220)},2400)};class cs{constructor(t){this.user=t,this.selectTab("tab-dashboard");const a={weekday:"short",day:"numeric",month:"short"};let n=new Date().toLocaleDateString("pt-BR",a);n=n.replace(".","").replace(" de "," ").replace(".",""),document.getElementById("header-date").textContent=n;const s=document.getElementById("user-avatar");s&&(s.innerHTML=this.user.photoURL?`<img src="${f(this.user.photoURL)}" alt="User Avatar" class="w-full h-full object-cover">`:"")}getGreetingMeta(){const t=new Date().getHours();return t>=5&&t<12?{text:"Bom dia",icon:"wb_sunny",iconClass:"text-amber-300"}:t>=12&&t<18?{text:"Boa tarde",icon:"partly_cloudy_day",iconClass:"text-orange-300"}:{text:"Boa noite",icon:"dark_mode",iconClass:"text-blue-300"}}buildDashboardTitle(){const t=this.getGreetingMeta(),a=this.user.displayName?this.user.displayName.split(" ")[0]:"Usuário";return`<span class='inline-flex items-center gap-1.5 text-xl accent-text'><span>${t.text}</span><span class='material-symbols-outlined ${t.iconClass}' style="font-size: 19px; font-variation-settings: 'FILL' 1;">${t.icon}</span></span><br/>${f(a)}`}async signOut(){confirm("Tem certeza que deseja sair da sua conta?")&&await wt()}selectTab(t){this.currentTab=t,document.querySelectorAll(".tab-content").forEach(a=>a.classList.toggle("active",a.id===t)),document.querySelectorAll(".nav-item").forEach(a=>{const n=a.dataset.target===(t==="tab-month"?"tab-dashboard":t);a.classList.toggle("accent-text",n),a.querySelector(".material-symbols-outlined").classList.toggle("filled",n),n&&(document.getElementById("header-title").innerHTML=t==="tab-dashboard"?this.buildDashboardTitle():t==="tab-month"?"Mês":a.dataset.title)}),this.renderTab(t)}renderTab(t){switch(t){case"tab-dashboard":Q();break;case"tab-month":Be();break;case"tab-finances":la();break;case"tab-settings":ca();break}}}function da(){Aa(x.getHabits());const e=x.getSettings();yt(e.accent_color||"#72fe8f"),Fa(e.wake_rule_start)}x.onWriteError=()=>{var t;da(),window.showToast("Não foi possível salvar. A alteração foi desfeita.","error"),Qe()||[...document.querySelectorAll('[id$="-modal"]')].some(a=>!a.classList.contains("hidden"))||(t=window.app)==null||t.renderTab(window.app.currentTab)};history.scrollRestoration="manual";let ua=0;window.openMonth=()=>{var e;ua=window.scrollY,(e=history.state)!=null&&e.month||history.pushState({month:!0},""),ns(),window.app.selectTab("tab-month"),window.scrollTo(0,0)};window.leaveMonth=()=>history.back();window.addEventListener("popstate",()=>{var e;if(((e=window.app)==null?void 0:e.currentTab)==="tab-month"){if(Qe()){O(),history.pushState({month:!0},"");return}window.app.selectTab("tab-dashboard"),window.scrollTo(0,ua)}});function ds(){document.querySelectorAll(".nav-item").forEach(a=>{a.addEventListener("click",()=>{const{target:n}=a.dataset;if(!(!window.app||n===window.app.currentTab)){if(window.app.currentTab==="tab-month"){if(n==="tab-dashboard")return window.leaveMonth();window.app.selectTab(n),window.scrollTo(0,0),history.back();return}window.app.selectTab(n)}})});let e=0;const t=document.getElementById("main-header");window.addEventListener("scroll",()=>{const a=window.pageYOffset;a>60&&a>e?(t.classList.add("-translate-y-full","opacity-0"),t.classList.remove("shadow-[0_10px_40px_-10px_rgba(0,0,0,0.04)]")):(t.classList.remove("-translate-y-full","opacity-0"),a>10&&t.classList.add("shadow-[0_10px_40px_-10px_rgba(0,0,0,0.04)]")),e=a})}document.addEventListener("DOMContentLoaded",()=>{const e=document.getElementById("auth-screen"),t=document.getElementById("auth-loading"),a=document.getElementById("auth-login-box"),n=document.getElementById("btn-login-google"),s=document.getElementById("app-container"),o=document.getElementById("main-header"),r=document.getElementById("bottom-nav");let i=null;ds(),n.addEventListener("click",async()=>{var u;try{await Sa()}catch(c){console.error("Erro no login com google:",c),(u=window.showToast)==null||u.call(window,"Erro ao realizar login. Tente novamente.","error")}}),_a(async u=>{var c;if(u){try{await x.init(u.uid)}catch(l){console.error("[DB] Erro ao carregar os dados:",l),window.showToast("Não foi possível carregar seus dados. Tente entrar novamente.","error"),await wt();return}if(((c=Ea())==null?void 0:c.uid)!==u.uid)return;x.getSettings().wake_rule_start||x.saveSettings({wake_rule_start:D()}),da(),s.classList.remove("opacity-0","pointer-events-none"),o.classList.remove("opacity-0","pointer-events-none"),r.classList.remove("opacity-0","pointer-events-none","translate-y-full"),document.body.classList.remove("overflow-hidden"),window.app?window.app.renderTab(window.app.currentTab):window.app=new cs(u),e.classList.add("opacity-0","pointer-events-none"),i=setTimeout(()=>e.classList.add("hidden"),500)}else x.dispose(),clearTimeout(i),e.classList.remove("hidden","opacity-0","pointer-events-none"),t.classList.add("hidden"),a.classList.remove("hidden"),s.classList.add("opacity-0","pointer-events-none"),o.classList.add("opacity-0","pointer-events-none"),r.classList.add("opacity-0","pointer-events-none","translate-y-full"),window.app=null})});
