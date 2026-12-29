(()=>{const q=(s,e=document)=>e.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
q('main').insertAdjacentHTML('afterbegin','<section id="top"><div><h1>Toute ta musique, au même endroit</h1><p>Paroles qui suivent le titre, playlists, égaliseur et bilan d’écoute, sur téléphone comme sur ordinateur.</p><div class="cta"><button class="go1">Écouter la démo</button><button class="lg">Se connecter</button></div></div><div class="float"></div></section>');
const top=q('#top'),L=q('#lecteur');L.replaceChildren(q('.duo',L));L.removeAttribute('data-s');L.className='';q('.float',top).append(L);let st;addEventListener('scroll',()=>{window.SCR=1;clearTimeout(st);st=setTimeout(()=>window.SCR=0,140)},{passive:true});
q('.go1',top).onclick=()=>q('#demo').click();q('.lg',top).onclick=()=>location.href='app.html#profil';

/* titres mot par mot */
const io=new IntersectionObserver(l=>l.forEach(x=>{if(!x.isIntersecting)return;io.unobserve(x.target);x.target.querySelectorAll('.w').forEach((w,i)=>w.animate([{filter:'opacity(0)',transform:'translateY(.6em)'},{filter:'opacity(1)',transform:'none'}],{duration:700,delay:i*90,fill:'backwards',easing:'cubic-bezier(.2,.8,.2,1)'}))}),{threshold:.5});
document.querySelectorAll('#top h1,h2[data-words]').forEach(h=>{if(!q('.w',h))h.innerHTML=h.textContent.split(' ').map(w=>`<span class="w">${w}</span>`).join(' ');calm||io.observe(h)});
/* comparateur : offres existantes, aucun prix codé ici */
const px=q('#prix'),r=q('input',px),box=document.createElement('div');q('dl',px).after(box);let s=0;
const eur=v=>v.toLocaleString('fr-FR',{style:'currency',currency:'EUR',minimumFractionDigits:v%1?2:0,maximumFractionDigits:2}),
up=()=>{const P=[...document.querySelectorAll('.plan:not([hidden])')].map(p=>({n:q('h3',p).textContent,m:+q('[data-m]',p).dataset.m})).sort((a,b)=>a.m-b.m),p=P[s]||P[0];if(!p)return;
const d=r.value-p.m,eco=n=>d<0?eur(-d*n)+' de plus':eur(d*n),row=(a,b)=>`<div><span>${a}</span><b>${b}</b></div>`;
box.innerHTML=`<div class="of" role="group" aria-label="Offre The Stream">${P.map((o,i)=>`<button data-n="${i}" aria-pressed="${o==p}">${o.n}</button>`).join('')}</div><div class="eco">${row('Cette offre, par mois',eur(p.m))+row('Économie sur 1 an',eco(12))+row('Économie sur 5 ans',eco(60))}</div>`};
box.onclick=e=>{const b=e.target.closest('[data-n]');if(b){s=+b.dataset.n;up()}};r.addEventListener('input',up);new IntersectionObserver(up).observe(px);up();
const c=document.createElement('a'),on=document.documentElement.classList.contains('calm');c.textContent=on?'Réactiver les animations':'Réduire les animations';
c.href='#';c.onclick=e=>{e.preventDefault();on?localStorage.removeItem('calm'):localStorage.setItem('calm','1');location.reload()};q('footer>div:last-child').append(c)})();
document.addEventListener('click',e=>{const u={'Le guide des paroles':'paroles.html','Le guide des Jams':'jam.html','Playlist privée ?':'importer-playlists.html#prive'}[e.target.closest('button,a')?.textContent.trim()];if(u){e.preventDefault();e.stopImmediatePropagation();location.href=u}},true);
