const sky=(()=>{
const colours=['#b45309','#b3112f','#5b4bb7','#0b7285','#a0307a','#75620a','#1b7a4a'],phases=['Febrile','Critical','Reabsorption'],reduce=matchMedia('(prefers-reduced-motion: reduce)')
let homePause=reduce.matches,t=.04,last=0,frame,paused=reduce.matches,stamp='',zoom=1
function line(a){
 let d='M0 '+a[0]
 for(let i=1;i<a.length;i++){let x=i*50;d+=' C'+(x-30)+' '+a[i-1]+' '+(x-20)+' '+a[i]+' '+x+' '+a[i]}
 return d
}
function svg(i){
 let d=line(roundUI.trend[i][4])
 return '<svg aria-hidden="true" viewBox="0 -1 300 21" preserveAspectRatio="none" style="color:'+colours[i]+'"><path d="'+d+'" fill="none" stroke="currentColor" stroke-width="2.4" vector-effect="non-scaling-stroke"/><circle fill="currentColor" r="2.6"/></svg>'
}
// Home: a live capillary. The phase moves by itself until the reader picks or drags one; blood keeps flowing.
const words=[['Plasma leakage limited.','HCT at baseline.'],['Plasma leakage may peak.','HCT may rise.'],['Leakage resolves.','HCT falls or stabilises.']]
let clock=3,ht=.4,aim=null,seen=true,watch
function mount(){
 $('homeTrajectory').innerHTML='<section id="skyHero" aria-label="Illustration of plasma leakage in dengue"><canvas id="vessel" aria-hidden="true"></canvas><div class="seasons" role="group" aria-label="Phase of illness">'+phases.map(p=>'<button type="button">'+p+'</button>').join('')+'</div><div class="vesselSay"><p><b id="vesselWords"></b><small>Illustration. Not this patient’s data.</small></p><button type="button" id="skyOpen" onclick="roundUI.open(3)">Full trajectory</button><button type="button" class="hold"></button></div></section>'
 const el=$('skyHero'),art=$('vessel')
 el.querySelector('.hold').onclick=()=>{homePause=!homePause;if(!homePause)aim=null;run()}
 el.querySelectorAll('.seasons button').forEach((b,i)=>b.onclick=()=>{aim=(i+.5)/3;if(homePause)ht=aim;run()})
 const drag=e=>{const r=art.getBoundingClientRect();aim=ht=Math.max(0,Math.min(.999,(e.clientX-r.left)/r.width));if(homePause)run()}
 art.onpointerdown=e=>{art.setPointerCapture(e.pointerId);drag(e)};art.onpointermove=e=>{if(e.buttons)drag(e)}
 watch?.disconnect();seen=true
 if(typeof IntersectionObserver!=='undefined'){watch=new IntersectionObserver(x=>{const was=seen;seen=x[0].isIntersecting;if(seen&&!was)run()});watch.observe(art)}
 run()
}
function drawHome(el,now){
 const dt=last?Math.min(.05,(now-last)/1000):0;last=now
 if(!homePause){clock+=dt;if(aim===null)ht=(ht+dt/21)%1;else ht+=(aim-ht)*Math.min(1,dt*4)}
 const p=Math.min(2,Math.floor(ht*3)),hold=el.querySelector('.hold'),label=homePause?'Play':'Pause'
 el.style.setProperty('--p',ht)
 if(el.dataset.phase!==String(p)){el.dataset.phase=p;el.querySelectorAll('.seasons>*').forEach((b,i)=>b.setAttribute('aria-pressed',i===p));$('vesselWords').textContent=words[p].join(' ')}
 if(hold.textContent!==label){hold.textContent=label;hold.setAttribute('aria-label',label+' animation')}
 vessel.draw($('vessel'),ht,clock)
 if(!homePause&&seen)frame=requestAnimationFrame(draw)
}
function run(){cancelAnimationFrame(frame);last=0;draw(performance.now())}
function draw(now){
 const full=$('full34'),panel=$('roundPanel'),big=full&&panel.open,el=big?full:document.body.dataset.view==='home'&&!document.querySelector('dialog[open]')?$('skyHero'):null
 if(!el||document.hidden)return
 if(!big)return drawHome(el,now)
 if(!paused&&last)t=(t+(now-last)/15000)%1
 last=now
 let p=Math.min(2,Math.floor(t*3))
 const changed=el.dataset.phase!==String(p);el.dataset.phase=p;el.style.setProperty('--x',t*100+'%');el.style.setProperty('--p',t)
 el.classList.toggle('still',paused)
 if(changed)el.querySelectorAll('.seasons>*').forEach((b,i)=>b.setAttribute('aria-pressed',i===p))
 el.querySelectorAll('svg').forEach((s,i)=>{
 if(i>6)return
 const a=roundUI.trend[i][4],j=Math.min(5,Math.floor(t*6)),x=t*6-j
 let u=x
 for(let k=0;k<3;k++)u-=(u*(1.2+u*(-.6+.4*u))-x)/(1.2-1.2*u+1.2*u*u)
 let c=s.querySelector('circle')
 if(!c)return
 c.setAttribute('cx',300*t);c.setAttribute('cy',a[j]+(a[j+1]-a[j])*u*u*(3-2*u))
 s.classList.toggle('lit',[[0,2],[1,3,4],[2,5,6]][p].includes(i))
 if(big&&s.parentNode.querySelector('em').textContent!==roundUI.trend[i][p+1])s.parentNode.querySelector('em').textContent=roundUI.trend[i][p+1]
 })
 let b=el.querySelector('.hold')
 const label=paused?'Play':'Pause'
 if(b.textContent!==label)b.textContent=label
 if(b.getAttribute('aria-label')!==(paused?'Play animation':'Pause animation'))b.setAttribute('aria-label',paused?'Play animation':'Pause animation')
 if(big){el.querySelector('input').value=t*1000;el.querySelectorAll('.phaseNote').forEach((n,i)=>n.hidden=i!==p)}
 if(!paused)frame=requestAnimationFrame(draw)
}
function fullHTML(notes){
 return '<section class="weather" id="full34"><p class="notPatient"><b>Illustrative trends, not this patient’s data.</b> Each row has its own scale. Phase lengths vary.</p><div class="transport"><button class="hold">Pause</button><input aria-label="Explore trajectory" type="range" max="1000"><button id="again34">Replay</button></div><div class="chart"><div class="seasons">'+phases.map(a=>'<button>'+a+'</button>').join('')+'</div><div id="rows34">'+roundUI.trend.map(([name,a,b,c],i)=>'<button aria-expanded="false"><b>'+name+'</b><em></em>'+svg(i)+'<span class="phaseWords" aria-hidden="true"><i>'+a+'</i><i>'+b+'</i><i>'+c+'</i></span><small hidden>Febrile · '+a+'<br>Critical · '+b+'<br>Reabsorption · '+c+'</small></button>').join('')+'</div></div>'+notes.map(n=>'<p class="phaseNote">'+n+'</p>').join('')+'</section>'
}
function bind(){
 let f=$('full34'),d=$('roundPanel')
 if(!f)return
 zoom=1
 let rows=$('rows34'),start,dist,base
 f.querySelectorAll('.seasons button').forEach((b,i)=>b.onclick=()=>{t=(i+.5)/3;paused=true;run()})
 f.querySelector('input').oninput=e=>{t=e.target.value/1000;paused=true;run()}
 f.querySelector('.hold').onclick=()=>{paused=!paused;run()}
 $('again34').onclick=()=>{t=0;paused=false;run()}
 rows.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(start==='drag')return;let n=b.querySelector('small');n.hidden=!n.hidden;b.setAttribute('aria-expanded',!n.hidden);paused=true;run()})
 rows.onpointerdown=e=>{start=e.clientX;rows.setPointerCapture?.call(e.target.closest('button')||rows,e.pointerId)}
 rows.onpointermove=e=>{if(!e.buttons||start==null||dist||Math.abs(e.clientX-start)<5)return;start='drag';let r=rows.getBoundingClientRect();t=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));paused=true;run()}
 rows.onpointerup=()=>{setTimeout(()=>start=null,0)}
 const gap=e=>Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY)
 rows.ontouchstart=e=>{if(e.touches.length===2){dist=gap(e);base=zoom}}
 rows.ontouchmove=e=>{if(dist&&e.touches.length===2){e.preventDefault();zoom=Math.min(3,Math.max(1,base*gap(e)/dist));rows.style.setProperty('--zoom',zoom)}}
 rows.ontouchend=()=>dist=0
 let sy
 d.ontouchstart=e=>sy=d.scrollTop<2&&!e.target.closest('input,#rows34')?e.touches[0].clientY:null
 d.ontouchend=e=>{if(sy!=null&&e.changedTouches[0].clientY-sy>100)d.close()}
  run()
}
document.addEventListener('visibilitychange',run)
window.addEventListener('resize',()=>{if(homePause)run()})
document.addEventListener('close',e=>{if(e.target.id==='roundPanel')paused=reduce.matches;if(e.target.id==='roundPanel'||document.body.dataset.view==='home')run()},true)
reduce.addEventListener('change',()=>{homePause=paused=reduce.matches;run()})
return {mount,fullHTML,bind,run,resultTime:()=>stamp,record(){stamp=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})}}
})()
