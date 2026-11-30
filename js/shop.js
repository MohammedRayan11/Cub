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
['Oud Cut Oil','Pure oud softened in a light base. Easy to wear daily.',900,'Blended','Assam agarwood','8 h']]},
{id:'attars',n:'Attars',im:['p8','p4','p6'],sp:['Type','Key notes','Base'],u:'Alcohol-free. Apply to wrists, neck and clothing. Layer with oud oil for a stronger trail.',
sz:[['6 ml',1],['12 ml',1.8],['25 ml',3.4],['50 ml',6.2]],p:[
['Oud Mukhallat','Layered blend of oud, musk, saffron and amber.',1200,'Mukhallat','Oud, saffron, amber','Sandalwood oil'],
['Rose & Oud Attar','Fresh Taif-style rose over a warm woody base.',950,'Attar','Rose, oud','Sandalwood oil'],
['Saffron Amber','Warm, golden and slightly sweet.',1400,'Mukhallat','Saffron, amber, musk','Sandalwood oil'],
['White Musk Attar','Soft, clean and powdery. Easy for everyday wear.',600,'Attar','White musk, jasmine','Odourless oil'],
['Sandal Oud Attar','Creamy sandalwood with a smoky oud heart.',1100,'Attar','Sandalwood, oud','Sandalwood oil']]},
{id:'perfumes',n:'Perfumes',im:['p1w','p8','p6'],sp:['Type','Notes','Format'],u:'Spray on pulse points from about 15 cm away. Let it dry on skin; do not rub.',
sz:[['30 ml',1],['50 ml',1.6],['100 ml',2.6]],p:[
['Oud Royale','Smoky oud with rose and a touch of vanilla.',2200,'Eau de parfum','Oud, rose, vanilla','Spray'],
['Amber Nights','Warm amber, benzoin and soft woods.',1800,'Eau de parfum','Amber, benzoin, cedar','Spray'],
['Rose Oud Intense','Deep Damask rose over dark oud.',2000,'Eau de parfum','Rose, oud, musk','Spray'],
['Musk Majesty','Concentrated perfume oil with a creamy musk trail.',1500,'Perfume oil','Musk, sandalwood','Spray'],
['Leather & Oud','Leather, saffron and aged oud. Bold and lasting.',2600,'Parfum','Leather, saffron, oud','Spray']]},
{id:'raw-materials',n:'Raw materials',im:['p7','p10','p9'],sp:['Form','Origin','Best for'],u:'Sold by weight for distillers, blenders and perfumers. Ask us for bulk lots and sample sizes.',
sz:[['100 g',1],['250 g',2.3],['500 g',4.4],['1 kg',8.5]],p:[
['Raw Agarwood Chunks','Unprocessed heartwood pieces for distilling or grinding.',2200,'Chunks','Assam, India','Distilling'],
['Agarwood Powder','Fine powder for incense, bakhoor and dakhoon making.',800,'Powder','Assam, India','Incense making'],
['Frankincense (Luban)','Pale, citrusy resin tears for burning.',700,'Resin tears','Oman','Burning, blending'],
['Sandalwood Chips','Creamy aromatic chips with a soft sweet scent.',1600,'Chips','Mysuru, India','Blending, burning'],
['Labdanum Resin','Sticky amber-like resin for bakhoor bases.',900,'Resin','Mediterranean','Bakhoor bases']]}];
const P=[];C.forEach(c=>c.p.forEach((p,i)=>P.push({id:c.id+'-'+(i+1),c,i,n:p[0],d:p[1],b:p[2],s:p.slice(3)})));
const $=s=>document.querySelector(s),fm=n=>CUR+n.toLocaleString('en-IN'),pr=(p,m)=>Math.round(p.b*m/10)*10;
const crop=(p,k)=>`background-image:var(--${p.c.im[k]});background-size:${(p.i+k)%2?'170%':'cover'};background-position:${['50% 50%','15% 25%','85% 70%','30% 85%','75% 15%'][(p.i+k*2)%5]}`;
let cur=0,sel,z=0,q=1,k=0,cart=[];
try{cart=JSON.parse(localStorage.getItem('cg')||'[]')}catch(e){}
const save=()=>{try{localStorage.setItem('cg',JSON.stringify(cart))}catch(e){}};
const wa=t=>window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(t),'_blank');
const get=id=>P.find(x=>x.id==id);

function list(){
$('#tb').innerHTML=C.map((c,i)=>`<button class="${i==cur?'on':''}" data-i="${i}">${c.n}</button>`).join('');
$('#pgl').innerHTML=P.filter(p=>p.c==C[cur]).map(p=>`<a class="pc" href="#p-${p.id}"><span class="pi" style="${crop(p,0)}"></span><span class="b"><h3>${p.n}</h3><small>From ${fm(p.b)} · ${p.c.sz[0][0]}</small></span></a>`).join('')}

function dp(){const p=sel,c=p.c,s=c.sz[z],price=pr(p,s[1]);
$('#pd').innerHTML=`<div class="wrap"><a class="bk2" href="#cat-${c.id}">← Back to ${c.n}</a><div class="pdg">
<div><div class="pdm" style="${crop(p,k)}"></div><div class="th">${[0,1,2].map(j=>`<button data-k="${j}" class="${j==k?'on':''}" style="${crop(p,j)}" aria-label="Photo ${j+1}"></button>`).join('')}</div></div>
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
$('#ct').textContent=fm(t);$('#cb').textContent=n?`Cart (${n})`:'Cart';$('#cs').disabled=!cart.length;cd_t=t}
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
if(m&&get(m[1])){sel=get(m[1]);z=0;q=1;k=0;dp();pd.classList.add('on');pd.scrollTop=0;document.body.style.overflow='hidden';document.body.classList.add('pdo');return}
pd.classList.remove('on');document.body.style.overflow='';document.body.classList.remove('pdo');
const c=hs.match(/^#cat-(.+)$/),i=c?C.findIndex(x=>x.id==c[1]):-1;
if(i>=0){cur=i;list();$('#products').scrollIntoView()}}
addEventListener('hashchange',route);list();cr();route();
})();
