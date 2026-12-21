(function(){var ld=document.getElementById('ld');if(!ld)return;var bar=ld.querySelector('.ld-bar i'),num=ld.querySelector('.ld-pct b'),t0=performance.now(),MIN=2600,ready=document.readyState==='complete',off=false;addEventListener('load',function(){ready=true});
function out(){if(off)return;off=true;ld.classList.add('out');setTimeout(function(){ld.remove()},1300)}
function tick(now){var p=Math.min((now-t0)/MIN,1);p=1-Math.pow(1-p,3);var v=Math.min(p,ready?1:.92);bar.style.transform='scaleX('+v+')';num.textContent=Math.round(v*100);if(v>=1)setTimeout(out,350);else requestAnimationFrame(tick)}
requestAnimationFrame(tick);setTimeout(out,12000)})();
