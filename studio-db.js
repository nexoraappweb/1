const C=window.ONDA_CONFIG,PUB=C.url+'/storage/v1/object/public/media/',Q=a=>a||null,POST={method:'POST'};
let tok,exp=0,rt=localStorage.getItem('ts_rt'),pending,busy,logged,X;
async function raw(p,{json,headers,...o}={}){const r=await fetch(C.url+p,{...o,headers:{apikey:C.key,...(tok&&{Authorization:'Bearer '+tok}),...(json&&{'Content-Type':'application/json'}),...headers},body:json?JSON.stringify(json):o.body}),t=await r.text();let j;try{j=JSON.parse(t)}catch{}if(!r.ok)throw Object.assign(Error(j?.message||j?.msg||j?.error_description||t||r.status),{status:r.status});return j}
async function auth(g,json){tok=null;const r=await raw('/auth/v1/token?grant_type='+g,{method:'POST',json});tok=r.access_token;exp=Date.now()+(r.expires_in-60)*1000;localStorage.setItem('ts_rt',rt=r.refresh_token);sessionStorage.setItem('ts_at',tok)}
async function api(p,o){if(Date.now()>exp){try{await(pending||=auth('refresh_token',{refresh_token:rt}).finally(()=>pending=null))}catch(e){if(e.status)login('Session expirée, reconnectez-vous.');throw e}}return raw(p,o)}
async function write(p,method,json){const r=await api('/rest/v1/'+p,{method,json,headers:{Prefer:'return=representation'}});if(!r?.length)throw Error('Enregistrement refusé');return r[0]}
const T={titres:'tracks',artistes:'artists',albums:'albums',playlists:'playlists'},pub=b=>ST[b?0:1],
MAP={titres:r=>({nom:r.title,artiste:r.artist_id||'',invites:r.featured||[],album:r.album_id||'',cover:r.cover,audio:r.audio_path||r.url||'',genre:r.genre||'',duree:r.duration?`${r.duration/60|0}:${String(r.duration%60).padStart(2,'0')}`:'',date:r.release_date||'',piste:r.track_no,statut:pub(r.status=='published'),desc:r.description,paroles:r.lyrics}),
artistes:r=>({nom:r.name,cover:r.photo,genre:r.genre||'',bio:r.bio,related:r.related||[],statut:ST[0]}),
albums:r=>({desc:r.description,nom:r.title,artiste:r.artist_id,cover:r.cover,date:r.release_date||'',statut:pub(r.published)}),
playlists:r=>({cover:r.cover,desc:r.description,nom:r.title,pistes:r.track_ids||[],statut:pub(r.published)})};
async function load(){const keys=Object.keys(T),res=await Promise.all(keys.map(k=>api(`/rest/v1/${T[k]}?select=*&order=created_at`)));keys.forEach((k,i)=>db[k]=res[i].map(r=>({...MAP[k](r),id:r.id,raw:r})));
[...db.titres,...db.artistes].forEach(x=>x.genre&&!G.includes(x.genre)&&G.push(x.genre));
db.medias=(await api('/rest/v1/media?select=*')).map(m=>({id:m.id,nom:m.name,type:m.type=='audio'?'Audio':'Image',url:m.type=='audio'?m.paths?.[0]:m.url,paths:m.paths,imp:true}));
db.users=(await api('/rest/v1/rpc/admin_users',POST).catch(()=>[])).map(u=>({id:u.id,nom:esc(u.email),mail:'',formule:'Inscrit le '+new Date(u.created_at).toLocaleDateString('fr-FR'),statut:''}));if(X==null){X=!!await api('/rest/v1/playlists?select=cover,description&limit=1').catch(()=>null);if(X){E.albums[2].push(['desc','Description','area']);E.playlists[2].push(['cover','Pochette','image'],['desc','Description','area'])}}render()}
const signed={},sign=async p=>/^(https?:|demo\/)/.test(p)?p:signed[p]||=C.url+'/storage/v1'+(await api('/storage/v1/object/sign/audio/'+p,{method:'POST',json:{expiresIn:3600}})).signedURL,
erase=(b,p)=>api(`/storage/v1/object/${b}/${p}`,{method:'DELETE'}).catch(()=>{}),
used=v=>[...db.titres,...db.albums,...db.artistes,...db.playlists].some(x=>x.cover==v||x.audio==v)||db.medias.some(x=>x.url==v);
async function clean(o){const c=o.cover||o.photo,a=o.audio_path;if(c?.startsWith(PUB)&&!used(c))await erase('media',c.slice(PUB.length));if(a&&!used(a))await erase('audio',a)}
async function send(f,audio,bar){const ext=f.name.split('.').pop().toLowerCase(),type=audio?{mp3:'audio/mpeg',m4a:'audio/mp4',aac:'audio/aac',wav:'audio/wav',ogg:'audio/ogg',flac:'audio/flac'}[ext]:f.type;
if(audio?!type:!/^image\/(jpeg|png|webp|gif)$/.test(type))throw Error('Format refusé : '+f.name);
if(f.size>(audio?50:10)*1048576)throw Error('Fichier trop lourd : '+f.name);
await api('/rest/v1/rpc/is_admin',POST);const path=crypto.randomUUID()+'.'+ext,b=audio?'audio':'media';
await new Promise((ok,no)=>{const x=new XMLHttpRequest;x.open('POST',`${C.url}/storage/v1/object/${b}/${path}`);x.setRequestHeader('apikey',C.key);x.setRequestHeader('Authorization','Bearer '+tok);x.setRequestHeader('Content-Type',type);x.upload.onprogress=e=>bar.value=e.loaded/e.total;x.onload=()=>x.status<300?ok():no(Error(x.responseText));x.onerror=()=>no(Error('Réseau interrompu'));x.send(f)});
return audio?path:PUB+path}
async function run(fn,msg){if(busy)return;busy=true;toast('En cours…');try{const after=await fn();await load();if(typeof after=='function')await after();toast(msg)}catch(e){alert('Échec : '+e.message);await load().catch(()=>{})}finally{busy=false}}
async function store(f){const k=f.dataset.k,fd=new FormData(f),v=n=>fd.get(n),old=find(k,f.dataset.id),x={...f.pre,...old},a=v('artiste'),title=v('nom').trim(),on=v('statut')==ST[0],ids=fd.getAll('pistes');
if((k=='titres'||k=='albums')&&!a)throw Error('Choisissez un artiste.');
const bar=f.appendChild(document.createElement('progress'));bar.max=1;
let cover=Q(x.cover),audio=Q(x.audio);
if(v('rm_cover'))cover=null;
if(v('cover')?.size)cover=await send(v('cover'),false,bar);
if(v('audio')?.size)audio=await send(v('audio'),true,bar);
const[m,s]=(v('duree')||'').split(':'),ext=/^(https?:|demo\/)/.test(audio);
const body={titres:()=>({title,artist_id:a,artist:find('artistes',a).nom,album_id:Q(v('album')),album:Q(find('albums',v('album'))?.nom),featured:fd.getAll('invites'),cover,genre:Q(v('genre')),duration:s?+m*60+ +s:+m||null,release_date:Q(v('date')),track_no:+v('piste')||null,status:on?'published':'draft',description:Q(v('desc')),lyrics:Q(v('paroles')),url:ext?audio:null,audio_path:ext?null:audio}),
artistes:()=>({name:title,photo:cover,genre:Q(v('genre')),bio:Q(v('bio')),related:fd.getAll('related')}),
albums:()=>({title,artist_id:a,cover,release_date:Q(v('date')),published:on,...(X&&{description:Q(v('desc'))})}),
playlists:()=>({title,track_ids:ids,published:on,...(X&&{cover,description:Q(v('desc'))})})}[k]();
const r=await write(T[k]+(old?'?id=eq.'+old.id:''),old?'PATCH':'POST',body);D.close();
if(k=='albums'){for(const[i,id]of ids.entries())await write('tracks?id=eq.'+id,'PATCH',{album_id:r.id,album:title,track_no:i+1});
for(const t of db.titres)if(old&&t.album==old.id&&!ids.includes(t.id))await write('tracks?id=eq.'+t.id,'PATCH',{album_id:null,album:null,...(!old.raw.published&&{status:'draft'})})}
for(const id of fd.getAll('assoc'))await write('tracks?id=eq.'+id,'PATCH',{artist_id:r.id,artist:title});
return old&&(()=>clean(old.raw))}
async function remove(k,id){const x=find(k,id),t2='tracks?id=eq.';
if(k=='titres')for(const p of db.playlists)if(p.pistes.includes(id))await write('playlists?id=eq.'+p.id,'PATCH',{track_ids:p.pistes.filter(i=>i!=id)});
for(const t of db.titres){if(k=='albums'&&t.album==id)await write(t2+t.id,'PATCH',{album_id:null,album:null,...(!x.raw.published&&{status:'draft'})});if(k=='artistes'&&t.invites.includes(id))await write(t2+t.id,'PATCH',{featured:t.invites.filter(i=>i!=id)})}
await write(T[k]+'?id=eq.'+id,'DELETE');return()=>clean(x.raw)}
upload=files=>{const l=[...files];return run(async()=>{const bar=$('.drop')?.appendChild(document.createElement('progress'))||{};bar.max=1;for(const f of l){const a=!f.type.startsWith('image'),u=await send(f,a,bar);await write('media','POST',{name:f.name,folder:'Studio',type:a?'audio':'image',url:a?null:u,paths:[a?u:u.slice(PUB.length)]})}},'Fichiers importés')};
async function enter(){if(await api('/rest/v1/rpc/is_admin',POST)!==true){localStorage.removeItem('ts_rt');throw Error('Ce compte n’est pas administrateur.')}logged=true;D.close();await load()}
function login(m=''){logged=false;modal(`<form id="log"><h2>Administration</h2><p>${esc(m)}</p><div class="form"><label>E-mail<input name="email" type="email" autocomplete="username" required></label><label>Mot de passe<input name="pw" type="password" autocomplete="current-password" required></label></div><footer><button class="pri">Se connecter</button></footer></form>`)}
D.oncancel=e=>logged||e.preventDefault();
addEventListener('submit',e=>{e.preventDefault();e.stopImmediatePropagation();const f=e.target;
if(f.id=='log')auth('password',{email:f.email.value,password:f.pw.value}).then(enter).catch(x=>alert(x.message));
else if(f.dataset.k=='pw')api('/auth/v1/user',{method:'PUT',json:{password:f.pw.value}}).then(()=>{f.reset();toast('Mot de passe changé')}).catch(x=>alert(x.message));
else if(f.dataset.k=='media')run(async()=>{await write('media?id=eq.'+f.dataset.id,'PATCH',{name:f.nom.value});D.close()},'Renommé');
else run(()=>store(f),'Enregistré dans Supabase')},true);
addEventListener('click',e=>{const d=e.target.closest('button')?.dataset;if(!d)return;const[k,id]=(d.pub||d.yes||'').split(':'),stop=()=>{e.preventDefault();e.stopImmediatePropagation()};
if(d.pub){stop();if(k=='artistes')return toast('Un artiste est visible dès qu’il a un titre publié.');const on=find(k,id).statut!=ST[0];run(()=>write(T[k]+'?id=eq.'+id,'PATCH',k=='titres'?{status:on?'published':'draft'}:{published:on}),on?'Publié':'Dépublié')}
else if(d.yes){stop();D.close();run(()=>remove(k,id),'Supprimé')}
else if(d.listen){stop();if(au.dataset.p==d.listen&&!au.paused)return au.pause();sign(d.listen).then(u=>{au.dataset.p=d.listen;au.src=u;return au.play()}).catch(()=>toast('Touchez à nouveau pour écouter'))}
else if(d.drop){stop();const m=find('medias',d.drop);D.close();if([...db.titres,...db.albums,...db.artistes,...db.playlists].some(x=>x.cover==m.url||x.audio==m.url))return alert('Ce fichier est utilisé.');run(async()=>{await write('media?id=eq.'+m.id,'DELETE');for(const p of m.paths||[])await erase(m.type=='Audio'?'audio':'media',p)},'Fichier supprimé')}
else if(d.user){stop();const u=find('users',d.user);modal(`<h2>${u.nom}</h2><p>${u.formule}</p><footer><button data-close>Fermer</button></footer>`)}
else if('export'in d){stop();const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([localStorage.getItem('ts_studio')||'{}']));a.download='ancienne-sauvegarde.json';a.click()}
else if('out'in d){stop();api('/auth/v1/logout',POST).catch(()=>{}).finally(()=>{localStorage.removeItem('ts_rt');sessionStorage.removeItem('ts_at');location.reload()})}},true);
new MutationObserver(()=>D.querySelectorAll('audio[data-p]').forEach(a=>{const p=a.dataset.p;delete a.dataset.p;sign(p).then(u=>a.src=u).catch(()=>{})})).observe(D,{childList:true,subtree:true});
addEventListener('visibilitychange',()=>{if(logged&&!busy&&!D.open&&!document.hidden)load().catch(e=>toast('Supabase indisponible : '+e.message))});
if(rt)enter().catch(e=>login(e.message));else login();
