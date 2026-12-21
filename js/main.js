const bg=document.getElementById('bg'),mn=document.getElementById('mn');
const dd=document.querySelector('.dd');if(matchMedia('(hover:none)').matches){dd.firstElementChild.addEventListener('click',e=>{if(innerWidth>900&&!dd.classList.contains('open')){e.preventDefault();dd.classList.add('open')}});document.addEventListener('click',e=>{if(!dd.contains(e.target))dd.classList.remove('open')})}
const sn=document.querySelector('.site-nav');
bg.onclick=()=>{const o=mn.classList.toggle('open');bg.setAttribute('aria-expanded',o);sn.classList.toggle('mo',o)};
mn.querySelectorAll('a').forEach(a=>a.onclick=()=>{mn.classList.remove('open');bg.setAttribute('aria-expanded',false);sn.classList.remove('mo')});
/* nav: see-through over the hero, dark glass once scrolled */
const navS=()=>sn.classList.toggle('solid',scrollY>24);navS();addEventListener('scroll',navS,{passive:true});
document.getElementById('f').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);
const b=`Name: ${d.get('n')}\nCompany: ${d.get('c')}\nCountry: ${d.get('k')}\nProduct: ${d.get('p')}\n\n${d.get('m')}`;
location.href='mailto:sales@cubigoexports.com?subject='+encodeURIComponent('Enquiry from '+d.get('n'))+'&body='+encodeURIComponent(b)};
function smoke(c,o){const x=c.getContext('2d');let w,h,P=[],t=0;
function rs(){const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);w=c.width=r.width*d;h=c.height=r.height*d}
rs();addEventListener('resize',rs);
function step(){t++;if(t%o.rate==0)P.push({x:w*.5+(Math.random()-.5)*w*(o.sp||.06),y:h*o.by,r:(14+Math.random()*18)*w/500,vx:(Math.random()-.5)*.4,vy:-(.5+Math.random()*.7)*h/700,l:0,m:260+Math.random()*200,ph:Math.random()*6.3});
P.forEach(p=>{p.l++;p.x+=p.vx+Math.sin(p.l*.02+p.ph)*.5*w/500;p.y+=p.vy;p.r+=.28*w/500});P=P.filter(p=>p.l<p.m)}
function draw(){x.clearRect(0,0,w,h);
const g=x.createRadialGradient(w*.5,h*o.by,0,w*.5,h*o.by,w*.5);const f=.75+Math.sin(t*.05)*.15;
g.addColorStop(0,`rgba(222,188,118,${.14*f})`);g.addColorStop(1,'rgba(222,188,118,0)');x.fillStyle=g;x.fillRect(0,0,w,h);
P.forEach(p=>{const a=Math.sin(Math.PI*p.l/p.m)*(o.al||.2),q=x.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r);
q.addColorStop(0,`rgba(${o.s},${a})`);q.addColorStop(1,`rgba(${o.s},0)`);x.fillStyle=q;x.beginPath();x.arc(p.x,p.y,p.r,0,6.3);x.fill()});
if(o.nb)return;const bx=w*.5,by=h*o.by,bw=Math.min(w,h*.8)*.3;x.fillStyle='#b8862e';x.beginPath();x.moveTo(bx-bw,by);x.quadraticCurveTo(bx-bw*.9,by+bw*.8,bx,by+bw*.85);x.quadraticCurveTo(bx+bw*.9,by+bw*.8,bx+bw,by);x.closePath();x.fill();
x.fillStyle='#ffb04a';x.beginPath();x.ellipse(bx,by,bw,bw*.14,0,0,6.3);x.fill();
x.fillStyle='#8a5f1b';x.fillRect(bx-bw*.18,by+bw*.82,bw*.36,bw*.12);x.fillRect(bx-bw*.5,by+bw*.93,bw,bw*.07)}
if(matchMedia('(prefers-reduced-motion:reduce)').matches){for(let i=0;i<260;i++)step();draw();return}
(function L(){step();draw();requestAnimationFrame(L)})()}
smoke(document.getElementById('c2'),{s:'241,194,122',rate:7,by:.97,nb:1,sp:.5,al:.10});
smoke(document.getElementById('c3'),{s:'241,194,122',rate:6,by:.97,nb:1,sp:.8,al:.12});
const R=[],rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function bokeh(c,n,col,gr){const x=c.getContext('2d');let w,h;const B=[];
const rs=()=>{const r=c.getBoundingClientRect();w=c.width=r.width||300;h=c.height=r.height||200};rs();addEventListener('resize',rs);
for(let i=0;i<n;i++)B.push({x:Math.random(),y:Math.random(),r:4+Math.random()*16,s:.00002+Math.random()*.00005,a:.03+Math.random()*.1,p:Math.random()*6.3});
const f=t=>{x.clearRect(0,0,w,h);if(gr){x.strokeStyle='rgba(255,214,150,.13)';for(let i=0;i<16;i++){x.beginPath();for(let k=0;k<=w;k+=14){const y=h*(i+.5)/16+Math.sin(k*.011+i*.8+t*.0005)*h*.05+Math.sin(k*.03+i)*h*.012;k?x.lineTo(k,y):x.moveTo(k,y)}x.stroke()}}
B.forEach(b=>{const px=(b.x+Math.sin(t*b.s*6+b.p)*.04)*w,py=(((b.y-t*b.s)%1)+1)%1*h,r=b.r*Math.max(.6,Math.min(w,h)/260),g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,`rgba(${col},${b.a})`);g.addColorStop(.7,`rgba(${col},${b.a*.6})`);g.addColorStop(1,`rgba(${col},0)`);x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,6.3);x.fill()})};
rm?f(0):R.push(f)}
document.querySelectorAll('.bk').forEach(c=>bokeh(c,+c.dataset.n,c.dataset.c,0));
const cl=['222,188,118','176,141,79','255,240,204','200,160,90','234,214,164','190,146,56'];
document.querySelectorAll('.gal div,.vis').forEach((d,i)=>{const c=document.createElement('canvas');d.prepend(c);bokeh(c,d.classList.contains('vis')?7:12,cl[i%6],d.classList.contains('vis')?0:1)});
if(!rm)(function L(t){R.forEach(f=>f(t));requestAnimationFrame(L)})(0);
const cmt=document.querySelector('.cmt');cmt.innerHTML+=cmt.innerHTML;
const tk=document.querySelector('.tick div');tk.innerHTML+=tk.innerHTML;tk.innerHTML+=tk.innerHTML;
const hr=document.getElementById('home');
hr.onpointermove=e=>{if(e.pointerType==='touch')return;const r=hr.getBoundingClientRect(),X=e.clientX-r.left,Y=e.clientY-r.top;
hr.style.setProperty('--mx',X+'px');hr.style.setProperty('--my',Y+'px');
if(!rm){hr.style.setProperty('--px',(X/r.width-.5).toFixed(3));hr.style.setProperty('--py',(Y/r.height-.5).toFixed(3))}};
hr.onpointerleave=()=>{hr.style.setProperty('--px',0);hr.style.setProperty('--py',0)};
/* gentle scroll parallax on the hero photo */
if(!rm){let tk2=0;addEventListener('scroll',()=>{if(tk2)return;tk2=requestAnimationFrame(()=>{tk2=0;const y=scrollY;if(y<hr.offsetHeight)hr.style.setProperty('--sy',Math.min(y*.22,60).toFixed(1))})},{passive:true})}
document.querySelectorAll('.card').forEach(c=>{c.onpointermove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(800px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-6px)`};c.onpointerleave=()=>c.style.transform=''});

const rv=document.querySelectorAll('section h2,.sub,.card,.cols div,.steps li,.facts div,form,.cmq,.gal div,.fol .qrc');
rv.forEach(e=>e.classList.add('rv'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
rv.forEach(e=>io.observe(e));
const st=document.querySelector('.strip div');st.innerHTML+=st.innerHTML;
const px=[[document.querySelector('.pic'),.08],[document.querySelector('.reel'),-.06]],pg=document.getElementById('pg');
function sc(){pg.style.transform=`scaleX(${scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)})`;
if(!rm)px.forEach(([e,s])=>{const r=e.parentElement.getBoundingClientRect();e.style.translate=`0 ${-(r.top+r.height/2-innerHeight/2)*s}px`})}
addEventListener('scroll',sc,{passive:true});sc();
