const $=s=>document.querySelector(s),M=$('main'),D=$('dialog'),au=new Audio,
esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),
norm=s=>String(s||'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase(),
hash=s=>[...String(s)].reduce((a,c)=>(a*31+c.charCodeAt(0))%9973,7),uid=()=>'n'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),
G=['Ambient','Électro','Soul','Hip-hop','Pop','Jazz'],ST=['Publié','Brouillon'],FO=['Découverte','Solo','Tribu'],US=['Actif','Suspendu'],TY=['Audio','Pochette','Image artiste','Image'];
function seed(){const d={titres:[],artistes:[],albums:[],playlists:[],medias:[],users:[],log:['Catalogue de démonstration chargé'],set:{plateforme:'THE STREAM'}};
[['Premiers jours','Atelier Onde','Aube','Marée'],['Nuit claire','Ligne 8','Néons','Retour'],['Sel et cuivre','Mara Vell','Braise','Rive gauche'],['Béton tendre','Kosmo Reyes','Palier','Dernier métro'],['Haute mer','Les Ombres Claires','Cap au nord','Écume'],['Minuit bleu','Trio Satin','Velours','Après la pluie']].forEach(([al,ar,...t],a)=>{const statut=ST[a==5?1:0],date=`2026-0${a+1}-12`,genre=G[a];
d.artistes.push({id:'a'+a,nom:ar,genre,bio:'Artiste fictif de démonstration.',statut});d.albums.push({id:'b'+a,nom:al,artiste:'a'+a,date,statut});
t.forEach((nom,i)=>d.titres.push({id:'t'+a+i,nom,artiste:'a'+a,album:'b'+a,genre,piste:i+1,audio:`demo/${(a+i)%4}.wav`,date,statut}));
d.medias.push({id:'mc'+a,nom:'Pochette '+al,type:'Pochette'},{id:'mi'+a,nom:'Portrait '+ar,type:'Image artiste'})});
[0,1,2,3].forEach(i=>d.medias.push({id:'ma'+i,nom:i+'.wav',type:'Audio',url:`demo/${i}.wav`,taille:882044}));
d.playlists=[['Nuits électriques',['t10','t11','t30','t31']],['Matins calmes',['t00','t01','t50','t51']],['Grand large',['t40','t41','t20','t21']]].map(([nom,pistes],i)=>({id:'p'+i,nom,pistes,desc:'Sélection éditoriale.',statut:ST[0]}));
d.users=[...Array(8)].map((_,i)=>({id:'u'+i,nom:'Compte fictif 0'+(i+1),mail:`demo${i+1}@exemple.invalid`,formule:FO[i%3],statut:US[i==6?1:0]}));return d}
let db,q='',f1='',f2='',so='az';db={titres:[],artistes:[],albums:[],playlists:[],medias:[],users:[],log:[],set:{}};
const E={titres:['Titres','titre',[['nom','Nom','req'],['artiste','Artiste principal','artistes'],['invites','Artistes invités','multi'],['album','Album','albums'],['cover','Pochette','image'],['audio','Fichier audio','audio'],['genre','Genre',G],['duree','Durée (m:ss)'],['date','Date de sortie','date'],['piste','Numéro de piste','number'],['statut','Statut',ST],['desc','Description','area'],['paroles','Paroles','area']]],
artistes:['Artistes','artiste',[['nom','Nom','req'],['cover','Photo','image'],['genre','Genre musical',G],['bio','Biographie','area'],['related','Artistes associés','multi'],['assoc','Discographie','assoc']]],
albums:['Albums','album',[['nom','Nom','req'],['artiste','Artiste','artistes'],['cover','Pochette','image'],['date','Date de sortie','date'],['statut','Statut',ST],['pistes','Pistes, dans l’ordre','tracks']]],
playlists:['Playlists','playlist',[['nom','Nom','req'],['statut','Statut',ST],['pistes','Titres, dans l’ordre','tracks']]]},
S={general:['Généraux',[['plateforme','Nom de la plateforme'],['langue','Langue',['Français','English']]]],plateforme:['Plateforme',[['contact','E-mail de contact'],['presentation','Présentation','area']]],catalogue:['Catalogue',[['defaut','Statut des nouveaux contenus',['Brouillon','Publié']]]],preferences:['Préférences',[['notifs','Notifications',['Activées','Désactivées']],['densite','Densité des listes',['Confortable','Compacte']]]],configuration:['Configuration',[]],administration:['Administration',[]]},
V={tableau:'Tableau de bord',catalogue:'Catalogue',titres:'Titres',artistes:'Artistes',albums:'Albums',playlists:'Playlists',medias:'Médiathèque',import:'Importation',users:'Utilisateurs',stats:'Statistiques',parametres:'Paramètres'};
const find=(k,id)=>db[k].find(x=>x.id==id),nm=id=>find('artistes',id)?.nom||'Sans artiste',
thumb=(k,x)=>{const s=x.cover||(k=='titres'&&find('albums',x.album)?.cover);return`<i class="th ${k}" style="--h:${hash(k=='titres'?x.album:x.id)*67%360}${s?`;background-image:url('${esc(s)}')`:''}"></i>`},
opts=(l,v)=>l.map(([k,t])=>`<option value="${esc(k)}" ${[].concat(v).includes(k)?'selected':''}>${esc(t)}</option>`).join(''),
pick=(id,l,v,all)=>`<select id="${id}" aria-label="${all}">${opts([['',all],...l.map(x=>[x,x])],v)}</select>`,
match=x=>norm(x).includes(norm(q)),none='<p>Aucun élément ne correspond. Modifiez la recherche ou les filtres.</p>';
function toast(m){$('output').textContent=m;clearTimeout(toast.t);toast.t=setTimeout(()=>$('output').textContent='',3000)}
function save(m){db.log.unshift(m);db.log.length=Math.min(db.log.length,30);try{localStorage.setItem('ts_studio',JSON.stringify(db,(k,v)=>String(v).startsWith('blob:')?'':v))}catch{m='Stockage local plein : changement gardé jusqu’au rechargement'}if(db.set.notifs!='Désactivées')toast(m+'');render()}
const row=(k,x)=>`<div class="row full-row">${thumb(k,x)}<button class="name" data-edit="${k}:${x.id}"><b>${esc(x.nom)}</b><small>${esc(k=='artistes'?x.genre:k=='playlists'?x.pistes.length+' titres':nm(x.artiste))}</small></button><span class="meta">${esc(k=='titres'?find('albums',x.album)?.nom||'Sans album':E[k][1])}</span>${k=='titres'?`<button data-listen="${esc(x.audio)}" aria-label="Écouter ${esc(x.nom)}">▶</button>`:'<span></span>'}<span class="badge ${x.statut==ST[0]?'ok':''}">${x.statut}</span><details name="m"><summary aria-label="Actions">⋯</summary><div><button data-edit="${k}:${x.id}">Modifier</button><button data-pub="${k}:${x.id}">${x.statut==ST[0]?'Dépublier':'Publier'}</button><button data-del="${k}:${x.id}">Supprimer</button></div></details></div>`;
function body(v){
if(v=='medias'){const l=db.medias.filter(x=>match(x.nom)&&(!f1||x.type==f1));return l.length?`<div class="media">${l.map(x=>`<button data-media="${x.id}">${thumb('medias',x.type=='Audio'?{id:x.id}:{id:x.id,cover:x.url})}<b>${esc(x.nom)}</b><small>${x.type}</small></button>`).join('')}</div>`:none}
if(v=='users')return db.users.filter(x=>match(x.nom+x.mail)&&(!f1||x.formule==f1)&&(!f2||x.statut==f2)).map(x=>`<div class="row">${thumb('users',x)}<button class="name" data-user="${x.id}"><b>${x.nom}</b><small>${x.mail}</small></button><span>${x.formule}</span><span class="badge ${x.statut==US[0]?'ok':''}">${x.statut}</span></div>`).join('')||none;
let l=(v=='catalogue'?Object.keys(E):[v]).flatMap(k=>db[k].map(x=>[k,x])).filter(([,x])=>match(x.nom+' '+(x.artiste?nm(x.artiste):''))&&(!f1||x.statut==f1)&&(!f2||x.genre==f2));
if(so=='new')l.reverse();else l.sort((a,b)=>a[1].nom.localeCompare(b[1].nom,'fr')*(so=='za'?-1:1));return l.map(x=>row(...x)).join('')||none}
const chart=()=>'<p>Les écoutes ne sont pas encore mesurées.</p>',
panel=(t,c)=>`<section class="panel"><h3>${t}</h3>${c}</section>`,
rank=()=>'',
activity=()=>panel('Activité récente',db.log.slice(0,6).map(m=>`<p>${esc(m)}</p>`).join('')),
latest=(k,t)=>panel(t,db[k].slice(-4).reverse().map(x=>`<div class="row">${thumb(k,x)}<button class="name" data-edit="${k}:${x.id}">${esc(x.nom)}</button></div>`).join('')),
drop='<label class="drop">Déposez des images ou des sons, ou touchez pour les choisir<small>Images : 10 Mo. Sons : 50 Mo.</small><input id="up" type="file" multiple accept="image/*,audio/*" hidden></label>';
function render(){const[h,a]=location.hash.slice(1).split('/'),v=V[h]?h:'tableau';
$('nav').innerHTML='<b>THE STREAM Studio</b>'+Object.entries(V).map(([k,t])=>`<a href="#${k}" class="${k==v?'on':''}">${t}</a>`).join('')+'<a href="app.html">Ouvrir l’application</a><a href="admin.html">Admin du site vitrine</a><button data-out>Se déconnecter</button>';
document.body.className=db.set.densite=='Compacte'?'compact':'';
let o=`<header><h1>${V[v]}</h1>${E[v]?`<button class="pri" data-edit="${v}:">Ajouter : ${E[v][1]}</button>`:''}</header>`;
const search='<input id="q" type="search" placeholder="Rechercher" aria-label="Rechercher" value="'+esc(q)+'">',list=`<div id="list" class="panel">`;
if(v=='tableau'){const all=Object.keys(E).flatMap(k=>db[k]),pub=all.filter(x=>x.statut==ST[0]).length,p=Math.round(pub/all.length*100)||0;
o+=`<section class="panel hero">${chart(30)}</section><div class="kpis">${['titres','artistes','albums','playlists','users'].map(k=>`<a href="#${k}"><b>${db[k].length}</b>${V[k]}</a>`).join('')}</div><div class="cols">${panel('Publication',`<div class="donut" style="--p:${p}%"><b>${p} %</b></div><p>${pub} publiés, ${all.length-pub} brouillons</p>`)}${latest('titres','Derniers titres')}${latest('artistes','Derniers artistes')}${activity()}</div>`}
else if(v=='stats'){const n=+a||30;o+=`<div class="tools">${[7,30,90].map(d=>`<a class="badge ${d==n?'ok':''}" href="#stats/${d}">${d} jours</a>`).join('')}</div><section class="panel hero">${chart(n)}</section><div class="cols">${rank('titres','Titres populaires')}${rank('artistes','Artistes populaires')}${rank('albums','Albums populaires')}${rank('playlists','Playlists populaires')}${activity()}</div>`}
else if(v=='import'){const l=db.medias.filter(x=>x.imp);o+=drop+panel('Importés',l.map(x=>`<div class="row"><span>♪</span><span>${esc(x.nom)}<small>${x.type}</small></span>${x.type=='Audio'?`<button data-mk="${x.id}">Créer le titre</button>`:''}</div>`).join('')||'<p>Aucun fichier pour le moment.</p>')}
else if(v=='parametres'){const t=S[a]?a:'general';o+=`<div class="tools">${Object.entries(S).map(([k,x])=>`<a class="badge ${k==t?'ok':''}" href="#parametres/${k}">${x[0]}</a>`).join('')}</div><section class="panel">${t=='configuration'?'<p>Base de données et fichiers : Supabase. Paiement : non connecté.</p><button data-export>Exporter l’ancienne sauvegarde locale</button>':t=='administration'?'<p>Accès réservé aux comptes de la table admins.</p>':`<form data-k="set"><div class="form">${S[t][1].map(f=>field(f,db.set)).join('')}</div><footer><button class="pri">Enregistrer</button></footer></form>`}</section>`}
else o+=`<div class="tools">${search}${v=='medias'?pick('f1',TY,f1,'Tous les types'):v=='users'?pick('f1',FO,f1,'Toutes les formules')+pick('f2',US,f2,'Tous les statuts'):pick('f1',ST,f1,'Tous les statuts')+(v=='titres'||v=='artistes'?pick('f2',G,f2,'Tous les genres'):'')+`<select id="so" aria-label="Trier">${opts([['az','Nom de A à Z'],['za','Nom de Z à A'],['new','Plus récents']],so)}</select>`}</div>${v=='medias'?drop:''}${list}${body(v)}</div>`;
M.innerHTML=o}
function field([k,l,t],x){const v=x[k]??'',w=c=>`<label class="${t=='area'?'full':''}">${l}${c}</label>`,
checks=(n,items,on,move)=>`<div class="tracks">${items.map(i=>`<div><label><input type="checkbox" name="${n}" value="${i.id}" ${on.includes(i.id)?'checked':''}> ${esc(i.nom)}</label>${move?'<button type="button" data-move="-1" aria-label="Monter">↑</button><button type="button" data-move="1" aria-label="Descendre">↓</button>':''}</div>`).join('')}</div>`;
if(t=='area')return w(`<textarea name="${k}">${esc(v)}</textarea>`);
if(t=='artistes'||t=='albums')return w(`<select name="${k}">${opts([['','Aucun'],...db[t].map(o=>[o.id,o.nom])],v)}</select>`);
if(t=='multi')return w(`<select name="${k}" multiple>${opts(db.artistes.map(o=>[o.id,o.nom]),v)}</select>`);
if(Array.isArray(t))return w(`<select name="${k}">${opts([...(t==G?[['','Aucun']]:[]),...t.map(o=>[o,o])],v)}</select>`);
if(t=='image'||t=='audio')return w(`<input type="file" name="${k}" accept="${t}/*">`+(t=='image'&&v?`<img src="${esc(v)}" alt="" width="120"><span><input type="checkbox" name="rm_${k}"> Retirer l’image</span>`:'')+(t=='audio'&&v?`<audio controls data-p="${esc(v)}"></audio>`:''));
if(t=='tracks'){const ids=x.pistes||db.titres.filter(i=>x.id&&i.album==x.id).sort((a,b)=>a.piste-b.piste).map(i=>i.id);return`<fieldset class="full"><legend>${l}</legend>${checks(k,[...ids.map(i=>find('titres',i)).filter(Boolean),...db.titres.filter(i=>!ids.includes(i.id))],ids,true)}</fieldset>`}
if(t=='assoc'){const al=db.albums.filter(i=>x.id&&i.artiste==x.id),n=i=>db.titres.filter(y=>y.album==i.id).length,names=z=>esc(z.map(i=>i.nom).join(', ')||'aucun');return`<fieldset class="full"><legend>${l}</legend><p>Albums : ${names(al.filter(i=>n(i)>1))}</p><p>Singles : ${names(al.filter(i=>n(i)<2))}</p><p>Titres : ${names(db.titres.filter(i=>x.id&&i.artiste==x.id))}</p><p>Associer d’autres titres :</p>${checks(k,db.titres.filter(i=>!x.id||i.artiste!=x.id),[])}</fieldset>`}
return w(`<input name="${k}" type="${t=='number'||t=='date'?t:'text'}" value="${esc(v)}" ${t=='req'?'required':''}>`)}
function modal(h){D.innerHTML=h;D.open||D.showModal()}
function edit(k,id,pre){const x=find(k,id)||{statut:db.set.defaut||'Brouillon',...pre};modal(`<form data-k="${k}" data-id="${id}"><h2>${id?'Modifier':'Ajouter'} : ${E[k][1]}</h2><div class="form">${E[k][2].map(f=>field(f,x)).join('')}</div><footer><button type="button" data-close>Annuler</button><button class="pri">Enregistrer</button></footer></form>`);D.firstChild.pre=pre}
async function take(file){let url=URL.createObjectURL(file),type='Audio';if(file.type.startsWith('image')){const i=await createImageBitmap(file),c=document.createElement('canvas'),s=Math.min(i.width,i.height);c.width=c.height=240;c.getContext('2d').drawImage(i,(i.width-s)/2,(i.height-s)/2,s,s,0,0,240,240);url=c.toDataURL('image/jpeg',.8);type='Image'}db.medias.push({id:uid(),nom:file.name,type,url,taille:file.size,imp:true});return url}
async function upload(files){const l=[...files].filter(f=>/^(image|audio)\//.test(f.type));for(const f of l)await take(f);if(l.length)save(l.length+' fichier(s) ajouté(s)')}
addEventListener('submit',async e=>{e.preventDefault();const f=e.target,k=f.dataset.k,fd=new FormData(f);
if(k=='set'){Object.assign(db.set,Object.fromEntries(fd));return save('Paramètres enregistrés')}
const old=find(k,f.dataset.id),x=old||{id:uid(),...f.pre};
for(const[n,,t]of E[k][2]){if(t=='image'||t=='audio'){const file=fd.get(n);if(file?.size)x[n]=await take(file)}else if(t=='multi'||t=='tracks')x[n]=fd.getAll(n);else if(t!='assoc')x[n]=fd.get(n)}
if(!old)db[k].push(x);
if(k=='albums'){db.titres.forEach(t=>{const i=x.pistes.indexOf(t.id);if(i>=0){t.album=x.id;t.piste=i+1}else if(t.album==x.id)t.album=''});delete x.pistes}
fd.getAll('assoc').forEach(i=>find('titres',i).artiste=x.id);
D.close();save(`${x.nom} enregistré`)});
addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,[k,id]=(d.edit??d.pub??d.del??d.yes??'').split(':');
if('edit'in d)edit(k,id);
else if(d.pub){const x=find(k,id);x.statut=x.statut==ST[0]?ST[1]:ST[0];save(`${x.nom} : ${x.statut}`)}
else if(d.del){const used=k=='artistes'&&[...db.titres,...db.albums].some(x=>x.artiste==id);modal(used?'<h2>Suppression impossible</h2><p>Cet artiste a encore des titres ou des albums. Réattribuez-les d’abord.</p><footer><button data-close>Fermer</button></footer>':`<h2>Supprimer « ${esc(find(k,id).nom)} » ?</h2><footer><button data-close>Annuler</button><button class="danger" data-yes="${d.del}">Supprimer</button></footer>`)}
else if(d.yes){const n=find(k,id).nom;db[k]=db[k].filter(x=>x.id!=id);if(k=='titres')db.playlists.forEach(p=>p.pistes=p.pistes.filter(i=>i!=id));if(k=='albums')db.titres.forEach(t=>t.album==id&&(t.album=''));D.close();save(n+' supprimé')}
else if('close'in d)D.close();
else if('listen'in d){if(!d.listen)return toast('Aucun fichier audio');if(au.src.endsWith(d.listen)&&!au.paused)au.pause();else{au.src=d.listen;au.play().catch(()=>toast('Lecture impossible'))}}
else if(d.move){const r=b.parentNode,o=d.move<0?r.previousElementSibling:r.nextElementSibling;if(o)d.move<0?o.before(r):o.after(r)}
else if(d.media){const x=find('medias',d.media);modal(`<h2>${esc(x.nom)}</h2>${x.type=='Audio'?`<audio controls data-p="${esc(x.url)}"></audio>`:x.url?`<img src="${esc(x.url)}" alt="" width="240">`:thumb('medias',x)}<p>Type : ${x.type}</p><form data-k="media" data-id="${x.id}" class="quick"><input name="nom" value="${esc(x.nom)}" aria-label="Nom" required><button>Renommer</button></form><footer><button data-close>Fermer</button><button class="danger" data-drop="${x.id}">Retirer</button></footer>`)}
else if(d.drop){db.medias=db.medias.filter(x=>x.id!=d.drop);D.close();save('Ressource retirée')}
else if(d.mk){const m=find('medias',d.mk);edit('titres','',{nom:m.nom.replace(/\.\w+$/,''),audio:m.url})}
else if(d.user){const u=find('users',d.user);modal(`<h2>${u.nom}</h2><p>${u.mail}</p><div class="form">${[['formule','Abonnement',FO],['statut','Statut',US]].map(([n,l,o])=>`<label>${l}<select data-u="${u.id}" name="${n}">${opts(o.map(z=>[z,z]),u[n])}</select></label>`).join('')}</div><h3>Historique d’activité fictif</h3><p>Connexion à l’application</p><p>Écoute de « Aube »</p><p>Playlist « Matins calmes » ouverte</p><footer><button data-close>Fermer</button></footer>`)}
else if('reset'in d){try{localStorage.removeItem('ts_studio')}catch{}db=seed();render();toast('Démonstration réinitialisée')}
else if('save'in d){const f=$('main form');f?f.requestSubmit():save('Modifications enregistrées')}});
function filter(t){if(t.id=='q')q=t.value;else if(t.id=='f1')f1=t.value;else if(t.id=='f2')f2=t.value;else if(t.id=='so')so=t.value;else return;$('#list').innerHTML=body(location.hash.slice(1))}
addEventListener('input',e=>filter(e.target));
addEventListener('change',e=>{const t=e.target;if(t.id=='up')upload(t.files);if(t.dataset.u){find('users',t.dataset.u)[t.name]=t.value;save('Compte fictif mis à jour')}
if(t.name=='audio'&&t.files[0]){const a=new Audio(URL.createObjectURL(t.files[0]));a.onloadedmetadata=()=>t.form.elements.duree.value=`${a.duration/60|0}:${String(a.duration%60|0).padStart(2,'0')}`}});
addEventListener('dragover',e=>e.preventDefault());addEventListener('drop',e=>{e.preventDefault();if(e.target.closest('.drop'))upload(e.dataTransfer.files)});
onhashchange=()=>{q=f1=f2='';D.close();render()};render();
