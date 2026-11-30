(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`gilito:state:v2`,t=`es-ES`,n=new Intl.NumberFormat(t,{maximumFractionDigits:2,useGrouping:!0}),r=new Intl.NumberFormat(t,{maximumFractionDigits:2,useGrouping:!1}),i=new Intl.NumberFormat(t,{style:`currency`,currency:`EUR`,maximumFractionDigits:2,useGrouping:!0}),a=new Intl.NumberFormat(t,{maximumFractionDigits:0,useGrouping:!0});function o(e=`id`){return typeof crypto<`u`&&crypto.randomUUID?`${e}-${crypto.randomUUID().slice(0,8)}`:`${e}-${Math.random().toString(36).slice(2,10)}`}function s(e){return Math.round((Number(e)+2**-52)*100)/100}function c(e){return n.format(Number(e)||0)}function l(e){return r.format(Number(e)||0)}function u(e){return a.format(Number(e)||0)}function d(e){return i.format(Number(e)||0)}function f(e){return`${Math.round((Number(e)||0)*100)} %`}function p(){return m(new Date)}function m(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function h(e){let[t,n,r]=String(e).split(`-`).map(Number);return!t||!n||!r?new Date:new Date(t,n-1,r)}function ee(e,t){let n=h(e);return n.setDate(n.getDate()+Number(t)),m(n)}function te(e,t){let n=h(e),r=n.getDate();n.setDate(1),n.setMonth(n.getMonth()+Number(t));let i=new Date(n.getFullYear(),n.getMonth()+1,0).getDate();return n.setDate(Math.min(r,i)),m(n)}function g(e){let t=typeof e==`string`?h(e):e;return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,`0`)}`}function ne(e,n={}){let r=typeof e==`string`?h(e):e;return new Intl.DateTimeFormat(t,{month:`short`,year:n.year?`numeric`:void 0}).format(r).replace(`.`,``)}function _(e){return new Intl.DateTimeFormat(t,{day:`numeric`,month:`short`}).format(h(e)).replace(`.`,``)}function re(e){return new Intl.DateTimeFormat(t,{day:`numeric`,month:`long`,year:`numeric`}).format(h(e))}function ie(e){let t=h(e);return`${String(t.getDate()).padStart(2,`0`)}/${String(t.getMonth()+1).padStart(2,`0`)}/${t.getFullYear()}`}function v(e){if(e==null)return NaN;if(typeof e==`number`)return e;let t=String(e).trim().replace(/[^\d.,-]/g,``);if(!t)return NaN;let n=t.lastIndexOf(`,`),r=t.lastIndexOf(`.`);if(n>-1&&r>-1)t=n>r?t.replace(/\./g,``).replace(`,`,`.`):t.replace(/,/g,``);else if(n>-1){let e=t.split(`,`);if(e.length>2){let n=e.at(-1);t=n.length<=2?`${e.slice(0,-1).join(``)}.${n}`:e.join(``)}else t=t.replace(`,`,`.`)}else if(r>-1){let e=t.split(`.`);if(e.length>2){let n=e.at(-1);t=n.length<=2?`${e.slice(0,-1).join(``)}.${n}`:e.join(``)}else{let[n,r]=e;r.length===3&&(t=`${n}${r}`)}}let i=Number(t);return Number.isFinite(i)?i:NaN}function ae(e){let t=String(e||``).trim();return t?t.charAt(0).toUpperCase()+t.slice(1):``}function y(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#39;`)}var oe=[`green`,`forest`,`amber`,`clay`,`moss`,`slate`,`ochre`],se={weekly:`Semanal`,monthly:`Mensual`,yearly:`Anual`},ce={manual:`Manual`,recurring:`Automático`,ocr:`Ticket`},le=new Set,b=null;function ue(){return{version:2,movements:[],categories:[{id:`food`,name:`Comida`,kind:`expense`,color:`green`},{id:`transport`,name:`Transporte`,kind:`expense`,color:`slate`},{id:`leisure`,name:`Ocio`,kind:`expense`,color:`amber`},{id:`home`,name:`Hogar`,kind:`expense`,color:`forest`},{id:`health`,name:`Salud`,kind:`expense`,color:`clay`},{id:`subscriptions`,name:`Suscripciones`,kind:`expense`,color:`moss`},{id:`other`,name:`Otros`,kind:`expense`,color:`ochre`},{id:`salary`,name:`Nómina`,kind:`income`,color:`green`},{id:`extras`,name:`Extras`,kind:`income`,color:`moss`}],budgets:{},recurring:[],settings:{alertThreshold:.8}}}function de(){return ue()}function fe(e){return!e||e.version!==2||!Array.isArray(e.movements)||!Array.isArray(e.categories)?null:(Array.isArray(e.recurring)||(e.recurring=[]),e.budgets&&typeof e.budgets==`object`||(e.budgets={}),e.settings&&typeof e.settings==`object`||(e.settings={}),typeof e.settings.alertThreshold!=`number`&&(e.settings.alertThreshold=.8),e)}function pe(){try{let t=window.localStorage.getItem(e);return t?fe(JSON.parse(t)):null}catch{return null}}function x(){if(b)try{window.localStorage.setItem(e,JSON.stringify(b))}catch{}}function S(){return b||me(),b}function C(e){return le.add(e),()=>le.delete(e)}function w(){for(let e of le)e(b)}function me(){if(b)return[];b=pe()||de();let e=Fe();return x(),e}function he(){b=ue(),x(),w()}function ge(e){let t=Number(e);Number.isFinite(t)&&(S().settings.alertThreshold=Math.min(1,Math.max(.5,t)),x(),w())}function T(e){return S()?.categories.find(t=>t.id===e)||{id:e,name:e||`Sin categoría`,kind:`expense`,color:`slate`}}function _e(e){return S().categories.filter(t=>t.kind===e)}function ve(e,t,n){if(!e)return;let r=_e(t);e.replaceChildren();for(let t of r){let n=document.createElement(`option`);n.value=t.id,n.textContent=t.name,e.append(n)}r.some(e=>e.id===n)?e.value=n:r[0]&&(e.value=r[0].id)}function ye(e,t){let n=ae(e);if(!n||S().categories.some(e=>e.name.toLowerCase()===n.toLowerCase()))return null;let r={id:o(`cat`),name:n,kind:t===`income`?`income`:`expense`,color:oe[S().categories.length%oe.length]};return S().categories.push(r),x(),w(),r}function be({type:e,concept:t,amount:n,category:r,date:i,source:a=`manual`}){let c={id:o(`mov`),type:e===`income`?`income`:`expense`,concept:ae(t),amount:s(n),category:r,date:i||p(),source:a};return S().movements.unshift(c),x(),w(),c}function xe(e){let t=S().movements,n=t.findIndex(t=>t.id===e);if(n<0)return null;let[r]=t.splice(n,1);return x(),w(),{movement:r,index:n}}function Se(e,t){let n=S().movements,r=Math.min(Math.max(t,0),n.length);n.splice(r,0,e),x(),w()}function Ce(e=new Date){let t=g(e);return S().movements.filter(e=>g(e.date)===t)}function we(e){return e.reduce((e,t)=>(t.type===`income`?e.income+=t.amount:e.expense+=t.amount,e.balance=e.income-e.expense,e),{income:0,expense:0,balance:0})}function Te(e,t){let n=Number(t);S().budgets[e]=Number.isFinite(n)&&n>0?s(n):0,x(),w()}function E(e,t=new Date){let n=T(e),r=Number(S().budgets[e])||0,i=Ce(t).filter(t=>t.type===`expense`&&t.category===e).reduce((e,t)=>e+t.amount,0);return{category:n,limit:r,spent:s(i),remaining:s(Math.max(0,r-i)),ratio:r>0?i/r:0}}function Ee(e=new Date){let t=S().settings.alertThreshold;return _e(`expense`).map(n=>{let r=E(n.id,e),i=`none`;return r.limit>0&&(i=r.ratio>=1?`over`:r.ratio>=t?`near`:`ok`),{...r,status:i}})}function De(e=`6m`,t=new Date){let n=e===`year`?t.getMonth()+1:Math.max(1,Number.parseInt(e,10)||6),r=[];for(let e=n-1;e>=0;--e){let n=new Date(t.getFullYear(),t.getMonth()-e,1);r.push({key:g(n),date:n,label:ne(n)})}return r}function Oe(e=`6m`){return e===`year`?`Este año`:`Últimos ${Number.parseInt(e,10)||6} meses`}function D(e=`6m`,t=new Date){let n=new Set(De(e,t).map(e=>e.key));return S().movements.filter(e=>n.has(g(e.date))).sort((e,t)=>e.date.localeCompare(t.date))}function ke(e=`6m`,t=new Date){return De(e,t).map(e=>{let t=we(S().movements.filter(t=>g(t.date)===e.key));return{...e,...t}})}function Ae(e){let t=new Map;for(let n of e)n.type===`expense`&&t.set(n.category,(t.get(n.category)||0)+n.amount);let n=[...t.entries()].map(([e,t])=>({category:T(e),amount:s(t)})).sort((e,t)=>t.amount-e.amount),r=n.reduce((e,t)=>e+t.amount,0);return n.map(e=>({...e,share:r>0?e.amount/r:0,total:r}))}function je(e,t){return t===`weekly`?ee(e,7):t===`yearly`?te(e,12):te(e,1)}function Me({concept:e,type:t,amount:n,category:r,frequency:i,nextDate:a}){let c={id:o(`rec`),concept:ae(e),type:t===`income`?`income`:`expense`,amount:s(n),category:r,frequency:[`weekly`,`yearly`].includes(i)?i:`monthly`,nextDate:a||p(),active:!0};return S().recurring.push(c),x(),w(),c}function Ne(e,t){let n=S().recurring.find(t=>t.id===e);n&&(n.active=!!t,x(),w())}function Pe(e){let t=S().recurring.find(t=>t.id===e);if(!t||!t.active)return null;let n=be({type:t.type,concept:t.concept,amount:t.amount,category:t.category,date:p(),source:`recurring`});return t.nextDate=je(t.nextDate>p()?t.nextDate:p(),t.frequency),x(),w(),n}function Fe(e=p()){let t=[];for(let n of S().recurring){if(!n.active)continue;let r=0;for(;n.nextDate<=e&&r<120;)t.push(be({type:n.type,concept:n.concept,amount:n.amount,category:n.category,date:n.nextDate,source:`recurring`})),n.nextDate=je(n.nextDate,n.frequency),r+=1}return t}function Ie(){let e={weekly:4.33,monthly:1,yearly:1/12};return S().recurring.reduce((t,n)=>{if(!n.active)return t;let r=n.amount*(e[n.frequency]||1);return n.type===`income`?t.income+=r:t.expense+=r,t},{expense:0,income:0})}var O=new WeakMap;function k(){return window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}function A(e,t,{formatter:n=c,duration:r=720}={}){if(!e)return;let i=O.get(e);i&&cancelAnimationFrame(i);let a=Number(t)||0,o=Number(e.dataset.animatedValue);if(!Number.isFinite(o)||k()){e.textContent=n(a),e.dataset.animatedValue=String(a);return}if(o===a){e.textContent=n(a);return}let s=performance.now(),l=t=>{let i=Math.min(1,(t-s)/r),c=1-(1-i)**3;e.textContent=n(o+(a-o)*c),i<1?O.set(e,requestAnimationFrame(l)):(e.textContent=n(a),e.dataset.animatedValue=String(a),O.delete(e))};O.set(e,requestAnimationFrame(l))}function j(e,{tone:t=`default`,actionLabel:n=``,onAction:r=null,duration:i=5200}={}){let a=document.getElementById(`toasts`);if(!a)return;let o=document.createElement(`div`);o.className=`toast toast--${t}`;let s=document.createElement(`p`);if(s.className=`toast__text`,s.textContent=e,o.append(s),n&&r){let e=document.createElement(`button`);e.type=`button`,e.className=`toast__action`,e.innerHTML=`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-reset"></use></svg>`,e.append(document.createTextNode(n)),e.addEventListener(`click`,()=>{r(),o.remove()}),o.append(e)}let c=document.createElement(`button`);c.type=`button`,c.className=`toast__close`,c.setAttribute(`aria-label`,`Cerrar aviso`),c.innerHTML=`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,c.addEventListener(`click`,()=>o.remove()),o.append(c),a.append(o);let l=window.setTimeout(()=>o.remove(),i),u=()=>window.clearTimeout(l),d=()=>{l=window.setTimeout(()=>o.remove(),2400)};o.addEventListener(`mouseenter`,u),o.addEventListener(`focusin`,u),o.addEventListener(`mouseleave`,d),o.addEventListener(`focusout`,d)}function M(e){let t=typeof e==`string`?document.getElementById(e):e;return t?(typeof t.showModal==`function`?t.open||t.showModal():t.setAttribute(`open`,``),t):null}function N(e){let t=typeof e==`string`?document.getElementById(e):e;t&&(typeof t.close==`function`?t.close():t.removeAttribute(`open`))}function Le(){for(let e of document.querySelectorAll(`dialog`))e.addEventListener(`click`,t=>{t.target===e&&N(e)}),e.querySelectorAll(`[data-dialog-close]`).forEach(t=>{t.addEventListener(`click`,()=>N(e))})}function Re(){if(k()||!window.matchMedia(`(pointer: fine)`).matches)return;let e=document.querySelector(`.cursor-ring`);if(!e)return;let t=window.innerWidth/2,n=window.innerHeight/2,r=t,i=n,a=1,o=1,s=!1;document.addEventListener(`mousemove`,a=>{t=a.clientX,n=a.clientY,s||(s=!0,r=t,i=n,e.classList.add(`is-active`))}),document.addEventListener(`mouseover`,t=>{let n=t.target instanceof Element&&!!t.target.closest(`a, button, input, select, textarea, label, summary, [contenteditable="true"]`);o=n?1.8:1,e.classList.toggle(`is-over`,n)}),document.addEventListener(`mouseleave`,()=>{s=!1,e.classList.remove(`is-active`)});let c=()=>{r+=(t-r)*.2,i+=(n-i)*.2,a+=(o-a)*.18,e.style.transform=`translate3d(${r}px, ${i}px, 0) translate(-50%, -50%) scale(${a})`,requestAnimationFrame(c)};requestAnimationFrame(c)}var ze={resumen:`Resumen`,registro:`Registro`,presupuestos:`Presupuestos`,recurrentes:`Recurrentes`,informes:`Informes`,tickets:`Tickets`},Be=`(max-width: 60em)`,P=null,F=null,I=null,L=null,Ve=0;function He(){return window.matchMedia(Be).matches}function Ue(e){F&&(F.setAttribute(`aria-expanded`,String(e)),F.setAttribute(`aria-label`,e?`Cerrar menú`:`Abrir menú`),F.title=e?`Cerrar menú`:`Abrir menú`)}function R(){P&&(P.classList.remove(`is-drawer-open`),I&&(I.hidden=!0),Ue(!P.classList.contains(`is-drawer-collapsed`)))}function We(){P&&(He()?(P.classList.add(`is-drawer-open`),I&&(I.hidden=!1)):P.classList.remove(`is-drawer-collapsed`),Ue(!0))}function Ge(){if(!P)return;if(He()){P.classList.contains(`is-drawer-open`)?R():We();return}let e=!P.classList.contains(`is-drawer-collapsed`);P.classList.toggle(`is-drawer-collapsed`,e),Ue(!e)}function Ke(e,t){let n=t?document.querySelector(t):e.querySelector(`.view__title`);n&&!e.hidden&&(t||n.setAttribute(`tabindex`,`-1`),n.focus({preventScroll:!0}))}function z(e,{focusHeading:t=!0,focusSelector:n=null,animate:r=!0}={}){let i=document.querySelector(`[data-view-panel="${e}"]`);if(!i||!ze[e])return!1;let a=++Ve,o=t||!!n,s=()=>{document.querySelectorAll(`[data-view-panel]`).forEach(e=>{e.hidden=e!==i}),document.querySelectorAll(`[data-view]`).forEach(t=>{t.dataset.view===e?t.setAttribute(`aria-current`,`page`):t.removeAttribute(`aria-current`)});let t=document.getElementById(`topbar-crumb`);t&&(t.textContent=ze[e]),window.history.replaceState(null,``,`#${e}`),R(),document.dispatchEvent(new CustomEvent(`gilito:view-change`,{detail:{view:e}}))};if(!r||typeof document.startViewTransition!=`function`||k()||document.visibilityState!==`visible`)return s(),o&&Ke(i,n),!0;L?.skipTransition();let c=document.startViewTransition(s);return L=c,c.finished.catch(()=>{}).finally(()=>{L===c&&(L=null),a===Ve&&o&&Ke(i,n)}),!0}function qe(e){if(!P||!P.classList.contains(`is-drawer-open`)||e.key!==`Tab`)return;let t=[...document.querySelectorAll(`#drawer button, #drawer a[href]`)].filter(e=>!e.disabled&&e.offsetParent!==null);if(!t.length)return;let n=t[0],r=t.at(-1);e.shiftKey&&document.activeElement===n?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n.focus())}function Je(){P=document.getElementById(`app`),F=document.getElementById(`menu-button`),I=document.getElementById(`drawer-scrim`),P&&F&&(document.querySelectorAll(`[data-view]`).forEach(e=>{e.addEventListener(`click`,()=>z(e.dataset.view))}),F.addEventListener(`click`,Ge),I?.addEventListener(`click`,R),window.matchMedia(Be).addEventListener(`change`,R),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&P.classList.contains(`is-drawer-open`)?(R(),F.focus()):qe(e)}),z(window.location.hash.slice(1),{focusHeading:!1,animate:!1})||z(`resumen`,{focusHeading:!1,animate:!1}),Ue(!P.classList.contains(`is-drawer-collapsed`)&&!P.classList.contains(`is-drawer-open`)))}var Ye={over:0,near:1,info:2};function Xe(e=new Date){let t=p(),n=[];for(let t of Ee(e))t.status===`over`?n.push({id:`budget-over-${t.category.id}`,severity:`over`,title:`Presupuesto de ${t.category.name} superado`,detail:`${d(t.spent)} de ${d(t.limit)} · ${f(t.ratio)}`,icon:`alert`}):t.status===`near`&&n.push({id:`budget-near-${t.category.id}`,severity:`near`,title:`${t.category.name}: ${f(t.ratio)} del presupuesto`,detail:`Te quedan ${d(t.remaining)} de ${d(t.limit)}`,icon:`target`});let r=ee(t,7);for(let e of S().recurring){if(!e.active||e.nextDate<t||e.nextDate>r)continue;let i=e.nextDate===t?`hoy`:`el ${_(e.nextDate)}`,a=e.type===`income`;n.push({id:`bill-${e.id}`,severity:`info`,title:a?`${e.concept} se registra ${i}`:`${e.concept} vence ${i}`,detail:`${d(e.amount)} · ${se[e.frequency]||`Mensual`}`,icon:a?`wallet`:`calendar`})}return n.sort((e,t)=>Ye[e.severity]-Ye[t.severity])}function Ze(){let e=document.getElementById(`alerts-list`),t=document.getElementById(`alerts-count`);if(!e)return;let n=Xe();t&&(t.textContent=String(n.length),t.setAttribute(`aria-label`,`${n.length} ${n.length===1?`aviso`:`avisos`}`)),e.innerHTML=n.length?n.map(e=>`
        <li class="alert alert--${e.severity}">
          <svg class="alert__icon icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-${e.icon}"></use></svg>
          <div class="alert__body">
            <p class="alert__title">${y(e.title)}</p>
            <p class="alert__detail">${y(e.detail)}</p>
          </div>
        </li>`).join(``):`
      <li class="alert alert--empty">
        <svg class="alert__icon icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-check"></use></svg>
        <div>
          <p class="alert__title">Todo bajo control</p>
          <p class="alert__detail">Sin avisos por ahora.</p>
        </div>
      </li>`}function Qe(e,t){let n=E(e);if(!n.limit)return;let r=S().settings.alertThreshold;t<1&&n.ratio>=1?j(`Has superado el presupuesto de ${n.category.name}.`,{tone:`danger`}):t<r&&n.ratio>=r&&j(`${n.category.name} está al ${f(n.ratio)} de su presupuesto.`,{tone:`warn`})}function $e(){Ze(),C(Ze)}var et=/(ingreso|ingresé|ingrese|cobré|cobre|nómina|nomina|sueldo|me han pagado|recibí|recibi)/i,tt=[{id:`food`,words:[`café`,`cafe`,`restaurante`,`comida`,`supermercado`,`pan`,`pizza`,`cena`,`desayuno`,`mercado`,`domicilio`,`takeaway`,`fruta`,`compra`]},{id:`transport`,words:[`metro`,`bus`,`taxi`,`gasolina`,`transporte`,`parking`,`aparcamiento`,`tren`,`gasoil`,`uber`]},{id:`leisure`,words:[`cine`,`bar`,`concierto`,`ocio`,`cerveza`,`teatro`,`fiesta`,`juego`,`museo`]},{id:`home`,words:[`alquiler`,`luz`,`agua`,`gas`,`internet`,`casa`,`hogar`,`muebles`,`limpieza`]},{id:`health`,words:[`farmacia`,`médico`,`medico`,`fisio`,`gimnasio`,`salud`,`dentista`,`seguro`]},{id:`subscriptions`,words:[`spotify`,`netflix`,`suscripción`,`suscripcion`,`hbo`,`disney`,`prime`,`música`,`musica`]}],nt=/\b(apunta|añade|anade|anota|registra|gasto|gasté|gaste|pagué|pague|ingreso|ingresé|ingrese|he|compré|compre|de|por|euros?|€)\b/gi,rt=null,it=null,B=`manual`,V=1,H=3;function at(e){return e.elements[`movement-type`].value===`income`?`income`:`expense`}function U(e,t){let n=document.getElementById(`movement-error`);if(!n)return;n.textContent=e,n.hidden=!1,document.querySelectorAll(`#movement-form .is-invalid`).forEach(e=>{e.classList.remove(`is-invalid`)});let r=t?.closest(`.field, .segmented`);r&&(r.classList.remove(`is-invalid`),r.offsetWidth,r.classList.add(`is-invalid`)),t?.focus()}function W(){let e=document.getElementById(`movement-error`);e&&(e.hidden=!0,e.textContent=``,document.querySelectorAll(`#movement-form .is-invalid`).forEach(e=>{e.classList.remove(`is-invalid`)}))}function ot(){let e=at(document.getElementById(`movement-form`)),t=document.getElementById(`movement-concept`)?.value.trim(),n=v(document.getElementById(`movement-amount`)?.value||``),r=document.getElementById(`movement-date`)?.value,i={"review-concept":t||`—`,"review-amount":Number.isFinite(n)&&n>0?d(n):`—`,"review-date":r?_(r):`—`,"review-type":e===`income`?`Ingreso`:`Gasto`};for(let[e,t]of Object.entries(i)){let n=document.getElementById(e);n&&(n.textContent=t)}}function G(e){let t=document.getElementById(`movement-form`);if(!t)return;V=Math.min(H,Math.max(1,e)),t.querySelectorAll(`[data-step]`).forEach(e=>{e.hidden=Number(e.dataset.step)!==V}),t.querySelectorAll(`[data-step-indicator]`).forEach(e=>{let t=Number(e.dataset.stepIndicator);e.classList.toggle(`is-current`,t===V),e.classList.toggle(`is-done`,t<V),t===V?e.setAttribute(`aria-current`,`step`):e.removeAttribute(`aria-current`)});let n=document.getElementById(`wizard-back`),r=document.getElementById(`wizard-next`),i=document.getElementById(`wizard-submit`);n&&(n.hidden=V===1),r&&(r.hidden=V===H),i&&(i.hidden=V!==H),W(),V===H&&ot()}function st(e){if(e===1){let e=document.getElementById(`movement-concept`);if(!e.value.trim())return U(`Escribe un concepto para el movimiento.`,e),!1}if(e===2){let e=document.getElementById(`movement-amount`),t=document.getElementById(`movement-date`),n=v(e.value);if(!Number.isFinite(n)||n<=0)return U(`Introduce un importe mayor que 0.`,e),!1;if(!t.value)return U(`Elige una fecha para el movimiento.`,t),!1}if(e===3){let e=document.getElementById(`movement-category`);if(!e.value)return U(`Elige una categoría.`,e),!1}return!0}function ct(){let e=we(Ce()),t=document.getElementById(`summary-income`),n=document.getElementById(`summary-expense`),r=document.getElementById(`summary-balance`),i=document.getElementById(`summary-meter`),a=document.getElementById(`summary-note`);A(t,e.income),A(n,e.expense),A(r,e.balance);let o=e.income>0?e.expense/e.income:0;i&&(i.style.width=`${Math.min(100,o*100)}%`),a&&(a.textContent=e.income<=0?`Sin ingresos este mes. Añade uno para ver qué parte has gastado.`:e.balance<0?`Has gastado ${d(Math.abs(e.balance))} más de lo que has ingresado.`:`Has gastado el ${f(o)} de tus ingresos. Te queda el ${f(1-o)}.`)}function lt(){let e=document.getElementById(`movement-list`);if(!e)return;let t=Ce().sort((e,t)=>t.date.localeCompare(e.date));t.length?(e.innerHTML=t.map(e=>{let t=T(e.category),n=e.type===`income`,r=e.source===`recurring`?`<span class="movement__tag">Auto</span>`:e.source===`ocr`?`<span class="movement__tag">Ticket</span>`:``;return`
        <li class="movement" data-movement-id="${e.id}">
          <span class="movement__icon movement__icon--${n?`income`:`expense`}" aria-hidden="true">
            <svg class="icon" viewBox="0 0 24 24"><use href="#icon-${n?`arrow-down-left`:`arrow-up-right`}"></use></svg>
          </span>
          <div class="movement__body">
            <p class="movement__concept">${y(e.concept)}</p>
            <p class="movement__meta">
              <span class="cat-dot cat--${t.color}" aria-hidden="true"></span>
              ${y(t.name)} · ${_(e.date)} ${r}
            </p>
          </div>
          <p class="movement__amount movement__amount--${n?`income`:`expense`}">
            ${n?`+`:`−`}${d(e.amount)}
          </p>
          <button
            class="movement__delete"
            type="button"
            data-delete="${e.id}"
            aria-label="Eliminar ${y(e.concept)}"
            title="Eliminar movimiento"
          >
            <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-trash"></use></svg>
          </button>
        </li>`}).join(``),rt&&=(e.querySelector(`[data-movement-id="${rt}"]`)?.classList.add(`is-new`),null)):e.innerHTML=`
      <li class="movement movement--empty">
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-receipt"></use></svg>
        <p>Todavía no hay movimientos este mes.</p>
      </li>`}function ut(){ct(),lt()}function dt(e){let t=e.toLowerCase().replace(/\s+/g,` `).trim(),n=et.test(t)?`income`:`expense`,r=[...t.matchAll(/(\d+(?:[.,]\d{1,2})?)/g)],i=r.length?v(r.at(-1)[1]):NaN,a=t.replace(/\d+(?:[.,]\d{1,2})?/g,` `).replace(nt,` `).replace(/\s+/g,` `).trim();a=ae(a);let o=null;for(let e of tt)if(e.words.some(e=>t.includes(e))){o=e.id;break}return n===`income`&&(o=/(nómina|nomina|sueldo)/.test(t)?`salary`:`extras`),{type:n,amount:i,concept:a,category:o}}function K(e){let t=document.getElementById(`voice-status`);t&&(t.textContent=e)}function ft(){let e=document.getElementById(`voice-button`);if(!e)return;let t=window.SpeechRecognition||window.webkitSpeechRecognition;if(!t){e.addEventListener(`click`,()=>{K(`El dictado no está disponible en este navegador. Prueba en Chrome, Edge o Safari.`),j(`Este navegador no permite dictado por voz.`,{tone:`warn`})});return}let n=new t;n.lang=`es-ES`,n.interimResults=!1,n.maxAlternatives=1,n.continuous=!1,it={listening:!1,recognition:n};let r=()=>{it.listening=!1,e.classList.remove(`is-listening`),e.setAttribute(`aria-pressed`,`false`)};n.addEventListener(`start`,()=>{it.listening=!0,e.classList.add(`is-listening`),e.setAttribute(`aria-pressed`,`true`),K(`Escuchando… habla con naturalidad.`)}),n.addEventListener(`result`,e=>{let t=e.results[0][0].transcript,n=document.getElementById(`movement-form`),r=document.getElementById(`movement-concept`),i=document.getElementById(`movement-amount`),a=document.getElementById(`movement-date`),o=document.getElementById(`movement-category`),s=dt(t);B=`manual`;let c=n.querySelector(`input[name="movement-type"][value="${s.type}"]`);c&&(c.checked=!0,q()),s.concept&&(r.value=s.concept),Number.isFinite(s.amount)&&s.amount>0&&(i.value=l(s.amount)),a.value=p(),s.category&&(o.value=s.category),W(),Number.isFinite(s.amount)&&s.amount>0?(K(`He entendido «${s.concept||`movimiento`}» por ${d(s.amount)}. Revisa y pulsa Añadir.`),i.focus()):(K(`He entendido «${s.concept||`movimiento`}». ¿Qué importe?`),i.focus())}),n.addEventListener(`error`,e=>{r(),K({"not-allowed":`Permiso de micrófono denegado. Actívalo en el navegador para dictar.`,"no-speech":`No he oído nada. Prueba otra vez.`,"audio-capture":`No encuentro un micrófono disponible.`,network:`El dictado necesita conexión en este navegador.`}[e.error]||`No se pudo completar el dictado.`)}),n.addEventListener(`end`,()=>{r()}),e.addEventListener(`click`,()=>{if(it.listening)n.stop();else try{n.start()}catch{K(`El dictado ya está en marcha.`)}})}function q(){let e=document.getElementById(`movement-form`),t=document.getElementById(`movement-category`),n=document.getElementById(`movement-submit-label`),r=at(e);ve(t,r,t.value),n&&(n.textContent=r===`income`?`Añadir ingreso`:`Añadir gasto`),V===H&&ot()}function pt(){let e=document.getElementById(`new-category-button`),t=document.getElementById(`category-dialog`),n=document.getElementById(`category-form`),r=document.getElementById(`category-name`),i=document.getElementById(`category-error`);e&&t&&n&&(e.addEventListener(`click`,()=>{n.reset(),i.hidden=!0,M(t)}),n.addEventListener(`submit`,e=>{e.preventDefault();let a=n.elements[`category-kind`].value===`income`?`income`:`expense`,o=r.value.trim();if(!o){i.textContent=`Escribe un nombre para la categoría.`,i.hidden=!1,r.focus();return}let s=ye(o,a);if(!s){i.textContent=`Ya existe una categoría con ese nombre.`,i.hidden=!1,r.focus();return}i.hidden=!0,t.close();let c=document.querySelector(`#movement-form input[name="movement-type"][value="${a}"]`);c&&(c.checked=!0),q(),document.getElementById(`movement-category`).value=s.id,j(`Categoría «${s.name}» creada.`,{tone:`success`})}))}function mt({type:e=`expense`,concept:t=``,amount:n=0,category:r=``,date:i=p(),source:a=`ocr`}){let o=document.getElementById(`movement-form`);if(!o)return;B=a;let s=o.querySelector(`input[name="movement-type"][value="${e}"]`);s&&(s.checked=!0),q(),document.getElementById(`movement-concept`).value=t,document.getElementById(`movement-amount`).value=Number.isFinite(n)?l(n):``,document.getElementById(`movement-date`).value=i,r&&(document.getElementById(`movement-category`).value=r),W(),K(`Datos del ticket cargados. Revisa y pulsa Añadir.`),G(H),z(`registro`,{focusSelector:`#movement-category`}),j(`Ticket leído. Datos listos para revisar.`,{tone:`success`})}function ht(){let e=document.getElementById(`movement-form`);if(!e)return;let t=document.getElementById(`movement-concept`),n=document.getElementById(`movement-amount`),r=document.getElementById(`movement-date`),i=document.getElementById(`movement-category`);r.value=p(),q(),G(1),document.getElementById(`wizard-next`)?.addEventListener(`click`,()=>{st(V)&&G(V+1)}),document.getElementById(`wizard-back`)?.addEventListener(`click`,()=>{G(V-1)}),document.getElementById(`new-movement-button`)?.addEventListener(`click`,()=>{G(1),z(`registro`,{focusSelector:`#movement-concept`})}),e.querySelectorAll(`input[name="movement-type"]`).forEach(e=>{e.addEventListener(`change`,()=>{B=`manual`,q(),W()})}),[t,n,i,r].forEach(e=>{e.addEventListener(`input`,W),e.addEventListener(`change`,W)}),e.addEventListener(`submit`,a=>{a.preventDefault();let o=at(e),s=t.value.trim(),c=v(n.value),l=i.value,u=r.value||p();if(!s){U(`Escribe un concepto para el movimiento.`,t);return}if(!Number.isFinite(c)||c<=0){U(`Introduce un importe mayor que 0.`,n);return}if(!l){U(`Elige una categoría.`,i);return}W();let f=o===`expense`?E(l).ratio:0,m=be({type:o,concept:s,amount:c,category:l,date:u,source:B});B=`manual`,rt=m.id,document.querySelector(`[data-movement-id="${m.id}"]`)?.classList.add(`is-new`),rt=null,o===`expense`&&Qe(l,f),j(`${o===`income`?`Ingreso`:`Gasto`} añadido: ${m.concept} · ${d(m.amount)}`,{tone:`success`}),e.reset(),r.value=p(),q(),G(1),t.focus()})}function gt(){let e=document.getElementById(`movement-list`);e&&e.addEventListener(`click`,e=>{let t=e.target.closest(`[data-delete]`);if(!t)return;let n=xe(t.dataset.delete);n&&j(`${n.movement.concept} eliminado.`,{actionLabel:`Deshacer`,onAction:()=>Se(n.movement,n.index)})})}function _t(){ht(),ft(),gt(),pt(),ut(),C(ut)}var J=null;function vt(e,t){return e===`none`?`Sin límite definido`:e===`over`?`Superado por ${d(Math.max(0,t.spent-t.limit))}`:e===`near`?`Cerca del límite · quedan ${d(t.remaining)}`:`Quedan ${d(t.remaining)}`}function yt(){let e=document.getElementById(`budget-list`);if(!e)return;let t=Ee(),n=t.filter(e=>e.limit>0),r=n.reduce((e,t)=>e+t.limit,0),i=n.reduce((e,t)=>e+t.spent,0),a=document.getElementById(`budget-total-limit`),o=document.getElementById(`budget-total-spent`),s=document.getElementById(`budget-total-left`);a&&(a.textContent=d(r)),o&&(o.textContent=d(i)),s&&(s.textContent=d(Math.max(0,r-i))),e.innerHTML=t.length?t.map(e=>{let t=e.limit>0;return`
        <article class="budget" data-state="${e.status}">
          <div class="budget__head">
            <span class="cat-dot cat--${e.category.color}" aria-hidden="true"></span>
            <h3 class="budget__name">${y(e.category.name)}</h3>
            <button
              class="icon-btn"
              type="button"
              data-budget-edit="${e.category.id}"
              aria-label="Editar presupuesto de ${y(e.category.name)}"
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
                   aria-label="${y(e.category.name)}: ${d(e.spent)} de ${d(e.limit)}"
                 ></progress>`:`<div class="budget__bar budget__bar--empty" aria-hidden="true"><span></span></div>`}

          <p class="budget__status">
            <span class="budget__percent">${t?`${f(e.ratio)}`:`—`}</span>
            <span>${vt(e.status,e)}</span>
          </p>
        </article>`}).join(``):`
      <p class="budget-empty">Crea una categoría de gasto para empezar a presupuestar.</p>`}function bt(){let e=document.getElementById(`budget-list`),t=document.getElementById(`budget-dialog`),n=document.getElementById(`budget-form`),r=document.getElementById(`budget-limit`),i=document.getElementById(`budget-dialog-category`),a=document.getElementById(`budget-error`);e&&t&&n&&r&&(e.addEventListener(`click`,e=>{let n=e.target.closest(`[data-budget-edit]`);if(!n)return;J=n.dataset.budgetEdit;let o=E(J);i.textContent=`${o.category.name} · presupuesto mensual`,r.value=o.limit>0?String(o.limit).replace(`.`,`,`):``,a.hidden=!0,M(t),window.setTimeout(()=>r.select(),60)}),n.addEventListener(`submit`,e=>{if(e.preventDefault(),!J)return;let n=r.value.trim(),i=n===``?0:v(n);if(!Number.isFinite(i)||i<0){a.textContent=`Introduce un límite válido o déjalo vacío para quitarlo.`,a.hidden=!1,r.focus();return}let o=E(J).ratio;a.hidden=!0,Te(J,i),t.close(),i===0?j(`Límite retirado de la categoría.`,{tone:`success`}):(j(`Límite actualizado a ${d(i)}.`,{tone:`success`}),Qe(J,o)),J=null}))}function xt(){yt(),bt(),C(yt)}function St(){let e=document.getElementById(`recurring-list`);if(!e)return;let t=[...S().recurring].sort((e,t)=>e.nextDate.localeCompare(t.nextDate)),n=Ie(),r=document.getElementById(`recurring-total`),i=document.getElementById(`recurring-income`),a=document.getElementById(`recurring-count`);if(r&&(r.textContent=d(n.expense)),i&&(i.textContent=d(n.income)),a&&(a.textContent=`${t.filter(e=>e.active).length} de ${t.length} activos`),!t.length){e.innerHTML=`<li class="recurring recurring--empty">No hay gastos recurrentes todavía.</li>`;return}let o=p();e.innerHTML=t.map(e=>{let t=e.type===`income`,n=e.active&&e.nextDate<=o;return`
        <li class="recurring ${e.active?``:`is-paused`}">
          <span class="recurring__icon recurring__icon--${t?`income`:`expense`}" aria-hidden="true">
            <svg class="icon" viewBox="0 0 24 24"><use href="#icon-repeat"></use></svg>
          </span>

          <div class="recurring__body">
            <p class="recurring__concept">
              ${y(e.concept)}
              <span class="recurring__type">${t?`Ingreso`:`Gasto`}</span>
            </p>
            <p class="recurring__meta">
              ${se[e.frequency]||`Mensual`} ·
              ${e.active?n?`Pendiente de registrar`:`Próximo ${_(e.nextDate)}`:`Pausado`}
            </p>
          </div>

          <p class="recurring__amount recurring__amount--${t?`income`:`expense`}">
            ${t?`+`:`−`}${d(e.amount)}
          </p>

          <label class="switch">
            <input
              type="checkbox"
              data-recurring-toggle="${e.id}"
              aria-label="${e.active?`Pausar`:`Activar`} ${y(e.concept)}"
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
            <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-check"></use></svg>
            Registrar
          </button>
        </li>`}).join(``)}function Ct(){let e=document.getElementById(`recurring-list`);e&&(e.addEventListener(`change`,e=>{let t=e.target.closest(`[data-recurring-toggle]`);if(!t)return;Ne(t.dataset.recurringToggle,t.checked);let n=S().recurring.find(e=>e.id===t.dataset.recurringToggle);n&&j(`${n.concept}: automatización ${t.checked?`activada`:`pausada`}.`,{tone:t.checked?`success`:`default`})}),e.addEventListener(`click`,e=>{let t=e.target.closest(`[data-recurring-register]`);if(!t)return;let n=S().recurring.find(e=>e.id===t.dataset.recurringRegister);if(!n)return;let r=n.type===`expense`?E(n.category).ratio:0,i=Pe(n.id);i&&(n.type===`expense`&&Qe(n.category,r),j(`${i.concept} registrado · ${d(i.amount)}`,{tone:`success`}))}))}function wt(){let e=document.getElementById(`add-recurring-button`),t=document.getElementById(`recurring-dialog`),n=document.getElementById(`recurring-form`);if(!e||!t||!n)return;let r=document.getElementById(`recurring-concept`),i=document.getElementById(`recurring-amount`),a=document.getElementById(`recurring-type`),o=document.getElementById(`recurring-category`),s=document.getElementById(`recurring-frequency`),c=document.getElementById(`recurring-date`),l=document.getElementById(`recurring-error`),u=()=>{ve(o,a.value===`income`?`income`:`expense`,o.value)};a.addEventListener(`change`,u),e.addEventListener(`click`,()=>{n.reset(),a.value=`expense`,s.value=`monthly`,c.value=p(),l.hidden=!0,u(),M(t)}),n.addEventListener(`submit`,e=>{e.preventDefault();let n=r.value.trim(),u=v(i.value);n?!Number.isFinite(u)||u<=0?(l.textContent=`Introduce un importe mayor que 0.`,l.hidden=!1,i.focus()):c.value?(l.hidden=!0,Me({concept:n,type:a.value,amount:u,category:o.value,frequency:s.value,nextDate:c.value}),t.close(),j(`Recurrente «${n}» creado.`,{tone:`success`})):(l.textContent=`Elige la próxima fecha.`,l.hidden=!1,c.focus()):(l.textContent=`Escribe un concepto para el recurrente.`,l.hidden=!1,r.focus())})}function Tt(){St(),Ct(),wt(),C(St)}var Y=`6m`;function Et(e){if(!Number.isFinite(e)||e<=0)return 100;let t=10**Math.floor(Math.log10(e)),n=e/t;return([1,2,2.5,5,10].find(e=>n<=e)??10)*t}function Dt(e){let t={top:28,right:20,bottom:44,left:62},n=760-t.left-t.right,r=320-t.top-t.bottom,i=t.top+r,a=Et(Math.max(100,...e.flatMap(e=>[e.income,e.expense]))),o=n/Math.max(1,e.length-1),s=r=>e.length===1?t.left+n/2:t.left+r*o,c=e=>t.top+r-e/a*r,l=[];for(let e=0;e<=4;e+=1){let n=a/4*e,r=c(n);l.push(`<line class="chart__gridline" x1="${t.left}" y1="${r}" x2="${760-t.right}" y2="${r}" />`),l.push(`<text class="chart__axis" x="${t.left-12}" y="${r+4}" text-anchor="end">${u(n)}</text>`)}let f=e.map((e,t)=>[s(t),c(e.expense)]),p=e.map((e,t)=>[s(t),c(e.income)]),m=e=>e.map(([e,t],n)=>`${n===0?`M`:`L`}${e.toFixed(1)} ${t.toFixed(1)}`).join(` `),h=m(f),ee=m(p),te=`${h} L ${s(e.length-1).toFixed(1)} ${i} L ${s(0).toFixed(1)} ${i} Z`,g=e.map((t,n)=>e.length<=8||n%2==0||n===e.length-1?`<text class="chart__axis chart__axis--x" x="${s(n)}" y="306" text-anchor="middle">${y(t.label)}</text>`:``).join(``),ne=e.map((e,t)=>{let[n,r]=f[t],[i,a]=p[t];return`
        <g class="chart__point">
          <circle cx="${n}" cy="${r}" r="9" class="chart__hit" />
          <circle cx="${n}" cy="${r}" r="4" class="chart__dot chart__dot--expense" />
          <circle cx="${i}" cy="${a}" r="4" class="chart__dot chart__dot--income" />
          <title>${y(`${e.label}: ${d(e.expense)} de gastos y ${d(e.income)} de ingresos`)}</title>
        </g>`}).join(``);return`
    <svg
      viewBox="0 0 760 320"
      role="img"
      aria-labelledby="chart-title chart-desc"
      preserveAspectRatio="xMidYMid meet"
    >
      <title id="chart-title">Evolución de ingresos y gastos</title>
      <desc id="chart-desc">
        Gráfico de líneas con los ingresos y los gastos mensuales del periodo: ${y(Oe(Y).toLowerCase())}.
      </desc>

      <defs>
        <linearGradient id="chart-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ED7B22" stop-opacity=".26" />
          <stop offset="100%" stop-color="#ED7B22" stop-opacity="0" />
        </linearGradient>
      </defs>

      ${l.join(``)}
      <path class="chart__area" d="${te}" fill="url(#chart-area)" />
      <path class="chart__line chart__line--income" pathLength="1" d="${ee}" />
      <path class="chart__line chart__line--expense" pathLength="1" d="${h}" />
      ${ne}
      ${g}
    </svg>`}function Ot(e){let t=document.getElementById(`chart-table`);t&&(t.innerHTML=`
    <table>
      <caption>Datos de ${y(Oe(Y).toLowerCase())}</caption>
      <thead>
        <tr><th scope="col">Mes</th><th scope="col">Ingresos</th><th scope="col">Gastos</th><th scope="col">Balance</th></tr>
      </thead>
      <tbody>
        ${e.map(e=>`
              <tr>
                <th scope="row">${y(e.label)}</th>
                <td>${d(e.income)}</td>
                <td>${d(e.expense)}</td>
                <td>${d(e.balance)}</td>
              </tr>`).join(``)}
      </tbody>
    </table>`)}function kt(){let e=document.getElementById(`category-breakdown`);if(!e)return;let t=Ae(D(Y));e.innerHTML=t.length?t.map(e=>`
        <li class="breakdown__row">
          <div class="breakdown__head">
            <span class="breakdown__name">
              <span class="cat-dot cat--${e.category.color}" aria-hidden="true"></span>
              ${y(e.category.name)}
            </span>
            <span class="breakdown__amount">${d(e.amount)}</span>
          </div>
          <div class="breakdown__track" aria-hidden="true">
            <span class="breakdown__fill cat-bg--${e.category.color}" style="width: ${(e.share*100).toFixed(1)}%"></span>
          </div>
          <p class="breakdown__meta">${f(e.share)} del gasto</p>
        </li>`).join(``):`<li class="breakdown__empty">No hay gastos en este periodo.</li>`}function At(){let e=we(D(Y)),t=Math.max(1,De(Y).length),n=e.expense/t;A(document.getElementById(`report-expense`),e.expense),A(document.getElementById(`report-income`),e.income),A(document.getElementById(`report-balance`),e.balance),A(document.getElementById(`report-average`),n)}function jt(){let e=ke(Y),t=document.getElementById(`chart-evolution`);t&&(t.innerHTML=Dt(e)),Ot(e),At(),kt(),document.dispatchEvent(new CustomEvent(`gilito:report-change`))}function Mt(){return{period:Y,label:Oe(Y),months:De(Y),movements:D(Y),totals:we(D(Y))}}function Nt(){let e=[...document.querySelectorAll(`input[name="report-period"]`)];for(let t of e)t.checked=t.value===Y,t.addEventListener(`change`,()=>{t.checked&&(Y=t.value,jt())});jt(),C(jt)}var X={merchant:`Mercado de la Plaza`,amount:23.85,category:`food`},Pt=!1,Z=[],Q=``;function Ft(){Z.forEach(e=>window.clearTimeout(e)),Z=[]}function It(e){Pt=e;let t=document.getElementById(`scan-sample`),n=document.getElementById(`receipt-file`);t&&(t.disabled=e),n&&(n.disabled=e)}function Lt(){let e=document.getElementById(`receipt-preview`),t=document.getElementById(`receipt`),n=document.getElementById(`receipt-file`);Q&&=(URL.revokeObjectURL(Q),``),e&&(e.removeAttribute(`src`),e.hidden=!0),n&&(n.value=``),t?.classList.remove(`has-upload`,`has-result`)}function Rt(){Ft(),It(!1),Lt();let e=document.getElementById(`receipt`),t=document.getElementById(`ocr-result`),n=document.getElementById(`ocr-status`);e?.classList.remove(`is-scanning`),t&&(t.hidden=!0),n&&(n.textContent=`Sube una foto o prueba con el ticket de ejemplo. La lectura se simula en local.`)}function zt(){let e=document.getElementById(`receipt`),t=document.getElementById(`ocr-result`),n=document.getElementById(`ocr-status`),r=p(),i=document.getElementById(`ocr-merchant`),a=document.getElementById(`ocr-date`),o=document.getElementById(`ocr-total`),s=document.getElementById(`ocr-category`);i&&(i.textContent=X.merchant),a&&(a.textContent=re(r)),o&&(o.textContent=d(X.amount)),s&&(s.textContent=`Comida`),e?.classList.remove(`is-scanning`),e?.classList.add(`has-result`),t&&(t.hidden=!1),n&&(n.textContent=`Ticket leído. Revisa el importe, la fecha y el comercio.`),It(!1)}function Bt(e=`Leyendo el ticket…`){if(Pt)return;Ft(),It(!0);let t=document.getElementById(`receipt`),n=document.getElementById(`ocr-result`),r=document.getElementById(`ocr-status`);t?.classList.remove(`has-result`),t?.classList.add(`is-scanning`),n&&(n.hidden=!0),r&&(r.textContent=e),k()?Z.push(window.setTimeout(zt,350)):(Z.push(window.setTimeout(()=>{r&&(r.textContent=`Detectando comercio y fecha…`)},800)),Z.push(window.setTimeout(()=>{r&&(r.textContent=`Comprobando el importe…`)},1600)),Z.push(window.setTimeout(zt,2300)))}function Vt(){let e=document.getElementById(`receipt-date`);e&&(e.textContent=_(p())),document.getElementById(`scan-sample`)?.addEventListener(`click`,()=>{Lt(),Bt(`Leyendo el ticket de ejemplo…`)}),document.getElementById(`receipt-file`)?.addEventListener(`change`,e=>{let t=e.target.files?.[0];if(!t)return;if(!t.type.startsWith(`image/`)){j(`Elige una imagen del ticket.`,{tone:`warn`}),e.target.value=``;return}Q&&URL.revokeObjectURL(Q),Q=URL.createObjectURL(t);let n=document.getElementById(`receipt-preview`),r=document.getElementById(`receipt`);n&&(n.src=Q,n.hidden=!1),r?.classList.add(`has-upload`),Bt(`Analizando tu foto (demostración local)…`)}),document.getElementById(`ocr-use`)?.addEventListener(`click`,()=>{mt({type:`expense`,concept:X.merchant,amount:X.amount,category:X.category,date:p(),source:`ocr`})}),document.getElementById(`ocr-reset`)?.addEventListener(`click`,Rt)}function Ht(e,t,n){let r=new Blob([e],{type:t}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=n,a.rel=`noopener`,document.body.append(a),a.click(),a.remove(),window.setTimeout(()=>URL.revokeObjectURL(i),1500)}function Ut(e=Mt()){let t=document.getElementById(`export-scope`);if(!t)return;let n=e.movements.length;t.textContent=`${n} ${n===1?`movimiento`:`movimientos`} · ${e.label}`}function Wt(e){return`"${String(e??``).replaceAll(`"`,`""`)}"`}function Gt(){let e=Mt();Ht(`\uFEFF${[[`Fecha`,`Tipo`,`Concepto`,`Categoría`,`Importe (EUR)`,`Origen`],...e.movements.map(e=>[ie(e.date),e.type===`income`?`Ingreso`:`Gasto`,e.concept,T(e.category).name,e.amount.toFixed(2).replace(`.`,`,`),ce[e.source]||`Manual`])].map(e=>e.map(Wt).join(`;`)).join(`\r
`)}`,`text/csv;charset=utf-8`,`gilito-movimientos-${e.period}-${p()}.csv`),j(`CSV descargado · ${e.movements.length} movimientos.`,{tone:`success`})}function Kt(){let e=Mt(),t=e.movements.map(e=>`
        <tr>
          <td>${ie(e.date)}</td>
          <td>${e.type===`income`?`Ingreso`:`Gasto`}</td>
          <td>${y(e.concept)}</td>
          <td>${y(T(e.category).name)}</td>
          <td style="mso-number-format:'0.00'">${e.amount.toFixed(2)}</td>
          <td>${ce[e.source]||`Manual`}</td>
        </tr>`).join(``);Ht(`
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
          <tr><td colspan="6">${y(e.label)} · Generado el ${re(p())}</td></tr>
          <tr>
            <th>Fecha</th><th>Tipo</th><th>Concepto</th><th>Categoría</th><th>Importe (EUR)</th><th>Origen</th>
          </tr>
          ${t}
        </table>
      </body>
    </html>`,`application/vnd.ms-excel;charset=utf-8`,`gilito-movimientos-${e.period}-${p()}.xls`),j(`Excel descargado · ${e.movements.length} movimientos.`,{tone:`success`})}function qt(e){return e===`over`?`Superado`:e===`near`?`Cerca del límite`:e===`ok`?`En curso`:`Sin límite`}function Jt(){let e=Mt(),t=Ee(),n=e.totals.income-e.totals.expense;return`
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
        <span>${y(e.label)}</span>
        <span>Generado el ${re(p())}</span>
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
                  <td>${ie(e.date)}</td>
                  <td>${e.type===`income`?`Ingreso`:`Gasto`}</td>
                  <td>${y(e.concept)}</td>
                  <td>${y(T(e.category).name)}</td>
                  <td>${ce[e.source]||`Manual`}</td>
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
                  <td>${y(e.category.name)}</td>
                  <td class="num">${d(e.spent)}</td>
                  <td class="num">${e.limit>0?d(e.limit):`—`}</td>
                  <td class="num">${e.limit>0?f(e.ratio):`—`}</td>
                  <td>${qt(e.status)}</td>
                </tr>`).join(``)}
        </tbody>
      </table>
    </section>

    <footer class="print-report__foot">
      <span>Gilito · Finanzas en local</span>
      <span>Tus datos viven únicamente en este navegador.</span>
    </footer>`}function Yt(){let e=document.getElementById(`print-report`);if(!e)return;e.innerHTML=Jt(),document.body.classList.add(`is-printing`);let t=()=>{document.body.classList.remove(`is-printing`),window.removeEventListener(`afterprint`,t)};window.addEventListener(`afterprint`,t),j(`Abriendo el informe. Elige «Guardar como PDF» en el diálogo de impresión.`,{duration:6500}),window.setTimeout(()=>window.print(),120)}function Xt(){document.getElementById(`export-csv`)?.addEventListener(`click`,Gt),document.getElementById(`export-excel`)?.addEventListener(`click`,Kt),document.getElementById(`export-pdf`)?.addEventListener(`click`,Yt),document.addEventListener(`gilito:report-change`,()=>Ut()),C(()=>Ut()),Ut()}function Zt(){let e=document.getElementById(`settings-threshold`),t=document.getElementById(`settings-threshold-value`);if(!e||!t)return;let n=Math.round(S().settings.alertThreshold*100);e.value=String(n),t.textContent=`${n} %`}function Qt(){let e=document.getElementById(`settings-button`),t=document.getElementById(`settings-dialog`),n=document.getElementById(`settings-form`),r=document.getElementById(`settings-threshold`),i=document.getElementById(`settings-clear`),a=document.getElementById(`settings-confirm`),o=document.getElementById(`settings-clear-cancel`),s=document.getElementById(`settings-clear-confirm`);e&&t&&n&&r&&(e.addEventListener(`click`,()=>{R(),Zt(),a&&(a.hidden=!0),M(t)}),r.addEventListener(`input`,()=>{let e=document.getElementById(`settings-threshold-value`);e&&(e.textContent=`${r.value} %`)}),n.addEventListener(`submit`,e=>{e.preventDefault(),ge(Number(r.value)/100),N(t),j(`Avisos configurados al ${r.value} %.`,{tone:`success`})}),i?.addEventListener(`click`,()=>{a&&(a.hidden=!1,o?.focus())}),o?.addEventListener(`click`,()=>{a&&(a.hidden=!0),i?.focus()}),s?.addEventListener(`click`,()=>{he(),a&&(a.hidden=!0),N(t),j(`Todos los datos han sido borrados.`,{tone:`success`})}),C(Zt))}var $=null;function $t(){let e=document.getElementById(`install-button`);e&&(window.matchMedia(`(display-mode: standalone)`).matches||window.navigator.standalone===!0?e.hidden=!0:(window.addEventListener(`beforeinstallprompt`,t=>{t.preventDefault(),$=t,e.hidden=!1}),e.addEventListener(`click`,async()=>{$&&($.prompt(),await $.userChoice,$=null,e.hidden=!0)}),window.addEventListener(`appinstalled`,()=>{$=null,e.hidden=!0})))}var en=me();if(Je(),Le(),Re(),_t(),$e(),xt(),Tt(),Nt(),Vt(),Xt(),Qt(),$t(),`serviceWorker`in navigator&&window.addEventListener(`load`,()=>{navigator.serviceWorker.register(`./sw.js`,{scope:`./`}).catch(()=>{})}),en.length){let e=en.map(e=>`${e.concept} (${d(e.amount)})`);j(en.length===1?`Registro automático: ${e[0]}.`:`Registros automáticos: ${e.join(`, `)}.`,{tone:`success`,duration:7e3})}