(function(){
var $=function(q,c){return(c||document).querySelector(q)},$$=function(q,c){return Array.from((c||document).querySelectorAll(q))};
var root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function toast(t){var e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove('show')},2200)}

/* theme */
try{var th=localStorage.getItem('theme');if(th)root.setAttribute('data-theme',th)}catch(e){}
$('#theme').onclick=function(){var dark=(root.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'))==='dark';var n=dark?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('theme',n)}catch(e){}};

/* progress and back-to-top */
function onScroll(){var h=root.scrollHeight-innerHeight,y=scrollY;$('#prog').style.width=(h>0?y/h*100:0)+'%';$('#top').classList.toggle('show',y>600)}
addEventListener('scroll',onScroll,{passive:true});onScroll();
$('#top').onclick=function(){scrollTo({top:0,behavior:reduce?'auto':'smooth'})};

/* cursor glow + photo tilt + card spotlight */
addEventListener('pointermove',function(e){var c=$('#cursor');c.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'});
var ph=$('.photo');if(ph&&!reduce){ph.addEventListener('pointermove',function(e){var r=ph.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;ph.style.transform='perspective(700px) rotateY('+x*16+'deg) rotateX('+-y*16+'deg)'});ph.addEventListener('pointerleave',function(){ph.style.transform=''})}
$$('.card').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')})});

/* typing effect */
var words=['web apps','mobile apps','real-time systems','things with AI'],wi=0,ci=0,del=false,te=$('#typed');
if(!te){}else if(reduce){te.textContent=words[0]}else(function tick(){var w=words[wi];ci+=del?-1:1;te.textContent=w.slice(0,ci);var d=del?35:75;if(!del&&ci===w.length){del=true;d=1400}else if(del&&ci===0){del=false;wi=(wi+1)%words.length;d=300}setTimeout(tick,d)})();

/* scroll reveal */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
$$('.panel,.timeline li,.title').forEach(function(el,i){el.classList.add('rv');el.style.transitionDelay=(i%3)*70+'ms';io.observe(el)});

/* project filter (chips + clickable skill tags) */
var cards=$$('.card'),counts={};
cards.forEach(function(c){var t=$$('.tags span',c).map(function(s){return s.textContent.trim()});c._t=t.map(function(x){return x.toLowerCase().replace(/\.js$/,'')});t.forEach(function(x){counts[x]=(counts[x]||0)+1})});
var top=Object.keys(counts).filter(function(k){return counts[k]>1}).sort(function(a,b){return counts[b]-counts[a]}),chips=$('#chips');
function mk(l,v){if(!chips)return;var b=document.createElement('button');b.type='button';b.textContent=l;b.dataset.v=v;b.onclick=function(){filter(v)};chips.appendChild(b)}
mk('All','');top.forEach(function(k){mk(k,k)});
var note=document.createElement('span');note.className='note';if(chips)chips.appendChild(note);
function filter(v){var q=v.toLowerCase().replace(/\.js$/,''),n=0;cards.forEach(function(c){var ok=!q||c._t.indexOf(q)>-1;c.classList.toggle('hide',!ok);if(ok)n++});
 $$('button',chips).forEach(function(b){b.classList.toggle('on',b.dataset.v.toLowerCase()===q)});
 note.textContent=q?(n?n+' project'+(n>1?'s':'')+' use '+v:'No project uses '+v+' yet'):''}
if(chips)filter(new URLSearchParams(location.search).get('tech')||'');
$$('.skills .tags span').forEach(function(s){s.title='Show projects using '+s.textContent;s.onclick=function(){location.href='projects.html?tech='+encodeURIComponent(s.textContent.trim())}});

/* contact */
if($('#send'))$('#copyMail').onclick=function(){var t=this.textContent;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){toast('Email copied')},function(){toast('Press Ctrl+C to copy')})};
if($('#send'))$('#send').onclick=function(){var n=$('#n'),e=$('#e'),m=$('#m'),fm=$('#fm'),bad=false;
 [n,e,m].forEach(function(x){x.classList.remove('bad')});
 if(!n.value.trim()){n.classList.add('bad');bad=true}
 if(!/^\S+@\S+\.\S+$/.test(e.value.trim())){e.classList.add('bad');bad=true}
 if(m.value.trim().length<5){m.classList.add('bad');bad=true}
 fm.className='form-msg'+(bad?' err':'');
 if(bad){fm.textContent='Please fill in your name, a valid email, and a message.';return}
 var body=m.value.trim()+'\n\n— '+n.value.trim()+' ('+e.value.trim()+')';
 location.href='mailto:fabilaian@sac.edu.ph?subject='+encodeURIComponent('Portfolio message from '+n.value.trim())+'&body='+encodeURIComponent(body);
 fm.textContent='Opening your email app…';toast('Almost there!')};
})();

(function(){
var $=function(q,c){return(c||document).querySelector(q)},$$=function(q,c){return Array.from((c||document).querySelectorAll(q))};
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* floating orbs */
[['#22e3ff','320px','8%','-4%',0],['#8a5cff','380px','62%','72%',-6],['#22e3ff','240px','78%','10%',-11]].forEach(function(o){var d=document.createElement('div');d.className='orb';d.style.cssText='width:'+o[1]+';height:'+o[1]+';background:'+o[0]+';top:'+o[2]+';left:'+o[3]+';animation-delay:'+o[4]+'s';document.body.appendChild(d)});

/* usage counts per skill, derived from the project cards */
if(!$('.skills'))return;

/* tags of each project: update this when you add a project */
var PROJECTS=[["PHP", "MySQL", "Tailwind CSS", "PWA", "PhilSMS"], ["Flutter", "Dart", "Firebase", "Firestore", "Google Maps"], ["PHP", "MySQL", "Tailwind CSS", "Face++ API"], ["HTML", "Tailwind CSS", "Flowbite", "AOS"], ["PWA", "PHP", "Hackathon", "Leaflet", "PhilSMS"]],SEMINARS=8,use={};
PROJECTS.forEach(function(p){p.forEach(function(t){var k=t.toLowerCase();use[k]=(use[k]||0)+1})});
var chips=$$('.skills .tags span'),seen={};
chips.forEach(function(c){var n=use[c.textContent.trim().toLowerCase().replace(/\.js$/,'')];if(n)c.dataset.n=n});
$$('.skills .panel').forEach(function(p){$$('.tags span',p).forEach(function(c,i){c.style.setProperty('--i',i)})});
chips.forEach(function(c){if(!c.dataset.n){c.classList.add('off');c.setAttribute('aria-disabled','true');c.title='No project uses '+c.textContent.trim()+' yet';c.onclick=null}});

/* "most used" bars */
var hard=chips.filter(function(c){return !c.closest('.panel').querySelector('h3').textContent.match(/Soft/)}),uniq={};
hard.forEach(function(c){uniq[c.textContent.trim()]=use[c.textContent.trim().toLowerCase().replace(/\.js$/,'')]||0});
var top=Object.keys(uniq).filter(function(k){return uniq[k]>0}).sort(function(a,b){return uniq[b]-uniq[a]}).slice(0,6),total=PROJECTS.length;
var wide=document.createElement('div');wide.className='panel wide rv';
wide.innerHTML='<h3><span class="ico">📊</span>Most used across my projects</h3><div class="bars">'+top.map(function(k){return '<div class="bar"><div class="l"><span>'+k+'</span><span>'+uniq[k]+' of '+total+' projects</span></div><div class="t"><i data-w="'+uniq[k]/total*100+'"></i></div></div>'}).join('')+'</div>';
$('.skills').insertBefore(wide,$('.skills').firstChild);

/* observer: fills bars, reveals new panel, counts up */
function fill(el){$$('i[data-w]',el).forEach(function(i,n){setTimeout(function(){i.style.width=i.dataset.w+'%'},reduce?0:n*120)})}
var stats={projects:total,tech:Object.keys(uniq).length,seminars:SEMINARS,apis:$$('.skills .panel:nth-of-type(4) .tags span').length};
/* APIs panel is the one titled APIs; look it up by heading instead of position */
$$('.skills .panel').forEach(function(p){if(/APIs/.test($('h3',p).textContent))stats.apis=$$('.tags span',p).length});
function count(b){var to=stats[b.dataset.k],t0=null;if(reduce){b.textContent=to;return}(function f(t){t0=t0||t;var k=Math.min((t-t0)/1300,1),e=1-Math.pow(1-k,3);b.textContent=Math.round(to*e);if(k<1)requestAnimationFrame(f)})(performance.now())}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target;el.classList.add('in');if(el.matches('.wide'))fill(el);if(el.id==='stats')$$('b',el).forEach(count);io.unobserve(el)})},{threshold:.2});
io.observe(wide);io.observe($('#stats'));
$$('.stat').forEach(function(s,i){s.classList.add('rv');s.style.transitionDelay=i*90+'ms';io.observe(s)});

/* marquee */
var names=Object.keys(uniq).concat($$('.skills .tags span').filter(function(c){return /Soft/.test(c.closest('.panel').querySelector('h3').textContent)}).map(function(c){return c.textContent.trim()}));
var track=$('#mtrack');track.innerHTML=names.concat(names).map(function(n){return '<span>'+n+'</span>'}).join('');
})();
