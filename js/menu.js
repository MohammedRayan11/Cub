
(()=>{const nav=document.querySelector('.site-nav'),menu=document.getElementById('mn'),g=menu.querySelector('.glide'),cart=document.getElementById('cb'),n=document.getElementById('cartn'),burger=document.getElementById('bg');
const links=[...menu.querySelectorAll(':scope>a:not(.btn),:scope>.dd>a')];let cur=links[0];
const pd=document.getElementById('pd'),sync=()=>nav.classList.toggle('solid',pd.classList.contains('on')||scrollY>24);new MutationObserver(sync).observe(pd,{attributeFilter:['class']});
const move=a=>{if(!a){g.style.opacity=0;return}const r=a.getBoundingClientRect();g.style.width=r.width+'px';g.style.transform=`translateX(${r.left-menu.getBoundingClientRect().left}px)`;g.style.opacity=1};
const spy=()=>{const h=document.documentElement;nav.style.setProperty('--p',scrollY/Math.max(1,h.scrollHeight-h.clientHeight));
let c=links[0];for(const a of links){const e=document.getElementById(a.hash.slice(1));if(e&&e.getClientRects().length&&e.getBoundingClientRect().top<140)c=a}
sync();cur=c;links.forEach(a=>a.classList.toggle('current',a===c));move(c)};
links.forEach(a=>{a.addEventListener('mouseenter',()=>move(a));a.addEventListener('focus',()=>move(a))});
menu.addEventListener('mouseleave',()=>move(cur));
addEventListener('scroll',spy,{passive:true});addEventListener('resize',spy);addEventListener('load',spy);document.fonts&&document.fonts.ready.then(spy);spy();
const shut=()=>{menu.classList.remove('open');nav.classList.remove('mo');burger.setAttribute('aria-expanded',false)};
cart.addEventListener('click',shut);addEventListener('keydown',e=>{if(e.key=='Escape')shut()});
new MutationObserver(()=>{cart.classList.remove('bump');void cart.offsetWidth;cart.classList.add('bump')}).observe(n,{childList:true});})();
