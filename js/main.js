const bg=document.getElementById('bg'),mn=document.getElementById('mn');
const dd=document.querySelector('.dd');if(matchMedia('(hover:none)').matches){dd.firstElementChild.addEventListener('click',e=>{if(innerWidth>900&&!dd.classList.contains('open')){e.preventDefault();dd.classList.add('open')}});document.addEventListener('click',e=>{if(!dd.contains(e.target))dd.classList.remove('open')})}
bg.onclick=()=>{const o=mn.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
mn.querySelectorAll('a').forEach(a=>a.onclick=()=>{mn.classList.remove('open');bg.setAttribute('aria-expanded',false)});
document.getElementById('f').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);
const b=`Name: ${d.get('n')}\nCompany: ${d.get('c')}\nCountry: ${d.get('k')}\nProduct: ${d.get('p')}\n\n${d.get('m')}`;
location.href='mailto:sales@cubigoexports.com?subject='+encodeURIComponent('Enquiry from '+d.get('n'))+'&body='+encodeURIComponent(b)};
/* ---------- shared animation engine ----------
   One requestAnimationFrame loop, capped at ~30fps, that only draws canvases which are
   actually on screen. It stops completely when nothing is visible, the tab is hidden,
   or a product page is open. */
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const A=[],RS=[];let raf=0,last=0,rt=0;
const seen=new IntersectionObserver(es=>{es.forEach(e=>{if(e.target._a)e.target._a.on=e.isIntersecting});kick()},{rootMargin:'120px'});
function add(c,run){const k={run,on:false};c._a=k;A.push(k);seen.observe(c)}
function kick(){if(!raf&&!rm&&!document.hidden)raf=requestAnimationFrame(loop)}
function loop(t){raf=0;const live=A.filter(k=>k.on);if(!live.length||document.hidden)return;raf=requestAnimationFrame(loop);
if(document.body.classList.contains('pdo')||t-last<30)return;const dt=t-last;last=t;live.forEach(k=>k.run(t,dt))}
document.addEventListener('visibilitychange',kick);
addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>RS.forEach(f=>f()),150)});
/* soft round sprite, drawn once, then stamped with drawImage (much cheaper than a new gradient per particle per frame) */
function sprite(rgb,stops){const s=64,o=document.createElement('canvas');o.width=o.height=s;const g=o.getContext('2d'),q=g.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);stops.forEach(([p,a])=>q.addColorStop(p,`rgba(${rgb},${a})`));g.fillStyle=q;g.fillRect(0,0,s,s);return o}

function smoke(c,o){const x=c.getContext('2d'),S=.5,sp=sprite(o.s,[[0,1],[1,0]]);let w,h,P=[],t=0,acc=0;
function rs(){const r=c.getBoundingClientRect();w=c.width=Math.max(2,Math.round(r.width*S));h=c.height=Math.max(2,Math.round(r.height*S))}
rs();RS.push(rs);
function step(){t++;if(t%o.rate==0)P.push({x:w*.5+(Math.random()-.5)*w*(o.sp||.06),y:h*o.by,r:(14+Math.random()*18)*w/500,vx:(Math.random()-.5)*.4,vy:-(.5+Math.random()*.7)*h/700,l:0,m:260+Math.random()*200,ph:Math.random()*6.3});
P.forEach(p=>{p.l++;p.x+=p.vx+Math.sin(p.l*.02+p.ph)*.5*w/500;p.y+=p.vy;p.r+=.28*w/500});P=P.filter(p=>p.l<p.m)}
function draw(){x.globalAlpha=1;x.clearRect(0,0,w,h);
const g=x.createRadialGradient(w*.5,h*o.by,0,w*.5,h*o.by,w*.5);const f=.75+Math.sin(t*.05)*.15;
g.addColorStop(0,`rgba(222,188,118,${.14*f})`);g.addColorStop(1,'rgba(222,188,118,0)');x.fillStyle=g;x.fillRect(0,0,w,h);
P.forEach(p=>{x.globalAlpha=Math.sin(Math.PI*p.l/p.m)*(o.al||.2);x.drawImage(sp,p.x-p.r,p.y-p.r,p.r*2,p.r*2)});x.globalAlpha=1}
if(rm){for(let i=0;i<260;i++)step();draw();return}
/* physics runs at a fixed 60Hz step so the smoke moves at the same speed even though we only draw ~30 frames/s */
add(c,(tm,dt)=>{acc=Math.min(acc+dt,67);while(acc>=16.7){step();acc-=16.7}draw()})}
smoke(document.getElementById('c1'),{s:'236,224,200',rate:7,by:.97,nb:1,sp:.35,al:.12});
smoke(document.getElementById('c2'),{s:'241,194,122',rate:7,by:.97,nb:1,sp:.5,al:.10});
smoke(document.getElementById('c3'),{s:'241,194,122',rate:6,by:.97,nb:1,sp:.8,al:.12});

function bokeh(c,n,col,gr,S){const x=c.getContext('2d'),sp=sprite(col,[[0,1],[.7,.6],[1,0]]);let w,h;const B=[];
const rs=()=>{const r=c.getBoundingClientRect();w=c.width=Math.max(2,Math.round((r.width||300)*S));h=c.height=Math.max(2,Math.round((r.height||200)*S))};rs();RS.push(rs);
for(let i=0;i<n;i++)B.push({x:Math.random(),y:Math.random(),r:4+Math.random()*16,s:.00002+Math.random()*.00005,a:.03+Math.random()*.1,p:Math.random()*6.3});
const f=t=>{x.globalAlpha=1;x.clearRect(0,0,w,h);if(gr){x.strokeStyle='rgba(255,214,150,.13)';for(let i=0;i<16;i++){x.beginPath();for(let k=0;k<=w;k+=14){const y=h*(i+.5)/16+Math.sin(k*.011+i*.8+t*.0005)*h*.05+Math.sin(k*.03+i)*h*.012;k?x.lineTo(k,y):x.moveTo(k,y)}x.stroke()}}
B.forEach(b=>{const px=(b.x+Math.sin(t*b.s*6+b.p)*.04)*w,py=(((b.y-t*b.s)%1)+1)%1*h,r=b.r*Math.max(.6,Math.min(w,h)/260);x.globalAlpha=b.a;x.drawImage(sp,px-r,py-r,r*2,r*2)});x.globalAlpha=1};
rm?f(0):add(c,t=>f(t))}
document.querySelectorAll('.bk').forEach(c=>bokeh(c,+c.dataset.n,c.dataset.c,0,.5));
const cl=['222,188,118','176,141,79','255,240,204','200,160,90','234,214,164','190,146,56'];
document.querySelectorAll('.gal div,.vis').forEach((d,i)=>{const c=document.createElement('canvas');d.prepend(c);bokeh(c,d.classList.contains('vis')?7:12,cl[i%6],d.classList.contains('vis')?0:1,1)});

/* pause CSS animations (Ken Burns, marquees, slideshow, shimmer) in sections that are off screen */
const pa=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('off',!e.isIntersecting)),{rootMargin:'60px'});
document.querySelectorAll('.hero,.about,.strip,.craft,.film,.export,#gallery').forEach(s=>pa.observe(s));

const cmt=document.querySelector('.cmt');cmt.innerHTML+=cmt.innerHTML;
const tk=document.querySelector('.tick div');tk.innerHTML+=tk.innerHTML;tk.innerHTML+=tk.innerHTML;

/* hero glow follows the mouse (desktop only), moved with transform and at most once per frame */
const hr=document.getElementById('home'),glow=hr.querySelector('.glow');
if(glow&&!rm&&matchMedia('(hover:hover) and (pointer:fine)').matches){let gt=0,gx=0,gy=0;glow.classList.add('mv');
hr.addEventListener('pointermove',e=>{const r=hr.getBoundingClientRect();gx=e.clientX-r.left-r.width*.7;gy=e.clientY-r.top-r.height*.4;
if(!gt)gt=requestAnimationFrame(()=>{gt=0;glow.style.transform=`translate3d(${gx}px,${gy}px,0)`})},{passive:true})}

document.querySelectorAll('.card').forEach(c=>{c.onpointermove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(800px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-6px)`};c.onpointerleave=()=>c.style.transform=''});

const rv=document.querySelectorAll('section h2,.sub,.card,.cols div,.steps li,.facts div,form,.cmq,.gal div');
rv.forEach(e=>e.classList.add('rv'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
rv.forEach(e=>io.observe(e));
const st=document.querySelector('.strip div');st.innerHTML+=st.innerHTML;

/* scroll: progress bar + parallax, once per frame, no layout reads except for parallax blocks that are on screen */
const px=[[document.querySelector('.pic'),.08],[document.querySelector('.reel'),-.06]],pg=document.getElementById('pg');
let dh=1,sk=0;
const meas=()=>{dh=Math.max(1,document.documentElement.scrollHeight-innerHeight)};
function sc(){sk=0;pg.style.transform=`scaleX(${Math.min(1,scrollY/dh)})`;
if(!rm){const rs=px.filter(([e])=>e._v).map(([e,s])=>[e,s,e.parentElement.getBoundingClientRect()]);
rs.forEach(([e,s,r])=>{e.style.translate=`0 ${-(r.top+r.height/2-innerHeight/2)*s}px`})}}
const pv=new IntersectionObserver(es=>{es.forEach(e=>{e.target._e._v=e.isIntersecting});sc()},{rootMargin:'100px'});
px.forEach(([e])=>{e.parentElement._e=e;pv.observe(e.parentElement)});
addEventListener('scroll',()=>{if(!sk)sk=requestAnimationFrame(sc)},{passive:true});
new ResizeObserver(()=>{meas();sc()}).observe(document.body);
