(function(){
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches,HOV=matchMedia('(hover:hover)').matches;
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
// intro curtain
if(!RM&&!sessionStorage.getItem('intro')){
 var iv=document.createElement('div');iv.id='intro';iv.innerHTML='<div class="mark">AE<span>.</span></div><i class="ln"></i>';
 document.body.prepend(iv);document.body.classList.add('loading');
 setTimeout(function(){iv.classList.add('done');document.body.classList.remove('loading');sessionStorage.setItem('intro','1')},1300);
 setTimeout(function(){iv.remove()},2800);
}
// rotating roles
var R={en:['Web developer','Android app builder','Arabic + English interfaces','Idea to product'],ar:['مطور مواقع','بنّاء تطبيقات أندرويد','واجهات عربي وإنجليزي','من الفكرة للمنتج']};
var eb=$('.eyebrow');
if(eb){var rl=document.createElement('span');rl.className='roles';rl.setAttribute('aria-hidden','true');eb.parentNode.insertBefore(rl,eb.nextSibling);
 var ri=0,cur=null;
 function showRole(){var l=(typeof lang!=='undefined'?lang:'en'),a=R[l];if(rl.dataset.l!==l){rl.innerHTML='';rl.dataset.l=l;a.forEach(function(t){var b=document.createElement('b');b.textContent=t;rl.append(b)})}
  var bs=$$('b',rl);if(cur){cur.classList.remove('on');cur.classList.add('off');var o=cur;setTimeout(function(){o.classList.remove('off')},800)}
  cur=bs[ri%bs.length];cur.classList.add('on');ri++}
 showRole();if(!RM)setInterval(showRole,2600);
 var lb=$('#lang');if(lb)lb.addEventListener('click',function(){cur=null;setTimeout(showRole,30)});
}
// split headings into words
$$('h2').forEach(function(h){h.classList.add('words');});
function split(h){if(h.dataset.sp===h.textContent)return;var t=h.textContent,i=0;h.dataset.sp=t;h.setAttribute('aria-label',t);h.innerHTML=t.split(/\s+/).map(function(w){return'<span class="w" aria-hidden="true"><i style="--wi:'+(i++)+'">'+w+'</i></span>'}).join(' ');h.dataset.sp=h.textContent}
$$('h2').forEach(split);
var lg=$('#lang');if(lg)lg.addEventListener('click',function(){setTimeout(function(){$$('h2').forEach(function(h){h.dataset.sp='';split(h);h.classList.add('in')})},30)});
// directions + order for cards
$$('.grid').forEach(function(g){$$('.card',g).forEach(function(c,i){var col=i%3;c.classList.add(col===0?'fx-l':col===2?'fx-r':'fx-s');c.style.setProperty('--d',(col*110)+'ms')})});
$$('.contacts .btn').forEach(function(b,i){b.style.setProperty('--ci',i)});
$$('.chips span').forEach(function(s,i){s.style.setProperty('--ci',i)});
// observe
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -50px 0px'});
$$('h2.words,.kicker,.sub,.bento,.contacts,.contact').forEach(function(e){io.observe(e)});
// tilt + parallax (pointer devices)
if(HOV&&!RM){
 $$('.card').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.classList.add('tilt-on','tilting');c.style.setProperty('--ry',x*8+'deg');c.style.setProperty('--rx',-y*8+'deg')});c.addEventListener('pointerleave',function(){c.classList.remove('tilt-on');setTimeout(function(){c.classList.remove('tilting')},400)})});
 var ph=$('#photo');if(ph){ph.parentNode.addEventListener('pointermove',function(e){var r=ph.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;ph.style.transform='perspective(800px) rotateY('+x*14+'deg) rotateX('+-y*14+'deg)'});ph.parentNode.addEventListener('pointerleave',function(){ph.style.transform=''})}
}
// scroll parallax
var o1=$('.o1'),o2=$('.o2'),o3=$('.o3'),pw=$('.photo-wrap'),tt;
var tk=false;function par(){tk=false;var y=scrollY;if(!RM){if(o1)o1.style.translate='0 '+y*.15+'px';if(o2)o2.style.translate='0 '+-y*.1+'px';if(o3)o3.style.translate='0 '+y*.08+'px';if(pw&&y<900)pw.style.transform='translateY('+y*.08+'px)'}
 tt.classList.toggle('show',y>600)}
tt=document.createElement('button');tt.id='totop';tt.setAttribute('aria-label','Back to top');tt.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
tt.onclick=function(){scrollTo({top:0,behavior:'smooth'})};document.body.append(tt);
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(par)}},{passive:true});par();
// mobile dock
var dk=document.createElement('nav');dk.id='dock';dk.setAttribute('aria-label','Sections');
[['#about','nav_about'],['#platforms','nav_platforms'],['#apps','nav_apps'],['#contact','nav_contact']].forEach(function(p){var a=document.createElement('a');a.href=p[0];a.dataset.i18n=p[1];a.textContent=(typeof T!=='undefined'&&T[lang]&&T[lang][p[1]])||p[1];dk.append(a)});
document.body.append(dk);
var secs=$$('main section[id]');
function dockOn(){var c='';secs.forEach(function(s){if(s.getBoundingClientRect().top<innerHeight*.45)c=s.id});$$('a',dk).forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+c)})}
addEventListener('scroll',dockOn,{passive:true});dockOn();
// button ripple
$$('.btn').forEach(function(b){b.addEventListener('pointerdown',function(e){var r=b.getBoundingClientRect(),s=Math.max(r.width,r.height)*2,p=document.createElement('span');p.className='rp';p.style.cssText='width:'+s+'px;height:'+s+'px;left:'+(e.clientX-r.left-s/2)+'px;top:'+(e.clientY-r.top-s/2)+'px';b.append(p);setTimeout(function(){p.remove()},700)})});
// particles
if(!RM){var cv=document.createElement('canvas');cv.id='fxc';document.body.prepend(cv);var cx=cv.getContext('2d'),W,H,P=[],N=innerWidth<700?26:55,vis=true;
 function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight}rs();addEventListener('resize',rs);
 for(var i=0;i<N;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,r:Math.random()*1.4+.4});
 document.addEventListener('visibilitychange',function(){vis=!document.hidden;if(vis)fr()});
 function fr(){if(!vis)return;cx.clearRect(0,0,W,H);for(var i=0;i<N;i++){var p=P[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;cx.fillStyle='rgba(140,160,255,.55)';cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.3);cx.fill();for(var j=i+1;j<N;j++){var q=P[j],dx=p.x-q.x,dy=p.y-q.y,d=dx*dx+dy*dy;if(d<14000){cx.strokeStyle='rgba(120,150,255,'+(.16*(1-d/14000))+')';cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}}}requestAnimationFrame(fr)}fr();
}
})();
(function(){
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
// hero name letter hover
document.querySelectorAll('h1 .line>span').forEach(function(s){if(s.children.length)return;s.innerHTML=s.textContent.split('').map(function(c){return'<b class="hero-ch" style="font-weight:inherit">'+c+'</b>'}).join('')});
// section accent shift
var H={top:232,about:232,platforms:262,apps:170,contact:200},root=document.documentElement;
function acc(){var c='top';document.querySelectorAll('main section[id]').forEach(function(s){if(s.getBoundingClientRect().top<innerHeight*.5)c=s.id});root.style.setProperty('--hue',H[c]||232)}
if(!RM){addEventListener('scroll',acc,{passive:true});acc()}
// custom cursor
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!RM){
 var a=document.createElement('i'),b=document.createElement('i');a.id='cur';b.id='cur2';document.body.append(a,b);
 var x=0,y=0,bx=0,by=0;
 addEventListener('pointermove',function(e){x=e.clientX;y=e.clientY;a.style.transform='translate('+x+'px,'+y+'px)';document.body.classList.add('cur-on');document.body.classList.toggle('cur-big',!!e.target.closest('a,button,.card'))},{passive:true});
 document.addEventListener('pointerleave',function(){document.body.classList.remove('cur-on')});
 (function l(){bx+=(x-bx)*.16;by+=(y-by)*.16;b.style.transform='translate('+bx+'px,'+by+'px)';requestAnimationFrame(l)})();
}
})();
