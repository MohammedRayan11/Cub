
(()=>{const g=document.querySelector('#gallery .gal');if(!g)return;
const lb=document.createElement('div');lb.id='gal-lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.innerHTML='<i></i><b></b><button type="button" aria-label="Close">✕</button>';document.body.append(lb);
const im=lb.querySelector('i'),cap=lb.querySelector('b'),close=()=>lb.classList.remove('on'),T=e=>e.target.closest('.gal>div');
g.querySelectorAll(':scope>div').forEach(d=>{d.tabIndex=0;d.setAttribute('role','button')});
const open=t=>{im.style.backgroundImage=t.querySelector('.ph').style.backgroundImage;cap.textContent=t.querySelector('span').textContent;lb.classList.add('on')};
g.addEventListener('click',e=>{const t=T(e);t&&open(t)});
g.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){const t=T(e);if(t){e.preventDefault();open(t)}}});
g.addEventListener('pointermove',e=>{const t=T(e);if(!t)return;const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
t.style.setProperty('--mx',x*100+'%');t.style.setProperty('--my',y*100+'%');t.querySelector('.ph').style.translate=`${(.5-x)*24}px ${(.5-y)*24}px`});
g.addEventListener('pointerout',e=>{const t=T(e);if(t&&!t.contains(e.relatedTarget))t.querySelector('.ph').style.translate=''});
lb.addEventListener('click',close);addEventListener('keydown',e=>{if(e.key=='Escape')close()})})();
