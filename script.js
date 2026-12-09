
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const imageMetadata=JSON.parse($('#image-metadata').textContent);
function imageSource(key){return imageMetadata[key].path}
$$('[data-image]').forEach(img=>{img.src=imageSource(img.dataset.image)});
function resume(){return 'Anmol_Negi_Resume.pdf'}
$$('[data-resume]').forEach(b=>b.onclick=()=>window.open(resume(),'_blank','noopener'));
$$('[data-download]').forEach(b=>b.onclick=()=>{let a=document.createElement('a');a.href=resume();a.download='Anmol_Negi_Resume.pdf';document.body.append(a);a.click();a.remove()});
const theme=$('#theme');let saved;try{saved=localStorage.getItem('anmol-'+document.body.dataset.variant)}catch(e){};if(saved==='light')document.body.classList.add('light');function themeLabel(){theme.textContent=document.body.classList.contains('light')?'☾':'☼';theme.setAttribute('aria-pressed',String(document.body.classList.contains('light')))}themeLabel();theme.onclick=()=>{document.body.classList.toggle('light');themeLabel();try{localStorage.setItem('anmol-'+document.body.dataset.variant,document.body.classList.contains('light')?'light':'dark')}catch(e){}};
const menu=$('#menu'),nav=$('#navigation');menu.onclick=()=>{let open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))};$$('nav a').forEach(a=>a.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')});
let scheduled=false;function updateScroll(){const height=document.documentElement.scrollHeight-innerHeight;$('.progress').style.width=(height>0?scrollY/height*100:0)+'%';let current='';$$('main section[id]').forEach(s=>{if(s.getBoundingClientRect().top<=160)current=s.id});$$('nav a').forEach(a=>{a.classList.toggle('active',a.hash==='#'+current);if(a.hash==='#'+current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});scheduled=false}addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(updateScroll)}},{passive:true});updateScroll();
let skillFilter='all';const skillSearch=$('#skill-search');function filterSkills(){let q=skillSearch.value.trim().toLowerCase(),count=0;$$('.skill').forEach(c=>{c.hidden=!(skillFilter==='all'||c.dataset.kind===skillFilter)||!c.textContent.toLowerCase().includes(q);if(!c.hidden)count++});$('#skill-empty').hidden=count!==0}skillSearch.addEventListener('input',filterSkills);
$$('[data-filter-group]').forEach(group=>group.addEventListener('click',e=>{let b=e.target.closest('button[data-filter]');if(!b)return;$$('button',group).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));let f=b.dataset.filter;if(group.dataset.filterGroup==='skills'){skillFilter=f;filterSkills()}else{let n=0;$$('.project').forEach(c=>{c.hidden=f!=='all'&&c.dataset.kind!==f;if(!c.hidden)n++});$('#project-count').textContent=n+' project'+(n===1?'':'s')}}));
$$('[data-focus]').forEach(b=>b.onclick=()=>{$$('[data-focus]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('#focus-text').textContent=b.dataset.focus==='finance'?'Financial statements, ratio analysis and valuation thinking.':'Power BI dashboards, Excel and business insights from structured data.'});
const af=$('#activity-filter');if(af)af.onchange=()=>$$('[data-event]').forEach(e=>e.hidden=af.value!=='all'&&e.dataset.event!==af.value);
const modal=$('#detail-dialog'),modalTitle=$('#dialog-title'),modalContent=$('#dialog-content');let priorFocus;function showModal(title,content){priorFocus=document.activeElement;modalTitle.textContent=title;modalContent.innerHTML=content;modal.showModal();$('#close-dialog').focus()}$('#close-dialog').onclick=()=>modal.close();modal.addEventListener('click',e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});modal.addEventListener('close',()=>{priorFocus?.focus();modalContent.replaceChildren()});
const projects=JSON.parse($('#project-data').textContent);function safe(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))};
$$('[data-project]').forEach(b=>b.onclick=()=>{let p=projects[Number(b.dataset.project)];showModal(p.name,`<span class="eyebrow">${safe(p.org)} · ${safe(p.date)}</span><p>${safe(p.summary)}</p><div class="filters project-tabs" aria-label="Case study details"><button data-tab="method" aria-pressed="true">Method</button><button data-tab="tools" aria-pressed="false">Tools</button></div><div id="case-method"><div class="workflow">${p.steps.map((s,i)=>`<div><span>STEP ${i+1}</span>${safe(s)}</div>`).join('')}</div><ul>${p.points.map(s=>`<li>${safe(s)}</li>`).join('')}</ul></div><div id="case-tools" hidden><div class="chips">${p.tools.map(s=>`<span>${safe(s)}</span>`).join('')}</div><p>Tools and techniques used for this project, as described in the résumé.</p></div><div class="actions"><a class="button primary" target="_blank" rel="noopener noreferrer" href="${p.url}">Open GitHub repository ↗</a></div>`);$$('[data-tab]',modal).forEach(t=>t.onclick=()=>{$$('[data-tab]',modal).forEach(x=>x.setAttribute('aria-pressed',String(x===t)));$('#case-method').hidden=t.dataset.tab!=='method';$('#case-tools').hidden=t.dataset.tab!=='tools'})});
function downloadImage(key){const a=document.createElement('a');a.href=imageSource(key);a.download=imageMetadata[key].filename;document.body.append(a);a.click();a.remove()}
function openImage(key){let m=imageMetadata[key];showModal(m.title,`<img class="full-preview ${key==='myntra'?'dashboard-preview':''}" alt="${safe(m.title)} original PNG" src="${imageSource(key)}"><div class="image-meta"><span class="eyebrow">${safe(m.issuer)}</span><p>${safe(m.description)}</p></div><div class="actions"><button class="button primary" data-modal-download>Download original PNG ↓</button>${m.url?`<a class="button secondary" href="${safe(m.url)}" target="_blank" rel="noopener noreferrer">View credential ↗</a>`:''}</div>`);$('[data-modal-download]',modal).onclick=()=>downloadImage(key)}
$$('[data-image-open]').forEach(b=>b.onclick=()=>openImage(b.dataset.imageOpen));$$('[data-image-download]').forEach(b=>b.onclick=()=>downloadImage(b.dataset.imageDownload));
let toastTimer;function toast(s){const t=$('#toast');t.textContent=s;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,2600)}$('#copy-email').onclick=async()=>{const email='anmolnegi05@gmail.com';try{await navigator.clipboard.writeText(email);toast('Email copied')}catch(e){let input=document.createElement('textarea');input.value=email;document.body.append(input);input.select();let ok=document.execCommand('copy');input.remove();toast(ok?'Email copied':'Email: '+email)}};
if($('#fcf')){const fmt=n=>'₹'+n.toLocaleString('en-IN',{maximumFractionDigits:1})+' cr';function calc(){let f=Number($('#fcf').value),g=Number($('#growth').value)/100,r=Number($('#discount').value)/100,t=Number($('#terminal').value)/100;['growth','discount','terminal'].forEach(k=>$('#'+k+'-label').textContent=$('#'+k).value+'%');if(!Number.isFinite(f)||f<0||f>1000000||$('#fcf').value===''){['dcf-value','dcf-pv','dcf-tv'].forEach(k=>$('#'+k).textContent='—');$('#dcf-chart').replaceChildren();return}let flows=Array.from({length:5},(_,i)=>f*(1+g)**(i+1));let pv=flows.reduce((s,n,i)=>s+n/(1+r)**(i+1),0),tv=flows[4]*(1+t)/(r-t)/(1+r)**5;$('#dcf-value').textContent=fmt(pv+tv);$('#dcf-pv').textContent=fmt(pv);$('#dcf-tv').textContent=fmt(tv);$('#dcf-chart').innerHTML=flows.map((n,i)=>`<div class="dcf-column"><span>${n.toLocaleString('en-IN',{maximumFractionDigits:0})}</span><i style="height:${Math.max(0,n/(Math.max(...flows)||1)*100)}px"></i><span>Y${i+1}</span></div>`).join('')}['fcf','growth','discount','terminal'].forEach(k=>$('#'+k).addEventListener('input',calc));$('#reset-dcf').onclick=()=>{Object.entries({fcf:100,growth:8,discount:12,terminal:3}).forEach(([k,v])=>$('#'+k).value=v);calc()};calc()}

// Responsive navigation: close on Escape, outside tap, and desktop resize.
function closeNav(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}
menu.addEventListener('click',()=>{menu.textContent=nav.classList.contains('open')?'×':'☰'});
nav.addEventListener('click',e=>{if(e.target.closest('a'))closeNav()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeNav();menu.focus()}});
document.addEventListener('pointerdown',e=>{if(nav.classList.contains('open')&&!e.target.closest('.header'))closeNav()});
matchMedia('(min-width: 901px)').addEventListener('change',e=>{if(e.matches)closeNav()});

/* Cursor spotlight: smooth motion, no hit-testing, no touch animation. */
(() => {
  const hover = matchMedia('(any-hover: hover) and (any-pointer: fine)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const layer = document.createElement('div');
  layer.className = 'cursor-light-layer';
  layer.setAttribute('aria-hidden', 'true');
  const light = document.createElement('div');
  light.className = 'cursor-light';
  layer.append(light);
  document.body.append(layer);
  let x = NaN, y = NaN, targetX = 0, targetY = 0, frame = 0, last = 0;
  const allowed = () => hover.matches && !reduced.matches && !document.hidden;
  function paint() {
    light.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
  }
  function hide() {
    layer.classList.remove('is-visible');
    if (frame) cancelAnimationFrame(frame);
    frame = 0; last = 0; x = y = NaN;
  }
  function follow(now) {
    frame = 0;
    if (!allowed()) { hide(); return; }
    const dt = last ? Math.min(now - last, 50) : 16.67;
    last = now;
    const ease = 1 - Math.exp(-dt / 52);
    x += (targetX - x) * ease;
    y += (targetY - y) * ease;
    if (Math.hypot(targetX - x, targetY - y) < .35) {
      x = targetX; y = targetY; last = 0; paint(); return;
    }
    paint();
    frame = requestAnimationFrame(follow);
  }
  window.addEventListener('pointermove', event => {
    if (!allowed() || !['mouse', 'pen'].includes(event.pointerType)) { hide(); return; }
    targetX = event.clientX; targetY = event.clientY;
    if (!Number.isFinite(x)) { x = targetX; y = targetY; paint(); }
    layer.classList.add('is-visible');
    if (!frame && (x !== targetX || y !== targetY)) frame = requestAnimationFrame(follow);
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', hide);
  window.addEventListener('blur', hide);
  window.addEventListener('pointerdown', event => { if (event.pointerType === 'touch') hide(); }, { passive: true });
  document.addEventListener('visibilitychange', hide);
  hover.addEventListener('change', hide);
  reduced.addEventListener('change', hide);
})();
