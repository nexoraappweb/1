// Démo du site : écoute et navigation libres, compte et modifications bloqués
if(location.search.includes('demo')){
const NO=/^#(profil|abonnement|reglages|parametres|compte|connexion)/,
ACT='[data-fav],[data-add],[data-del],[data-rm],[data-mv],[data-up],[data-clear],[data-dl],.plf button',
say=(m='Réservé aux membres : crée ton compte pour l’utiliser.')=>{let t=document.getElementById('dmsg');if(!t){t=document.createElement('p');t.id='dmsg';t.setAttribute('role','status');t.style.cssText='position:fixed;left:12px;right:12px;top:12px;z-index:999;margin:0;padding:12px;border-radius:14px;background:#c6a8f5;color:#171513;text-align:center;font-weight:600';document.body.append(t)}t.textContent=m;t.hidden=false;clearTimeout(t.h);t.h=setTimeout(()=>t.hidden=true,2500)},
stop=(e,m)=>{e.preventDefault();e.stopImmediatePropagation();say(m)};
addEventListener('click',e=>{if(e.target.closest('a[href^="jam.html"]'))return stop(e,'L’écoute à plusieurs n’est pas encore disponible.');const a=e.target.closest('a[href]'),h=a&&a.getAttribute('href');if(e.target.closest(ACT)||h&&(NO.test(h)||/\.html/.test(h)))stop(e)},true);
addEventListener('submit',e=>stop(e),true);
const guard=e=>{if(NO.test(location.hash)){e&&e.stopImmediatePropagation();history.replaceState(null,'',location.search+'#accueil');dispatchEvent(new HashChangeEvent('hashchange'));say()}};
addEventListener('hashchange',guard);addEventListener('load',()=>guard())}
