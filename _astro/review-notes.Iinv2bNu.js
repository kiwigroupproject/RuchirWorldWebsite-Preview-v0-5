var e=(document.documentElement.dataset.previewBase??``).replace(/\/$/,``),t=e&&!e.endsWith(`-v0-2`)?`:${e}`:``,n=`rn-notes-v1${t}`,r=`rn-mode`,i=`__page`,a=`rn-drafts-v1${t}`,o=document.documentElement.dataset.previewVersion??`preview`,s=()=>{let t=location.pathname;return e&&t.startsWith(e)&&(t=t.slice(e.length)),t=t.replace(/\/index\.html$/,``).replace(/\/+$/,``),t||`/`},c=()=>{try{let e=JSON.parse(localStorage.getItem(n)??``);if(e&&Array.isArray(e.notes))return{reviewer:e.reviewer??``,notes:e.notes}}catch{}return{reviewer:``,notes:[]}},l=c(),u=()=>{try{localStorage.setItem(n,JSON.stringify(l))}catch{}};window.addEventListener(`storage`,e=>{e.key===n&&(l=c(),W())});var d=()=>{try{return JSON.parse(localStorage.getItem(a)??`{}`)||{}}catch{return{}}},f=(e,t)=>{let n=d();t.trim()?n[e]=t:delete n[e];try{localStorage.setItem(a,JSON.stringify(n))}catch{}},p=[],m=e=>e.replace(/\s+/g,` `).trim(),h=e=>e.toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``).slice(0,40);function g(){let e=[],t=new Map,n=(n,r,i)=>{let a=(t.get(r)??0)+1;t.set(r,a),e.push({key:a>1?`${r}-${a}`:r,label:m(i).slice(0,60)||r,el:n})},r=document.querySelector(`body > header, body header`);r&&n(r,`header`,`Header & navigation`);let i=0;document.querySelectorAll(`main section`).forEach(e=>{i++;let t=e.getAttribute(`aria-labelledby`),r=(t?document.getElementById(t):null)?.textContent||e.getAttribute(`aria-label`)||e.querySelector(`h1,h2,h3`)?.textContent||``,a=t&&h(t)||r&&h(r)||`section-${i}`;n(e,a,r||`Section ${i}`)});let a=document.querySelector(`body > footer, body footer`);a&&n(a,`footer`,`Footer`),p=e}var _=document.createElement(`div`);_.id=`rn-host`,_.style.cssText=`position:absolute;top:0;left:0;width:0;height:0;z-index:2147483000;`;var v=_.attachShadow({mode:`open`}),y=document.createElement(`style`);y.textContent=`
.rn-outline{outline:3px solid #f59e0b!important;outline-offset:-3px!important}
.rn-flash{animation:rn-flash 2.4s ease-out}
@keyframes rn-flash{0%,60%{outline:4px solid #f59e0b;outline-offset:-4px;background-color:rgba(245,158,11,.12)}100%{outline:4px solid transparent}}
`,v.innerHTML=`
<style>
:host{all:initial}
*{box-sizing:border-box;font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
button{font:inherit;cursor:pointer}
.fab{position:fixed;left:14px;bottom:14px;display:flex;gap:8px;align-items:center;z-index:5}
.btn{border:0;border-radius:999px;padding:10px 16px;font-weight:600;font-size:14px;background:#0b1f3a;color:#fff;box-shadow:0 4px 14px rgba(0,0,0,.3)}
.btn.on{background:#f59e0b;color:#1a1200}
.btn.sec{background:#fff;color:#0b1f3a;border:1px solid #cbd5e1;box-shadow:none}
.btn.sm{padding:6px 12px;font-size:13px;box-shadow:none}
.btn.danger{background:#fff;color:#b91c1c;border:1px solid #fecaca;box-shadow:none}
.badge{display:inline-block;min-width:20px;padding:0 6px;margin-left:6px;border-radius:999px;background:#fff;color:#0b1f3a;font-size:12px;line-height:20px;text-align:center}
.pin{position:absolute;border:0;border-radius:999px;padding:5px 11px;font-size:12px;font-weight:700;background:rgba(11,31,58,.92);color:#fff;box-shadow:0 2px 8px rgba(0,0,0,.35);white-space:nowrap}
.pin.has{background:#f59e0b;color:#1a1200}
.pin:hover,.pin:focus-visible{outline:2px solid #fff;outline-offset:1px}
.scrim{position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:6}
.panel{position:fixed;top:0;right:0;bottom:0;width:min(440px,100vw);background:#fff;color:#0f172a;z-index:7;display:flex;flex-direction:column;box-shadow:-8px 0 30px rgba(0,0,0,.3)}
.panel header{padding:14px 16px;border-bottom:1px solid #e2e8f0;display:flex;align-items:center;justify-content:space-between;gap:8px}
.panel h2{margin:0;font-size:17px}
.body{flex:1;overflow:auto;padding:12px 16px}
.foot{padding:12px 16px;border-top:1px solid #e2e8f0;display:flex;flex-wrap:wrap;gap:8px}
.row{display:flex;gap:8px;align-items:center;margin-bottom:10px;font-size:13px}
.row input{flex:1;padding:8px 10px;border:1px solid #cbd5e1;border-radius:8px;font-size:14px}
.pg{margin:16px 0 6px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:#475569}
.note{border:1px solid #e2e8f0;border-left:4px solid #f59e0b;border-radius:8px;padding:10px 12px;margin-bottom:8px;font-size:14px}
.note.done{border-left-color:#16a34a;opacity:.65}
.note .meta{font-size:12px;color:#64748b;margin-bottom:4px}
.note .txt{white-space:pre-wrap;word-break:break-word}
.note .acts{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
.empty{color:#64748b;font-size:14px;padding:20px 0;text-align:center}
.modal{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(480px,calc(100vw - 24px));max-height:calc(100vh - 24px);overflow:auto;background:#fff;color:#0f172a;border-radius:14px;padding:16px;z-index:8;box-shadow:0 20px 50px rgba(0,0,0,.4)}
.modal h3{margin:0 0 2px;font-size:16px}
.modal .sub{font-size:12px;color:#64748b;margin-bottom:10px}
textarea{width:100%;min-height:96px;padding:10px;border:1px solid #cbd5e1;border-radius:8px;font-size:15px;resize:vertical}
.mact{display:flex;gap:8px;justify-content:flex-end;margin-top:10px}
.toast{position:fixed;left:50%;bottom:70px;transform:translateX(-50%);background:#0f172a;color:#fff;padding:8px 14px;border-radius:8px;font-size:13px;z-index:9}
@media (max-width:640px){.modal{top:auto;bottom:0;left:0;transform:none;width:100%;border-radius:14px 14px 0 0}}
@media print{*{display:none!important}}
</style>
<div id="pins"></div>
<div class="fab">
  <button class="btn" id="mode" aria-pressed="false">Add notes</button>
  <button class="btn sec" id="open">Notes<span class="badge" id="count">0</span></button>
</div>
<div id="layer"></div>
`;var b=e=>v.getElementById(e),x=b(`pins`),S=b(`layer`),C=b(`mode`),w=sessionStorage.getItem(r)===`1`,T=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),E=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7),D=e=>{let t=document.createElement(`div`);t.className=`toast`,t.textContent=e,v.appendChild(t),setTimeout(()=>t.remove(),2200)};function O(){if(x.innerHTML=``,!w)return;let e=s(),t=window.scrollY,n=window.scrollX,r=document.documentElement.clientWidth;p.forEach((i,a)=>{let o=i.el.getBoundingClientRect();if(o.height<8)return;let s=l.notes.filter(t=>t.page===e&&t.section===i.key).length,c=!!d()[`${e}|${i.key}`],u=document.createElement(`button`);u.className=`pin`+(s||c?` has`:``),u.textContent=c?`Draft: continue`:s?`${s} note${s>1?`s`:``}`:`+ Note`,u.setAttribute(`aria-label`,`Add or view notes for ${i.label}`),u.dataset.i=String(a);let f=Math.max(o.top+t+10,8),p=Math.min(o.right+n,r)-12;u.style.top=`${f}px`,u.style.left=`${i.key===`header`&&r>900?305:Math.max(p-(c?120:84),8)}px`,i.key===`header`&&(u.style.top=`14px`),u.addEventListener(`mouseenter`,()=>i.el.classList.add(`rn-outline`)),u.addEventListener(`mouseleave`,()=>i.el.classList.remove(`rn-outline`)),u.addEventListener(`focus`,()=>i.el.classList.add(`rn-outline`)),u.addEventListener(`blur`,()=>i.el.classList.remove(`rn-outline`)),u.addEventListener(`click`,()=>M(i.key,i.label)),x.appendChild(u)})}var k=0,A=()=>{cancelAnimationFrame(k),k=requestAnimationFrame(O)};function j(){S.innerHTML=``,A(),p.forEach(e=>e.el.classList.remove(`rn-outline`))}v.addEventListener(`keydown`,e=>{e.key===`Escape`&&j()});function M(e,t){j();let n=s(),r=l.notes.filter(t=>t.page===n&&t.section===e);S.innerHTML=`
    <div class="scrim" id="scrim"></div>
    <div class="modal" role="dialog" aria-modal="true" aria-label="Notes for ${T(t)}">
      <h3>${T(t)}</h3>
      <div class="sub">${T(document.title)} · ${T(n)}</div>
      ${r.map(e=>N(e,!1)).join(``)}
      <textarea id="txt" placeholder="What should change here? (e.g. replace photo, change wording, move this up)"></textarea>
      <div class="mact"><button class="btn sec sm" id="cancel">Close</button><button class="btn sm" id="saveNote">Save note</button></div>
    </div>`;let i=v.getElementById(`txt`),a=`${n}|${e}`;i.value=d()[a]??``,i.addEventListener(`input`,()=>f(a,i.value)),i.focus(),v.getElementById(`scrim`).addEventListener(`click`,()=>{if(i.value.trim())return D(`Draft kept. Press Save note, or Close to keep it for later`);j()}),v.getElementById(`cancel`).addEventListener(`click`,j),v.getElementById(`saveNote`).addEventListener(`click`,()=>{let r=i.value.trim();if(!r)return i.focus();l.notes.push({id:E(),page:n,pageTitle:document.title.replace(/\s*\|.*$/,``),section:e,sectionLabel:t,text:r,done:!1,by:l.reviewer,ts:Date.now()}),u(),f(a,``),j(),W(),D(`Note saved`)}),P(()=>M(e,t))}var N=(e,t)=>`
  <div class="note ${e.done?`done`:``}" data-id="${e.id}">
    <div class="meta">${t?`<b>${T(e.sectionLabel)}</b> · `:``}${T(e.by||`Reviewer`)} · ${new Date(e.ts).toLocaleString(`en-IN`,{dateStyle:`medium`,timeStyle:`short`})}${e.done?` · done`:``}</div>
    <div class="txt">${T(e.text)}</div>
    <div class="acts">
      ${t?`<button class="btn sec sm" data-act="go">Go to section</button>`:``}
      <button class="btn sec sm" data-act="done">${e.done?`Reopen`:`Mark done`}</button>
      <button class="btn danger sm" data-act="del">Delete</button>
    </div>
  </div>`;function P(e){v.querySelectorAll(`.note`).forEach(t=>{let n=l.notes.find(e=>e.id===t.dataset.id);n&&t.querySelectorAll(`[data-act]`).forEach(t=>t.addEventListener(`click`,()=>{let r=t.dataset.act;if(r===`done`)n.done=!n.done;else if(r===`del`){if(!confirm(`Delete this note?`))return;l.notes=l.notes.filter(e=>e.id!==n.id)}else if(r===`go`)return F(n);u(),W(),e()}))})}function F(t){if(j(),t.page===s())return I(t.section);let n=e+(t.page===`/`?`/`:t.page)+`#rn=`+encodeURIComponent(t.section);location.href=n}function I(e){let t=p.find(t=>t.key===e),n=e===i?null:t?.el;if(!n)return window.scrollTo({top:0,behavior:`smooth`});let r=n.getBoundingClientRect().top+window.scrollY-90;window.scrollTo({top:Math.max(r,0),behavior:`smooth`}),n.classList.remove(`rn-flash`),n.offsetWidth,n.classList.add(`rn-flash`),setTimeout(()=>n.classList.remove(`rn-flash`),2500)}var L=(e,t)=>e.page.localeCompare(t.page)||e.ts-t.ts;function R(){let e=new Map;[...l.notes].sort(L).forEach(t=>e.set(t.page,[...e.get(t.page)??[],t]));let t=[`# Website review notes (${o})`,``];return t.push(`Reviewer: ${l.reviewer||`-`} | Exported: ${new Date().toLocaleString(`en-IN`)} | ${l.notes.length} notes (${l.notes.filter(e=>!e.done).length} open)`,``),e.forEach((e,n)=>{t.push(`## ${e[0].pageTitle} (${n})`,``),e.forEach(e=>{let n=e.by?` _(${e.by})_`:``;t.push(`- [${e.done?`x`:` `}] **${e.sectionLabel}** [${e.section}]${n}: ${e.text.replace(/\n+/g,` / `)}`)}),t.push(``)}),t.join(`
`)}var z=e=>`"${e.replace(/"/g,`""`)}"`;function B(){let e=[[`Page`,`Page path`,`Section`,`Note`,`Status`,`Reviewer`,`Date`]];return[...l.notes].sort(L).forEach(t=>e.push([t.pageTitle,t.page,t.sectionLabel,t.text,t.done?`Done`:`Open`,t.by,new Date(t.ts).toLocaleString(`en-IN`)])),`﻿`+e.map(e=>e.map(z).join(`,`)).join(`\r
`)}function V(){if(!l.notes.length)return D(`No notes to export yet`);let e=new Map;[...l.notes].sort(L).forEach(t=>e.set(t.page,[...e.get(t.page)??[],t]));let t=l.notes.filter(e=>!e.done).length,n=``;e.forEach((e,t)=>{n+=`<h2>${T(e[0].pageTitle)} <small>${T(t)}</small></h2><table><tr><th style="width:24%">Section</th><th>Note</th><th style="width:11%">Status</th></tr>`,e.forEach(e=>n+=`<tr><td><b>${T(e.sectionLabel)}</b></td><td>${T(e.text).replace(/\n/g,`<br>`)}</td><td>${e.done?`Done`:`Open`}</td></tr>`),n+=`</table>`});let r=`<!doctype html><html><head><meta charset="utf-8"><title>Website review notes</title><style>
    body{font:13px/1.45 Arial,Helvetica,sans-serif;color:#0f172a;margin:28px}
    h1{font-size:22px;margin:0 0 4px}.sub{color:#475569;margin-bottom:18px}
    h2{font-size:15px;margin:20px 0 6px;padding-bottom:4px;border-bottom:2px solid #f59e0b}h2 small{color:#64748b;font-weight:400}
    table{width:100%;border-collapse:collapse;page-break-inside:auto}tr{page-break-inside:avoid}
    th,td{border:1px solid #cbd5e1;padding:6px 8px;text-align:left;vertical-align:top}th{background:#f1f5f9}
    </style></head><body><h1>Website review notes</h1>
    <div class="sub">${T(o)} · Reviewer: ${T(l.reviewer||`-`)} · ${new Date().toLocaleDateString(`en-IN`,{dateStyle:`long`})} · ${l.notes.length} notes (${t} open)</div>${n}</body></html>`,i=document.createElement(`iframe`);i.style.cssText=`position:fixed;width:0;height:0;border:0;right:0;bottom:0`,document.body.appendChild(i);let a=i.contentDocument;a.open(),a.write(r),a.close(),D(`In the print window, choose "Save as PDF"`),setTimeout(()=>{i.contentWindow.focus(),i.contentWindow.print(),setTimeout(()=>i.remove(),6e4)},400)}function H(e,t,n){let r=document.createElement(`a`);r.href=URL.createObjectURL(new Blob([t],{type:n})),r.download=e,r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),2e3)}function U(){j();let e=[...l.notes].sort(L),t=``,n=``;e.forEach(e=>{e.page!==n&&(n=e.page,t+=`<div class="pg">${T(e.pageTitle)} <span style="text-transform:none;font-weight:400">(${T(e.page)})</span></div>`),t+=N(e,!0)});let r=Object.entries(d()),a=r.length?`<div class="pg">Unsaved drafts</div>`+r.map(([e,t])=>{let[n,r]=e.split(`|`),a=n===s()?p.find(e=>e.key===r)?.label??r:r;return`<div class="note" data-dk="${T(e)}"><div class="meta"><b>${T(a===i?`Whole page`:a)}</b> · ${T(n)} · not saved yet</div><div class="txt">${T(t)}</div><div class="acts"><button class="btn sm" data-d="save">Save as note</button><button class="btn danger sm" data-d="drop">Discard</button></div></div>`}).join(``):``;S.innerHTML=`
    <div class="scrim" id="scrim"></div>
    <aside class="panel" role="dialog" aria-modal="true" aria-label="All review notes">
      <header><h2>Review notes (${l.notes.length})</h2><button class="btn sec sm" id="cancel">Close</button></header>
      <div class="body">
        <div class="row"><label for="who">Reviewer</label><input id="who" placeholder="Your name" value="${T(l.reviewer)}"></div>
        <div class="row"><button class="btn sec sm" id="pageNote">+ Note for this whole page</button></div>
        ${a}
        ${t||`<div class="empty">No notes yet. Tap <b>Add notes</b>, then <b>+ Note</b> on any section.</div>`}
      </div>
      <div class="foot">
        <button class="btn sm" id="pdf">Download PDF</button>
        <button class="btn sm" id="csv">Download Excel (CSV)</button>
        <button class="btn sec sm" id="copy">Copy as text</button>
        <button class="btn sec sm" id="dlmd">Download .md</button>
        <button class="btn sec sm" id="dljson">Download JSON (backup)</button>
        <button class="btn sec sm" id="imp">Import JSON</button>
        <button class="btn danger sm" id="clear">Clear all</button>
        <input type="file" id="file" accept="application/json" hidden>
      </div>
    </aside>`;let o=new Date().toISOString().slice(0,10);v.getElementById(`scrim`).addEventListener(`click`,j),v.getElementById(`cancel`).addEventListener(`click`,j),v.getElementById(`who`).addEventListener(`input`,e=>{l.reviewer=e.target.value,u()}),v.getElementById(`pageNote`).addEventListener(`click`,()=>M(i,`Whole page`)),v.getElementById(`copy`).addEventListener(`click`,async()=>{try{await navigator.clipboard.writeText(R()),D(`Copied: paste it into chat or email`)}catch{H(`review-notes-${o}.md`,R(),`text/markdown`)}}),v.getElementById(`pdf`).addEventListener(`click`,V),v.getElementById(`csv`).addEventListener(`click`,()=>H(`review-notes-${o}.csv`,B(),`text/csv;charset=utf-8`)),v.getElementById(`dlmd`).addEventListener(`click`,()=>H(`review-notes-${o}.md`,R(),`text/markdown`)),v.getElementById(`dljson`).addEventListener(`click`,()=>H(`review-notes-${o}.json`,JSON.stringify(l,null,2),`application/json`));let c=v.getElementById(`file`);v.getElementById(`imp`).addEventListener(`click`,()=>c.click()),c.addEventListener(`change`,async()=>{try{let e=JSON.parse(await c.files[0].text()),t=new Set(l.notes.map(e=>e.id)),n=e.notes.filter(e=>e&&e.id&&!t.has(e.id));l.notes.push(...n),u(),W(),U(),D(`Imported ${n.length} notes`)}catch{D(`That file could not be read`)}}),v.getElementById(`clear`).addEventListener(`click`,()=>{l.notes.length&&confirm(`Delete ALL notes on this device? Export first if you need them.`)&&(l.notes=[],u(),W(),U())}),v.querySelectorAll(`[data-dk]`).forEach(e=>{let t=e.dataset.dk;e.querySelector(`[data-d=drop]`).addEventListener(`click`,()=>{f(t,``),U(),A()}),e.querySelector(`[data-d=save]`).addEventListener(`click`,()=>{let[e,n]=t.split(`|`),r=d()[t],a=e===s()?p.find(e=>e.key===n)?.label??n:n;l.notes.push({id:E(),page:e,pageTitle:e===s()?document.title.replace(/\s*\|.*$/,``):e,section:n,sectionLabel:n===i?`Whole page`:a,text:r,done:!1,by:l.reviewer,ts:Date.now()}),u(),f(t,``),W(),U(),D(`Saved as note`)})}),P(U)}function W(){b(`count`).textContent=String(l.notes.length),C.classList.toggle(`on`,w),C.setAttribute(`aria-pressed`,String(w)),C.textContent=w?`Notes mode: ON`:`Add notes`,O()}C.addEventListener(`click`,()=>{w=!w,sessionStorage.setItem(r,w?`1`:`0`),W(),w&&D(`Tap "+ Note" on any section`)}),b(`open`).addEventListener(`click`,U);function G(){g(),document.head.appendChild(y),document.documentElement.appendChild(_),W(),window.addEventListener(`resize`,A),window.addEventListener(`load`,A),new ResizeObserver(A).observe(document.body),setTimeout(A,600),setTimeout(A,1800);let e=location.hash.match(/rn=([^&]+)/);e&&setTimeout(()=>I(decodeURIComponent(e[1])),400)}G();