(()=>{const m=document.querySelector('main'),fit=s=>s.style.setProperty('--top',Math.min(0,innerHeight-s.offsetHeight)+'px'),
all=()=>[...m.children].forEach(fit),ro=new ResizeObserver(all);[...m.children].forEach(s=>ro.observe(s));addEventListener('resize',all);all();
addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]'),t=a&&a.hash.length>1&&document.getElementById(a.hash.slice(1));
if(!t||t.parentNode!==m)return;e.preventDefault();t.style.setProperty('position','static','important');const y=t.getBoundingClientRect().top+scrollY;t.style.removeProperty('position');scrollTo({top:y,behavior:'smooth'})})})();
