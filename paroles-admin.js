function lrcParse(s){let off=0;const out=[];for(const raw of String(s||'').split(/\r?\n/)){const o=raw.match(/^\[offset:\s*([+-]?\d+)\]/i);if(o){off=o[1]/1000;continue}if(/^\[[a-z#]+:.*\]$/i.test(raw.trim()))continue;
const ts=[...raw.matchAll(/\[(\d+):(\d+(?:[.:]\d+)?)\]/g)],x=raw.replace(/\[\d+:[\d.:]+\]/g,'').trim();if(!x)continue;ts.length?ts.forEach(m=>out.push({t:+m[1]*60+ +m[2].replace(':','.'),x})):out.push({t:null,x})}
if(out.every(l=>l.t!=null))out.sort((a,b)=>a.t-b.t);if(off)out.forEach(l=>l.t!=null&&(l.t=Math.max(0,l.t-off)));return out}
const lrcTime=t=>{const c=Math.round(t*100),p=n=>String(n).padStart(2,'0');return`${p(c/6000|0)}:${p(c%6000/100|0)}.${p(c%100)}`},
lrcText=L=>L.map(l=>(l.t==null?'':'['+lrcTime(l.t)+'] ')+l.x).join('\n');
function lyricsTool(area,dlg,key,commit){const DK='ts_ly_'+key,first=area.value;let L=[],cur=0,sync=false,past=[];
const b=(textContent,onclick,className='')=>el('button',{type:'button',textContent,onclick,className}),bar=(...k)=>el('div',{className:'bar'},...k),
a=()=>dlg.querySelector('audio'),ready=()=>a()?.getAttribute('src')||(toast('Ajoute d’abord le fichier audio'),false),
count=el('small'),list=el('div',{className:'ly-list'}),clock=el('small');
const stats=()=>{const l=lrcParse(area.value);count.textContent=l.length+' lignes, '+l.filter(x=>x.t!=null).length+' calées'};
const keep=()=>{stats();commit();try{localStorage.setItem(DK,area.value)}catch{}};
const write=()=>{area.value=lrcText(L);keep();draw()};
function draw(){list.replaceChildren(...L.map((l,i)=>el('div',{className:'ly-l'+(i==cur?' sel':'')+(i&&l.t!=null&&l.t<L[i-1].t?' bad':'')},
b(l.t==null?'--:--':lrcTime(l.t),()=>{cur=i;if(l.t!=null&&ready()){a().currentTime=l.t;a().play()}draw()}),el('span',{textContent:l.x,onclick:()=>{cur=i;draw()}}),b('−',()=>nudge(i,-.2)),b('+',()=>nudge(i,.2)))));
const s=list.children[cur];if(s)list.scrollTop=s.offsetTop-list.offsetTop-90}
const nudge=(i,d)=>{if(L[i].t!=null){L[i].t=Math.max(0,L[i].t+d);write()}};
const shift=d=>{L.forEach(l=>l.t!=null&&(l.t=Math.max(0,l.t+d)));write()};
function mark(){if(!L.length||!ready())return;const p=a();past.push([cur,L[cur].t]);L[cur].t=Math.max(0,p.currentTime-(p.paused?0:.2));const end=cur==L.length-1;if(!end)cur++;write();if(end)toast('Dernière ligne calée. Touche Enregistrer.')}
const play=b('Lecture / Pause',()=>{if(!ready())return;const p=a();p.onpause=p.onplay=null;p.paused?p.play():p.pause()}),
rate=b('Vitesse 1×',()=>{if(!ready())return;const p=a();p.playbackRate=p.playbackRate==1?.75:p.playbackRate==.75?.5:1;rate.textContent='Vitesse '+String(p.playbackRate).replace('.',',')+'×'});
const syncBox=el('div',{className:'ly-box',hidden:true},bar(play,b('−3 s',()=>ready()&&(a().currentTime-=3)),b('+3 s',()=>ready()&&(a().currentTime+=3)),rate,clock),
b('Caler la ligne',mark,'pri ly-mark'),bar(b('Annuler',()=>{const u=past.pop();if(u){[cur]=u;L[cur].t=u[1];write()}}),b('Tout −0,2 s',()=>shift(-.2)),b('Tout +0,2 s',()=>shift(.2))),list);
const file=el('input',{type:'file',accept:'.lrc,.txt,text/plain',onchange:async e=>{e.stopPropagation();const f=file.files[0];if(!f)return;area.value=lrcText(lrcParse(await f.text()));file.value='';keep()}});
const textBox=el('div',{className:'ly-box'},area,bar(b('Nettoyer',()=>{area.value=lrcText(lrcParse(area.value).filter(l=>!/^[[(]?\s*(couplet|refrain|intro|outro|pont|verse|chorus|hook)\b[^a-zà-ü]*[\])]?\s*:?$/i.test(l.x)));keep()}),
b('Retirer le calage',()=>{if(confirm('Effacer tous les temps ?')){area.value=lrcParse(area.value).map(l=>l.x).join('\n');keep()}}),
b('Exporter .lrc',()=>el('a',{href:URL.createObjectURL(new Blob([area.value])),download:'paroles.lrc'}).click())),el('div',{},'Importer un fichier .lrc ou .txt',file));
const mode=s=>{sync=s;if(s){L=lrcParse(area.value);cur=Math.max(0,L.findIndex(l=>l.t==null));past=[];if(!L.length)toast('Colle d’abord les paroles, une ligne par vers')}textBox.hidden=s;syncBox.hidden=!s;t1.className=s?'':'pri';t2.className=s?'pri':'';if(s)draw()},
t1=b('Texte',()=>mode(false),'pri'),t2=b('Synchroniser',()=>mode(true));
area.oninput=keep;area.rows=10;area.placeholder='Colle les paroles ici, une ligne par vers';
const root=el('div',{className:'ly'},el('b',{textContent:'Paroles'}),count,bar(t1,t2),textBox,syncBox);
let d=null;try{d=localStorage.getItem(DK)}catch{}
if(d!=null&&d!=first){const r=b('Reprendre le brouillon non enregistré',()=>{area.value=d;keep();mode(sync);r.remove()});root.insertBefore(r,textBox)}
dlg.addEventListener('timeupdate',()=>{const p=a();if(!sync||!p)return;clock.textContent=lrcTime(p.currentTime);let n=-1;L.forEach((l,i)=>{if(l.t!=null&&l.t<=p.currentTime)n=i});[...list.children].forEach((e,i)=>e.classList.toggle('now',i==n))},true);
dlg.addEventListener('keydown',e=>{if(sync&&e.code=='Space'&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){e.preventDefault();mark()}});
stats();return root}
