(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`gilito:state:v1`,t=`es-ES`,n=new Intl.NumberFormat(t,{maximumFractionDigits:2,useGrouping:!0}),r=new Intl.NumberFormat(t,{maximumFractionDigits:2,useGrouping:!1}),i=new Intl.NumberFormat(t,{style:`currency`,currency:`EUR`,maximumFractionDigits:2,useGrouping:!0}),a=new Intl.NumberFormat(t,{maximumFractionDigits:0,useGrouping:!0});function o(e=`id`){return typeof crypto<`u`&&crypto.randomUUID?`${e}-${crypto.randomUUID().slice(0,8)}`:`${e}-${Math.random().toString(36).slice(2,10)}`}function s(e){return Math.round((Number(e)+2**-52)*100)/100}function c(e){return n.format(Number(e)||0)}function l(e){return r.format(Number(e)||0)}function u(e){return a.format(Number(e)||0)}function d(e){return i.format(Number(e)||0)}function f(e){return`${Math.round((Number(e)||0)*100)} %`}function p(){return m(new Date)}function m(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function h(e){let[t,n,r]=String(e).split(`-`).map(Number);return!t||!n||!r?new Date:new Date(t,n-1,r)}function g(e,t){let n=h(e);return n.setDate(n.getDate()+Number(t)),m(n)}function ee(e,t){let n=h(e),r=n.getDate();n.setDate(1),n.setMonth(n.getMonth()+Number(t));let i=new Date(n.getFullYear(),n.getMonth()+1,0).getDate();return n.setDate(Math.min(r,i)),m(n)}function _(e){let t=typeof e==`string`?h(e):e;return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,`0`)}`}function te(e,n={}){let r=typeof e==`string`?h(e):e;return new Intl.DateTimeFormat(t,{month:`short`,year:n.year?`numeric`:void 0}).format(r).replace(`.`,``)}function v(e){return new Intl.DateTimeFormat(t,{day:`numeric`,month:`short`}).format(h(e)).replace(`.`,``)}function ne(e){return new Intl.DateTimeFormat(t,{day:`numeric`,month:`long`,year:`numeric`}).format(h(e))}function y(e){let t=h(e);return`${String(t.getDate()).padStart(2,`0`)}/${String(t.getMonth()+1).padStart(2,`0`)}/${t.getFullYear()}`}function b(e){if(e==null)return NaN;if(typeof e==`number`)return e;let t=String(e).trim().replace(/[^\d.,-]/g,``);if(!t)return NaN;let n=t.lastIndexOf(`,`),r=t.lastIndexOf(`.`);if(n>-1&&r>-1)t=n>r?t.replace(/\./g,``).replace(`,`,`.`):t.replace(/,/g,``);else if(n>-1){let e=t.split(`,`);if(e.length>2){let n=e.at(-1);t=n.length<=2?`${e.slice(0,-1).join(``)}.${n}`:e.join(``)}else t=t.replace(`,`,`.`)}else if(r>-1){let e=t.split(`.`);if(e.length>2){let n=e.at(-1);t=n.length<=2?`${e.slice(0,-1).join(``)}.${n}`:e.join(``)}else{let[n,r]=e;r.length===3&&(t=`${n}${r}`)}}let i=Number(t);return Number.isFinite(i)?i:NaN}function x(e){let t=String(e||``).trim();return t?t.charAt(0).toUpperCase()+t.slice(1):``}function S(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#39;`)}var re=[`green`,`forest`,`amber`,`clay`,`moss`,`slate`,`ochre`],ie={weekly:`Semanal`,monthly:`Mensual`,yearly:`Anual`},ae={manual:`Manual`,recurring:`Automático`,ocr:`Ticket`},C=new Set,w=null;function oe(e,t,n){let r=new Date(e.getFullYear(),e.getMonth(),1),i=Math.max(1,n);return r.setDate(Math.max(1,i-t)),m(r)}function se(e,t,n){let r=new Date(e.getFullYear(),e.getMonth()+t,1),i=new Date(r.getFullYear(),r.getMonth()+1,0).getDate();return r.setDate(Math.min(n,i)),m(r)}function ce(){let e=new Date,t=e.getDate(),n=[];for(let t=-5;t<=-1;t+=1){let r=1+Math.abs(t)%3*.07,i=[[`Nómina`,2450,`salary`,`income`,1],[`Alquiler`,750,`home`,`expense`,1],[`Supermercado`,430*r,`food`,`expense`,4],[`Metro y bus`,78*r,`transport`,`expense`,7],[`Ocio`,145*r,`leisure`,`expense`,11],[`Farmacia`,32,`health`,`expense`,15],[`Suscripciones`,31.97,`subscriptions`,`expense`,19],[`Varios`,64*r,`other`,`expense`,24]];for(let[r,a,c,l,u]of i)n.push({id:o(`mov`),type:l,concept:r,amount:s(a),category:c,date:se(e,t,u),source:`manual`})}let r=[[`Nómina`,2450,`salary`,`income`,13],[`Alquiler`,750,`home`,`expense`,13],[`Supermercado`,68.4,`food`,`expense`,12],[`Metro`,9.5,`transport`,`expense`,12],[`Café con leche`,3.2,`food`,`expense`,11],[`Cena con amigos`,24.5,`leisure`,`expense`,11],[`Farmacia`,12.9,`health`,`expense`,10],[`Compra semanal`,54.3,`food`,`expense`,10],[`Gasolina`,45,`transport`,`expense`,9],[`Cine`,18,`leisure`,`expense`,8],[`Fisioterapia`,65,`health`,`expense`,7],[`Regalo de cumpleaños`,85,`other`,`expense`,6],[`Concierto`,55,`leisure`,`expense`,5],[`Bar`,34.5,`leisure`,`expense`,4],[`Lavandería`,18,`other`,`expense`,3],[`Varios`,15,`other`,`expense`,2],[`Restaurante`,32.8,`food`,`expense`,1],[`Compra express`,38.9,`food`,`expense`,1],[`Netflix`,12.99,`subscriptions`,`expense`,0],[`Bono transporte`,20,`transport`,`expense`,0],[`Comida a domicilio`,24.5,`food`,`expense`,0]].map(([n,r,i,a,c])=>({id:o(`mov`),type:a,concept:n,amount:s(r),category:i,date:oe(e,c,t),source:`manual`})),i=m(new Date(e.getFullYear(),e.getMonth()+1,1));return{version:1,movements:[...r,...n],categories:[{id:`food`,name:`Comida`,kind:`expense`,color:`green`},{id:`transport`,name:`Transporte`,kind:`expense`,color:`slate`},{id:`leisure`,name:`Ocio`,kind:`expense`,color:`amber`},{id:`home`,name:`Hogar`,kind:`expense`,color:`forest`},{id:`health`,name:`Salud`,kind:`expense`,color:`clay`},{id:`subscriptions`,name:`Suscripciones`,kind:`expense`,color:`moss`},{id:`other`,name:`Otros`,kind:`expense`,color:`ochre`},{id:`salary`,name:`Nómina`,kind:`income`,color:`green`},{id:`extras`,name:`Extras`,kind:`income`,color:`moss`}],budgets:{food:380,transport:160,leisure:150,home:800,health:80,subscriptions:50,other:100},recurring:[{id:o(`rec`),concept:`Spotify`,type:`expense`,amount:11.99,category:`subscriptions`,frequency:`monthly`,nextDate:p(),active:!0},{id:o(`rec`),concept:`Netflix`,type:`expense`,amount:12.99,category:`subscriptions`,frequency:`monthly`,nextDate:g(p(),4),active:!0},{id:o(`rec`),concept:`Alquiler`,type:`expense`,amount:750,category:`home`,frequency:`monthly`,nextDate:i,active:!0},{id:o(`rec`),concept:`Nómina`,type:`income`,amount:2450,category:`salary`,frequency:`monthly`,nextDate:i,active:!0},{id:o(`rec`),concept:`Gimnasio`,type:`expense`,amount:29.99,category:`health`,frequency:`monthly`,nextDate:g(p(),11),active:!0}],settings:{alertThreshold:.8}}}function le(e){return!e||e.version!==1||!Array.isArray(e.movements)||!Array.isArray(e.categories)?null:(Array.isArray(e.recurring)||(e.recurring=[]),e.budgets&&typeof e.budgets==`object`||(e.budgets={}),e.settings&&typeof e.settings==`object`||(e.settings={}),typeof e.settings.alertThreshold!=`number`&&(e.settings.alertThreshold=.8),e)}function ue(){try{let t=window.localStorage.getItem(e);return t?le(JSON.parse(t)):null}catch{return null}}function T(){if(w)try{window.localStorage.setItem(e,JSON.stringify(w))}catch{}}function E(){return w||de(),w}function D(e){return C.add(e),()=>C.delete(e)}function O(){for(let e of C)e(w)}function de(){if(w)return[];w=ue()||ce();let e=De();return T(),e}function fe(){w=ce();let e=De();return T(),O(),e}function k(e){return E()?.categories.find(t=>t.id===e)||{id:e,name:e||`Sin categoría`,kind:`expense`,color:`slate`}}function pe(e){return E().categories.filter(t=>t.kind===e)}function me(e,t,n){if(!e)return;let r=pe(t);e.replaceChildren();for(let t of r){let n=document.createElement(`option`);n.value=t.id,n.textContent=t.name,e.append(n)}r.some(e=>e.id===n)?e.value=n:r[0]&&(e.value=r[0].id)}function he(e,t){let n=x(e);if(!n||E().categories.some(e=>e.name.toLowerCase()===n.toLowerCase()))return null;let r={id:o(`cat`),name:n,kind:t===`income`?`income`:`expense`,color:re[E().categories.length%re.length]};return E().categories.push(r),T(),O(),r}function ge({type:e,concept:t,amount:n,category:r,date:i,source:a=`manual`}){let c={id:o(`mov`),type:e===`income`?`income`:`expense`,concept:x(t),amount:s(n),category:r,date:i||p(),source:a};return E().movements.unshift(c),T(),O(),c}function _e(e){let t=E().movements,n=t.findIndex(t=>t.id===e);if(n<0)return null;let[r]=t.splice(n,1);return T(),O(),{movement:r,index:n}}function ve(e,t){let n=E().movements,r=Math.min(Math.max(t,0),n.length);n.splice(r,0,e),T(),O()}function ye(e=new Date){let t=_(e);return E().movements.filter(e=>_(e.date)===t)}function A(e){return e.reduce((e,t)=>(t.type===`income`?e.income+=t.amount:e.expense+=t.amount,e.balance=e.income-e.expense,e),{income:0,expense:0,balance:0})}function be(e,t){let n=Number(t);E().budgets[e]=Number.isFinite(n)&&n>0?s(n):0,T(),O()}function j(e,t=new Date){let n=k(e),r=Number(E().budgets[e])||0,i=ye(t).filter(t=>t.type===`expense`&&t.category===e).reduce((e,t)=>e+t.amount,0);return{category:n,limit:r,spent:s(i),remaining:s(Math.max(0,r-i)),ratio:r>0?i/r:0}}function M(e=new Date){let t=E().settings.alertThreshold;return pe(`expense`).map(n=>{let r=j(n.id,e),i=`none`;return r.limit>0&&(i=r.ratio>=1?`over`:r.ratio>=t?`near`:`ok`),{...r,status:i}})}function N(e=`6m`,t=new Date){let n=e===`year`?t.getMonth()+1:Math.max(1,Number.parseInt(e,10)||6),r=[];for(let e=n-1;e>=0;--e){let n=new Date(t.getFullYear(),t.getMonth()-e,1);r.push({key:_(n),date:n,label:te(n)})}return r}function P(e=`6m`){return e===`year`?`Este año`:`Últimos ${Number.parseInt(e,10)||6} meses`}function F(e=`6m`,t=new Date){let n=new Set(N(e,t).map(e=>e.key));return E().movements.filter(e=>n.has(_(e.date))).sort((e,t)=>e.date.localeCompare(t.date))}function xe(e=`6m`,t=new Date){return N(e,t).map(e=>{let t=A(E().movements.filter(t=>_(t.date)===e.key));return{...e,...t}})}function Se(e){let t=new Map;for(let n of e)n.type===`expense`&&t.set(n.category,(t.get(n.category)||0)+n.amount);let n=[...t.entries()].map(([e,t])=>({category:k(e),amount:s(t)})).sort((e,t)=>t.amount-e.amount),r=n.reduce((e,t)=>e+t.amount,0);return n.map(e=>({...e,share:r>0?e.amount/r:0,total:r}))}function Ce(e,t){return t===`weekly`?g(e,7):t===`yearly`?ee(e,12):ee(e,1)}function we({concept:e,type:t,amount:n,category:r,frequency:i,nextDate:a}){let c={id:o(`rec`),concept:x(e),type:t===`income`?`income`:`expense`,amount:s(n),category:r,frequency:[`weekly`,`yearly`].includes(i)?i:`monthly`,nextDate:a||p(),active:!0};return E().recurring.push(c),T(),O(),c}function Te(e,t){let n=E().recurring.find(t=>t.id===e);n&&(n.active=!!t,T(),O())}function Ee(e){let t=E().recurring.find(t=>t.id===e);if(!t||!t.active)return null;let n=ge({type:t.type,concept:t.concept,amount:t.amount,category:t.category,date:p(),source:`recurring`});return t.nextDate=Ce(t.nextDate>p()?t.nextDate:p(),t.frequency),T(),O(),n}function De(e=p()){let t=[];for(let n of E().recurring){if(!n.active)continue;let r=0;for(;n.nextDate<=e&&r<120;)t.push(ge({type:n.type,concept:n.concept,amount:n.amount,category:n.category,date:n.nextDate,source:`recurring`})),n.nextDate=Ce(n.nextDate,n.frequency),r+=1}return t}function Oe(){let e={weekly:4.33,monthly:1,yearly:1/12};return E().recurring.reduce((t,n)=>{if(!n.active)return t;let r=n.amount*(e[n.frequency]||1);return n.type===`income`?t.income+=r:t.expense+=r,t},{expense:0,income:0})}var I=new WeakMap;function L(){return window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}function R(e,t,{formatter:n=c,duration:r=720}={}){if(!e)return;let i=I.get(e);i&&cancelAnimationFrame(i);let a=Number(t)||0,o=Number(e.dataset.animatedValue);if(!Number.isFinite(o)||L()){e.textContent=n(a),e.dataset.animatedValue=String(a);return}if(o===a){e.textContent=n(a);return}let s=performance.now(),l=t=>{let i=Math.min(1,(t-s)/r),c=1-(1-i)**3;e.textContent=n(o+(a-o)*c),i<1?I.set(e,requestAnimationFrame(l)):(e.textContent=n(a),e.dataset.animatedValue=String(a),I.delete(e))};I.set(e,requestAnimationFrame(l))}function z(e,{tone:t=`default`,actionLabel:n=``,onAction:r=null,duration:i=5200}={}){let a=document.getElementById(`toasts`);if(!a)return;let o=document.createElement(`div`);o.className=`toast toast--${t}`;let s=document.createElement(`p`);if(s.className=`toast__text`,s.textContent=e,o.append(s),n&&r){let e=document.createElement(`button`);e.type=`button`,e.className=`toast__action`,e.textContent=n,e.addEventListener(`click`,()=>{r(),o.remove()}),o.append(e)}let c=document.createElement(`button`);c.type=`button`,c.className=`toast__close`,c.setAttribute(`aria-label`,`Cerrar aviso`),c.innerHTML=`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,c.addEventListener(`click`,()=>o.remove()),o.append(c),a.append(o);let l=window.setTimeout(()=>o.remove(),i),u=()=>window.clearTimeout(l),d=()=>{l=window.setTimeout(()=>o.remove(),2400)};o.addEventListener(`mouseenter`,u),o.addEventListener(`focusin`,u),o.addEventListener(`mouseleave`,d),o.addEventListener(`focusout`,d)}function ke(){let e=[...document.querySelectorAll(`.reveal`)];if(!e.length)return;if(L()||!(`IntersectionObserver`in window)){e.forEach(e=>e.classList.add(`is-visible`));return}let t=new IntersectionObserver(e=>{for(let n of e)n.isIntersecting&&(n.target.classList.add(`is-visible`),t.unobserve(n.target))},{rootMargin:`0px 0px -6% 0px`,threshold:.08});e.forEach(e=>t.observe(e))}function Ae(){let e=document.getElementById(`site-header`);if(!e)return;let t=()=>{e.classList.toggle(`is-scrolled`,window.scrollY>12)};t(),window.addEventListener(`scroll`,t,{passive:!0})}function je(){let e=document.getElementById(`year`);e&&(e.textContent=String(new Date().getFullYear()))}function B(e){let t=typeof e==`string`?document.getElementById(e):e;return t?(typeof t.showModal==`function`?t.open||t.showModal():t.setAttribute(`open`,``),t):null}function Me(e){let t=typeof e==`string`?document.getElementById(e):e;t&&(typeof t.close==`function`?t.close():t.removeAttribute(`open`))}function Ne(){for(let e of document.querySelectorAll(`dialog`))e.addEventListener(`click`,t=>{t.target===e&&Me(e)}),e.querySelectorAll(`[data-dialog-close]`).forEach(t=>{t.addEventListener(`click`,()=>Me(e))})}function Pe(){if(L()||!window.matchMedia(`(pointer: fine)`).matches)return;let e=document.querySelector(`.cursor-ring`);if(!e)return;let t=window.innerWidth/2,n=window.innerHeight/2,r=t,i=n,a=1,o=1,s=!1;document.addEventListener(`mousemove`,a=>{t=a.clientX,n=a.clientY,s||(s=!0,r=t,i=n,e.classList.add(`is-active`))}),document.addEventListener(`mouseover`,t=>{let n=t.target instanceof Element&&!!t.target.closest(`a, button, input, select, textarea, label, summary, [contenteditable="true"]`);o=n?1.8:1,e.classList.toggle(`is-over`,n)}),document.addEventListener(`mouseleave`,()=>{s=!1,e.classList.remove(`is-active`)});let c=()=>{r+=(t-r)*.2,i+=(n-i)*.2,a+=(o-a)*.18,e.style.transform=`translate3d(${r}px, ${i}px, 0) translate(-50%, -50%) scale(${a})`,requestAnimationFrame(c)};requestAnimationFrame(c)}var Fe={over:0,near:1,info:2};function Ie(e=new Date){let t=p(),n=[];for(let t of M(e))t.status===`over`?n.push({id:`budget-over-${t.category.id}`,severity:`over`,title:`Presupuesto de ${t.category.name} superado`,detail:`${d(t.spent)} de ${d(t.limit)} · ${f(t.ratio)}`,icon:`alert`}):t.status===`near`&&n.push({id:`budget-near-${t.category.id}`,severity:`near`,title:`${t.category.name}: ${f(t.ratio)} del presupuesto`,detail:`Te quedan ${d(t.remaining)} de ${d(t.limit)}`,icon:`target`});let r=g(t,7);for(let e of E().recurring){if(!e.active||e.nextDate<t||e.nextDate>r)continue;let i=e.nextDate===t?`hoy`:`el ${v(e.nextDate)}`,a=e.type===`income`;n.push({id:`bill-${e.id}`,severity:`info`,title:a?`${e.concept} se registra ${i}`:`${e.concept} vence ${i}`,detail:`${d(e.amount)} · ${ie[e.frequency]||`Mensual`}`,icon:a?`wallet`:`calendar`})}return n.sort((e,t)=>Fe[e.severity]-Fe[t.severity])}function Le(){let e=document.getElementById(`alerts-list`),t=document.getElementById(`alerts-count`);if(!e)return;let n=Ie();t&&(t.textContent=String(n.length),t.setAttribute(`aria-label`,`${n.length} ${n.length===1?`aviso`:`avisos`}`)),e.innerHTML=n.length?n.map(e=>`
        <li class="alert alert--${e.severity}">
          <svg class="alert__icon icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-${e.icon}"></use></svg>
          <div class="alert__body">
            <p class="alert__title">${S(e.title)}</p>
            <p class="alert__detail">${S(e.detail)}</p>
          </div>
        </li>`).join(``):`
      <li class="alert alert--empty">
        <svg class="alert__icon icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-check"></use></svg>
        <div>
          <p class="alert__title">Todo bajo control</p>
          <p class="alert__detail">Sin avisos por ahora.</p>
        </div>
      </li>`}function Re(e,t){let n=j(e);if(!n.limit)return;let r=E().settings.alertThreshold;t<1&&n.ratio>=1?z(`Has superado el presupuesto de ${n.category.name}.`,{tone:`danger`}):t<r&&n.ratio>=r&&z(`${n.category.name} está al ${f(n.ratio)} de su presupuesto.`,{tone:`warn`})}function ze(){Le(),D(Le)}var Be=/(ingreso|ingresé|ingrese|cobré|cobre|nómina|nomina|sueldo|me han pagado|recibí|recibi)/i,Ve=[{id:`food`,words:[`café`,`cafe`,`restaurante`,`comida`,`supermercado`,`pan`,`pizza`,`cena`,`desayuno`,`mercado`,`domicilio`,`takeaway`,`fruta`,`compra`]},{id:`transport`,words:[`metro`,`bus`,`taxi`,`gasolina`,`transporte`,`parking`,`aparcamiento`,`tren`,`gasoil`,`uber`]},{id:`leisure`,words:[`cine`,`bar`,`concierto`,`ocio`,`cerveza`,`teatro`,`fiesta`,`juego`,`museo`]},{id:`home`,words:[`alquiler`,`luz`,`agua`,`gas`,`internet`,`casa`,`hogar`,`muebles`,`limpieza`]},{id:`health`,words:[`farmacia`,`médico`,`medico`,`fisio`,`gimnasio`,`salud`,`dentista`,`seguro`]},{id:`subscriptions`,words:[`spotify`,`netflix`,`suscripción`,`suscripcion`,`hbo`,`disney`,`prime`,`música`,`musica`]}],He=/\b(apunta|añade|anade|anota|registra|gasto|gasté|gaste|pagué|pague|ingreso|ingresé|ingrese|he|compré|compre|de|por|euros?|€)\b/gi,V=null,H=null,U=`manual`;function Ue(e){return e.elements[`movement-type`].value===`income`?`income`:`expense`}function We(e,t){let n=document.getElementById(`movement-error`);if(!n)return;n.textContent=e,n.hidden=!1,document.querySelectorAll(`#movement-form .is-invalid`).forEach(e=>{e.classList.remove(`is-invalid`)});let r=t?.closest(`.field, .segmented`);r&&(r.classList.remove(`is-invalid`),r.offsetWidth,r.classList.add(`is-invalid`)),t?.focus()}function W(){let e=document.getElementById(`movement-error`);e&&(e.hidden=!0,e.textContent=``,document.querySelectorAll(`#movement-form .is-invalid`).forEach(e=>{e.classList.remove(`is-invalid`)}))}function Ge(){let e=A(ye()),t=document.getElementById(`summary-income`),n=document.getElementById(`summary-expense`),r=document.getElementById(`summary-balance`),i=document.getElementById(`summary-meter`),a=document.getElementById(`summary-note`);R(t,e.income),R(n,e.expense),R(r,e.balance);let o=e.income>0?e.expense/e.income:0;i&&(i.style.width=`${Math.min(100,o*100)}%`),a&&(a.textContent=e.income<=0?`Sin ingresos este mes. Añade uno para ver qué parte has gastado.`:e.balance<0?`Has gastado ${d(Math.abs(e.balance))} más de lo que has ingresado.`:`Has gastado el ${f(o)} de tus ingresos. Te queda el ${f(1-o)}.`)}function Ke(){let e=document.getElementById(`movement-list`);if(!e)return;let t=ye().sort((e,t)=>t.date.localeCompare(e.date));t.length?(e.innerHTML=t.map(e=>{let t=k(e.category),n=e.type===`income`,r=e.source===`recurring`?`<span class="movement__tag">Auto</span>`:e.source===`ocr`?`<span class="movement__tag">Ticket</span>`:``;return`
        <li class="movement" data-movement-id="${e.id}">
          <span class="movement__icon movement__icon--${n?`income`:`expense`}" aria-hidden="true">
            <svg class="icon" viewBox="0 0 24 24"><use href="#icon-${n?`arrow-down-left`:`arrow-up-right`}"></use></svg>
          </span>
          <div class="movement__body">
            <p class="movement__concept">${S(e.concept)}</p>
            <p class="movement__meta">
              <span class="cat-dot cat--${t.color}" aria-hidden="true"></span>
              ${S(t.name)} · ${v(e.date)} ${r}
            </p>
          </div>
          <p class="movement__amount movement__amount--${n?`income`:`expense`}">
            ${n?`+`:`−`}${d(e.amount)}
          </p>
          <button
            class="movement__delete"
            type="button"
            data-delete="${e.id}"
            aria-label="Eliminar ${S(e.concept)}"
            title="Eliminar movimiento"
          >
            <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-trash"></use></svg>
          </button>
        </li>`}).join(``),V&&=(e.querySelector(`[data-movement-id="${V}"]`)?.classList.add(`is-new`),null)):e.innerHTML=`
      <li class="movement movement--empty">
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-receipt"></use></svg>
        <p>Todavía no hay movimientos este mes.</p>
      </li>`}function qe(){Ge(),Ke()}function Je(e){let t=e.toLowerCase().replace(/\s+/g,` `).trim(),n=Be.test(t)?`income`:`expense`,r=[...t.matchAll(/(\d+(?:[.,]\d{1,2})?)/g)],i=r.length?b(r.at(-1)[1]):NaN,a=t.replace(/\d+(?:[.,]\d{1,2})?/g,` `).replace(He,` `).replace(/\s+/g,` `).trim();a=x(a);let o=null;for(let e of Ve)if(e.words.some(e=>t.includes(e))){o=e.id;break}return n===`income`&&(o=/(nómina|nomina|sueldo)/.test(t)?`salary`:`extras`),{type:n,amount:i,concept:a,category:o}}function G(e){let t=document.getElementById(`voice-status`);t&&(t.textContent=e)}function Ye(){let e=document.getElementById(`voice-button`);if(!e)return;let t=window.SpeechRecognition||window.webkitSpeechRecognition;if(!t){e.addEventListener(`click`,()=>{G(`El dictado no está disponible en este navegador. Prueba en Chrome, Edge o Safari.`),z(`Este navegador no permite dictado por voz.`,{tone:`warn`})});return}let n=new t;n.lang=`es-ES`,n.interimResults=!1,n.maxAlternatives=1,n.continuous=!1,H={listening:!1,recognition:n};let r=()=>{H.listening=!1,e.classList.remove(`is-listening`),e.setAttribute(`aria-pressed`,`false`)};n.addEventListener(`start`,()=>{H.listening=!0,e.classList.add(`is-listening`),e.setAttribute(`aria-pressed`,`true`),G(`Escuchando… habla con naturalidad.`)}),n.addEventListener(`result`,e=>{let t=e.results[0][0].transcript,n=document.getElementById(`movement-form`),r=document.getElementById(`movement-concept`),i=document.getElementById(`movement-amount`),a=document.getElementById(`movement-date`),o=document.getElementById(`movement-category`),s=Je(t);U=`manual`;let c=n.querySelector(`input[name="movement-type"][value="${s.type}"]`);c&&(c.checked=!0,K()),s.concept&&(r.value=s.concept),Number.isFinite(s.amount)&&s.amount>0&&(i.value=l(s.amount)),a.value=p(),s.category&&(o.value=s.category),W(),Number.isFinite(s.amount)&&s.amount>0?(G(`He entendido «${s.concept||`movimiento`}» por ${d(s.amount)}. Revisa y pulsa Añadir.`),i.focus()):(G(`He entendido «${s.concept||`movimiento`}». ¿Qué importe?`),i.focus())}),n.addEventListener(`error`,e=>{r(),G({"not-allowed":`Permiso de micrófono denegado. Actívalo en el navegador para dictar.`,"no-speech":`No he oído nada. Prueba otra vez.`,"audio-capture":`No encuentro un micrófono disponible.`,network:`El dictado necesita conexión en este navegador.`}[e.error]||`No se pudo completar el dictado.`)}),n.addEventListener(`end`,()=>{r()}),e.addEventListener(`click`,()=>{if(H.listening)n.stop();else try{n.start()}catch{G(`El dictado ya está en marcha.`)}})}function K(){let e=document.getElementById(`movement-form`),t=document.getElementById(`movement-category`),n=document.getElementById(`movement-submit-label`),r=Ue(e);me(t,r,t.value),n&&(n.textContent=r===`income`?`Añadir ingreso`:`Añadir gasto`)}function Xe(){let e=document.getElementById(`new-category-button`),t=document.getElementById(`category-dialog`),n=document.getElementById(`category-form`),r=document.getElementById(`category-name`),i=document.getElementById(`category-error`);e&&t&&n&&(e.addEventListener(`click`,()=>{n.reset(),i.hidden=!0,B(t)}),n.addEventListener(`submit`,e=>{e.preventDefault();let a=n.elements[`category-kind`].value===`income`?`income`:`expense`,o=r.value.trim();if(!o){i.textContent=`Escribe un nombre para la categoría.`,i.hidden=!1,r.focus();return}let s=he(o,a);if(!s){i.textContent=`Ya existe una categoría con ese nombre.`,i.hidden=!1,r.focus();return}i.hidden=!0,t.close();let c=document.querySelector(`#movement-form input[name="movement-type"][value="${a}"]`);c&&(c.checked=!0),K(),document.getElementById(`movement-category`).value=s.id,z(`Categoría «${s.name}» creada.`,{tone:`success`})}))}function Ze({type:e=`expense`,concept:t=``,amount:n=0,category:r=``,date:i=p(),source:a=`ocr`}){let o=document.getElementById(`movement-form`);if(!o)return;U=a;let s=o.querySelector(`input[name="movement-type"][value="${e}"]`);s&&(s.checked=!0),K(),document.getElementById(`movement-concept`).value=t,document.getElementById(`movement-amount`).value=Number.isFinite(n)?l(n):``,document.getElementById(`movement-date`).value=i,r&&(document.getElementById(`movement-category`).value=r),W(),G(`Datos del ticket cargados. Revisa y pulsa Añadir.`),o.scrollIntoView({behavior:L()?`auto`:`smooth`,block:`center`}),window.setTimeout(()=>document.getElementById(`movement-concept`)?.focus(),450),z(`Ticket leído. Datos listos para revisar.`,{tone:`success`})}function Qe(){let e=document.getElementById(`movement-form`);if(!e)return;let t=document.getElementById(`movement-concept`),n=document.getElementById(`movement-amount`),r=document.getElementById(`movement-date`),i=document.getElementById(`movement-category`);r.value=p(),K(),e.querySelectorAll(`input[name="movement-type"]`).forEach(e=>{e.addEventListener(`change`,()=>{U=`manual`,K(),W()})}),[t,n,i,r].forEach(e=>{e.addEventListener(`input`,W),e.addEventListener(`change`,W)}),e.addEventListener(`submit`,a=>{a.preventDefault();let o=Ue(e),s=t.value.trim(),c=b(n.value),l=i.value,u=r.value||p();if(!s){We(`Escribe un concepto para el movimiento.`,t);return}if(!Number.isFinite(c)||c<=0){We(`Introduce un importe mayor que 0.`,n);return}if(!l){We(`Elige una categoría.`,i);return}W();let f=o===`expense`?j(l).ratio:0,m=ge({type:o,concept:s,amount:c,category:l,date:u,source:U});U=`manual`,V=m.id,document.querySelector(`[data-movement-id="${m.id}"]`)?.classList.add(`is-new`),V=null,o===`expense`&&Re(l,f),z(`${o===`income`?`Ingreso`:`Gasto`} añadido: ${m.concept} · ${d(m.amount)}`,{tone:`success`}),t.value=``,n.value=``,t.focus()})}function $e(){let e=document.getElementById(`movement-list`);e&&e.addEventListener(`click`,e=>{let t=e.target.closest(`[data-delete]`);if(!t)return;let n=_e(t.dataset.delete);n&&z(`${n.movement.concept} eliminado.`,{actionLabel:`Deshacer`,onAction:()=>ve(n.movement,n.index)})})}function et(){let e=document.getElementById(`reset-demo`),t=document.getElementById(`reset-dialog`),n=document.getElementById(`reset-form`);e&&t&&n&&(e.addEventListener(`click`,()=>B(t)),n.addEventListener(`submit`,e=>{e.preventDefault(),fe(),t.close(),z(`Demo restablecida con los datos de ejemplo.`,{tone:`success`})}))}function tt(){Qe(),Ye(),$e(),Xe(),et(),qe(),D(qe)}var q=null;function nt(e,t){return e===`none`?`Sin límite definido`:e===`over`?`Superado por ${d(Math.max(0,t.spent-t.limit))}`:e===`near`?`Cerca del límite · quedan ${d(t.remaining)}`:`Quedan ${d(t.remaining)}`}function rt(){let e=document.getElementById(`budget-list`);if(!e)return;let t=M(),n=t.filter(e=>e.limit>0),r=n.reduce((e,t)=>e+t.limit,0),i=n.reduce((e,t)=>e+t.spent,0),a=document.getElementById(`budget-total-limit`),o=document.getElementById(`budget-total-spent`),s=document.getElementById(`budget-total-left`);a&&(a.textContent=d(r)),o&&(o.textContent=d(i)),s&&(s.textContent=d(Math.max(0,r-i))),e.innerHTML=t.length?t.map(e=>{let t=e.limit>0;return t&&Math.min(100,Math.round(e.ratio*100)),`
        <article class="budget" data-state="${e.status}">
          <div class="budget__head">
            <span class="cat-dot cat--${e.category.color}" aria-hidden="true"></span>
            <h3 class="budget__name">${S(e.category.name)}</h3>
            <button
              class="icon-btn"
              type="button"
              data-budget-edit="${e.category.id}"
              aria-label="Editar presupuesto de ${S(e.category.name)}"
              title="Editar límite"
            >
              <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-pencil"></use></svg>
            </button>
          </div>

          <p class="budget__figures">
            <strong>${d(e.spent)}</strong>
            <span>${t?`de ${d(e.limit)}`:`sin límite`}</span>
          </p>

          ${t?`<progress
                   class="budget__bar"
                   max="${e.limit}"
                   value="${Math.min(e.spent,e.limit)}"
                   aria-label="${S(e.category.name)}: ${d(e.spent)} de ${d(e.limit)}"
                 ></progress>`:`<div class="budget__bar budget__bar--empty" aria-hidden="true"><span></span></div>`}

          <p class="budget__status">
            <span class="budget__percent">${t?`${f(e.ratio)}`:`—`}</span>
            <span>${nt(e.status,e)}</span>
          </p>
        </article>`}).join(``):`
      <p class="budget-empty">Crea una categoría de gasto para empezar a presupuestar.</p>`}function it(){let e=document.getElementById(`budget-list`),t=document.getElementById(`budget-dialog`),n=document.getElementById(`budget-form`),r=document.getElementById(`budget-limit`),i=document.getElementById(`budget-dialog-category`),a=document.getElementById(`budget-error`);e&&t&&n&&r&&(e.addEventListener(`click`,e=>{let n=e.target.closest(`[data-budget-edit]`);if(!n)return;q=n.dataset.budgetEdit;let o=j(q);i.textContent=`${o.category.name} · presupuesto mensual`,r.value=o.limit>0?String(o.limit).replace(`.`,`,`):``,a.hidden=!0,B(t),window.setTimeout(()=>r.select(),60)}),n.addEventListener(`submit`,e=>{if(e.preventDefault(),!q)return;let n=r.value.trim(),i=n===``?0:b(n);if(!Number.isFinite(i)||i<0){a.textContent=`Introduce un límite válido o déjalo vacío para quitarlo.`,a.hidden=!1,r.focus();return}let o=j(q).ratio;a.hidden=!0,be(q,i),t.close(),i===0?z(`Límite retirado de la categoría.`,{tone:`success`}):(z(`Límite actualizado a ${d(i)}.`,{tone:`success`}),Re(q,o)),q=null}))}function at(){rt(),it(),D(rt)}function ot(){let e=document.getElementById(`recurring-list`);if(!e)return;let t=[...E().recurring].sort((e,t)=>e.nextDate.localeCompare(t.nextDate)),n=Oe(),r=document.getElementById(`recurring-total`),i=document.getElementById(`recurring-income`),a=document.getElementById(`recurring-count`);if(r&&(r.textContent=d(n.expense)),i&&(i.textContent=d(n.income)),a&&(a.textContent=`${t.filter(e=>e.active).length} de ${t.length} activos`),!t.length){e.innerHTML=`<li class="recurring recurring--empty">No hay gastos recurrentes todavía.</li>`;return}let o=p();e.innerHTML=t.map(e=>{let t=e.type===`income`,n=e.active&&e.nextDate<=o;return`
        <li class="recurring ${e.active?``:`is-paused`}">
          <span class="recurring__icon recurring__icon--${t?`income`:`expense`}" aria-hidden="true">
            <svg class="icon" viewBox="0 0 24 24"><use href="#icon-repeat"></use></svg>
          </span>

          <div class="recurring__body">
            <p class="recurring__concept">
              ${S(e.concept)}
              <span class="recurring__type">${t?`Ingreso`:`Gasto`}</span>
            </p>
            <p class="recurring__meta">
              ${ie[e.frequency]||`Mensual`} ·
              ${e.active?n?`Pendiente de registrar`:`Próximo ${v(e.nextDate)}`:`Pausado`}
            </p>
          </div>

          <p class="recurring__amount recurring__amount--${t?`income`:`expense`}">
            ${t?`+`:`−`}${d(e.amount)}
          </p>

          <label class="switch">
            <input
              type="checkbox"
              data-recurring-toggle="${e.id}"
              aria-label="${e.active?`Pausar`:`Activar`} ${S(e.concept)}"
              ${e.active?`checked`:``}
            >
            <span class="switch__track" aria-hidden="true"></span>
          </label>

          <button
            class="btn btn--tiny btn--outline"
            type="button"
            data-recurring-register="${e.id}"
            ${e.active?``:`disabled`}
          >
            Registrar
          </button>
        </li>`}).join(``)}function st(){let e=document.getElementById(`recurring-list`);e&&(e.addEventListener(`change`,e=>{let t=e.target.closest(`[data-recurring-toggle]`);if(!t)return;Te(t.dataset.recurringToggle,t.checked);let n=E().recurring.find(e=>e.id===t.dataset.recurringToggle);n&&z(`${n.concept}: automatización ${t.checked?`activada`:`pausada`}.`,{tone:t.checked?`success`:`default`})}),e.addEventListener(`click`,e=>{let t=e.target.closest(`[data-recurring-register]`);if(!t)return;let n=E().recurring.find(e=>e.id===t.dataset.recurringRegister);if(!n)return;let r=n.type===`expense`?j(n.category).ratio:0,i=Ee(n.id);i&&(n.type===`expense`&&Re(n.category,r),z(`${i.concept} registrado · ${d(i.amount)}`,{tone:`success`}))}))}function ct(){let e=document.getElementById(`add-recurring-button`),t=document.getElementById(`recurring-dialog`),n=document.getElementById(`recurring-form`);if(!e||!t||!n)return;let r=document.getElementById(`recurring-concept`),i=document.getElementById(`recurring-amount`),a=document.getElementById(`recurring-type`),o=document.getElementById(`recurring-category`),s=document.getElementById(`recurring-frequency`),c=document.getElementById(`recurring-date`),l=document.getElementById(`recurring-error`),u=()=>{me(o,a.value===`income`?`income`:`expense`,o.value)};a.addEventListener(`change`,u),e.addEventListener(`click`,()=>{n.reset(),a.value=`expense`,s.value=`monthly`,c.value=p(),l.hidden=!0,u(),B(t)}),n.addEventListener(`submit`,e=>{e.preventDefault();let n=r.value.trim(),u=b(i.value);n?!Number.isFinite(u)||u<=0?(l.textContent=`Introduce un importe mayor que 0.`,l.hidden=!1,i.focus()):c.value?(l.hidden=!0,we({concept:n,type:a.value,amount:u,category:o.value,frequency:s.value,nextDate:c.value}),t.close(),z(`Recurrente «${n}» creado.`,{tone:`success`})):(l.textContent=`Elige la próxima fecha.`,l.hidden=!1,c.focus()):(l.textContent=`Escribe un concepto para el recurrente.`,l.hidden=!1,r.focus())})}function lt(){ot(),st(),ct(),D(ot)}var J=`6m`;function ut(e){if(!Number.isFinite(e)||e<=0)return 100;let t=10**Math.floor(Math.log10(e)),n=e/t;return([1,2,2.5,5,10].find(e=>n<=e)??10)*t}function dt(e){let t={top:28,right:20,bottom:44,left:62},n=760-t.left-t.right,r=320-t.top-t.bottom,i=t.top+r,a=ut(Math.max(100,...e.flatMap(e=>[e.income,e.expense]))),o=n/Math.max(1,e.length-1),s=r=>e.length===1?t.left+n/2:t.left+r*o,c=e=>t.top+r-e/a*r,l=[];for(let e=0;e<=4;e+=1){let n=a/4*e,r=c(n);l.push(`<line class="chart__gridline" x1="${t.left}" y1="${r}" x2="${760-t.right}" y2="${r}" />`),l.push(`<text class="chart__axis" x="${t.left-12}" y="${r+4}" text-anchor="end">${u(n)}</text>`)}let f=e.map((e,t)=>[s(t),c(e.expense)]),p=e.map((e,t)=>[s(t),c(e.income)]),m=e=>e.map(([e,t],n)=>`${n===0?`M`:`L`}${e.toFixed(1)} ${t.toFixed(1)}`).join(` `),h=m(f),g=m(p),ee=`${h} L ${s(e.length-1).toFixed(1)} ${i} L ${s(0).toFixed(1)} ${i} Z`,_=e.map((t,n)=>e.length<=8||n%2==0||n===e.length-1?`<text class="chart__axis chart__axis--x" x="${s(n)}" y="306" text-anchor="middle">${S(t.label)}</text>`:``).join(``),te=e.map((e,t)=>{let[n,r]=f[t],[i,a]=p[t];return`
        <g class="chart__point">
          <circle cx="${n}" cy="${r}" r="9" class="chart__hit" />
          <circle cx="${n}" cy="${r}" r="4" class="chart__dot chart__dot--expense" />
          <circle cx="${i}" cy="${a}" r="4" class="chart__dot chart__dot--income" />
          <title>${S(`${e.label}: ${d(e.expense)} de gastos y ${d(e.income)} de ingresos`)}</title>
        </g>`}).join(``);return`
    <svg
      viewBox="0 0 760 320"
      role="img"
      aria-labelledby="chart-title chart-desc"
      preserveAspectRatio="xMidYMid meet"
    >
      <title id="chart-title">Evolución de ingresos y gastos</title>
      <desc id="chart-desc">
        Gráfico de líneas con los ingresos y los gastos mensuales del periodo: ${S(P(J).toLowerCase())}.
      </desc>

      <defs>
        <linearGradient id="chart-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ED7B22" stop-opacity=".26" />
          <stop offset="100%" stop-color="#ED7B22" stop-opacity="0" />
        </linearGradient>
      </defs>

      ${l.join(``)}
      <path class="chart__area" d="${ee}" fill="url(#chart-area)" />
      <path class="chart__line chart__line--income" pathLength="1" d="${g}" />
      <path class="chart__line chart__line--expense" pathLength="1" d="${h}" />
      ${te}
      ${_}
    </svg>`}function ft(e){let t=document.getElementById(`chart-table`);t&&(t.innerHTML=`
    <table>
      <caption>Datos de ${S(P(J).toLowerCase())}</caption>
      <thead>
        <tr><th scope="col">Mes</th><th scope="col">Ingresos</th><th scope="col">Gastos</th><th scope="col">Balance</th></tr>
      </thead>
      <tbody>
        ${e.map(e=>`
              <tr>
                <th scope="row">${S(e.label)}</th>
                <td>${d(e.income)}</td>
                <td>${d(e.expense)}</td>
                <td>${d(e.balance)}</td>
              </tr>`).join(``)}
      </tbody>
    </table>`)}function pt(){let e=document.getElementById(`category-breakdown`);if(!e)return;let t=Se(F(J));e.innerHTML=t.length?t.map(e=>`
        <li class="breakdown__row">
          <div class="breakdown__head">
            <span class="breakdown__name">
              <span class="cat-dot cat--${e.category.color}" aria-hidden="true"></span>
              ${S(e.category.name)}
            </span>
            <span class="breakdown__amount">${d(e.amount)}</span>
          </div>
          <div class="breakdown__track" aria-hidden="true">
            <span class="breakdown__fill cat-bg--${e.category.color}" style="width: ${(e.share*100).toFixed(1)}%"></span>
          </div>
          <p class="breakdown__meta">${f(e.share)} del gasto</p>
        </li>`).join(``):`<li class="breakdown__empty">No hay gastos en este periodo.</li>`}function mt(){let e=A(F(J)),t=Math.max(1,N(J).length),n=e.expense/t;R(document.getElementById(`report-expense`),e.expense),R(document.getElementById(`report-income`),e.income),R(document.getElementById(`report-balance`),e.balance),R(document.getElementById(`report-average`),n)}function ht(){let e=xe(J),t=document.getElementById(`chart-evolution`);t&&(t.innerHTML=dt(e)),ft(e),mt(),pt(),document.dispatchEvent(new CustomEvent(`gilito:report-change`))}function Y(){return{period:J,label:P(J),months:N(J),movements:F(J),totals:A(F(J))}}function gt(){let e=[...document.querySelectorAll(`input[name="report-period"]`)];for(let t of e)t.checked=t.value===J,t.addEventListener(`change`,()=>{t.checked&&(J=t.value,ht())});ht(),D(ht)}var X={merchant:`Mercado de la Plaza`,amount:23.85,category:`food`},_t=!1,Z=[],Q=``;function vt(){Z.forEach(e=>window.clearTimeout(e)),Z=[]}function yt(e){_t=e;let t=document.getElementById(`scan-sample`),n=document.getElementById(`receipt-file`);t&&(t.disabled=e),n&&(n.disabled=e)}function bt(){let e=document.getElementById(`receipt-preview`),t=document.getElementById(`receipt`),n=document.getElementById(`receipt-file`);Q&&=(URL.revokeObjectURL(Q),``),e&&(e.removeAttribute(`src`),e.hidden=!0),n&&(n.value=``),t?.classList.remove(`has-upload`,`has-result`)}function xt(){vt(),yt(!1),bt();let e=document.getElementById(`receipt`),t=document.getElementById(`ocr-result`),n=document.getElementById(`ocr-status`);e?.classList.remove(`is-scanning`),t&&(t.hidden=!0),n&&(n.textContent=`Sube una foto o prueba con el ticket de ejemplo. La lectura se simula en local.`)}function St(){let e=document.getElementById(`receipt`),t=document.getElementById(`ocr-result`),n=document.getElementById(`ocr-status`),r=p(),i=document.getElementById(`ocr-merchant`),a=document.getElementById(`ocr-date`),o=document.getElementById(`ocr-total`),s=document.getElementById(`ocr-category`);i&&(i.textContent=X.merchant),a&&(a.textContent=ne(r)),o&&(o.textContent=d(X.amount)),s&&(s.textContent=`Comida`),e?.classList.remove(`is-scanning`),e?.classList.add(`has-result`),t&&(t.hidden=!1),n&&(n.textContent=`Ticket leído. Revisa el importe, la fecha y el comercio.`),yt(!1)}function Ct(e=`Leyendo el ticket…`){if(_t)return;vt(),yt(!0);let t=document.getElementById(`receipt`),n=document.getElementById(`ocr-result`),r=document.getElementById(`ocr-status`);t?.classList.remove(`has-result`),t?.classList.add(`is-scanning`),n&&(n.hidden=!0),r&&(r.textContent=e),L()?Z.push(window.setTimeout(St,350)):(Z.push(window.setTimeout(()=>{r&&(r.textContent=`Detectando comercio y fecha…`)},800)),Z.push(window.setTimeout(()=>{r&&(r.textContent=`Comprobando el importe…`)},1600)),Z.push(window.setTimeout(St,2300)))}function wt(){let e=document.getElementById(`receipt-date`);e&&(e.textContent=v(p())),document.getElementById(`scan-sample`)?.addEventListener(`click`,()=>{bt(),Ct(`Leyendo el ticket de ejemplo…`)}),document.getElementById(`receipt-file`)?.addEventListener(`change`,e=>{let t=e.target.files?.[0];if(!t)return;if(!t.type.startsWith(`image/`)){z(`Elige una imagen del ticket.`,{tone:`warn`}),e.target.value=``;return}Q&&URL.revokeObjectURL(Q),Q=URL.createObjectURL(t);let n=document.getElementById(`receipt-preview`),r=document.getElementById(`receipt`);n&&(n.src=Q,n.hidden=!1),r?.classList.add(`has-upload`),Ct(`Analizando tu foto (demostración local)…`)}),document.getElementById(`ocr-use`)?.addEventListener(`click`,()=>{Ze({type:`expense`,concept:X.merchant,amount:X.amount,category:X.category,date:p(),source:`ocr`})}),document.getElementById(`ocr-reset`)?.addEventListener(`click`,xt)}function Tt(e,t,n){let r=new Blob([e],{type:t}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=n,a.rel=`noopener`,document.body.append(a),a.click(),a.remove(),window.setTimeout(()=>URL.revokeObjectURL(i),1500)}function $(e=Y()){let t=document.getElementById(`export-scope`);if(!t)return;let n=e.movements.length;t.textContent=`${n} ${n===1?`movimiento`:`movimientos`} · ${e.label}`}function Et(e){return`"${String(e??``).replaceAll(`"`,`""`)}"`}function Dt(){let e=Y();Tt(`\uFEFF${[[`Fecha`,`Tipo`,`Concepto`,`Categoría`,`Importe (EUR)`,`Origen`],...e.movements.map(e=>[y(e.date),e.type===`income`?`Ingreso`:`Gasto`,e.concept,k(e.category).name,e.amount.toFixed(2).replace(`.`,`,`),ae[e.source]||`Manual`])].map(e=>e.map(Et).join(`;`)).join(`\r
`)}`,`text/csv;charset=utf-8`,`gilito-movimientos-${e.period}-${p()}.csv`),z(`CSV descargado · ${e.movements.length} movimientos.`,{tone:`success`})}function Ot(){let e=Y(),t=e.movements.map(e=>`
        <tr>
          <td>${y(e.date)}</td>
          <td>${e.type===`income`?`Ingreso`:`Gasto`}</td>
          <td>${S(e.concept)}</td>
          <td>${S(k(e.category).name)}</td>
          <td style="mso-number-format:'0.00'">${e.amount.toFixed(2)}</td>
          <td>${ae[e.source]||`Manual`}</td>
        </tr>`).join(``);Tt(`
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel">
      <head>
        <meta charset="utf-8">
        <style>
          table { border-collapse: collapse; font-family: Arial, sans-serif; }
          th, td { border: 1px solid #999; padding: 6px 10px; }
          th { background: #0D4038; color: #ffffff; }
          .title { font-size: 18px; font-weight: bold; background: none; border: none; }
        </style>
      </head>
      <body>
        <table>
          <tr><td class="title" colspan="6">Gilito · Movimientos</td></tr>
          <tr><td colspan="6">${S(e.label)} · Generado el ${ne(p())}</td></tr>
          <tr>
            <th>Fecha</th><th>Tipo</th><th>Concepto</th><th>Categoría</th><th>Importe (EUR)</th><th>Origen</th>
          </tr>
          ${t}
        </table>
      </body>
    </html>`,`application/vnd.ms-excel;charset=utf-8`,`gilito-movimientos-${e.period}-${p()}.xls`),z(`Excel descargado · ${e.movements.length} movimientos.`,{tone:`success`})}function kt(e){return e===`over`?`Superado`:e===`near`?`Cerca del límite`:e===`ok`?`En curso`:`Sin límite`}function At(){let e=Y(),t=M(),n=e.totals.income-e.totals.expense;return`
    <header class="print-report__head">
      <div class="print-report__brand">
        <span class="print-report__mark" aria-hidden="true">G</span>
        <div>
          <strong>Gilito</strong>
          <span>Control de gastos</span>
        </div>
      </div>
      <div class="print-report__meta">
        <span>Estado de cuenta</span>
        <span>${S(e.label)}</span>
        <span>Generado el ${ne(p())}</span>
      </div>
    </header>

    <section class="print-report__summary">
      <div><span>Ingresos</span><strong>${d(e.totals.income)}</strong></div>
      <div><span>Gastos</span><strong>${d(e.totals.expense)}</strong></div>
      <div><span>Balance</span><strong>${d(n)}</strong></div>
      <div><span>Gasto medio / mes</span><strong>${d(e.totals.expense/Math.max(1,e.months.length))}</strong></div>
    </section>

    <section>
      <h2>Movimientos</h2>
      <table>
        <thead>
          <tr><th>Fecha</th><th>Tipo</th><th>Concepto</th><th>Categoría</th><th>Origen</th><th class="num">Importe</th></tr>
        </thead>
        <tbody>
          ${e.movements.map(e=>`
                <tr>
                  <td>${y(e.date)}</td>
                  <td>${e.type===`income`?`Ingreso`:`Gasto`}</td>
                  <td>${S(e.concept)}</td>
                  <td>${S(k(e.category).name)}</td>
                  <td>${ae[e.source]||`Manual`}</td>
                  <td class="num">${e.type===`income`?`+`:`−`}${d(e.amount)}</td>
                </tr>`).join(``)}
        </tbody>
      </table>
      ${e.movements.length?``:`<p class="print-report__empty">Sin movimientos en este periodo.</p>`}
    </section>

    <section>
      <h2>Presupuestos del mes</h2>
      <table>
        <thead>
          <tr><th>Categoría</th><th class="num">Gastado</th><th class="num">Límite</th><th class="num">Uso</th><th>Estado</th></tr>
        </thead>
        <tbody>
          ${t.map(e=>`
                <tr>
                  <td>${S(e.category.name)}</td>
                  <td class="num">${d(e.spent)}</td>
                  <td class="num">${e.limit>0?d(e.limit):`—`}</td>
                  <td class="num">${e.limit>0?f(e.ratio):`—`}</td>
                  <td>${kt(e.status)}</td>
                </tr>`).join(``)}
        </tbody>
      </table>
    </section>

    <footer class="print-report__foot">
      <span>Gilito · Demo local</span>
      <span>Los datos de esta demo viven únicamente en tu navegador.</span>
    </footer>`}function jt(){let e=document.getElementById(`print-report`);if(!e)return;e.innerHTML=At(),document.body.classList.add(`is-printing`);let t=()=>{document.body.classList.remove(`is-printing`),window.removeEventListener(`afterprint`,t)};window.addEventListener(`afterprint`,t),z(`Abriendo el informe. Elige «Guardar como PDF» en el diálogo de impresión.`,{duration:6500}),window.setTimeout(()=>window.print(),120)}function Mt(){document.getElementById(`export-csv`)?.addEventListener(`click`,Dt),document.getElementById(`export-excel`)?.addEventListener(`click`,Ot),document.getElementById(`export-pdf`)?.addEventListener(`click`,jt),document.addEventListener(`gilito:report-change`,()=>$()),D(()=>$()),$()}var Nt=de(),Pt=document.getElementById(`hero-month`);if(Pt&&(Pt.textContent=x(te(new Date,{year:!0}))),Ae(),Ne(),je(),ke(),Pe(),tt(),ze(),at(),lt(),gt(),wt(),Mt(),Nt.length){let e=Nt.map(e=>`${e.concept} (${d(e.amount)})`);z(Nt.length===1?`Registro automático: ${e[0]}.`:`Registros automáticos: ${e.join(`, `)}.`,{tone:`success`,duration:7e3})}