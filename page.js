(()=>{let calm=matchMedia('(prefers-reduced-motion:reduce)').matches;try{calm=calm||!!localStorage.getItem('calm')}catch(e){}
if(calm)document.documentElement.classList.add('calm');
const io=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}));document.querySelectorAll('.r').forEach(e=>io.observe(e));
const d=document.querySelector('.demo');if(!d)return;const s=d.children;let i=0,user=0,vis=0;
const go=()=>{s[i].classList.remove('on');i=(i+1)%s.length;s[i].classList.add('on')};
d.onclick=e=>{if(e.target.closest('.tap')){user=1;go()}};
new IntersectionObserver(([x])=>vis=x.isIntersecting,{threshold:.5}).observe(d);
setInterval(()=>vis&&!user&&!calm&&!document.hidden&&go(),3200)})();
