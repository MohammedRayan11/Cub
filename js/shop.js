const _IMG={"oil-forest": "images/products/oil-forest.jpg", "oil-assam": "images/products/oil-assam.jpg", "attar-shamama": "images/products/attar-shamama.jpg", "attar-kasturi": "images/products/attar-kasturi.jpg", "p8": "images/products/p8.jpg", "perfume-royale": "images/products/perfume-royale.jpg", "raw-powder": "images/products/raw-powder.jpg", "attar-musk": "images/products/attar-musk.jpg", "p4": "images/products/p4.jpg", "raw-sandalwood": "images/products/raw-sandalwood.jpg", "p7": "images/products/p7.jpg", "oil-cambodi": "images/products/oil-cambodi.jpg", "oud-everyday": "images/products/oud-everyday.jpg", "p1w": "images/products/p1w.jpg", "raw-labdanum": "images/products/raw-labdanum.jpg", "p10": "images/products/p10.jpg", "attar-saffron": "images/products/attar-saffron.jpg", "raw-frankincense": "images/products/raw-frankincense.jpg", "attar-mukhallat": "images/products/attar-mukhallat.jpg", "p3": "images/products/p3.jpg", "oil-royal": "images/products/oil-royal.jpg", "raw-chunks": "images/products/raw-chunks.jpg", "p2": "images/products/p2.jpg", "attar-sandal": "images/products/attar-sandal.jpg", "perfume-amber": "images/products/perfume-amber.jpg", "oil-classic": "images/products/oil-classic.jpg", "p5": "images/products/p5.jpg", "perfume-leather": "images/products/perfume-leather.jpg", "oil-cut": "images/products/oil-cut.jpg", "oud-hindi": "images/products/oud-hindi.jpg", "attar-rose": "images/products/attar-rose.jpg", "perfume-rose": "images/products/perfume-rose.jpg", "p6": "images/products/p6.jpg", "oil-hindi": "images/products/oil-hindi.jpg", "perfume-musk": "images/products/perfume-musk.jpg", "p9": "images/products/p9.jpg", "oud-thai": "images/products/oud-thai.jpg", "oud-super": "images/products/oud-super.jpg", "oud-cambodi": "images/products/oud-cambodi.jpg"};
(()=>{
const WA='919986916241',CUR='₹'; // WhatsApp number for orders (country code + number)
const C=[
{id:'oud-chips',n:'Oud chips',im:['p9','p2','p10'],sp:['Grade','Origin','Burn time'],u:'Place a small chip on an electric or charcoal burner and let the smoke rise slowly. Keep chips in a sealed tin away from sunlight.',
sz:[['25 g',1],['50 g',1.9],['100 g',3.6],['250 g',8.5]],p:[
['Everyday Agarwood Chips','Light, clean woodiness for daily burning at home.',650,'B','Assam, India','30–45 min'],
['Cambodi Royal Chips','Sweet, creamy smoke with a soft fruity opening.',1800,'AA','Cambodia','60 min'],
['Hindi Dark Resin Chips','Dense, dark chips with a deep leathery character.',2400,'AA+','Assam, India','75 min'],
['Thai Honey Chips','Smooth and honeyed, a favourite for gifting.',1500,'A+','Thailand','50 min'],
['Super Select Chips','Our top lot: heavy resin, long-lasting and complex.',4800,'Super','Laos','90+ min']]},
{id:'oud-oil',n:'Oud oil',im:['p6','p8','p10'],sp:['Strength','Distilled from','Longevity'],u:'Dab a drop on pulse points or clothing. A little goes a long way; the scent deepens over the first hour.',
sz:[['3 ml',1],['6 ml',1.9],['12 ml',3.6],['25 ml',7]],p:[
['Classic Dehn Al Oud','Steam-distilled, deep and woody. Our everyday pure oud oil.',1800,'Pure','Assam agarwood','12 h+'],
['Cambodi Oud Oil','Sweet, fruity and smooth with a soft amber finish.',3200,'Pure','Cambodian agarwood','14 h+'],
['Hindi Black Oud Oil','Dark, smoky and animalic. For those who like it strong.',2600,'Pure','Assam agarwood','16 h+'],
['Royal Aged Oud Oil','Aged over years in copper; rounded, rich and rare.',5500,'Pure, aged','Mixed aged lots','18 h+'],
['Oud Cut Oil','Pure oud softened in a light base. Easy to wear daily.',900,'Blended','Assam agarwood','8 h'],
['Forest Oud','Deep, earthy and woody, with the wild character of forest agarwood.',2400,'Pure','Forest agarwood','14 h+'],
['Dehn Al Oud (Assam)','Pure Assam agarwood oil. Warm, resinous and richly woody.',2200,'Pure','Assam agarwood','14 h+']]},
{id:'attars',n:'Attars',im:['p8','p4','p6'],sp:['Type','Key notes','Base'],u:'Alcohol-free. Apply to wrists, neck and clothing. Layer with oud oil for a stronger trail.',
sz:[['6 ml',1],['12 ml',1.8],['25 ml',3.4],['50 ml',6.2]],p:[
['Oud Mukhallat','Layered blend of oud, musk, saffron and amber.',1200,'Mukhallat','Oud, saffron, amber','Sandalwood oil'],
['Rose & Oud Attar','Fresh Taif-style rose over a warm woody base.',950,'Attar','Rose, oud','Sandalwood oil'],
['Saffron Amber','Warm, golden and slightly sweet.',1400,'Mukhallat','Saffron, amber, musk','Sandalwood oil'],
['White Musk Attar','Soft, clean and powdery. Easy for everyday wear.',600,'Attar','White musk, jasmine','Odourless oil'],
['Sandal Oud Attar','Creamy sandalwood with a smoky oud heart.',1100,'Attar','Sandalwood, oud','Sandalwood oil'],
['Shamamatul Amber','Classic golden attar of amber and saffron. Warm, sweet and lightly spiced.',1500,'Mukhallat','Amber, saffron, spices','Sandalwood oil'],
['Musk Kasturi','Deep, dark musk with a soft, lasting trail.',1800,'Attar','Musk','Sandalwood oil']]},
{id:'raw-materials',n:'Raw materials',im:['p7','p10','p9'],sp:['Form','Origin','Best for'],u:'Sold by weight for distillers, blenders and perfumers. Ask us for bulk lots and sample sizes.',
sz:[['100 g',1],['250 g',2.3],['500 g',4.4],['1 kg',8.5]],p:[
['Raw Agarwood Chunks','Unprocessed heartwood pieces for distilling or grinding.',2200,'Chunks','Assam, India','Distilling'],
['Agarwood Powder','Fine powder for incense, bakhoor and dakhoon making.',800,'Powder','Assam, India','Incense making'],
['Frankincense (Luban)','Pale, citrusy resin tears for burning.',700,'Resin tears','Oman','Burning, blending'],
['Sandalwood Chips','Creamy aromatic chips with a soft sweet scent.',1600,'Chips','Mysuru, India','Blending, burning'],
['Labdanum Resin','Sticky amber-like resin for bakhoor bases.',900,'Resin','Mediterranean','Bakhoor bases']]}];
const P=[];C.forEach(c=>c.p.forEach((p,i)=>P.push({id:c.id+'-'+(i+1),c,i,n:p[0],d:p[1],b:p[2],s:p.slice(3)})));
const $=s=>document.querySelector(s),fm=n=>CUR+n.toLocaleString('en-IN'),pr=(p,m)=>Math.round(p.b*m/10)*10;
// Products with their own photo (images/<name>.jpg)
const OWN={'oud-chips-1':'oud-everyday','oud-chips-2':'oud-cambodi','oud-chips-3':'oud-hindi','oud-chips-4':'oud-thai','oud-chips-5':'oud-super','oud-oil-1':'oil-classic','oud-oil-2':'oil-cambodi','oud-oil-3':'oil-hindi','oud-oil-4':'oil-royal','oud-oil-5':'oil-cut','oud-oil-6':'oil-forest','oud-oil-7':'oil-assam','attars-1':'attar-mukhallat','attars-2':'attar-rose','attars-3':'attar-saffron','attars-4':'attar-musk','attars-5':'attar-sandal','attars-6':'attar-shamama','attars-7':'attar-kasturi','raw-materials-1':'raw-chunks','raw-materials-2':'raw-powder','raw-materials-3':'raw-frankincense','raw-materials-4':'raw-sandalwood','raw-materials-5':'raw-labdanum'};
const crop=(p,k)=>OWN[p.id]?`background-image:url(${_IMG[OWN[p.id]]});background-size:cover;background-position:50% 65%`:`background-image:url(${_IMG[p.c.im[k]]});background-size:${(p.i+k)%2?'170%':'cover'};background-position:${['50% 50%','15% 25%','85% 70%','30% 85%','75% 15%'][(p.i+k*2)%5]}`;
let cur=0,sel,z=0,q=1,k=0,cart=[];
try{cart=JSON.parse(localStorage.getItem('cg')||'[]')}catch(e){}
const save=()=>{try{localStorage.setItem('cg',JSON.stringify(cart))}catch(e){}};
const wa=t=>window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(t),'_blank');
const get=id=>P.find(x=>x.id==id);
cart=cart.filter(x=>get(x.id));

function list(){
$('#tb').innerHTML=C.map((c,i)=>`<button class="${i==cur?'on':''}" data-i="${i}">${c.n}</button>`).join('');
$('#pgl').innerHTML=P.filter(p=>p.c==C[cur]).map(p=>`<a class="pc" href="#p-${p.id}"><span class="pi" style="${crop(p,0)}"></span><span class="b"><h3>${p.n}</h3><small>From ${fm(p.b)} · ${p.c.sz[0][0]}</small></span></a>`).join('')}

function dp(){const p=sel,c=p.c,s=c.sz[z],price=pr(p,s[1]);
$('#pd').innerHTML=`<div class="wrap"><a class="bk2" href="#cat-${c.id}">← Back to ${c.n}</a><div class="pdg">
<div><div class="pdm" style="${crop(p,k)}"></div><div class="th">${(OWN[p.id]?[]:[0,1,2]).map(j=>`<button data-k="${j}" class="${j==k?'on':''}" style="${crop(p,j)}" aria-label="Photo ${j+1}"></button>`).join('')}</div></div>
<div><div class="eyebrow">${c.n}</div><h2 style="font-size:clamp(2.2rem,4.5vw,3.2rem);margin-top:8px">${p.n}</h2>
<div class="pp">${fm(price)} <small>per ${s[0]}</small></div><p class="sub">${p.d}</p><p class="sub">${c.u}</p>
<b class="lb">Size</b><div class="sz">${c.sz.map((x,j)=>`<button data-z="${j}" class="${j==z?'on':''}">${x[0]}</button>`).join('')}</div>
<b class="lb">Quantity</b><div class="qt"><button data-q="-1" aria-label="Less">−</button><span>${q}</span><button data-q="1" aria-label="More">+</button></div>
<div class="tot">Total <b>${fm(price*q)}</b></div>
<div class="cta"><button class="btn fill" data-a="add">Add to cart</button><button class="btn ghost" data-a="buy"><svg class="wi" viewBox="0 0 24 24"><use href="#i-wa"/></svg>Order on WhatsApp</button></div>
<table class="spec">${c.sp.map((l,j)=>`<tr><td>${l}</td><td>${p.s[j]}</td></tr>`).join('')}<tr><td>Available sizes</td><td>${c.sz.map(x=>x[0]).join(', ')}</td></tr><tr><td>Packing</td><td>Sealed, odour-safe, export-ready</td></tr></table></div></div></div>`}

function cr(){let t=0,n=0;
$('#ci').innerHTML=cart.length?cart.map((x,i)=>{const p=get(x.id),s=p.c.sz[x.z],l=pr(p,s[1])*x.q;t+=l;n+=x.q;
return `<div class="ln"><b>${p.n}</b><b>${fm(l)}</b><small>${s[0]} · ${fm(pr(p,s[1]))} each</small><span></span><div class="qt"><button data-c="${i}" data-d="-1">−</button><span>${x.q}</span><button data-c="${i}" data-d="1">+</button></div><u data-r="${i}">Remove</u></div>`}).join(''):'<p class="sub">Your cart is empty. Pick a product and add it here.</p>';
$('#ct').textContent=fm(t);$('#cb').textContent=n?`Cart (${n})`:'Cart';$('#cs').disabled=!cart.length;cd_t=t;$('#ci').insertAdjacentHTML('beforeend',savedList())}
let cd_t=0;
const line=(p,z,q)=>{const s=p.c.sz[z],l=pr(p,s[1])*q;return `- ${p.n} (${s[0]}) x ${q} = ${fm(l)}`};

document.body.insertAdjacentHTML('beforeend',`<div id="pd" role="dialog" aria-label="Product details"></div><button id="cb">Cart</button><div id="cv"></div><aside id="cd" aria-label="Cart"><header><h3 style="font-size:1.8rem">Your order</h3><button data-a="x" aria-label="Close">✕</button></header><div id="ci"></div><div>
<p style="margin:0 0 10px">Total <b id="ct" style="font:600 1.4rem var(--serif)"></b></p><input id="nm" placeholder="Your name"><textarea id="ad" rows="2" placeholder="Delivery address or country"></textarea><button class="btn fill" id="cs"><svg class="wi" viewBox="0 0 24 24"><use href="#i-wa"/></svg>Send order on WhatsApp</button></div></aside>`);

document.addEventListener('click',e=>{const t=e.target.closest('button,u');if(!t)return;const d=t.dataset;
if(d.i!=null){cur=+d.i;list()}
if(d.z!=null){z=+d.z;dp()}if(d.k!=null){k=+d.k;dp()}
if(d.q){q=Math.max(1,Math.min(99,q+ +d.q));dp()}
if(d.a=='add'){const key=cart.find(x=>x.id==sel.id&&x.z==z);key?key.q+=q:cart.push({id:sel.id,z,q});save();cr();document.body.classList.add('co')}
if(d.a=='buy')wa(`*New order - Cubigo Exports*\n\n${line(sel,z,q)}\n\nPlease confirm availability and delivery.`);
if(d.a=='x'||t.id=='cv')document.body.classList.remove('co');
if(d.c!=null){const x=cart[+d.c];x.q+=+d.d;if(x.q<1)cart.splice(+d.c,1);save();cr()}
if(d.r!=null){cart.splice(+d.r,1);save();cr()}
if(t.id=='cb')document.body.classList.add('co');
if(t.id=='cs'){wa(`*New order - Cubigo Exports*\nName: ${$('#nm').value||'-'}\nDelivery: ${$('#ad').value||'-'}\n\n${cart.map(x=>line(get(x.id),x.z,x.q)).join('\n')}\n\n*Total: ${fm(cd_t)}*`)}});
$('#cv').onclick=()=>document.body.classList.remove('co');

function route(){const hs=location.hash,m=hs.match(/^#p-(.+)$/),pd=$('#pd');
if(m&&get(m[1])){sel=get(m[1]);z=0;q=1;k=nk;nk=0;dp();pd.classList.add('on');pd.scrollTop=0;document.body.style.overflow='hidden';return}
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
['oud-chips-2','p2','cover','50% 50%'],
['oud-oil-4','p8','cover','50% 60%'],
['oud-chips-3','p9','cover','50% 50%'],
['oud-oil-2','p6','185% auto','45% 78%'],
['oud-chips-5','p2','165% auto','45% 40%'],
['oud-oil-3','p8','170% auto','52% 80%'],
['oud-chips-4','p9','200% auto','30% 45%'],
['oud-oil-5','p6','150% auto','75% 15%'],
['oud-chips-1','p9','170% auto','80% 60%']];
const BEST=[
['attars-1','p8','cover','50% 50%'],
['attars-3','p6','160% auto','50% 65%'],
['attars-2','p8','165% auto','55% 85%'],
['attars-4','p8','160% auto','85% 25%']];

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
<a class="hs-opt" ${at}>Select Options</a></div><h3><a ${at}>${p.n}</a></h3><p class="hs-price">From ${fm(p.b)}</p></article>`}
$('#hs-sel').innerHTML=SELECTIONS.map(card).join('');
$('#hs-best').innerHTML=BEST.map(card).join('');

document.querySelectorAll('.hs-car').forEach(car=>{const t=car.querySelector('.hs-track');
car.insertAdjacentHTML('beforeend',`<button type="button" class="hs-nav prev" aria-label="Previous">${IC.prev}</button><button type="button" class="hs-nav next" aria-label="Next">${IC.next}</button>`);
const [a,b]=car.querySelectorAll('.hs-nav');
const up=()=>{a.disabled=t.scrollLeft<4;b.disabled=t.scrollLeft>t.scrollWidth-t.clientWidth-4};
const go=d=>t.scrollBy({left:d*(t.clientWidth+parseFloat(getComputedStyle(t).columnGap))});
a.onclick=()=>go(-1);b.onclick=()=>go(1);
t.addEventListener('scroll',up,{passive:true});addEventListener('resize',up);up()});

document.body.insertAdjacentHTML('beforeend',`<div id="hs-ov"><div class="hs-dlg" role="dialog" aria-modal="true"><button type="button" class="hs-x" data-hs="close" aria-label="Close">✕</button><div class="hs-body"></div></div></div>
<div id="hs-bar"><span></span><button type="button" data-hs="cmp-open"></button><button type="button" class="hs-clear" data-hs="cmp-clear" aria-label="Clear comparison">✕</button></div><div id="hs-toast" role="status"></div>`);

let nk=0,wish=[],cmp=[],qv,mode='',back=null,tt;
try{wish=JSON.parse(localStorage.getItem('cg-wish')||'[]').filter(id=>get(id))}catch(e){wish=[]}
const shot=id=>{const r=[...SELECTIONS,...BEST].find(x=>x[0]==id),p=get(id);return r?{cl:tint(r[1]),st:photo(r[1],r[2],r[3]),k:Math.max(0,p.c.im.indexOf(r[1]))}:{cl:tint(p.c.im[0]),st:crop(p,0),k:0}};
const paint=()=>document.querySelectorAll('.hs-act [aria-pressed]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.hs=='wish'?wish:cmp).includes(b.dataset.id)));
function toast(msg,view){const t=$('#hs-toast');t.innerHTML=msg+(view?'<button type="button" data-hs="view">View</button>':'');t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3000)}
function savedList(){return wish.length?`<div class="hs-saved"><h4>Wishlist</h4>${wish.map(id=>{const p=get(id);return `<div class="ln"><a href="#p-${id}">${p.n}</a><u data-hs="wish" data-id="${id}">Remove</u><small>From ${fm(p.b)}</small></div>`}).join('')}</div>`:''}

function openOv(html,m,label){const o=$('#hs-ov'),was=o.classList.contains('on');if(!was)back=document.activeElement;mode=m;$('#hs-toast').classList.remove('on');
o.querySelector('.hs-body').innerHTML=html;o.querySelector('.hs-dlg').setAttribute('aria-label',label);o.classList.add('on');document.body.style.overflow='hidden';
if(!was)o.querySelector('.hs-x').focus({preventScroll:true})}
function closeOv(){const o=$('#hs-ov');if(!o.classList.contains('on'))return;o.classList.remove('on');mode='';
if(!$('#pd').classList.contains('on'))document.body.style.overflow='';if(back&&back.isConnected)back.focus({preventScroll:true})}

function quick(){const p=get(qv.id),c=p.c,s=c.sz[qv.z],price=pr(p,s[1]),m=shot(qv.id);
openOv(`<div class="hs-qv"><div class="hs-qp${m.cl}" style="${m.st}"></div><div class="hs-qi"><div class="eyebrow">${c.n}</div><h3>${p.n}</h3>
<div class="pp">${fm(price)} <small>per ${s[0]}</small></div><p>${p.d}</p>
<b class="hs-l">Size</b><div class="sz">${c.sz.map((x,j)=>`<button type="button" data-hs="qz" data-n="${j}" class="${j==qv.z?'on':''}">${x[0]}</button>`).join('')}</div>
<b class="hs-l">Quantity</b><div class="qt"><button type="button" data-hs="qq" data-n="-1" aria-label="Less">−</button><span>${qv.q}</span><button type="button" data-hs="qq" data-n="1" aria-label="More">+</button></div>
<div class="tot">Total <b>${fm(price*qv.q)}</b></div>
<div class="cta"><button type="button" class="btn fill" data-hs="qadd">Add to cart</button><a class="btn ghost" href="#p-${p.id}" data-ph="${m.k}">Full details</a></div></div></div>`,'qv',p.n)}

function compare(){const L=cmp.map(get),labels=[...new Set(L.flatMap(p=>p.c.sp))];
const row=(h,f)=>`<tr><th scope="row">${h}</th>${L.map(p=>`<td>${f(p)}</td>`).join('')}</tr>`;
openOv(`<div class="hs-cmp"><h3>Compare products</h3><div class="hs-scroll"><table style="--c:${L.length}"><thead><tr><th></th>${L.map(p=>{const m=shot(p.id);return `<td><span class="hs-th${m.cl}" style="${m.st}"></span><b>${p.n}</b><u data-hs="cmp" data-id="${p.id}">Remove</u></td>`}).join('')}</tr></thead><tbody>
${row('Price',p=>`From ${fm(p.b)} · ${p.c.sz[0][0]}`)}${row('Category',p=>p.c.n)}${row('About',p=>p.d)}
${labels.map(l=>row(l,p=>p.s[p.c.sp.indexOf(l)]||'—')).join('')}${row('Sizes',p=>p.c.sz.map(x=>x[0]).join(', '))}${row('',p=>`<a href="#p-${p.id}">Select Options</a>`)}</tbody></table></div></div>`,'cmp','Compare products')}

function bar(){const b=$('#hs-bar'),g=b.querySelector('[data-hs="cmp-open"]');b.classList.toggle('on',cmp.length>0);
b.querySelector('span').textContent=cmp.length+' selected';g.disabled=cmp.length<2;g.textContent=cmp.length<2?'Pick 1 more':'Compare'}

document.addEventListener('click',e=>{
const l=e.target.closest('a[href^="#"]');
if(l&&!(e.ctrlKey||e.metaKey||e.shiftKey))nk=+(l.dataset.ph||0);
if(l&&l.closest('#hs-ov,#cd')){closeOv();document.body.classList.remove('co')}
if(l&&l.matches('.hs-cat[href^="#cat-"]')&&location.hash==l.getAttribute('href')){e.preventDefault();route()}
if(e.target.id=='hs-ov')return closeOv();
const t=e.target.closest('[data-hs]');if(!t)return;const d=t.dataset,a=d.hs;
if(a=='wish'){const i=wish.indexOf(d.id);i<0?wish.push(d.id):wish.splice(i,1);try{localStorage.setItem('cg-wish',JSON.stringify(wish))}catch(x){}paint();cr();if(i<0)toast('Saved to wishlist',1)}
if(a=='cmp'){const i=cmp.indexOf(d.id);if(i>=0)cmp.splice(i,1);else if(cmp.length<3)cmp.push(d.id);else toast('You can compare up to 3 products');paint();bar();if(mode=='cmp')cmp.length>1?compare():closeOv()}
if(a=='cmp-open')compare();
if(a=='cmp-clear'){cmp=[];paint();bar()}
if(a=='qv'){qv={id:d.id,z:0,q:1};quick()}
if(a=='qz'){qv.z=+d.n;quick();$(`#hs-ov [data-hs="qz"][data-n="${d.n}"]`).focus({preventScroll:true})}
if(a=='qq'){qv.q=Math.max(1,Math.min(99,qv.q+ +d.n));quick();$(`#hs-ov [data-hs="qq"][data-n="${d.n}"]`).focus({preventScroll:true})}
if(a=='qadd'){const x=cart.find(x=>x.id==qv.id&&x.z==qv.z);x?x.q+=qv.q:cart.push({id:qv.id,z:qv.z,q:qv.q});save();cr();closeOv();document.body.classList.add('co')}
if(a=='close')closeOv();
if(a=='view'){$('#hs-toast').classList.remove('on');document.body.classList.add('co');$('#ci').scrollTop=$('#ci').scrollHeight}});
addEventListener('keydown',e=>{if(e.key=='Escape')closeOv()});
addEventListener('hashchange',closeOv);
paint();

addEventListener('hashchange',route);list();cr();route();
})();
