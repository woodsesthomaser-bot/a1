(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}function pad(n){return ('0'+n).slice(-2);}
function tp(tz,d){var o={};new Intl.DateTimeFormat('en-GB',{timeZone:tz,hour12:false,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'}).formatToParts(d).forEach(function(p){o[p.type]=p.value;});return {y:+o.year,mo:+o.month,d:+o.day,h:(+o.hour)%24,m:+o.minute,s:+o.second};}
function off(tz){var n=new Date();n.setMilliseconds(0);var p=tp(tz,n);return Math.round((Date.UTC(p.y,p.mo-1,p.d,p.h,p.m,p.s)-n.getTime())/60000);}
function rot(el,a){if(el)el.setAttribute('transform','rotate('+a+' '+(el.ownerSVGElement&&el.ownerSVGElement.viewBox.baseVal.width>200?'150 150':'50 50')+')');}
var clks=[].slice.call(document.querySelectorAll('.hg-clk'));
function tick(){var n=new Date();clks.forEach(function(c){var p;try{p=tp(c.dataset.tz,n);}catch(e){return;}rot(c.querySelector('.hh'),(p.h%12)*30+p.m/2);rot(c.querySelector('.mm'),p.m*6+p.s/10);rot(c.querySelector('.ss'),p.s*6);c.querySelector('.hg-dt').textContent=pad(p.h)+':'+pad(p.m);});
 var l=new Date();rot(document.querySelector('.hg-dia .ah'),(l.getHours()%12)*30+l.getMinutes()/2);rot(document.querySelector('.hg-dia .am'),l.getMinutes()*6+l.getSeconds()/10);rot(document.querySelector('.hg-dia .as'),l.getSeconds()*6);}
tick();setInterval(tick,1000);
var CT=[['London','Europe/London'],['New York','America/New_York'],['Los Angeles','America/Los_Angeles'],['Paris','Europe/Paris'],['Dubai','Asia/Dubai'],['Mumbai','Asia/Kolkata'],['Singapore','Asia/Singapore'],['Tokyo','Asia/Tokyo'],['Sydney','Australia/Sydney'],['Sao Paulo','America/Sao_Paulo']];
var SEL={0:1,1:1,7:1};
function wd(){var hi=+$('wd-h').value,ho=off(CT[hi][1]),ids=[hi];Object.keys(SEL).forEach(function(k){if(+k!==hi)ids.push(+k);});
 var rows=ids.map(function(i){var o=off(CT[i][1]);return {n:CT[i][0],c:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23].map(function(h){var t=((h*60-ho+o)%1440+1440)%1440;return {t:t,w:t>=540&&t<1020};})};});
 var sc=[],bi=-1,bv=-1;for(var h=0;h<24;h++){var c=rows.reduce(function(a,r){return a+(r.c[h].w?1:0);},0);sc.push(c);if(c>bv||(c===bv&&Math.abs(h-12)<Math.abs(bi-12))){bv=c;bi=h;}}
 $('wd-b').textContent=pad(bi)+':00';$('wd-n').textContent=bv===rows.length?'Inside working hours for all '+rows.length+' cities.':bv+' of '+rows.length+' cities are in working hours. '+rows.filter(function(r){return !r.c[bi].w;}).map(function(r){var t=r.c[bi].t;return r.n+' '+pad(Math.floor(t/60))+':'+pad(t%60);}).join(', ');
 $('wd-s').innerHTML=rows.map(function(r,ri){return '<div class="hg-row'+(ri?'':' hd')+'"><b>'+r.n+(ri?'':' (home)')+'</b><div class="hg-cells">'+r.c.map(function(x,h){return '<i class="'+(x.w?'w':'')+(h===bi?' bst':'')+'" title="'+pad(Math.floor(x.t/60))+':'+pad(x.t%60)+'">'+Math.floor(x.t/60)+'</i>';}).join('')+'</div></div>';}).join('');}
if($('wd-h')){$('wd-h').innerHTML=CT.map(function(c,i){return '<option value="'+i+'">'+c[0]+'</option>';}).join('');$('wd-c').innerHTML=CT.map(function(c,i){return '<button type="button" data-v="'+i+'"'+(SEL[i]?' class="on"':'')+'>'+c[0]+'</button>';}).join('');
 [].slice.call(document.querySelectorAll('#wd-c button')).forEach(function(b){b.addEventListener('click',function(){var v=+b.dataset.v;if(SEL[v]){delete SEL[v];}else{if(Object.keys(SEL).length>=6)return;SEL[v]=1;}b.classList.toggle('on',!!SEL[v]);wd();});});$('wd-h').addEventListener('change',wd);wd();}
var DUR=300,LEFT=300,RUN=null,END=0;
function draw(){var f=DUR?LEFT/DUR:0;$('hg-t').textContent=pad(Math.floor(LEFT/60))+':'+pad(Math.floor(LEFT%60));var th=108*f,bh=96*(1-f);$('hg-top').setAttribute('y',130-th);$('hg-top').setAttribute('height',th);$('hg-bot').setAttribute('y',238-bh);$('hg-bot').setAttribute('height',bh);$('hg-fall').classList.toggle('on',!!RUN&&LEFT>0);}
function chime(){try{var A=window.AudioContext||window.webkitAudioContext,a=new A();[880,660,990].forEach(function(f,i){var o=a.createOscillator(),g=a.createGain();o.frequency.value=f;o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(.0001,a.currentTime+i*.35);g.gain.exponentialRampToValueAtTime(.2,a.currentTime+i*.35+.02);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+i*.35+1);o.start(a.currentTime+i*.35);o.stop(a.currentTime+i*.35+1.1);});}catch(e){}}
function stop(){clearInterval(RUN);RUN=null;$('hg-go').textContent=LEFT>0&&LEFT<DUR?'Resume':'Turn the glass';draw();}
function setD(m){stop();DUR=LEFT=m*60;$('hg-m').value=m;$('hg-mv').textContent=m;draw();}
if($('hg-go')){$('hg-go').addEventListener('click',function(){if(RUN){stop();return;}if(LEFT<=0)LEFT=DUR;if(LEFT===DUR){var s=document.querySelector('.hg-glass svg');s.classList.add('flip');setTimeout(function(){s.style.transition='none';s.classList.remove('flip');setTimeout(function(){s.style.transition='';},50);},1000);}END=Date.now()+LEFT*1000;$('hg-go').textContent='Pause';RUN=setInterval(function(){LEFT=Math.max(0,(END-Date.now())/1000);if(LEFT<=0){stop();chime();$('hg-go').textContent='Turn again';}draw();},250);draw();});
 $('hg-rs').addEventListener('click',function(){setD(DUR/60);});$('hg-m').addEventListener('input',function(){setD(+$('hg-m').value);[].slice.call(document.querySelectorAll('#hg-p button')).forEach(function(y){y.classList.toggle('on',+y.dataset.v===DUR/60);});});
 [].slice.call(document.querySelectorAll('#hg-p button')).forEach(function(x){x.addEventListener('click',function(){setD(+x.dataset.v);[].slice.call(document.querySelectorAll('#hg-p button')).forEach(function(y){y.classList.toggle('on',y===x);});});});draw();}
})();
