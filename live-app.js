(()=>{const add=(box,tel)=>{if(!box)return;box.classList.add('real');
box.insertAdjacentHTML('beforeend','<div class="dv"><div class="fr"><iframe src="app.html?demo" loading="lazy" title="Appli The Stream"></iframe><button class="tap">Toucher pour essayer l’appli</button></div><p><button class="lock" hidden>Revenir à la page</button><a href="app.html?demo">Plein écran</a></p></div>');
const dv=box.querySelector('.dv'),fr=dv.querySelector('.fr'),f=fr.firstChild,tap=dv.querySelector('.tap'),lock=dv.querySelector('.lock'),
set=on=>{tap.hidden=on;lock.hidden=!on},size=()=>{const pc=!tel&&box.dataset.dev!='tel';dv.classList.toggle('pc',pc);const W=pc?1280:390;f.style.width=W+'px';f.style.height=(pc?800:844)+'px';f.style.transform=`scale(${fr.clientWidth/W})`};
tap.onclick=()=>set(true);lock.onclick=()=>set(false);
new ResizeObserver(size).observe(fr);new MutationObserver(size).observe(box,{attributeFilter:['data-dev']});
new IntersectionObserver(([e])=>e.isIntersecting||set(false)).observe(dv);size()};
add(document.querySelector('#lecteur .duo'),true)})();
(()=>{const st=document.querySelector('.hero .stage');if(!st)return;st.classList.add('real');
const fr=(c,W,H)=>`<div class="${c} fr" data-w="${W}" data-h="${H}"><iframe src="app.html?demo" loading="lazy" title="Appli The Stream (démo)"></iframe><button class="tap" aria-label="Essayer l’appli"></button></div>`;
st.insertAdjacentHTML('beforeend',`<div class="dv duo2"><div class="mac">${fr('ecran',1280,800)}<div class="base"><i class="kb"></i><i class="tp"></i></div></div>${fr('tel',390,844)}<button class="cov" aria-label="Glisser la pochette vers l’autre appareil">⇄</button><p><a href="app.html?demo">Plein écran</a></p></div>`);
const d=st.querySelector('.duo2'),mac=d.querySelector('.mac'),tel=d.querySelector('.tel'),cov=d.querySelector('.cov'),frs=[...d.querySelectorAll('.fr')],
dev=()=>st.dataset.dev=='tel'?'tel':'pc',go=v=>document.querySelector(`.seg [data-dev="${v}"]`).click(),
art=()=>{const c=window.TRACKS?.[0]?.image||(typeof COVERS!='undefined'&&COVERS[0]?.image);if(c)cov.style.backgroundImage=`url("${c}")`},
spot=v=>{const b=d.getBoundingClientRect(),r=(v=='tel'?tel:mac).getBoundingClientRect();return{x:r.left-b.left+r.width*(v=='tel'?.5:.12),y:r.top-b.top+r.height*(v=="tel"?0:.75)}},
put=()=>{const p=spot(dev());cov.style.left=p.x+'px';cov.style.top=p.y+'px'},
size=()=>{frs.forEach(f=>{const i=f.firstChild;i.style.width=f.dataset.w+'px';i.style.height=f.dataset.h+'px';i.style.transform=`scale(${f.clientWidth/f.dataset.w})`});put()};
let last=dev();
new MutationObserver(()=>{const v=dev();if(v==last)return;const a=spot(last);last=v;art();frs.forEach(f=>f.lastChild.hidden=false);
setTimeout(()=>{size();const z=spot(v);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)cov.animate([{left:a.x+'px',top:a.y+'px'},{left:(a.x+z.x)/2+'px',top:Math.min(a.y,z.y)-70+'px',scale:1.7,rotate:'14deg',offset:.5},{left:z.x+'px',top:z.y+'px'}],{duration:1100,easing:'ease-in-out'})},720)}).observe(st,{attributeFilter:['data-dev']});
frs.forEach(f=>f.lastChild.onclick=()=>{const v=f.classList.contains('tel')?'tel':'pc';if(v!=dev())go(v);else f.lastChild.hidden=true});
let s0;cov.onpointerdown=e=>{e.stopPropagation();cov.setPointerCapture(e.pointerId);s0=[e.clientX,e.clientY]};
cov.onpointermove=e=>{if(s0)cov.style.translate=`${e.clientX-s0[0]}px ${e.clientY-s0[1]}px`};
cov.onpointerup=cov.onpointercancel=e=>{e.stopPropagation();s0=null;cov.style.translate='';go(dev()=='tel'?'pc':'tel')};
cov.onclick=e=>{if(!e.detail)go(dev()=='tel'?'pc':'tel')};
new ResizeObserver(size).observe(d);frs.forEach(f=>new ResizeObserver(size).observe(f));
new IntersectionObserver(([e])=>e.isIntersecting||frs.forEach(f=>f.lastChild.hidden=false)).observe(d);art();size()})();

(()=>{let t;
const check=()=>document.querySelectorAll('.fl,.mp').forEach(f=>{f.classList.remove('gene');const r=f.getBoundingClientRect();if(!r.height)return;f.style.visibility='hidden';
const hit=[.06,.25,.5,.75,.94].some(x=>[.15,.5,.85].some(y=>!document.elementFromPoint(r.left+r.width*x,r.top+r.height*y)?.matches('section,main,body,html')));
f.style.visibility='';f.classList.toggle('gene',hit)});
const later=()=>{clearTimeout(t);t=setTimeout(check,120)};addEventListener('scroll',later,{passive:true});addEventListener('resize',later);setInterval(check,900)})();
