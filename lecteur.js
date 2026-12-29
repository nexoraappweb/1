(()=>{
const HZ=[32,63,100,160,250,400,630,1e3,1600,2500,4e3,6300,1e4,16e3],
EQ={'Basses':[5,5,4,3,1,0,0,0,0,0,0,0,0,0],'Voix':[-2,-2,-1,-1,0,1,2,3,3,2,1,0,0,0],'Acoustique':[0,1,1.5,2,.5,-1,-.5,0,0,.5,1,1.5,1,.5],'Électronique':[4,4,3,1,0,-1,-1,0,0,1,2,3,3,2],'Basses extrêmes':[10,9,8,6,3,0,0,0,0,0,0,0,0,0],'Shatta':[7,7,5,2,0,-1,0,1,2,2,2,1,1,0]},
FK=['dist','rev','echo','spa','d8','wide'],FN=['Distorsion','Réverbération','Écho','Spatial','8D','Stéréo large'],
FX={Aucun:[0,0,0],Studio:[0,12,0],Salle:[0,30,8],'Cathédrale':[0,75,20],Stade:[0,55,45],'Écho':[0,10,60],'Saturé':[45,0,0],'8D':[0,20,0,0,50],'Stéréo':[0,0,0,0,0,60],Concert:[0,45,18,25]};
const S={eqOn:false,eq:[...EQ.Acoustique],eqN:'Acoustique',fxOn:false,fx:[0,0,0,0,0,0],fxN:'Aucun',max:100,fade:6,dj:false,...J('ts_son')};
let sh='',tab='eq',hist=0,edit=0,g;
Object.assign(I,{down:ic('M5 9l7 7 7-7'),x:ic('M6 6l12 12M18 6L6 18'),txt:ic('M4 5h16v11H10l-5 4v-4H4zM8 10.5h.01M12 10.5h.01M16 10.5h.01'),son:ic('M6 3v18M12 3v18M18 3v18M4 15h4M10 7h4M16 16h4'),file:ic('M4 4h16v16H4zM8 9h8M8 12h8M8 15h5'),out:ic('M8 16a7 7 0 118 0M9.5 13a3 3 0 115 0M12 15l4 5H8z')});

function chain(c){const gn=v=>{const x=c.createGain();x.gain.value=v;return x},
inp=gn(1),tin=gn(0),bus=gn(1),eq=HZ.map(f=>{const b=c.createBiquadFilter();b.type='peaking';b.frequency.value=f;b.Q.value=1.2;return b}),
ws=c.createWaveShaper(),sp=c.createChannelSplitter(2),mg=c.createChannelMerger(2),m=[1,0,0,1].map(gn),rs=gn(1),hd=c.createDelay(),
pan=c.createStereoPanner(),lfo=c.createOscillator(),depth=gn(0),out=gn(1),wet=gn(0),eco=gn(0),dl=c.createDelay(),fb=gn(.35),conv=c.createConvolver(),lim=c.createDynamicsCompressor();
bus.channelCountMode='explicit';
const ir=c.createBuffer(2,c.sampleRate*2.5,c.sampleRate);for(let k=0;k<2;k++){const d=ir.getChannelData(k);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**3}conv.buffer=ir;dl.delayTime.value=.28;
inp.connect(bus);tin.connect(bus);[bus,...eq,ws,sp].reduce((a,b)=>(a.connect(b),b));
m.forEach((x,i)=>{sp.connect(x,i>>1);i&1?x.connect(rs):x.connect(mg,0,0)});rs.connect(hd).connect(mg,0,1);
mg.connect(pan).connect(out);mg.connect(conv).connect(wet).connect(out);mg.connect(eco).connect(dl).connect(out);dl.connect(fb).connect(dl);out.connect(lim).connect(c.destination);
lim.threshold.value=-1;lim.knee.value=0;lim.ratio.value=20;lim.attack.value=.003;
lfo.frequency.value=.12;lfo.connect(depth).connect(pan.pan);lfo.start();
return{c,inp,tin,set(s){const f=s.fxOn?s.fx:[0,0,0,0,0,0];eq.forEach((b,i)=>b.gain.value=s.eqOn?s.eq[i]:0);
const k=f[0]/4;ws.curve=k?Float32Array.from({length:1024},(_,i)=>{const x=i/512-1;return(1+k)*x/(1+k*Math.abs(x))}):null;
wet.gain.value=f[1]/50;eco.gain.value=f[2]/100;hd.delayTime.value=f[3]/4000;depth.gain.value=f[4]/100;const w=f[5]/100;[1+w,-w,-w,1+w].forEach((v,i)=>m[i].gain.value=v);out.gain.value=s.max/100}}}
const tail=new Audio;tail.crossOrigin=au.crossOrigin='anonymous';if(navigator.audioSession)navigator.audioSession.type='playback';
let mix=0,primed,addId;
function graph(){if(g)return g;g=chain(new AudioContext);g.c.createMediaElementSource(au).connect(g.inp);g.c.createMediaElementSource(tail).connect(g.tin);return g}
function apply(){W('ts_son',S);if(!g&&!S.eqOn&&!S.fxOn&&!S.dj&&S.max==100)return;graph();g.c.resume();g.set(S)}
function prime(){if(!S.dj||primed)return;primed=1;tail.src='data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQQAAACAgICA';tail.play().catch(()=>primed=0)}
function cut(){mix=0;tail.pause();if(g)[g.inp,g.tin].forEach((x,i)=>{x.gain.cancelScheduledValues(0);x.gain.value=i?0:1})}
function xfade(){const d=au.duration,f=Math.min(S.fade,d/3),left=d-au.currentTime;
if(!g||!S.dj||!f||au.paused||Date.now()-mix<f*1000+500||!(rep||qi+1<Q.length||shuf&&Q.length>1))return;
if(left<=f+4&&tail.src!=au.currentSrc){tail.src=au.currentSrc;tail.onloadedmetadata=()=>tail.currentTime=d-f}
if(left>f||left<.3)return;mix=Date.now();tail.currentTime=au.currentTime;
const n=g.c.currentTime;[[g.tin,1,0],[g.inp,0,1]].forEach(([x,a,b])=>{x.gain.cancelScheduledValues(0);x.gain.setValueAtTime(a,n);x.gain.linearRampToValueAtTime(b,n+f)});
tail.play().catch(()=>cut());step(1,true)}
au.addEventListener('timeupdate',xfade);
au.addEventListener('pause',()=>{if(!au.ended&&Date.now()-mix>800)cut()});
addEventListener('click',e=>{const d=e.target.closest('button')?.dataset;if(d&&['go','play','q','pp','all','mix','hp'].some(k=>k in d))cut();apply();prime()},true);
au.addEventListener('play',apply);
window.TS={chain,tail,S,EQ};
const say=m=>{const t=document.createElement('div');t.className='toast';t.textContent=m;F.append(t);setTimeout(()=>t.remove(),2600)};

const sw=(k,on)=>`<button class="sw ${on?'on':''}" data-sw="${k}" aria-label="Activer"></button>`,
pills=(o,k,cur)=>`<div class="pills">${Object.keys(o).map(v=>`<button data-${k}="${v}" class="${v==cur?'on':''}">${v}</button>`).join('')}</div>`,
rg=(k,label,v,min,max,step,txt,sub='')=>`<label class="rg"><span>${label}<small>${sub}</small></span><b>${txt}</b><input type="range" data-r_="${k}" min="${min}" max="${max}" step="${step}" value="${v}" style="--p:${(v-min)/(max-min)*100}%"></label>`,
db=v=>(v>0?'+':'')+String(v).replace('.',',')+' dB',
row=(t,end,d='')=>`<div class="li ${d.includes('now')?'now':''}"><button class="t" ${d}>${cv(t)}<span>${esc(t.title)}<small>${esc(t.artist)}</small></span></button>${end}</div>`,
when=d=>{const n=Math.round((new Date().setHours(0,0,0,0)-new Date(d).setHours(0,0,0,0))/864e5);return n?n==1?'Hier':new Date(d).toLocaleDateString('fr'):'Aujourd’hui'},
lines=t=>(t.lyrics||'').split('\n').filter(x=>x.trim()).map(x=>{const m=x.match(/^\[(\d+):([\d.]+)\]\s*(.*)/);return m?[m[1]*60+ +m[2],m[3]]:[null,x]});

function sheet(t){if(!sh)return'';let title='',head='',body='',foot='';
if(sh=='txt'){title='Paroles';body=`<div class="lyr">${lines(t).map(([s,x])=>`<p data-at="${s??''}">${esc(x)}</p>`).join('')||'<p>Paroles non disponibles.</p>'}</div>`;foot=`<div class="mini">${seek}<button class="pp" data-pp aria-label="Lecture ou pause">${pp()}</button><span class="t0"></span><span class="t1"></span></div>`}
if(sh=='plus'){title='Plus';body=`<a href="${link('album',t.album)}">${I.file}Voir l'album</a><a href="${link('artist',t.artist)}">${I.txt}Voir l'artiste</a><button data-add="${esc(t.id)}">${I.add}Ajouter à une playlist</button><button data-s="son">${I.son}Réglages du son</button><button data-s="file">${I.file}File d'attente</button>`}
if(sh=='add'){title='Ajouter';body=`<button data-nx="${esc(addId)}">${I.next}Lire ensuite</button><button data-lq="${esc(addId)}">${I.file}Ajouter à la file</button>${D.pl.map(p=>`<button data-pl="${p.id}">${I.add}${esc(p.name)}</button>`).join('')}<div class="new"><input placeholder="Nouvelle playlist" aria-label="Nom de la playlist"><button data-mk>Créer</button></div>`}
if(sh=='son'){title='Réglages du son';head=`<div class="tabs">${[['eq','Égaliseur'],['vol','Volume'],['fx','Effets']].map(([k,v])=>`<button data-tab="${k}" class="${tab==k?'on':''}">${v}</button>`).join('')}${tab=='eq'?sw('eqOn',S.eqOn):tab=='fx'?sw('fxOn',S.fxOn):''}</div>`;
body=tab=='eq'?pills(EQ,'eqp',S.eqN)+HZ.map((f,i)=>(i==0?'<h4>Basses</h4>':i==5?'<h4>Voix et instruments</h4>':i==10?'<h4>Aigus</h4>':'')+rg('e'+i,f<1e3?f+' Hz':String(f/1e3).replace('.',',')+' kHz',S.eq[i],-12,12,.5,db(S.eq[i]))).join('')
:tab=='fx'?pills(FX,'fxp',S.fxN)+FN.map((n,i)=>rg('f'+i,n,S.fx[i],0,100,1,i==4&&!S.fx[i]?'Désactivé':S.fx[i]+' %')).join('')
:`<p>Sur iPhone, règle le volume avec les boutons du téléphone.</p>${rg('max','Volume maximum',S.max,0,100,1,S.max+' %')}${rg('fade','Fondu entre titres',S.fade,0,12,1,S.fade+' s','Seulement en Transitions DJ')}<div class="dj"><span>Transitions DJ<small>Fondu à la fin et au début des titres</small></span>${sw('dj',S.dj)}</div>`}
if(sh=='file'){title='File d’attente';head=`<div class="seg"><button data-h="0" class="${hist?'':'on'}">File</button><button data-h="1" class="${hist?'on':''}">Historique récent</button></div>`;
body=hist?'<h3>Écoutés avant</h3>'+D.log.slice(0,30).map(e=>{const x=by([e.i])[0];return x?row(x,`<em>${when(e.d)}</em>`,`data-hp="${esc(x.id)}"`):''}).join(''):'<h3>En cours</h3>'+row(t,I.bars,'data-s="" data-now')+'<h3>À suivre</h3>'+(Q.slice(qi+1).map((x,j)=>{const i=qi+1+j;return row(x,edit?`${j?`<button data-up="${i}" aria-label="Monter">↑</button>`:''}<button data-qx="${i}" aria-label="Retirer">${I.x}</button>`:`<button data-add="${esc(x.id)}" aria-label="Plus">${I.more}</button>`,`data-q="${i}"`)}).join('')||'<p>La file est vide.</p>');
foot=`<div class="two"><button data-shuf class="${shuf?'on':''}">${I.shuf}Aléatoire</button><button data-rep class="${rep?'on':''}">${I.shuf}${rep==2?'Répéter 1':'Répéter'}</button></div>`}
return`<div class="veil" data-s=""></div><section class="sheet ${sh}"><i class="grip"></i><header><h2>${title}</h2>${sh=='file'&&!hist?`<button data-edit>${edit?'OK':'Modifier'}</button>`:''}<button data-s="" aria-label="Fermer">${I.x}</button></header>${head}<div class="sb">${body}</div>${foot}</section>`}

full=()=>{const t=Q[qi],y=F.querySelector('.sb')?.scrollTop;F.dataset.p=1;F.style.setProperty('--h',hue(t.album));
const rp=ic('M17 2l4 4-4 4M3 11V9a3 3 0 013-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 01-3 3H3');
F.innerHTML=`<div class="np"><header><button data-x aria-label="Fermer">${I.down}</button><span>En cours de lecture</span><button data-s="plus" aria-label="Plus">${I.more}</button></header>${cv(t)}
<div class="ti"><div><h2>${esc(t.title)}</h2><p>${esc(err||t.artist+' | '+t.album)}</p></div><button data-fav="${esc(t.id)}" class="${D.fav.includes(t.id)?'on':''}" aria-label="Favori">${I.heart}</button><button class="plus" data-add="${esc(t.id)}" aria-label="Ajouter">${I.add}</button></div>
<div class="pos">${seek}<span class="t0"></span><span class="t1"></span></div>
<div class="ctl"><button data-shuf class="${shuf?'on':''}" aria-label="Aléatoire">${I.shuf}</button><button data-go="-1" aria-label="Précédent">${I.prev}</button><button class="pp" data-pp aria-label="Lecture ou pause">${pp()}</button><button data-go="1" aria-label="Suivant">${I.next}</button><button data-rep class="${rep?'on':''}" aria-label="Répéter">${rp}${rep==2?'<b>1</b>':''}</button></div>
<nav>${[['txt','Paroles'],['son','Son'],['file','File'],['out','Sortie']].map(([k,v])=>`<button data-s="${k}">${I[k]}${v}</button>`).join('')}</nav></div>${sheet(t)}`;
F.querySelectorAll('.two button:last-child svg path').forEach(p=>p.setAttribute('d','M17 2l4 4-4 4M3 11V9a3 3 0 013-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 01-3 3H3'));
if(!F.open)F.showModal();if(y)F.querySelector('.sb').scrollTop=y;time()};

let lastLine;
function time(){const d=au.duration||0,c=au.currentTime,set=(s,v)=>F.querySelectorAll(s).forEach(e=>e.textContent=v);set('.t0',fmt(c));set('.t1',fmt(d||0));
F.querySelectorAll('.seek').forEach(e=>{const p=d?c/d*100:0;e.value=p*10;e.style.setProperty('--p',p+'%')});
let cur;F.querySelectorAll('.lyr p').forEach(p=>{p.classList.remove('on');if(p.dataset.at&&+p.dataset.at<=c)cur=p});cur?.classList.add('on');if(cur&&cur.textContent!=lastLine){lastLine=cur.textContent;const box=cur.closest('.sb');box.scrollTo({top:cur.offsetTop-box.offsetTop-box.clientHeight*.4,behavior:'smooth'})}}
au.addEventListener('timeupdate',time);au.addEventListener('loadedmetadata',time);
F.addEventListener('close',()=>sh='');
F.addEventListener('click',e=>{if(e.target.closest('a'))return F.close();const line=e.target.closest('.lyr p');if(line?.dataset.at){au.currentTime=+line.dataset.at;au.play();return}
const b=e.target.closest('button,.veil');if(!b)return;const d=b.dataset;
if(d.add){e.stopPropagation();addId=d.add;sh='add';return full()}
if(d.nx||d.lq){Q.splice(d.nx?qi+1:Q.length,0,by([d.nx||d.lq])[0]);back=[];sh='';full();return say(d.nx?'Sera lu ensuite':'Ajouté à la file')}
if(d.pl){const p=D.pl.find(p=>p.id==d.pl);if(!p.ids.includes(addId))p.ids.push(addId);save();view();sh='';full();return say('Ajouté à '+p.name)}
if('mk'in d){const name=F.querySelector('.new input').value.trim();if(!name)return say('Donne un nom à la playlist');D.pl.push({id:String(Date.now()),name,desc:'',color:null,ids:[addId]});save();view();sh='';full();return say('Playlist créée')}
if(d.hp){Q.splice(qi+1,0,by([d.hp])[0]);play(Q,qi+1);sh='';return full()}
if('s'in d){if(d.s=='out'){const no=()=>say('Choisis l’enceinte ou le casque dans les réglages de ton appareil');return au.webkitShowPlaybackTargetPicker?au.webkitShowPlaybackTargetPicker():au.remote?au.remote.prompt().catch(no):no()}sh=d.s}
else if(d.tab)tab=d.tab;else if(d.h)hist=+d.h;else if('edit'in d)edit^=1;
else if(d.sw){S[d.sw]=!S[d.sw];apply();prime();if(!S.dj)cut()}else if(d.eqp){S.eqN=d.eqp;S.eq=[...EQ[d.eqp]];S.eqOn=true;apply()}
else if(d.fxp){S.fxN=d.fxp;S.fx=FK.map((_,i)=>FX[d.fxp][i]||0);S.fxOn=true;apply()}else return;full()});
F.addEventListener('input',e=>{const k=e.target.dataset.r_;if(!k)return;const v=+e.target.value,i=+k.slice(1),el=e.target;
if(k=='max'||k=='fade')S[k]=v;else if(k[0]=='e'){S.eq[i]=v;S.eqN='';S.eqOn=true}else{S.fx[i]=v;S.fxN='';S.fxOn=true}
el.style.setProperty('--p',(v-el.min)/(el.max-el.min)*100+'%');el.previousElementSibling.textContent=k[0]=='e'?db(v):v+(k=='fade'?' s':' %');apply()});
})();
