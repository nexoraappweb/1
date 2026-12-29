(()=>{const C=window.ONDA_CONFIG,ic={Spotify:'spotify/1ed760',Deezer:'deezer/a238ff','Apple Music':'applemusic/fa243c','YouTube Music':'youtubemusic/ff0033',SoundCloud:'soundcloud/ff5500',Tidal:'tidal/ffffff',Discord:'discord/5865f2'},
T=['Soirée d’été','Matins calmes','Grand large','Nuit claire','Premier rayon','Voie rapide','Marée haute','Sommets'],
B=window.BRAND={logo:'',icons:{},covers:T.map((_,i)=>`covers/${i}.svg`),custom:{}};
for(const n in ic)B.icons[n]='https://cdn.simpleicons.org/'+ic[n];B.def={...B.icons};
const set=(e,v)=>e.style.setProperty('background',v,'important'),paint=()=>{
if(B.logo)document.querySelectorAll('a,b,h1').forEach(e=>{if(!/^the stream( studio)?$/i.test(e.textContent.trim()))return;const i=new Image;i.src=B.logo;i.alt='THE STREAM';i.style.cssText='height:30px;max-width:170px;object-fit:contain;vertical-align:middle';e.replaceChildren(i)});
document.querySelectorAll('.folder .stack .cv').forEach(e=>{const i=+e.dataset.c,u=B.covers[i%8];if(e.dataset.art==u)return;e.dataset.art=u;set(e,`url("${u}") center/cover`);const b=e.querySelector('b');if(b)b.textContent=T[i%8]});
document.querySelectorAll('.folders a').forEach((e,i)=>{if(!e.dataset.art){e.dataset.art=1;set(e,`linear-gradient(#0002 30%,#000d),url("${B.covers[i%8]}") center/cover`)}});
for(const n in B.custom)document.querySelectorAll(`.plat span[title="${n}"]`).forEach(e=>e.style.setProperty('background-image',`url("${B.custom[n]}")`,'important'))};
B.ready=(async()=>{try{const r=await fetch(C.url+'/rest/v1/branding?select=data',{headers:{apikey:C.key}});if(!r.ok)return;const d=(await r.json())[0]?.data||{};B.logo=d.logo||'';for(const n in d.icons)if(d.icons[n])B.icons[n]=B.custom[n]=d.icons[n];(d.covers||[]).forEach((u,i)=>u&&(B.covers[i]=u))}catch{}})();
document.head.insertAdjacentHTML('beforeend','<style>img.lg[src*="simpleicons"]{object-fit:contain;box-sizing:border-box;padding:7px;background:#0f0d13}</style>');
let q;const later=()=>q||=requestAnimationFrame(()=>{q=0;paint()});
B.ready.then(()=>{later();new MutationObserver(later).observe(document.documentElement,{childList:true,subtree:true})})})();
