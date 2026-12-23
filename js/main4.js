
(function(){
 var sv=document.getElementById('services');
 if(!sv||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 var els=[].slice.call(sv.querySelectorAll('.svc-card,.svc-cue'));
 sv.classList.add('fx');
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.18});
 els.forEach(function(el){io.observe(el)});
 /* clicking "Services" in the menu replays the entrance so the cards always animate in */
 [].forEach.call(document.querySelectorAll('a[href="#services"]'),function(a){
  a.addEventListener('click',function(){
   els.forEach(function(el){el.classList.remove('in');io.unobserve(el)});
   setTimeout(function(){els.forEach(function(el){io.observe(el)})},420);
  });
 });
})();
