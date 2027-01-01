const _IMG={"raw-black": "images/img-46.jpg", "raw-mini": "images/img-47.jpg", "raw-straight": "images/img-48.jpg", "p8": "images/img-08.jpg", "raw-powder": "images/img-49.jpg", "p4": "images/img-10.jpg", "p7": "images/img-25.jpg", "oud-everyday": "images/oud-jura.jpg", "p1w": "images/img-35.jpg", "p10": "images/img-24.jpg", "raw-frankincense": "images/img-36.jpg", "p3": "images/img-23.jpg", "raw-chunks": "images/img-50.jpg", "p2": "images/img-07.jpg", "p5": "images/img-38.jpg", "oud-hindi": "images/img-39.jpg", "p6": "images/img-21.jpg", "p9": "images/img-22.jpg", "oud-thai": "images/oud-salla.jpg", "oil-classic": "images/img-41.jpg", "oil-forest": "images/img-42.jpg", "oil-assam": "images/img-43.jpg", "attar-mukhallat": "images/img-09.jpg", "attar-shamama": "images/img-44.jpg", "attar-kasturi": "images/img-45.jpg"};
(()=>{
const WA='919036783495',CUR='₹'; // WhatsApp number for orders (country code + number)
const C=[
{id:'oud-chips',n:'Oud Chips',im:['p9','p2','p10'],sp:['Grade','Origin','Burn time'],u:'Place a small chip on a charcoal burner and let the smoke rise slowly. Keep chips in a sealed tin away from sunlight.',
min:12,sz:[['1 gm',1]],p:[
['Jura','Indian agarwood (oud) chips in the Jura grade, for slow burning at home.',250,'Jura','India','On request'],
['Salla','Indian agarwood (oud) chips in the Salla grade, for slow burning at home.',140,'Salla','India','On request'],
['Muri','Indian agarwood (oud) chips in the Muri grade, for slow burning at home.',150,'Muri','India','On request']]},
{id:'oud-oil',n:'Oud Oil',im:['p6','p8','p10'],sp:['Strength','Distilled from'],u:'Dab a drop on pulse points or clothing. A little goes a long way; the scent deepens over the first hour.',
sz:[['3 ml',1],['6 ml',2],['12 ml',4]],p:[
['Classic Dehn Al Oud','Steam-distilled, deep and woody. Our everyday pure oud oil.',750,'Pure','Assam agarwood','',{4:2250}],
['Forest Oud','Deep, earthy and woody, with the wild character of forest agarwood.',2910,'Pure','Forest agarwood',''],
['Dehn Al Oud (Assam)','Pure Assam agarwood oil. Warm, resinous and richly woody.',3750,'Pure','Assam agarwood','']]},
{id:'attars',n:'Attars',im:['p8','p4','p6'],sp:['Type','Key notes','Base'],u:'Alcohol-free. Apply to wrists, neck and clothing. Layer with oud oil for a stronger trail.',
sz:[['3 ml',1],['6 ml',2],['12 ml',4]],p:[
['Oud Mukhallat','Layered blend of oud, musk, saffron and amber.',600,'Mukhallat','Oud, saffron, amber','Sandalwood oil'],
['Shamamatul Amber','Classic golden attar of amber and saffron. Warm, sweet and lightly spiced.',600,'Mukhallat','Amber, saffron, spices','Sandalwood oil'],
['Musk Kasturi','Deep, dark musk with a soft, lasting trail.',1200,'Attar','Musk','Sandalwood oil']]},
{id:'bakhoor',n:'Bakhoor Raw Materials',im:['p4','p2','p9'],sp:['Type','Size','Burn on'],u:'Place a small piece on a lit charcoal disc. Keep in a sealed container away from sunlight and moisture.',
sz:[['1 kg',1]],p:[
['Brown Chips (Medium)','Medium-size brown bakhoor chips for burning on charcoal.',875,'Chips','Medium','Charcoal burner'],
['Black Chips (Medium)','Medium-size black bakhoor chips for burning on charcoal.',900,'Chips','Medium','Charcoal burner'],
['Mini Chips (Jura)','Small-size bakhoor chips, quick to light and easy to portion.',700,'Chips','Mini','Charcoal burner'],
['Powder (Dakhoon)','Fine bakhoor powder (dakhoon) for burning on charcoal.',950,'Powder','Fine','Charcoal burner'],
['Salla Chips','Salla bakhoor chips for burning on charcoal.',900,'Chips','Long sticks','Charcoal burner']]},
{id:'loban',n:'Loban',im:['p7','p10','p9'],sp:['Type','Origin','Best for'],u:'Place a small piece on a lit charcoal disc and let the smoke rise slowly. Keep in a sealed container.',
sz:[['25 g',1]],p:[
['Hojari Omani Loban','Hojari-grade Omani frankincense. Pale, citrusy resin tears for burning.',350,'Resin tears','Oman','Burning']]}];
const P=[];C.forEach(c=>c.p.forEach((p,i)=>P.push({id:c.id+'-'+(i+1),c,i,n:p[0],d:p[1],b:p[2],s:p.slice(3,6),o:p[6]||{}})));
const $=s=>document.querySelector(s),fm=n=>CUR+n.toLocaleString('en-IN'),pr=(p,m)=>p.o[m]!=null?p.o[m]:m===1?p.b:Math.round(p.b*m/10)*10,un=p=>p.c.sz[0][0].replace(/^1 /,''),mn=p=>p.c.min||1,lim=(p,n)=>Math.max(mn(p),Math.min(p.c.min?999:99,n)),szt=c=>c.min?`Minimum ${c.min} gm (1 Tola)`:c.sz.map(x=>x[0]).join(', '),qs=(p,n)=>p.c.min?n+' gm':n,
min=p=>p.c.min?`<p class="sub"><b>Minimum order ${p.c.min} gm (1 Tola).</b> Add more, 1 gm at a time.</p>`:'',
gb=(p,n,a)=>p.c.min?`<div class="sz">${[12,24,36,60].map(g=>`<button type="button" ${a}="${g}" class="${g==n?'on':''}">${g} gm</button>`).join('')}</div>`:'',pf=p=>p.b?`${fm(p.b)} <span class="pu">/ ${un(p)}${p.c.min?`, min ${p.c.min} gm`:''}</span>`:'Price on request'; // p.o = exact price overrides keyed by size multiplier (e.g. {4:2250} = 12 ml)
// Products with their own photo (images/<name>.jpg)
const OWN={'oud-oil-1':'oil-classic','oud-oil-2':'oil-forest','oud-oil-3':'oil-assam','attars-1':'attar-mukhallat','attars-2':'attar-shamama','attars-3':'attar-kasturi','oud-chips-1':'oud-everyday','oud-chips-2':'oud-thai','oud-chips-3':'oud-hindi','bakhoor-1':'raw-chunks','bakhoor-2':'raw-black','bakhoor-3':'raw-mini','bakhoor-4':'raw-powder','bakhoor-5':'raw-straight','loban-1':'raw-frankincense'};
const crop=(p,k)=>OWN[p.id]?`background-image:url(${_IMG[OWN[p.id]]});background-size:cover;background-position:50% 65%`:`background-image:url(${_IMG[p.c.im[k]]});background-size:${(p.i+k)%2?'170%':'cover'};background-position:${['50% 50%','15% 25%','85% 70%','30% 85%','75% 15%'][(p.i+k*2)%5]}`;
let cur=0,sel,z=0,q=1,k=0,cart=[];
try{cart=JSON.parse(localStorage.getItem('cg6')||'[]')}catch(e){}
const save=()=>{try{localStorage.setItem('cg6',JSON.stringify(cart))}catch(e){}};
const wa=t=>window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(t),'_blank');
const get=id=>P.find(x=>x.id==id);
cart=cart.filter(x=>get(x.id)).reduce((a,x)=>{const p=get(x.id);if(p.c.min){x.q=x.z?x.q*12:x.q;x.z=0}const o=a.find(y=>y.id==x.id&&y.z==x.z);o?o.q+=x.q:a.push(x);return a},[]);
cart.forEach(x=>x.q=Math.max(mn(get(x.id)),x.q));save();

function list(){
$('#tb').innerHTML=C.map((c,i)=>`<button class="${i==cur?'on':''}" data-i="${i}">${c.n}</button>`).join('');
$('#pgl').innerHTML=P.filter(p=>p.c==C[cur]).map(p=>`<a class="pc" href="#p-${p.id}"><span class="pi" style="${crop(p,0)}"></span><span class="b"><h3>${p.n}</h3><small>${pf(p)}</small></span></a>`).join('')}

function dp(){const p=sel,c=p.c,s=c.sz[z],price=pr(p,s[1]);
$('#pd').innerHTML=`<div class="wrap"><a class="bk2" href="#cat-${c.id}">← Back to ${c.n}</a><div class="pdg">
<div><div class="pdm" style="${crop(p,k)}"></div><div class="th">${(OWN[p.id]?[]:[0,1,2]).map(j=>`<button data-k="${j}" class="${j==k?'on':''}" style="${crop(p,j)}" aria-label="Photo ${j+1}"></button>`).join('')}</div></div>
<div><div class="eyebrow">${c.n}</div><h2 style="font-size:clamp(2.2rem,4.5vw,3.2rem);margin-top:8px">${p.n}</h2>
<div class="pp">${p.b?`${fm(price)} <small>per ${s[0]}</small>`:'Price on request'}</div><p class="sub">${p.d}</p><p class="sub">${c.u}</p>${min(p)}
<b class="lb">Size</b>${c.min?gb(p,q,'data-g'):`<div class="sz">${c.sz.map((x,j)=>`<button data-z="${j}" class="${j==z?'on':''}">${x[0]}</button>`).join('')}</div>`}
<b class="lb">Quantity</b><div class="qt"><button data-q="-1" aria-label="Less">−</button><span>${qs(p,q)}</span><button data-q="1" aria-label="More">+</button></div>
<div class="tot"${p.b?'':' style="display:none"'}>Total <b>${fm(price*q)}</b></div>
<div class="cta"><button class="btn fill" data-a="add"${p.b?'':' style="display:none"'}>Add to cart</button><button class="btn ghost" data-a="buy"><svg class="wi" viewBox="0 0 24 24"><use href="#i-wa"/></svg>Order on WhatsApp</button></div>
<table class="spec">${c.sp.map((l,j)=>`<tr><td>${l}</td><td>${p.s[j]}</td></tr>`).join('')}<tr><td>Order size</td><td>${szt(c)}</td></tr><tr><td>Packing</td><td>Sealed, odour-safe, export-ready</td></tr></table></div></div></div>`}

function cr(){let t=0,n=0;
$('#ci').innerHTML=cart.length?cart.map((x,i)=>{const p=get(x.id),s=p.c.sz[x.z],l=pr(p,s[1])*x.q;t+=l;n+=p.c.min?1:x.q;
return `<div class="ln"><b>${p.n}</b><b>${fm(l)}</b><small>${p.c.min?`${fm(p.b)} per gm, min ${p.c.min} gm`:`${s[0]} · ${fm(pr(p,s[1]))} each`}</small><span></span><div class="qt"><button data-c="${i}" data-d="-1">−</button><span>${qs(p,x.q)}</span><button data-c="${i}" data-d="1">+</button></div><u data-r="${i}">Remove</u></div>`}).join(''):'<p class="sub">Your cart is empty. Pick a product and add it here.</p>';
$('#ct').textContent=fm(t);$('#cartn').textContent=n;$('#cartn').hidden=!n;$('#cb').setAttribute('aria-label',`Open cart, ${n} items`);$('#cs').disabled=!cart.length;cd_t=t;$('#ci').insertAdjacentHTML('beforeend',savedList())}
let cd_t=0;
const line=(p,z,q)=>{const s=p.c.sz[z],l=pr(p,s[1])*q;return `- ${p.n} ${p.c.min?`: ${q} gm`:`(${s[0]}) x ${q}`}${p.b?` = ${fm(l)}`:', please share the price'}`};

document.body.insertAdjacentHTML('beforeend',`<div id="pd" role="dialog" aria-label="Product details"></div><div id="cv"></div><aside id="cd" aria-label="Cart"><header><h3 style="font-size:1.8rem">Your Order</h3><button data-a="x" aria-label="Close">✕</button></header><div id="ci"></div><div>
<p style="margin:0 0 10px">Total <b id="ct" style="font:600 1.4rem var(--serif);font-variant-numeric:lining-nums"></b></p><input id="nm" placeholder="Your name"><textarea id="ad" rows="2" placeholder="Delivery address or country"></textarea><button class="btn fill" id="cs"><svg class="wi" viewBox="0 0 24 24"><use href="#i-wa"/></svg>Send order on WhatsApp</button></div></aside>`);

document.addEventListener('click',e=>{const t=e.target.closest('button,u');if(!t)return;const d=t.dataset;
if(d.i!=null){cur=+d.i;list()}
if(d.z!=null){z=+d.z;dp()}if(d.k!=null){k=+d.k;dp()}
if(d.q){q=lim(sel,q+ +d.q);dp()}if(d.g){q=+d.g;dp()}
if(d.a=='add'){const key=cart.find(x=>x.id==sel.id&&x.z==z);key?key.q+=q:cart.push({id:sel.id,z,q});save();cr();document.body.classList.add('co')}
if(d.a=='buy')wa(`*New order - CubiGo Exports*\n\n${line(sel,z,q)}\n\nPlease confirm availability and delivery.`);
if(d.a=='x'||t.id=='cv')document.body.classList.remove('co');
if(d.c!=null){const x=cart[+d.c];const p=get(x.id);x.q+=+d.d;if(p.c.min)x.q=lim(p,x.q);else if(x.q<1)cart.splice(+d.c,1);save();cr()}
if(d.r!=null){cart.splice(+d.r,1);save();cr()}
if(t.id=='cb')document.body.classList.add('co');
if(t.id=='cs'){wa(`*New order - CubiGo Exports*\nName: ${$('#nm').value||'-'}\nDelivery: ${$('#ad').value||'-'}\n\n${cart.map(x=>line(get(x.id),x.z,x.q)).join('\n')}\n\n*Total: ${fm(cd_t)}*`)}});
$('#cv').onclick=()=>document.body.classList.remove('co');

function route(){const hs=location.hash,m=hs.match(/^#p-(.+)$/),pd=$('#pd');
if(m&&get(m[1])){sel=get(m[1]);z=0;q=mn(sel);k=nk;nk=0;dp();pd.classList.add('on');pd.scrollTop=0;document.body.style.overflow='hidden';return}
pd.classList.remove('on');document.body.style.overflow='';
const c=hs.match(/^#cat-(.+)$/),i=c?C.findIndex(x=>x.id==c[1]):-1;
if(i>=0){cur=i;list();$('#products').scrollIntoView()}}
/* ===== Home showcase =====
   To change which products appear, or their order, edit these two lists.
   Each row: [product id, photo, background-size, background-position]
   Product id = category id + position in that category (e.g. 'oud-oil-1').
   Names and prices come from the catalogue above, so you only edit them once. */
const SELECTIONS=[
['oud-oil-1','p6','cover','50% 50%'],
['oud-chips-1','p9','cover','50% 50%'],
['bakhoor-1','p9','cover','50% 50%'],
['oud-chips-2','p9','cover','50% 50%'],
['bakhoor-2','p9','cover','50% 50%'],
['oud-chips-3','p9','cover','50% 50%'],
['bakhoor-3','p9','cover','50% 50%'],
['loban-1','p9','cover','50% 50%'],
['bakhoor-4','p9','cover','50% 50%']];
const BEST=[
['oud-oil-3','p6','cover','50% 50%'],
['attars-1','p8','cover','50% 50%'],
['attars-2','p8','cover','50% 50%'],
['oud-chips-1','p9','cover','50% 50%']];

[...SELECTIONS,...BEST].forEach(r=>{if(OWN[r[0]]){r[1]=OWN[r[0]];r[2]='cover';r[3]='50% 65%'}});
const ico=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const IC={wish:ico('<path d="M12 20s-8-4.8-8-10.7A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.3C20 15.2 12 20 12 20z"/>'),
cmp:ico('<path d="M12 3 3 8l9 5 9-5-9-5z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>'),
qv:ico('<path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>'),
prev:ico('<path d="M15 5l-7 7 7 7"/>'),next:ico('<path d="M9 5l7 7-7 7"/>')};
const tint=ph=>/^p(3|5|9)$/.test(ph)?' mul':'';
const photo=(ph,s,pos)=>`background-image:url(${_IMG[ph]});background-size:${s};background-position:${pos}`;

function card([id,ph,s,pos]){const p=get(id);if(!p)return'';
const at=`href="#p-${id}" data-ph="${Math.max(0,p.c.im.indexOf(ph))}"`;
const btn=(a,label)=>`<button type="button" data-hs="${a}" data-id="${id}" ${a=='qv'?'':'aria-pressed="false"'} aria-label="${label}: ${p.n}" title="${label}">${IC[a]}</button>`;
return `<article class="hs-card"><div class="hs-media"><a class="hs-img${tint(ph)}" ${at} tabindex="-1" aria-hidden="true" style="${photo(ph,s,pos)}"></a>
<div class="hs-act">${btn('wish','Wishlist')}${btn('cmp','Compare')}${btn('qv','Quick view')}</div>
<a class="hs-opt" ${at}>Select Options</a></div><h3><a ${at}>${p.n}</a></h3><p class="hs-price">${pf(p)}</p></article>`}
{const t=$('#hs-best');
BEST.forEach((r,i)=>t.style.setProperty('--bi'+i,`url(${_IMG[r[1]]})`));
const one=BEST.map((r,i)=>card(r).replace(`background-image:url(${_IMG[r[1]]})`,`background-image:var(--bi${i})`)).join(''),g=one+one+one;
t.innerHTML=`<div class="hs-grp">${g}</div><div class="hs-grp" aria-hidden="true">${g}</div>`;
t.querySelectorAll('.hs-grp[aria-hidden] a,.hs-grp[aria-hidden] button').forEach(e=>e.tabIndex=-1)}

{const t=$('#hs-best'),car=t.parentElement,box=document.createElement('div');
box.className='hs-bwrap';car.before(box);box.append(car);
box.insertAdjacentHTML('beforeend',`<button type="button" class="hs-nav prev" aria-label="Scroll left">${IC.prev}</button><button type="button" class="hs-nav next" aria-label="Scroll right">${IC.next}</button>`);
const auto=!matchMedia('(prefers-reduced-motion:reduce)').matches;
let pos=0,last=0,hold=0,over=false,touch=false,ready=false;
const half=()=>t.scrollWidth/2;
const wrap=()=>{if(!auto)return;const h=half(),x=car.scrollLeft;if(x<h*.25){car.scrollLeft=x+h;pos=car.scrollLeft}else if(x>h*1.25){car.scrollLeft=x-h;pos=car.scrollLeft}};
const pause=ms=>{hold=Math.max(hold,performance.now()+ms)};
function tick(now){const dt=Math.min(now-last,50);last=now;const h=half();
if(auto&&h){if(!ready){car.scrollLeft=pos=h*.5;ready=true}
if(!over&&!touch&&now>hold){wrap();pos+=h/60000*dt;car.scrollLeft=pos}}
requestAnimationFrame(tick)}
car.addEventListener('scroll',()=>{if(Math.abs(car.scrollLeft-pos)>2){pos=car.scrollLeft;pause(1200);const h=half();if(pos<h*.1||pos>h*1.35)wrap()}},{passive:true});
car.addEventListener('touchstart',()=>{touch=true},{passive:true});
['touchend','touchcancel'].forEach(e=>car.addEventListener(e,()=>{touch=false;pause(1500)},{passive:true}));
box.addEventListener('pointerenter',e=>{if(e.pointerType=='mouse')over=true});
box.addEventListener('pointerleave',()=>{over=false});
car.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))pause(8000)});
const go=d=>{const c=t.querySelector('.hs-card'),step=c.offsetWidth+parseFloat(getComputedStyle(c).marginRight);wrap();pause(1800);car.scrollBy({left:d*step,behavior:auto?'smooth':'auto'})};
const [a,b]=box.querySelectorAll('.hs-nav');a.onclick=()=>go(-1);b.onclick=()=>go(1);
requestAnimationFrame(tick)}

document.querySelectorAll('.hs-car:not(.hs-marq)').forEach(car=>{const t=car.querySelector('.hs-track');
car.insertAdjacentHTML('beforeend',`<button type="button" class="hs-nav prev" aria-label="Previous">${IC.prev}</button><button type="button" class="hs-nav next" aria-label="Next">${IC.next}</button>`);
const [a,b]=car.querySelectorAll('.hs-nav');
const up=()=>{a.disabled=t.scrollLeft<4;b.disabled=t.scrollLeft>t.scrollWidth-t.clientWidth-4};
const go=d=>t.scrollBy({left:d*(t.clientWidth+parseFloat(getComputedStyle(t).columnGap))});
a.onclick=()=>go(-1);b.onclick=()=>go(1);
t.addEventListener('scroll',up,{passive:true});addEventListener('resize',up);up()});

document.body.insertAdjacentHTML('beforeend',`<div id="hs-ov"><div class="hs-dlg" role="dialog" aria-modal="true"><button type="button" class="hs-x" data-hs="close" aria-label="Close">✕</button><div class="hs-body"></div></div></div>
<div id="hs-bar"><span></span><button type="button" data-hs="cmp-open"></button><button type="button" class="hs-clear" data-hs="cmp-clear" aria-label="Clear comparison">✕</button></div><div id="hs-toast" role="status"></div>`);

let nk=0,wish=[],cmp=[],qv,mode='',back=null,tt;
try{wish=JSON.parse(localStorage.getItem('cg4-wish')||'[]').filter(id=>get(id))}catch(e){wish=[]}
const shot=id=>{const r=[...SELECTIONS,...BEST].find(x=>x[0]==id),p=get(id);return r?{cl:tint(r[1]),st:photo(r[1],r[2],r[3]),k:Math.max(0,p.c.im.indexOf(r[1]))}:{cl:tint(p.c.im[0]),st:crop(p,0),k:0}};
const paint=()=>document.querySelectorAll('.hs-act [aria-pressed]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.hs=='wish'?wish:cmp).includes(b.dataset.id)));
function toast(msg,view){const t=$('#hs-toast');t.innerHTML=msg+(view?'<button type="button" data-hs="view">View</button>':'');t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3000)}
function savedList(){return wish.length?`<div class="hs-saved"><h4>Wishlist</h4>${wish.map(id=>{const p=get(id);return `<div class="ln"><a href="#p-${id}">${p.n}</a><u data-hs="wish" data-id="${id}">Remove</u><small>${pf(p)}</small></div>`}).join('')}</div>`:''}

function openOv(html,m,label){const o=$('#hs-ov'),was=o.classList.contains('on');if(!was)back=document.activeElement;mode=m;$('#hs-toast').classList.remove('on');
o.querySelector('.hs-body').innerHTML=html;o.querySelector('.hs-dlg').setAttribute('aria-label',label);o.classList.add('on');document.body.style.overflow='hidden';
if(!was)o.querySelector('.hs-x').focus({preventScroll:true})}
function closeOv(){const o=$('#hs-ov');if(!o.classList.contains('on'))return;o.classList.remove('on');mode='';
if(!$('#pd').classList.contains('on'))document.body.style.overflow='';if(back&&back.isConnected)back.focus({preventScroll:true})}

function quick(){const p=get(qv.id),c=p.c,s=c.sz[qv.z],price=pr(p,s[1]),m=shot(qv.id);
openOv(`<div class="hs-qv"><div class="hs-qp${m.cl}" style="${m.st}"></div><div class="hs-qi"><div class="eyebrow">${c.n}</div><h3>${p.n}</h3>
<div class="pp">${p.b?`${fm(price)} <small>per ${s[0]}</small>`:'Price on request'}</div><p>${p.d}</p>
${min(p)}<b class="hs-l">Size</b>${c.min?gb(p,qv.q,'data-hs="qg" data-n'):`<div class="sz">${c.sz.map((x,j)=>`<button type="button" data-hs="qz" data-n="${j}" class="${j==qv.z?'on':''}">${x[0]}</button>`).join('')}</div>`}
<b class="hs-l">Quantity</b><div class="qt"><button type="button" data-hs="qq" data-n="-1" aria-label="Less">−</button><span>${qs(p,qv.q)}</span><button type="button" data-hs="qq" data-n="1" aria-label="More">+</button></div>
<div class="tot"${p.b?'':' style="display:none"'}>Total <b>${fm(price*qv.q)}</b></div>
<div class="cta"><button type="button" class="btn fill" data-hs="qadd"${p.b?'':' style="display:none"'}>Add to cart</button><a class="btn ghost" href="#p-${p.id}" data-ph="${m.k}">Full details</a></div></div></div>`,'qv',p.n)}

function compare(){const L=cmp.map(get),labels=[...new Set(L.flatMap(p=>p.c.sp))];
const row=(h,f)=>`<tr><th scope="row">${h}</th>${L.map(p=>`<td>${f(p)}</td>`).join('')}</tr>`;
openOv(`<div class="hs-cmp"><h3>Compare Products</h3><div class="hs-scroll"><table style="--c:${L.length}"><thead><tr><th></th>${L.map(p=>{const m=shot(p.id);return `<td><span class="hs-th${m.cl}" style="${m.st}"></span><b>${p.n}</b><u data-hs="cmp" data-id="${p.id}">Remove</u></td>`}).join('')}</tr></thead><tbody>
${row('Price',p=>pf(p))}${row('Category',p=>p.c.n)}${row('About',p=>p.d)}
${labels.map(l=>row(l,p=>p.s[p.c.sp.indexOf(l)]||'N/A')).join('')}${row('Sizes',p=>szt(p.c))}${row('',p=>`<a href="#p-${p.id}">Select Options</a>`)}</tbody></table></div></div>`,'cmp','Compare Products')}

function bar(){const b=$('#hs-bar'),g=b.querySelector('[data-hs="cmp-open"]');b.classList.toggle('on',cmp.length>0);
b.querySelector('span').textContent=cmp.length+' selected';g.disabled=cmp.length<2;g.textContent=cmp.length<2?'Pick 1 more':'Compare'}

document.addEventListener('click',e=>{
const l=e.target.closest('a[href^="#"]');
if(l&&!(e.ctrlKey||e.metaKey||e.shiftKey))nk=+(l.dataset.ph||0);
if(l&&l.closest('#hs-ov,#cd')){closeOv();document.body.classList.remove('co')}
if(l&&l.matches('.hs-cat[href^="#cat-"]')&&location.hash==l.getAttribute('href')){e.preventDefault();route()}
if(e.target.id=='hs-ov')return closeOv();
const t=e.target.closest('[data-hs]');if(!t)return;const d=t.dataset,a=d.hs;
if(a=='wish'){const i=wish.indexOf(d.id);i<0?wish.push(d.id):wish.splice(i,1);try{localStorage.setItem('cg4-wish',JSON.stringify(wish))}catch(x){}paint();cr();if(i<0)toast('Saved to wishlist',1)}
if(a=='cmp'){const i=cmp.indexOf(d.id);if(i>=0)cmp.splice(i,1);else if(cmp.length<3)cmp.push(d.id);else toast('You can compare up to 3 products');paint();bar();if(mode=='cmp')cmp.length>1?compare():closeOv()}
if(a=='cmp-open')compare();
if(a=='cmp-clear'){cmp=[];paint();bar()}
if(a=='qv'){qv={id:d.id,z:0,q:mn(get(d.id))};quick()}
if(a=='qg'){qv.q=+d.n;quick()}
if(a=='qz'){qv.z=+d.n;quick();$(`#hs-ov [data-hs="qz"][data-n="${d.n}"]`).focus({preventScroll:true})}
if(a=='qq'){qv.q=lim(get(qv.id),qv.q+ +d.n);quick();$(`#hs-ov [data-hs="qq"][data-n="${d.n}"]`).focus({preventScroll:true})}
if(a=='qadd'){const x=cart.find(x=>x.id==qv.id&&x.z==qv.z);x?x.q+=qv.q:cart.push({id:qv.id,z:qv.z,q:qv.q});save();cr();closeOv();document.body.classList.add('co')}
if(a=='close')closeOv();
if(a=='view'){$('#hs-toast').classList.remove('on');document.body.classList.add('co');$('#ci').scrollTop=$('#ci').scrollHeight}});
addEventListener('keydown',e=>{if(e.key=='Escape')closeOv()});
addEventListener('hashchange',closeOv);
paint();

addEventListener('hashchange',route);list();cr();route();
})();
