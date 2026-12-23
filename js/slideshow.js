
(()=>{const f=document.querySelector('.abfilm'),s=[...f.querySelectorAll('.ph')],bars=[...f.querySelectorAll('.bar b')],btn=f.querySelector('.abpp');let i=0;
const show=n=>{const old=i;i=n;s.forEach((e,k)=>{e.classList.toggle('on',k===i);e.classList.toggle('was',k===old&&old!==i)});
bars.forEach((b,k)=>{b.classList.toggle('on',k===i);b.classList.toggle('done',k<i)})};
show(0);
f.addEventListener('animationend',e=>{if(e.animationName==='fill')show((i+1)%s.length)});
const stop=v=>{f.classList.toggle('stop',v);btn.setAttribute('aria-label',v?'Play slideshow':'Pause slideshow')};
btn.addEventListener('click',()=>stop(!f.classList.contains('stop')));
stop(matchMedia('(prefers-reduced-motion:reduce)').matches);
new IntersectionObserver(([e])=>f.classList.toggle('off',!e.isIntersecting)).observe(f);})();
