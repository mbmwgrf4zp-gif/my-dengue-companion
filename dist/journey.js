// The dengue journey: where the patient is, what the main danger is, and the two blurred borders between phases.
// Clinical content is listed with its CPG pages in CLINICAL-CHANGE-v7.0.md. It never chooses a phase and never changes a dose.
const journey=(()=>{
 Object.assign(evidence,{
  jFebrile:['§4.2.1, p. 10 · Recommendation 6, p. 42 · Table 10, pp. 38–39','The febrile phase usually lasts 2–7 days. Fluids are oral first. IV fluid is for patients who cannot tolerate oral fluid or are dehydrated.'],
  jStart:['Key indicators, p. 42 · Table 9, p. 38 · POCUS, p. 39','Leakage occurs as the patient progresses to the late febrile phase or as temperature falls below 38.0°C. The CPG lists these as indicators and gives no score.'],
  jCritical:['§9.3.2, pp. 42–43 · Figure 11 · Table 10, pp. 38–39','Leakage peaks about 24 h after onset and usually resolves within 48 h. A patient presenting in shock may already have been in this phase for up to 24 h. Uncorrected dehydration may mean more than 24 h remain.'],
  jEnd:['§4.2.3, pp. 10–11 · Table 9, p. 38 · p. 6','Recovery shows as improving condition and appetite, diuresis, rising platelets, a stable HCT and normalising organ function. Fluid already given can cause overload in recovery.'],
  jRecovery:['Common pitfalls, p. 40 · Tables 9–10, pp. 38–39','Continuing IV fluid unnecessarily into recovery is a named pitfall. Overload and pulmonary oedema can follow if IV fluid is continued.'],
  jBetween:['App suggestion','The CPG does not define a period between phases. Using the closer schedule early is a cautious reading of Table 10.','ICU']
 })
 const names={febrile:'Febrile',start:'Between febrile and critical',critical:'Critical',end:'Between critical and recovery',recovery:'Recovery'}
 const heads={febrile:'Febrile phase',start:'Is leakage starting?',critical:'Critical phase',end:'Is leakage ending?',recovery:'Recovery phase',shock:'Which shock?',other:'Bleeding or other problems',icu:'Need ICU?',blood:'Consider blood transfusion'}
 const spans={febrile:[-.1,.26],start:[.13,.45],critical:[.29,.71],end:[.55,.87],recovery:[.74,1.1]}
 const signs={
  start:[['temp','Rapid drop in temperature','Low-grade fever can persist early in leakage.'],['hct','HCT up 20% or more','Compared with baseline.'],['plt','Platelets below 100 × 10⁹/L','Earliest and most useful indicator.'],['us','Fluid on ultrasound','Around the gallbladder, ascites or pleural effusion. A thickened gallbladder wall also counts.']],
  end:[['well','Condition and appetite improving',''],['diuresis','Diuresis',''],['stable','HCT stable',''],['rising','Platelets rising',''],['organ','Organ function returning to normal','']]}
 const asks=[['Under 6 h ago',0,6],['6–12 h ago',6,12],['12–24 h ago',12,24],['Over 24 h ago',24,null],['Not known']]
 const state={at:'',seen:{},onset:null,sure:''}
 let page='',from='',paused=matchMedia('(prefers-reduced-motion: reduce)').matches
 const btn=(cls,label,fn,attr='')=>'<button type="button" class="'+cls+'" onclick="'+fn+'" '+attr+'>'+label+'</button>'
 const line=(a,b)=>'<div class="jLine"><b>'+a+'</b><p>'+b+'</p></div>'
 const canvas=(cls,label)=>'<canvas class="vessel '+cls+'" role="img" aria-label="'+label+'"></canvas>'
 const shockBar=()=>btn('shockNow','<span>Poor perfusion or low BP?</span><b>Treat shock</b>',"journey.open('shock')")
 const key=(i,name,ref,hint='')=>btn('jKey'+(i&&i<4?' shock':''),(ref&&i&&i<4?'<em></em>':'')+'<span>'+name+(hint?'<small>'+hint+'</small>':'')+'</span>','shell33.start('+i+')')
 const tools=list=>'<div class="jTools">'+list.map(([t,fn])=>btn('',t,fn)).join('')+'</div>'

 // Hours into leakage, always as a range. The doctor gives the likely start; the clock only moves the range along.
 function hours(){
  const o=state.onset
  if(!o||o.unknown)return null
  const h=(Date.now()-o.when)/3600000
  return [Math.round(o.lo+h),o.hi==null?null:Math.round(o.hi+h)]
 }
 function timing(){
  const h=hours()
  if(!h)return state.onset?['Start of leakage not known','A patient presenting in shock may already have been leaking for up to 24 h.']:null
  const [lo,hi]=h,late=lo>=48
  return [late?'More than 48 h in':hi==null?'More than '+lo+' h in':'About '+lo+'–'+hi+' h in',
   late||(hi??0)>=48?'Leakage usually resolves within 48 h, but not always. Check whether it is ending.':'Leakage peaks at about 24 h and usually resolves within 48 h. Patients vary.']
 }
 function summary(){
  settle()
  if(!state.at)return ''
  const t=state.at==='critical'&&timing()
  return '<p><b>'+names[state.at]+'</b>'+(t?'<br>'+t[0]+(hours()?' (estimated)':''):'')+'</p>'
 }

 // Home: the path itself.
 function path_(){
  settle()
  const phase=(k,danger)=>btn('stop '+k,'<b>'+names[k]+(state.at===k?'<i>Patient is here</i>':'')+'</b><small>'+danger+'</small>',"journey.set('"+k+"')",state.at===k?'aria-current="step"':'')
  const turn=k=>btn('turn','<b>'+heads[k]+(state.at===k?'<i>Patient is here</i>':'')+'</b>',"journey.open('"+k+"')",state.at===k?'aria-current="step"':'')
  return '<section class="path" aria-label="Dengue journey"><div class="stream">'+canvas('tall','Illustration of a blood vessel along the illness. Leakage is small when febrile, greatest in the critical phase and small again in recovery.')+
   btn('flow'+(paused?' off':''),'','journey.toggle(this)','aria-label="'+(paused?'Play':'Pause')+' animation"')+'</div><div class="stops">'+
   phase('febrile','Risk: missed dengue')+turn('start')+phase('critical','Risk: leakage and shock')+turn('end')+phase('recovery','Risk: too much fluid')+'</div></section><div class="shockPair">'+shockBar()+'</div>'
 }

 const strip=()=>'<div class="strip">'+canvas('wide','Illustration of the illness, showing this part of the journey')+'<div aria-hidden="true"><span>Febrile</span><span>Critical</span><span>Recovery</span></div></div>'
 const marked=(k,n)=>signs[k].filter(([id])=>(state.seen[id]??2)===n).map(x=>x[1].toLowerCase().replace(/^hct/,'HCT'))
 function readout(k){
  const yes=marked(k,0),no=marked(k,1),open=marked(k,2)
  if(open.length===signs[k].length)return 'Mark what you know. Unchecked signs do not mean absent.'
  return [yes.length?'<b>Present:</b> '+yes.join(', ')+'.':'',no.length?'<b>Absent:</b> '+no.join(', ')+'.':'',open.length?'<b>Not checked:</b> '+open.join(', ')+'.':''].filter(Boolean).join(' ')
 }
 // Values already entered elsewhere are shown beside the sign. They never tick it.
 function entered(id){
  const f=facts()
  if(id==='hct'&&Number.isFinite(f.d))return 'Entered: '+fmt(f.d/f.b*100)+'% relative change.'
  if(id==='plt'&&n('plt')>0)return 'Entered: '+fmt(n('plt'))+' × 10⁹/L.'
  return ''
 }
 const checks=k=>'<div class="signs">'+signs[k].map(([id,name,note])=>'<fieldset><legend>'+name+'</legend>'+(note||entered(id)?'<p>'+[note,entered(id)&&'<b>'+entered(id)+'</b>'].filter(Boolean).join(' ')+'</p>':'')+'<div class="tri">'+['Yes','No','Not checked'].map((x,i)=>'<label><input type="radio" name="j-'+id+'" onchange="journey.mark(\''+id+'\','+i+')" '+((state.seen[id]??2)===i?'checked':'')+'><span>'+x+'</span></label>').join('')+'</div></fieldset>').join('')+'</div><p class="readout" role="status">'+readout(k)+'</p>'
 const verdict=(k,list)=>'<section class="decide"><h2>Your decision</h2><div>'+list.map(([to,label])=>btn('',label,"journey.decide('"+to+"')",'aria-pressed="'+(state.at===to)+'"')).join('')+'</div></section>'
 const leftover=k=>{const open=[...marked(k,1).map(x=>x+' (absent)'),...marked(k,2).map(x=>x+' (not checked)')];return open.length&&open.length<signs[k].length||marked(k,1).length?'<p class="jNote"><b>Not confirmed:</b> '+open.join(', ')+'.</p>':''}
 evidence.jShockWatch=['Table 10, pp. 38–39 · Algorithms 2–3, pp. xv–xvi','Monitoring in shock. More often if the patient changes.']
 // Recovery with findings against it: asked once, and again only if a new finding appears.
 const doubts=()=>care.against(signs.end.filter(([id])=>state.seen[id]===1).map(x=>x[1])),asking=()=>{const d=doubts();return d.length&&d.join()!==state.sure?d:null}
 const settle=()=>{if(state.at==='recovery'&&asking())state.at='end'}
 const ask_=d=>'<div class="alert safe45"><strong>Not recovery yet: check these first</strong><ul>'+d.map(x=>'<li><span>'+x+'</span></li>').join('')+'</ul><p>Until you confirm, keep the '+(care.seen().shock?'shock':'critical phase')+' monitoring.</p></div>'+
  '<div class="jCard">'+(care.seen().shock?line('Vital signs','Every 15–30 min until stable, then every 1–2 h.')+line('Urine output','Hourly.')+line('FBC and HCT','Before and after each fluid resuscitation. Once improving: every 4–6 h after compensated shock, every 2–4 h after decompensated shock.')+badge('jShockWatch'):line('Vital signs','Every 2–4 h.')+line('Urine output','Every 2–4 h.')+line('FBC and HCT','Every 4–12 h.')+badge('jBetween'))+'</div>'+
  btn('jNext','Check the recovery signs again',"journey.open('end')")+'<div class="jTools">'+btn('','Still critical',"journey.set('critical')")+btn('','I have checked. This is recovery','journey.sure()')+'</div>'
 function sure(){state.sure=doubts().join();state.at='recovery';page='recovery';show()}
 const bodies={
  febrile:()=>'<p class="danger"><b>First, is it dengue?</b> Test, and repeat an early negative if it still fits.</p>'+
   '<button type="button" class="iiOpen" onclick="bedPages.open(\'isit\')"><small>Fever, vomiting or loose stool?</small><b>Is it dengue? Test today</b></button>'+
   '<p class="danger"><b>Then, don’t miss the turn.</b> Leakage can start before the fever has fully gone.</p>'+
   (marked('start',0).length?'<p class="jNote"><b>Marked present:</b> '+marked('start',0).join(', ')+'. Check whether leakage is starting.</p>':'')+
   btn('jNext','Is leakage starting?',"journey.open('start')")+
   '<div class="jCard">'+line('Drinking','About 200 ml every hour while awake. Include ORS, soup, juice or coconut water. Water is fine too, but not water only. Keep to any fluid restriction. In the CPG’s words: “Plain water alone should be avoided because it can lead to electrolyte imbalance.” (p. 31)')+line('Fluids','Encourage oral fluids. Give IV fluid only if oral fluids are not tolerated or the patient is dehydrated. Reduce or stop it once intake improves and dehydration is corrected.')+line('Vital signs','Every 4–6 h, depending on clinical status.')+line('Urine output','Every 6–8 h.')+line('FBC','At least daily, more often as indicated.')+line('Warning signs','Daily, more often towards the late febrile phase.')+badge('jFebrile')+'</div>'+
   tools([['Fluid volume','tool(1)'],['HCT change','tool(2)'],['Urine output','tool(3)']])+
   '<div class="jCard">'+line('Fever settled without leakage?','Not every patient enters the critical phase.')+btn('','Go to Recovery',"journey.set('recovery')")+'</div>',
  start:()=>checks('start')+verdict('start',[['febrile','Still febrile'],['start','In between'],['critical','Critical']])+
   (state.at==='start'?'<div class="jCard between"><h2>In between: monitor as if critical</h2>'+line('Vital signs','Every 2–4 h.')+line('Urine output','Every 2–4 h.')+line('FBC and HCT','Every 4–12 h.')+line('Next','Complete the signs not yet checked. Ultrasound can find early leakage that HCT alone may miss.')+badge('jBetween')+'</div>':'')+badge('jStart'),
  critical:()=>{
   const t=timing()
   return '<p class="danger"><b>Danger: plasma leakage and shock.</b></p>'+
   '<div class="jKeys">'+key(1,'Compensated shock',2,'Reduced perfusion with maintained systolic pressure')+key(2,'Decompensated shock',3,'Hypotension with reduced perfusion')+key(3,'Persistent or recurrent shock',4,'More than one mechanism may be present')+key(0,'Warning signs without shock',1)+'</div>'+
   '<section class="onset">'+(t?'<div class="onsetNow"><h2 id="jTime">'+t[0]+'</h2>'+(hours()?'<span class="est44">Estimated</span>':'')+'</div><p id="jTimeNote">'+t[1]+'</p><details><summary>Change likely start</summary>':'<details class="onsetAsk"><summary>When did leakage likely start?</summary><p>A best guess is enough. It is shown as a range and never as a countdown.</p>')+
    '<div class="chips">'+asks.map(([x],i)=>btn('',x,'journey.onset('+i+')')).join('')+'</div>'+'</details>'+'</section>'+
   btn('jNext','Is leakage ending?',"journey.open('end')")+
   tools([['Fluid volume','tool(1)'],['HCT change','tool(2)'],['Urine output','tool(3)']])+
   '<div class="jCard">'+line('Vital signs','Every 2–4 h. In shock, every 15–30 min until stable, then every 1–2 h.')+line('Urine output','Every 2–4 h. In shock, hourly.')+line('FBC and HCT','Every 4–12 h. In shock, before and after each fluid resuscitation.')+badge('jCritical')+btn('','Critical phase review',"openReference('@critical')")+'</div>'},
  end:()=>'<p class="danger care"><b>The danger is changing.</b> Fluid already given can overload the circulation in recovery.</p>'+checks('end')+verdict('end',[['critical','Still critical'],['end','In between'],['recovery','Recovery']])+
   (state.at==='end'?'<div class="jCard between"><h2>In between: recheck perfusion, review IV fluid</h2>'+line('Perfusion','Leakage may still be active. Keep the critical phase monitoring schedule.')+line('IV fluid','Review whether it is still needed.')+line('Falling HCT','With instability, assess for bleeding before calling it recovery.')+btn('','Reduce or stop IV?','roundsGuide.show(1)')+badge('jBetween')+'</div>':'')+badge('jEnd'),
  recovery:()=>'<p class="danger care"><b>Danger: too much fluid.</b> Stop IV fluid that is no longer needed.</p>'+leftover('end')+
   btn('jNext','Start recovery assessment','shell33.start(7)')+
   '<div class="jCard">'+line('Vital signs','Every 4–6 h.')+line('Urine output','Every 6–8 h.')+line('FBC','Daily.')+badge('jRecovery')+'</div>'+
   tools([['Reduce or stop IV?','roundsGuide.show(1)'],['Fluid accumulation','roundsGuide.show(8)'],['Discharge review','tool(5)']])+
   btn('back_','Not sure leakage has ended?',"journey.open('end')"),
  other:()=>'<p>These can happen at any stage.</p><div class="jKeys">'+key(4,'Suspected bleeding')+key(5,'Organ dysfunction')+key(6,'Further fluid?')+'</div>'+workspace.guides(),
  shock:()=>'<div class="jKeys">'+key(1,'Compensated shock',2,'Reduced perfusion with maintained systolic pressure')+key(2,'Decompensated shock',3,'Hypotension with reduced perfusion')+key(3,'Persistent or recurrent shock',4,'More than one mechanism may be present')+'</div>'+btn('jNext','Not sure, guide me','shell33.start(8)')+tools([['Need ICU?',"journey.open('icu')"],['Bleeding or other problems',"journey.open('other')"]]),
  icu:()=>needIcu.body(),
  blood:()=>bloodNow.page()
 }
 function show(keep){
  const y=scrollY
  $('companion').innerHTML='<section class="jPage j-'+page+'"><h1 tabindex="-1">'+heads[page]+'</h1>'+(['shock','other','icu','blood'].includes(page)?'':strip())+(page==='recovery'&&signs45().stop?stopCard45('recovery'):(page==='recovery'?recheckNote45('recovery'):'')+(page==='recovery'&&asking()?ask_(asking()):bodies[page]()))+(['critical','shock','icu'].includes(page)?'':shockBar())+'</section>'
  if(page==='icu')needIcu.draw()
  shell33.journey(page==='blood'?'Consider blood':heads[page]);vessel.run()
  if(keep)scrollTo(0,y);else{scrollTo(0,0);$('companion').querySelector('h1').focus({preventScroll:true})}
 }
 function open(k){from=page==='critical'&&k==='end'||page==='febrile'&&k==='start'||page==='recovery'&&k==='end'||k==='shock'||page==='icu'&&k==='other'||page==='shock'&&/^(icu|other|blood)$/.test(k)?page:'';page=k;show()}
 function set(k){if(k!=='recovery'||!asking())state.at=k;else settle();open(k)}
 function decide(k){
  if(k==='recovery'&&asking()){settle();return open(k)}
  state.at=k
  if(k===page){show(true);const el=$('companion').querySelector('.between');el.querySelector('h2').tabIndex=-1;el.querySelector('h2').focus({preventScroll:true});el.scrollIntoView({block:'center'})}
  else open(k)
 }
 function mark(id,i){state.seen[id]=i;settle();$('companion').querySelector('.readout').innerHTML=readout(page);workspace.patient()}
 function onset(i){const [,lo,hi]=asks[i];state.onset=lo==null?{unknown:true}:{lo,hi,when:Date.now()};show(true);workspace.patient();const h=$('jTime');h.tabIndex=-1;h.focus({preventScroll:true})}
 function back(){if(from){const k=from;from='';page=k;show()}else shell33.home()}
 function toggle(b){paused=!paused;b.classList.toggle('off',paused);b.setAttribute('aria-label',(paused?'Play':'Pause')+' animation');vessel.run()}
 setInterval(()=>{const t=timing();if(t&&$('jTime')){$('jTime').textContent=t[0];$('jTimeNote').textContent=t[1]}},60000)

 // The vessel keeps one width. What changes along it is the leak around it and how tightly the red cells pack.
 const vessel=(()=>{
  let frame,clock=0,last=0
  const leak=s=>.1+.9*Math.exp(-(((s-.5)/.16)**2)),mix=(a,b,x)=>a+(b-a)*x
  const cells=Array.from({length:46},(_,i)=>({u:i*.618%1,o:(i*7919%97)/48-1,r:i*1.7})),drops=Array.from({length:22},(_,i)=>({u:i*.618%1,side:i%2?1:-1,r:i*.37%1}))
  function paint(c){
   const w=c.clientWidth,h=c.clientHeight,dpr=Math.min(2,devicePixelRatio||1)
   if(!w||!h)return
   if(c.width!==Math.round(w*dpr)||c.height!==Math.round(h*dpr)){c.width=Math.round(w*dpr);c.height=Math.round(h*dpr)}
   const g=c.getContext('2d'),tall=c.classList.contains('tall'),L=tall?h:w,W=tall?w:h,tube=tall?14:9,halo=W/2-1
   g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h)
   if(tall)g.transform(0,1,1,0,0,0) // draw along x, across y
   const mid=W/2,edge=s=>tube+3+(halo-tube-3)*leak(s)
   const colour=g.createLinearGradient(0,0,L,0);[[.12,'#ffb38f'],[.4,'#ff6470'],[.6,'#ff6470'],[.88,'#6fd9c4']].forEach(a=>colour.addColorStop(...a))
   for(const [part,alpha] of [[1,.2],[.62,.24]]){
    g.beginPath();for(let i=0;i<=80;i++){const s=i/80,r=tube+(edge(s)-tube)*part;g[i?'lineTo':'moveTo'](s*L,mid-r)}for(let i=80;i>=0;i--){const s=i/80,r=tube+(edge(s)-tube)*part;g.lineTo(s*L,mid+r)}
    g.globalAlpha=alpha;g.fillStyle=colour;g.fill()
   }
   g.globalAlpha=1;g.fillStyle='#4a0e1c';g.fillRect(0,mid-tube,L,tube*2)
   // Wall: closed at both ends, gaps where it leaks.
   g.lineWidth=2.4;g.strokeStyle=colour;g.lineCap='round'
   const seg=13;for(let x=0;x<L;x+=seg){const gap=2+5.5*Math.max(0,leak((x+seg/2)/L)-.3);for(const y of [mid-tube,mid+tube]){g.beginPath();g.moveTo(x+gap/2,y);g.lineTo(Math.min(L,x+seg-gap/2),y);g.stroke()}}
   for(const p of cells){
    const u=(p.u+clock*.018)%1,s=u+.6*Math.sin(2*Math.PI*u)/(2*Math.PI),y=mid+p.o*(tube-5)
    g.save();g.translate(s*L,y);g.rotate(p.r+clock*.25);g.fillStyle='#d8404f';g.beginPath();g.ellipse(0,0,3.9,2.7,0,0,7);g.fill();g.fillStyle='#8f1c2c';g.beginPath();g.ellipse(0,0,1.7,1,0,0,7);g.fill();g.restore()
   }
   for(const d of drops){
    const x=(d.r+clock*.07)%1,out=d.u<.68,s=out?mix(.3,.64,d.u/.68):mix(.7,.9,(d.u-.68)/.32),q=out?x:1-x
    g.globalAlpha=.75*Math.sin(Math.PI*x);g.fillStyle='#ffe9c7';g.beginPath();g.arc(s*L,mid+d.side*mix(tube+2,edge(s)-3,q),1.7,0,7);g.fill()
   }
   g.globalAlpha=1
   // Soft window on the part of the journey in view. No hard edge, because there is none.
   let span=c.classList.contains('wide')?spans[page]:spans[state.at]
   const t=page==='critical'&&c.classList.contains('wide')&&hours()
   if(t){const at=x=>mix(.3,.7,Math.min(48,x)/48);span=[at(t[0])-.07,at(t[1]??48)+.07]}
   if(span){const [a,b]=span,f=.09,m=g.createLinearGradient(0,0,L,0),cl=x=>Math.max(0,Math.min(1,x));for(const [x,o] of [[a-f/2,.74],[a+f,0],[b-f,0],[b+f/2,.74]])m.addColorStop(cl(x),'rgba(16,23,39,'+(x<0||x>1?0:o)+')')
    g.globalCompositeOperation='source-atop';g.fillStyle=m;g.fillRect(0,0,L,W);g.globalCompositeOperation='source-over'} // Dims the vessel only, never the page behind it.
  }
  function step(now){
   const c=document.querySelector('#companion canvas.vessel')
   if(!c||document.hidden||document.querySelector('dialog[open]')){last=0;return}
   const box=c.getBoundingClientRect(),seen=box.bottom>0&&box.top<innerHeight
   if(last&&!paused&&now-last<30){frame=requestAnimationFrame(step);return}
   if(!paused&&last&&seen)clock+=Math.min(.1,(now-last)/1000)
   last=now;if(seen)paint(c)
   if(!paused)frame=requestAnimationFrame(step)
  }
  function run(){cancelAnimationFrame(frame);last=0;step(performance.now())}
  document.addEventListener('visibilitychange',run);document.addEventListener('close',()=>setTimeout(run,0),true);addEventListener('resize',run)
  return {run,clock:()=>clock}
 })()
 return {sure,home:path_,open,set,decide,mark,onset,back,toggle,show,summary,run:vessel.run,clock:vessel.clock,state,page:()=>page,leave:()=>{page=from=''},timing}
})()
