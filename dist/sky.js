const sky=(()=>{
const colours=['#ffb34f','#ff668c','#a6a0ff','#55deff','#ff93df','#ffe684','#57f2c1'],phases=['Febrile','Critical','Reabsorption'],reduce=matchMedia('(prefers-reduced-motion: reduce)')
let homePause=reduce.matches,t=.04,last=0,frame,paused=reduce.matches,stamp='',slow=0,zoom=1
function line(a){
 let d='M0 '+a[0]
 for(let i=1;i<a.length;i++){let x=i*50;d+=' C'+(x-30)+' '+a[i-1]+' '+(x-20)+' '+a[i]+' '+x+' '+a[i]}
 return d
}
function svg(i){
 let d=line(roundUI.trend[i][4])
 return '<svg aria-hidden="true" viewBox="0 -1 300 21" preserveAspectRatio="none" style="color:'+colours[i]+'"><path d="'+d+'" fill="none" stroke="currentColor" stroke-width="2.4" vector-effect="non-scaling-stroke"/><circle fill="white" r="2"/></svg>'
}
const art=[
'M14 13.5V5a3 3 0 0 0-6 0v8.5a5 5 0 1 0 6 0M11 9v8m6-12h3m-3 4h2',
'M2 12h5l3-9 4 18 3-9h5',
'M20 5c-2-2-6-2-8 1-3-4-10-3-10 3 0 4 6 9 10 12 4-3 10-8 10-12 0-2-1-3-2-4M6 12h3l2-3 2 6 2-3h3',
'M4 4h14v12H4zM7 8h8M7 12h2m4 0h2m-4 4v3a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-5',
'M12 2C10 6 5 10 5 14a7 7 0 0 0 14 0c0-4-5-8-7-12ZM9 14q0 3 3 4',
'M10 9C11 3 4 2 3 9s2 11 5 9q3-2 0-5l3 2v6M14 9c-1-6 6-7 7 0s-2 11-5 9q-3-2 0-5l-3 2v6',
'M6 4h12v14H6zM9 4V2h6v2M6 9h12m-6 9v4h6M12 11v4m-2-2h4',
'M2 17h20M5 20h14M6 17a6 6 0 1 1 12 0M12 3v4M3 8l3 3m15-3-3 3']
function mount(done){
 const w=$('welcome')
 $('homeTrajectory').innerHTML='<div id="skyHero" class="weather"><button id="skyOpen" onclick="roundUI.open(3)" aria-label="Open disease trajectory"><strong>Disease trajectory</strong><small>Illustrative trends · Adult ICU</small><div class="ribbons">'+roundUI.trend.map((r,i)=>'<div><span>'+['Temp','HCT','Platelets','Leakage','Volume','Urine','Overload risk'][i]+'</span>'+svg(i)+'</div>').join('')+'</div><div class="seasons">'+phases.map(p=>'<b>'+p+'</b>').join('')+'</div></button><button class="hold" aria-label="Pause animation"></button></div>'
 w.querySelectorAll('.paths33 button').forEach((b,i)=>{
 b.style.setProperty('--tone',['#eb8800','#fa6024','#ed234e','#8a4bdb','#c80e42','#5554cf','#008ab9','#049577'][i])
 b.querySelector('svg').outerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="'+art[i]+'"/></svg>'
 })
 $('skyHero').querySelector('.hold').onclick=()=>{homePause=paused=!paused;run()}
 size();run()
}
function size(){
 let h=$('skyHero')
 if(!h||document.body.dataset.view!=='home')return
 h.style.height=Math.max(205,Math.min(245,innerHeight*.29))+'px'
 h.style.top='auto';h.style.marginBottom='0';h.classList.remove('tiny')
 slow=performance.now()+250
}
addEventListener('scroll',size,{passive:true});addEventListener('resize',size)
function run(){cancelAnimationFrame(frame);last=0;draw(performance.now())}
function draw(now){
 const full=$('full34'),panel=$('roundPanel'),big=full&&panel.open,el=big?full:document.body.dataset.view==='home'&&!document.querySelector('dialog[open]')?$('skyHero'):null
 if(!el||document.hidden)return
 if(!paused&&last)t=(t+(now-last)/(now<slow?35000:15000))%1
 last=now
 let p=Math.min(2,Math.floor(t*3))
 const changed=el.dataset.phase!==String(p);el.dataset.phase=p;el.style.setProperty('--x',t*100+'%')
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
 const label=big?(paused?'Play':'Pause'):(paused?'▶':'Ⅱ')
 if(b.textContent!==label)b.textContent=label
 if(b.getAttribute('aria-label')!==(paused?'Play animation':'Pause animation'))b.setAttribute('aria-label',paused?'Play animation':'Pause animation')
 if(big){el.querySelector('input').value=t*1000;el.querySelectorAll('.phaseNote').forEach((n,i)=>n.hidden=i!==p)}
 if(!paused)frame=requestAnimationFrame(draw)
}
function fullHTML(notes){
 return '<section class="weather" id="full34"><div class="seasons">'+phases.map(a=>'<button>'+a+'</button>').join('')+'</div><div class="transport"><button class="hold">Pause</button><input aria-label="Explore trajectory" type="range" max="1000"><button id="again34">Replay</button></div><small>Illustrative trends · Separate scales · Phase lengths vary</small><div id="rows34">'+roundUI.trend.map(([name,a,b,c],i)=>'<button aria-expanded="false"><b>'+name+'</b><em></em>'+svg(i)+'<small hidden>Febrile · '+a+'<br>Critical · '+b+'<br>Reabsorption · '+c+'</small></button>').join('')+'</div>'+notes.map(n=>'<p class="phaseNote">'+n+'</p>').join('')+'</section>'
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
 if(!reduce.matches)d.animate([{transform:'translateY(10%) scale(.9)',opacity:.6},{transform:'none',opacity:1}],{duration:260,easing:'ease-out'})
 run()
}
document.addEventListener('visibilitychange',run)
document.addEventListener('close',e=>{if(e.target.id==='roundPanel')paused=homePause;if(e.target.id==='roundPanel'||document.body.dataset.view==='home')run()},true)
reduce.addEventListener('change',()=>{homePause=paused=reduce.matches;run()})
return {mount,fullHTML,bind,size,run,resultTime:()=>stamp,record(){stamp=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})}}
})()
