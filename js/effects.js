
(()=>{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const map=document.querySelector('.xmap'),cap=map.querySelector('p'),xs=map.querySelector('.xs'),home=cap.textContent;
new IntersectionObserver(([e],o)=>{if(e.isIntersecting){map.classList.add('go');xs.scrollLeft=(xs.scrollWidth-xs.clientWidth)*.75;o.disconnect()}},{threshold:.3}).observe(map);
map.querySelectorAll('.rt').forEach(g=>{const on=()=>cap.textContent='India to '+g.dataset.n,off=()=>cap.textContent=home;g.onmouseenter=g.onfocus=on;g.onmouseleave=g.onblur=off});
const ol=document.querySelector('.steps'),line=()=>{const r=ol.getBoundingClientRect(),q=Math.max(0,Math.min(1,(innerHeight*.75-r.top)/r.height));ol.style.setProperty('--q',q);[...ol.children].forEach(li=>li.classList.toggle('lit',q*r.height>li.offsetTop-ol.firstElementChild.offsetTop+20))};
addEventListener('scroll',line,{passive:true});line();
const lp=document.body.appendChild(document.createElement('div'));lp.id='loupe';
const hide=()=>lp.style.display='none';
const zoom=e=>{const t=e.target.closest&&e.target.closest('#pd .pdm');if(!t)return hide();const r=t.getBoundingClientRect(),Z=2.5,x=e.clientX-r.left,y=e.clientY-r.top,up=e.pointerType==='touch'?130:0;
const c=t.cloneNode();c.removeAttribute('id');c.style.cssText+=`;position:absolute;margin:0;max-width:none;aspect-ratio:auto;border-radius:0;width:${r.width*Z}px;height:${r.height*Z}px;left:${103-x*Z}px;top:${103-y*Z}px`;
lp.replaceChildren(c);lp.style.left=e.clientX-105+'px';lp.style.top=e.clientY-105-up+'px';lp.style.display='block'};
document.addEventListener('pointermove',zoom);document.addEventListener('pointerdown',zoom);
document.getElementById('pd').addEventListener('scroll',hide,{passive:true});addEventListener('hashchange',hide);
let fly=null;
document.addEventListener('click',e=>{const b=e.target.closest('[data-a=add],[data-hs=qadd]');if(!b||calm)return;hide();let n=b.parentElement,src;
while(n&&n!==document.body&&!src){src=[...n.querySelectorAll('*')].find(x=>x.offsetWidth>120&&(x.tagName==='IMG'||getComputedStyle(x).backgroundImage.includes('url(')));n=n.parentElement}
if(!src)return;const r=src.getBoundingClientRect(),st=getComputedStyle(src),d=document.createElement('div');
d.style.cssText=`position:fixed;z-index:300;pointer-events:none;border-radius:18px;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;
d.style.backgroundImage=src.tagName==='IMG'?`url("${src.src}")`:st.backgroundImage;d.style.backgroundSize=src.tagName==='IMG'?'cover':st.backgroundSize;d.style.backgroundPosition=st.backgroundPosition;fly={d,r}},true);
addEventListener('click',()=>{if(!fly)return;const{d,r}=fly;fly=null;const cart=document.getElementById('cb'),c=cart.getBoundingClientRect();document.body.classList.remove('co');document.body.appendChild(d);
d.animate([{transform:'none',opacity:1},{transform:`translate(${c.left+c.width/2-r.left-r.width/2}px,${c.top+c.height/2-r.top-r.height/2}px) scale(${34/r.width})`,opacity:.5,borderRadius:'50%'}],{duration:800,easing:'cubic-bezier(.55,-.15,.6,1)'}).onfinish=()=>{d.remove();cart.classList.remove('bump');void cart.offsetWidth;cart.classList.add('bump');setTimeout(()=>document.body.classList.add('co'),450)}});
})();
