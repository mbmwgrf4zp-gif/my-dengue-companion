// Learn by doing: patients, quick rounds and the CPG map. Uses stories.js only; never reads or writes the patient session.
// Saves lesson progress in this browser (key dengue-learn): which cards, which patients, best streak. Nothing about a real patient.
const play=(()=>{
 const KEY='dengue-learn',GAP=[1,3,7,21,60],SIZE=6
 const cards=Object.fromEntries(recallCards.map(([id,q,right,wrong,why,p])=>[id,{id,q,right,wrong,why,p}]))
 const ids=Object.keys(cards)
 // The 130 questions written for the Aedes family live in the quick rounds. Each belongs to the CPG section its page is in, but only the first cards fill the vials.
 const flat=cpgMap.flatMap(([,s])=>s),late=[[100,'dia'],[101,'opd'],[108,'eme'],[110,'mon'],[114,'flu'],[115,'res'],[117,'icu']]
 const home=p=>typeof p==='string'?'dss':(p>=100?late.filter(b=>b[0]<=p).at(-1)[1]:(flat.filter(s=>s[2]<=p).sort((a,b)=>a[2]-b[2]).at(-1)||flat[0])[0]),extra={}
 for(const [who,{q}] of Object.entries(kinQ))q.forEach((x,i)=>{const id='q'+who+i;extra[id]=home(x[4]);cards[id]={id,q:x[0],right:x[1],wrong:x[2],why:x[3],p:x[4],pic:x[6],after:x[7]}})
 const every=Object.keys(cards),sec=id=>extra[id]||id.slice(0,3)
 const sections=cpgMap.flatMap(([,s])=>s),of=k=>ids.filter(id=>id.slice(0,3)===k)
 const day=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)}
 const empty=()=>({v:1,cards:{},done:{},read:[],look:[],streak:0})
 const whole=n=>Number.isInteger(n)&&n>=0
 let canSave=true
 // Anything unreadable or damaged is dropped, never trusted.
 function load(){
  const s=empty();let raw
  try{raw=JSON.parse(localStorage.getItem(KEY)||'null')}catch{return s}
  if(raw?.v!==1)return s
  for(const [id,x] of Object.entries(raw.cards||{}))if(cards[id]&&Array.isArray(x)&&whole(x[0])&&x[0]<GAP.length&&whole(x[1]))s.cards[id]=[x[0],Math.min(x[1],day()+GAP.at(-1))]
  for(const p of patients)if(whole(raw.done?.[p.id])&&raw.done[p.id]<=p.beats.length)s.done[p.id]=raw.done[p.id]
  if(Array.isArray(raw.read))s.read=raw.read.filter(i=>whole(i)&&i<dengueLessons.length)
  if(Array.isArray(raw.look))s.look=[...new Set(raw.look.filter(i=>whole(i)&&i<dengueLessons.length))]
  if(whole(raw.streak))s.streak=raw.streak
  // Case files finished.
  if(Array.isArray(raw.files)){const f=[...new Set(raw.files.filter(id=>caseFiles[id]))];if(f.length)s.files=f}
  if(Array.isArray(raw.nights)){const n=[...new Set(raw.nights.filter(x=>typeof x==='string'&&/^[a-z]{2,12}$/.test(x)))];if(n.length)s.nights=n}
  // The Aedes family: 1 caught, 2 kept, and the day it happened.
  if(raw.kin&&typeof raw.kin==='object'){const k={};for(const [id,x] of Object.entries(raw.kin))if(kinQ[id]&&Array.isArray(x)&&(x[0]===1||x[0]===2)&&whole(x[1]))k[id]=[x[0],Math.min(x[1],day())];if(Object.keys(k).length)s.kin=k}
  // Beds passed before an Aedes had questions: she was caught then, so she stays caught.
  const old=(s.nights||[]).filter(id=>(kinQ[id]?.b||1)>(whole(raw.kb)?raw.kb:1)&&!s.kin?.[id])
  if(old.length)s.kin={...s.kin,...Object.fromEntries(old.map(id=>[id,[1,day()]]))}
  if(s.nights)s.kb=BATCH;kept=old.length>0
  return s
 }
 const BATCH=Math.max(...Object.values(kinQ).map(k=>k.b||1));let kept=false
 let state=load();if(kept)save()
 function save(){try{localStorage.setItem(KEY,JSON.stringify(state));canSave=true}catch{canSave=false}}
 // Right moves a card further away once it is due. Wrong brings it back tomorrow.
 function grade(id,ok){
  const x=state.cards[id],now=day()
  if(!ok)state.cards[id]=[0,now+GAP[0]]
  else if(!x)state.cards[id]=[1,now+GAP[1]]
  else if(x[1]<=now){const b=Math.min(x[0]+1,GAP.length-1);state.cards[id]=[b,now+GAP[b]]}
  save()
 }
 const due=()=>every.filter(id=>state.cards[id]&&state.cards[id][1]<=day()).sort((a,b)=>state.cards[a][1]-state.cards[b][1])
 function level(k){
  const list=of(k),now=day(),known=id=>state.cards[id]?.[0]>0
  const late=list.some(id=>known(id)&&state.cards[id][1]<=now)
  const fill=list.reduce((n,id)=>n+(!state.cards[id]?0:!known(id)?.2:state.cards[id][1]<=now?.6:1),0)/list.length
  return {fill,name:!fill?'New':late?'Fading':list.every(known)?'Known':'Learning',list}
 }

 const $p=id=>document.getElementById(id)
 const shuffle=a=>{const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[x[i],x[j]]=[x[j],x[i]]}return x}
 // Numbers read in order; everything else is mixed.
 const mix=a=>a.every(t=>/^[\d.]+( to [\d.]+)?( ?(g|%|kg|hours?|days?|months?|years?))?( [a-z ]+)?$/.test(t)&&t.length<20)?[...a].sort((x,y)=>parseFloat(x)-parseFloat(y)):shuffle(a)
 const pdf=p=>typeof p==='string'?18+['xiv','xv','xvi','xvii'].indexOf(p)+1:p+22
 const cite=p=>'<a class="cite" target="_blank" rel="noopener" href="./cpg-2026.pdf#page='+pdf(p)+'">CPG p. '+p+' ↗</a>'
 const btn=(js,label,cls='')=>'<button type="button"'+(cls?' class="'+cls+'"':'')+' onclick="'+js+'">'+label+'</button>'
 const grim=/\bdeath|\bdied|mortem|mortality|fatal|\bshock|bleed|haemorrh|liver failure|refractory|tamponade/i
 const plain=['dss','ble','sev','aci','icu','org','prg'] // she stays away from these sections
 const quiet=x=>x.grave||(x.c||[]).some?.(id=>plain.includes(sec(id)))||grim.test([x.q,x.t,x.right].join(' '))
 const lines={right:['Who told you?!','Lucky guess.','Stop studying.','I felt that.','Fine. Next one.'],wrong:['One point to me.','Delicious.','I’ll see you tomorrow.','Read it again. I’ll wait.','Thank you for your donation.']}
 let turn=0
 const she=(ok,x)=>quiet(x)?'':'<div class="she '+(ok?'cross':'smug')+'">'+cik.bug(ok?'furious':'smug')+'<p>'+lines[ok?'right':'wrong'][turn++%5]+'</p></div>'

 // One question at a time, whatever its kind. ask holds how far this one has got.
 let ask=null,run=null,part=null,sure=false,pocket=null
 const kind=b=>b.pick?'pick':b.order?'order':b.sort?'sort':'one'
 function set(b){
  const k=kind(b);ask={b,k,over:false,miss:0,at:0,got:[],said:'',marks:new Set()}
  const no=whyNot[run.p?run.p.id+'#'+run.i:b.id]||[];ask.no=new Map((k==='pick'?b.x:k==='one'?b.o.slice(1):[]).map((t,i)=>[t,no[i]]))
  ask.list=k==='pick'?shuffle([...b.pick,...b.x]):k==='order'?shuffle(b.order):k==='sort'?b.items:mix(b.o)
 }
 const gap=(q,a)=>q.includes('____')?q.replace('____',a?'<b class="gap in">'+a+'</b>':'<b class="gap"><span class="vh">blank</span></b>'):q
 const row=(js,t,cls,tag,off,pressed,why)=>'<button type="button" class="learnAnswer '+cls+'" onclick="'+js+'"'+(off?' disabled':'')+(pressed===undefined?'':' aria-pressed="'+pressed+'"')+'><span>'+t+(why?'<small>'+why+'</small>':'')+'</span>'+(tag?'<b>'+tag+'</b>':'')+'</button>'
 function choices(){
  const {b,k,over,list}=ask
  if(k==='one')return list.map((t,i)=>row('play.tap('+i+')',t,over?t===b.o[0]?'right':i===ask.chosen?'wrong':'rest':'',over?t===b.o[0]?'Correct':i===ask.chosen?'Your answer':'':'',over,undefined,over&&ask.no.get(t))).join('')
  if(k==='pick')return list.map((t,i)=>{const on=ask.marks.has(i),yes=b.pick.includes(t);return row('play.tap('+i+')',t,over?yes?on?'right':'missed':on?'wrong':'rest':on?'on':'',over?yes?on?'Yes':'You missed this':on?'Not this one':'':on?'✓':'',over,over?undefined:on,over&&ask.no.get(t))}).join('')+
   (over?'':btn('play.check()','Check','primary checkBtn'))
  if(k==='order')return list.map((t,i)=>{const n=ask.got.indexOf(t);return row('play.tap('+i+')',t,n>=0?'placed':ask.slip===i?'wrong':'',n>=0?String(n+1):ask.slip===i?'Not yet':'',n>=0||over)}).join('')
  const done=list.slice(0,ask.at).map(([t,side,why],i)=>'<li class="'+(ask.got[i]?'ok':'no')+'"><p>'+t+'</p><p><b>'+(ask.got[i]?'Correct: ':'No: ')+b.sort[side].toLowerCase()+'.</b> '+why+'</p></li>').reverse().join('')
  return (ask.at<list.length?'<div class="sortCard"><small>'+(ask.at+1)+' of '+list.length+'</small><p>'+list[ask.at][0]+'</p></div><div class="sides">'+b.sort.map((s,i)=>btn('play.tap('+i+')',s,'learnAnswer')).join('')+'</div>':'')+(done?'<ul class="sorted">'+done+'</ul>':'')
 }
 function verdict(){
  const {b,over,miss,k}=ask;if(!over)return ''
  const right=!miss,head=right?'Correct.':k==='one'?'Not quite.':k==='pick'?'Not all of them.':k==='sort'?(b.items.length-miss)+' of '+b.items.length+' right.':'Right order now.'
  return '<div class="learnFeedback'+(right?'':' off')+'"><strong>'+head+'</strong><p>'+b.w+'</p>'+cite(b.p)+(b.after?figure(b.after):'')+she(right,b)+'</div>'+
   btn('play.next()',run.i+1<run.n?'Continue':'Finish','primary goOn')
 }
 function paint(){
  $p('qHead').innerHTML=gap(ask.b.q,ask.over&&ask.k==='one'?ask.b.o[0]:'')
  $p('qBox').innerHTML=choices();$p('qSay').innerHTML=verdict()
  if(ask.over){$p('bed')?.classList.add('told');$p('qBox').classList.add('over')}
 }
 function settle(){
  ask.over=true;const ok=!ask.miss
  run.marks.push(ok);for(const id of ask.b.c)grade(id,ok)
  if(!ok)run.missed.push(...ask.b.c)
  paint();const bar=$p('pips');if(bar)bar.outerHTML=pips()
  const go=document.querySelector('.goOn');go?.focus({preventScroll:true});$p('qSay').scrollIntoView({block:$p('qSay').offsetHeight>innerHeight*.7?'start':'end',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})
 }
 function tap(i){
  if(!ask||ask.over)return
  const {b,k,list}=ask
  if(k==='one'){ask.chosen=i;if(list[i]!==b.o[0])ask.miss++;return settle()}
  if(k==='pick'){ask.marks.has(i)?ask.marks.delete(i):ask.marks.add(i);paint();$p('qBox').children[i].focus({preventScroll:true});return}
  if(k==='order'){
   if(list[i]===b.order[ask.got.length]){ask.got.push(list[i]);ask.slip=undefined}else{ask.miss++;ask.slip=i}
   if(ask.got.length===list.length)return settle()
   paint();const free=[...$p('qBox').children].filter(x=>!x.disabled);(ask.slip===i?$p('qBox').children[i]:free[0]).focus({preventScroll:true});return
  }
  const ok=list[ask.at][1]===i;ask.got[ask.at]=ok;if(!ok)ask.miss++;ask.at++
  if(ask.at===list.length)return settle()
  paint();$p('qBox').querySelector('.sides button').focus({preventScroll:true})
 }
 function check(){
  if(ask?.k!=='pick'||ask.over||!ask.marks.size)return
  ask.miss=ask.list.filter((t,i)=>ask.b.pick.includes(t)!==ask.marks.has(i)).length;settle()
 }

 // The gap between the two pressures, drawn to scale. It is named only after the answer.
 function band(bp,was){
  const x=n=>((n-40)/140*100).toFixed(1),[s,d]=bp.split('/').map(Number),pp=s-d,bar=(v,c)=>{const [a,b]=v.split('/').map(Number);return '<i class="'+c+'" style="left:'+x(b)+'%;width:'+(x(a)-x(b)).toFixed(1)+'%"></i>'}
  return '<div class="band"><div class="bandHead"><span>BP</span><b>'+bp+'</b>'+(was?'<s><span class="vh">was </span>'+was+'</s>':'')+'<em>Pulse pressure '+pp+'</em></div><div class="track'+(pp<=30?' tight':'')+'" aria-hidden="true">'+(was?bar(was,'was'):'')+bar(bp,'now')+'</div></div>'
 }
 function monitor(v){
  const was=v.prev||{},cell=(k,t,u='')=>v[k]===undefined?'':'<div><span>'+t+'</span><b>'+v[k]+u+'</b>'+(was[k]?'<s><span class="vh">was </span>'+was[k]+u+'</s>':'')+'</div>'
  return '<div class="monitor">'+band(v.bp,was.bp)+'<div class="tiles">'+cell('hr','Pulse')+cell('temp','Temp')+cell('hct','HCT','%')+cell('plt','Platelets')+'</div></div>'
 }
 const pips=()=>'<div id="pips" role="img" aria-label="Step '+Math.min(run.i+1,run.n)+' of '+run.n+'">'+Array.from({length:run.n},(_,i)=>'<i class="'+(run.marks[i]===true?'ok':run.marks[i]===false?'no':i===run.i?'now':'')+'"></i>').join('')+'</div>'
 const asked='<h4 id="qHead" tabindex="-1"></h4><div id="qBox"></div><div id="qSay" aria-live="polite"></div>'
 const cardBeat=id=>{const x=cards[id];return {id,q:x.q,right:x.right,o:[x.right,...x.wrong],w:x.why,p:x.p,c:[id],pic:x.pic,after:x.after}}
 function beat(){
  if(run.p){const p=run.p,b=p.beats[run.i];return {...b,c:[].concat(b.c),grave:p.grave}}
  if(run.shock)return null
  return cardBeat(run.deck[run.i])
 }
 function bedside(){
  const p=run.p,b=ask.b
  return '<div class="learnPage playing"><header id="bed" class="t'+p.g+(b.v?'':' small')+'">'+pips()+(run.i?'<p class="who">'+p.name+'</p>':'<p>'+p.name+'</p><h3>'+p.title+'</h3><p>'+p.line+'</p>')+(b.v&&(run.i||!/Day \d/.test(p.line))?'<p class="dayTag">Day '+b.v.day+' of illness</p>':'')+(b.v?monitor(b.v):'')+'</header>'+
   '<div class="ask1">'+(b.t?'<p class="scene">'+b.t+'</p>':'')+asked+'</div></div>'
 }
 function quickOne(){
  const id=run.deck[run.i],s=sections.find(x=>x[0]===sec(id)),b=ask.b,n=theSeventeen.indexOf(id)
  return '<div class="learnPage playing cardRun"><header id="bed" class="small t0">'+pips()+'<p class="who">'+(run.seventeen?'Recommendation '+(n+1)+' of 17':s[1])+'</p></header><div class="ask1">'+(b.pic?figure(b.pic):'')+asked+'</div></div>'
 }
 const figure=g=>'<img class="kinPic" src="cpg-'+g+'.webp" alt="From the CPG: '+learnV3.figure(g)+'">'
 const vial=(s,big='')=>{const l=level(s[0]);return '<svg class="vial'+big+'" viewBox="0 0 44 70" aria-hidden="true"><path d="M9 14h26v42a13 13 0 0 1-26 0z" class="glass"/><g clip-path="url(#vialClip)"><rect class="'+(l.name==='Fading'?'pale':'full')+'" x="9" width="26" height="55" y="'+(69-l.fill*53).toFixed(1)+'"/></g><rect x="6" y="6" width="32" height="8" rx="3" class="cap"/></svg>'}
 const clip='<svg class="defs" aria-hidden="true"><clipPath id="vialClip"><path d="M9 14h26v42a13 13 0 0 1-26 0z"/></clipPath></svg>'
 // quiet: say nothing when progress is being kept, which the end of every case file already says.
 // The warning when it cannot be kept is always shown, because the learner would otherwise lose work.
 const saved=quiet=>canSave?(quiet?'':'<p class="learnNote">Your learning progress is saved on this device only. No patient information is kept.</p>')
  :'<p class="learnNote">This browser cannot save progress, so it will be lost when you close the page.</p>'
 function finish(){
  const ok=run.marks.filter(Boolean).length,n=run.n,missed=[...new Set(run.missed)],hers=missed.length&&!run.p?.grave&&!missed.some(id=>quiet(cardBeat(id)))
  const met=[...new Set((run.p?run.p.beats.flatMap(b=>[].concat(b.c)):run.deck)  .map(sec))].map(k=>sections.find(s=>s[0]===k))
  const after=run.p&&nextPatient(),lesson=run.p&&dengueLessons[run.p.read]
  return '<div class="learnPage result"><h3 tabindex="-1" id="qHead">'+ok+' of '+n+'</h3><p class="big">right first time</p>'+
   (run.p?.grave?'':'<div class="she">'+cik.bug(ok===n?'furious':'smug')+'<p>'+(ok===n?'I want a rematch.':hers?'I’ll bring those back tomorrow.':'Not bad. I hate it.')+'</p></div>')+
   (missed.length?'<h4>Coming back tomorrow</h4><ul class="again">'+missed.map(id=>'<li>'+gap(cards[id].q,cards[id].right)+(cards[id].q.includes('____')?'':' <b class="gap in">'+cards[id].right+'</b>')+' '+cite(cards[id].p)+'</li>').join('')+'</ul>':'')+
   clip+'<h4>On your map</h4><div class="vials">'+met.map(s=>'<div>'+vial(s)+'<span>'+s[1]+'</span></div>').join('')+'</div>'+
   '<div class="learnNext">'+(run.p?after?btn("play.start('"+after.id+"')",'<small>Next patient</small>'+after.title,'primary'):btn("learnV3.show('map')",'See your map','primary'):btn('play.quick()','Another round','primary'))+btn('play.leave()',run.p?'All patients':'Done')+'</div>'+
   (lesson?'<button type="button" class="guideLink" onclick="play.leave(true);learnV3.topic('+run.p.read+')">Read the lesson: '+lesson.title+'</button>':'')+saved()+'</div>'
 }
 function shockPage(){
  const s=run.shock,last=s.last
  return '<div class="learnPage playing cardRun"><header id="bed" class="small t1"><p class="who">Streak '+s.streak+'. Best '+state.streak+'.</p></header><div class="ask1"><h4 id="qHead" tabindex="-1">'+s.list[s.at][0]+'</h4><div class="sides">'+btn('play.shock(1)','Shock','learnAnswer')+btn('play.shock(0)','Not shock','learnAnswer')+'</div>'+
   '<div id="qSay" aria-live="polite">'+(last?'<div class="learnFeedback'+(last.ok?'':' off')+'"><p class="lastCase">'+last.x[0]+'</p><strong>'+(last.ok?'Correct: ':'No: ')+(last.x[1]?'shock.':'not shock.')+'</strong><p>'+last.x[2]+'</p>'+cite(12)+'</div>':'')+'</div></div></div>'
 }
 function shock(said){
  const s=run.shock,x=s.list[s.at],ok=!!x[1]===!!said
  s.streak=ok?s.streak+1:0;if(s.streak>state.streak){state.streak=s.streak;save()}
  s.last={ok,x};s.at++;if(s.at===s.list.length){s.at=0;do s.list=shuffle(shockOrNot);while(s.list[0]===x)}
  learnV3.redraw(true);document.querySelector('#learnV3 .sides button').focus({preventScroll:true})
 }

 // Lists
 const nextPatient=()=>patients.find(p=>state.done[p.id]===undefined)
 function patientsPage(){
  const n=nextPatient(),seen=Object.keys(state.done).length,carry=run?.p&&!run.over?run.p:null,hero=carry||n
  if(pocket===null)pocket=hero?hero.g:0
  return '<div class="learnPage patients"><div class="heroCol">'+(hero?'<button type="button" class="hero t'+hero.g+'" onclick="'+(carry?'play.resume()':"play.start('"+hero.id+"')")+'"><small>'+(carry?'Carry on':seen?'Next patient':'Your first patient')+'</small><b>'+hero.title+'</b><span>'+hero.name+'. '+hero.line+'</span><i>About '+(hero.beats.length>4?3:2)+' minutes</i></button>':
   '<section class="groupDone">'+cik.bug('furious')+'<h4>All '+patients.length+' patients seen. Rude.</h4><p>Quick rounds keep them fresh.</p></section>')+
   dueRow()+saved()+'</div>'+
   '<div class="wallet" aria-label="All patients">'+patientGroups.map((g,i)=>{const list=patients.filter(p=>p.g===i),done=list.filter(p=>state.done[p.id]!==undefined).length,open=pocket===i
    return '<section class="t'+i+(open?' open':'')+'"><h3><button type="button" class="pocket" aria-expanded="'+open+'" onclick="play.pocket('+i+')"><span>'+g+'</span><small>'+(done?done+' of '+list.length+' seen':list.length+' patients')+'</small></button></h3>'+(open?list.map(p=>'<button type="button" class="lessonRow" onclick="play.start(\''+p.id+'\')"><span>'+p.title+'<small>'+p.name+'</small></span>'+(state.done[p.id]!==undefined?'<b>'+state.done[p.id]+'/'+p.beats.length+'</b>':'')+'</button>').join(''):'')+'</section>'}).join('')+'</div></div>'
 }
 const dueRow=()=>{const d=due().length;return d?'<button type="button" class="dueRow" onclick="play.quick()"><b>'+d+(d===1?' card is':' cards are')+' ready to review</b><small>Answer before you forget</small></button>':''}
 const part17=[[0,6],[6,12],[12,17]]
 function quickPage(){
  return '<div class="learnPage quickPage"><p>What the CPG most wants you to remember.</p><div class="sevens">'+part17.map(([a,z])=>{const k=theSeventeen.slice(a,z).filter(id=>state.cards[id]?.[0]>0).length;return btn('play.seven('+a+')','<b>'+(a+1)+' to '+z+'</b><small>'+k+' of '+(z-a)+' known</small>')}).join('')+'</div>'+saved()+'</div>'
 }
 function mapPage(){
  if(part)return partPage()
  const known=sections.filter(s=>level(s[0]).name==='Known').length
  return '<div class="learnPage mapPage">'+clip+'<h3 class="big">'+known+' of '+sections.length+'</h3><p>CPG sections known. Answer cards to fill the vials. They fade if you stay away.</p>'+
   cpgMap.map(([t,list])=>'<section><h4>'+t+'</h4><div class="vials">'+list.map(s=>{const l=level(s[0]);return '<button type="button" onclick="play.part(\''+s[0]+'\')">'+vial(s)+'<span>'+s[1]+'</span><small>'+l.name+'</small></button>'}).join('')+'</div></section>').join('')+
   saved()+'<p>'+btn('play.wipe()',sure?'Tap again to clear all progress':'Clear my progress','wipe')+'</p></div>'
 }
 function partPage(){
  const s=sections.find(x=>x[0]===part),l=level(part),who=patients.filter(p=>p.beats.some(b=>[].concat(b.c).some(id=>id.slice(0,3)===part)))
  return '<div class="learnPage partPage">'+clip+'<div class="partHead">'+vial(s,' tall')+'<div><h3 tabindex="-1" id="qHead">'+s[1]+'</h3><p>'+l.name+'. '+l.list.filter(id=>state.cards[id]?.[0]>0).length+' of '+l.list.length+' cards known.</p></div></div>'+
   btn("play.practise('"+part+"')",'Practise '+l.list.length+' cards','primary')+(who.length?'<h4>Patients who teach this</h4>'+who.map(p=>'<button type="button" class="guideLink" onclick="play.start(\''+p.id+'\')">'+p.title+'</button>').join(''):'')+
   '<a class="readCpg" target="_blank" rel="noopener" href="./cpg-2026.pdf#page='+pdf(s[2])+'">Read it in the CPG, p. '+s[2]+' ↗</a></div>'
 }

 // Moving about
 const fresh=o=>({i:0,marks:[],missed:[],over:false,from:'patients',...o})
 function begin(o){run=fresh(o);const b=beat();if(b)set(b);on=true;learnV3.redraw();focus()}
 let on=false
 const focus=()=>$p('qHead')?.focus({preventScroll:true})
 const start=id=>{const p=patients.find(x=>x.id===id);if(p){pocket=p.g;part=null;learnV3.at('patients');begin({p,n:p.beats.length})}}
 const deal=(deck,o)=>begin({deck,n:deck.length,from:'quick',...o})
 function quick(){
  const d=due().slice(0,SIZE),unseen=shuffle(every.filter(id=>!state.cards[id]))
  const rest=shuffle(every.filter(id=>state.cards[id]&&!d.includes(id)));learnV3.at('practise');deal([...d,...unseen,...rest].slice(0,SIZE))
 }
 const seven=(a,from='quick')=>{const [x,z]=part17.find(r=>r[0]===a);learnV3.at(from);deal(theSeventeen.slice(x,z),{seventeen:true})}
 const practise=k=>{learnV3.at('map');deal(shuffle(of(k)),{from:'map'})}
 const shockRun=()=>{learnV3.at('practise');begin({n:0,from:'quick',shock:{list:shuffle(shockOrNot),at:0,streak:0,last:null}})}
 function next(){
  if(!run||!ask?.over)return
  run.i++
  if(run.i>=run.n){run.over=true;if(run.p){const ok=run.marks.filter(Boolean).length;state.done[run.p.id]=Math.max(ok,state.done[run.p.id]??0);save()}}
  else set(beat())
  learnV3.redraw();focus()
 }
 const resume=()=>{on=true;learnV3.redraw();focus()}
 // Leaving a patient half way keeps the place until the page closes. Everything else ends.
 function leave(silent){on=false;if(run&&(run.over||!run.p))run=null;if(!silent){learnV3.redraw();document.querySelector('#learnV3 h2').focus({preventScroll:true})}}
 const back=()=>{if(nightWard.on())nightWard.leave();else if(on)leave();else if(part){part=null;learnV3.redraw();document.querySelector('#learnV3 h2').focus({preventScroll:true})}}
 function page(view){
  if(view==='night')return nightWard.page()
  if(on&&run)return run.shock?shockPage():run.over?finish():run.p?bedside():quickOne()
  return view==='practise'?nightWard.path():view==='patients'?patientsPage():view==='quick'?quickPage():mapPage()
 }
 const after=()=>{if(on&&run&&!run.over&&!run.shock)paint()}
 let timer=0
 function wipe(){
  clearTimeout(timer)
  if(!sure){sure=true;learnV3.redraw(true);document.querySelector('.wipe').focus({preventScroll:true});timer=setTimeout(()=>{sure=false;const b=document.querySelector('.wipe');if(b)b.textContent='Clear my progress'},5000);return}
  sure=false;state=empty();run=null;pocket=null;try{localStorage.removeItem(KEY)}catch{}
  learnV3.wiped();learnV3.redraw(true);document.querySelector('.wipe').focus({preventScroll:true})
 }
 return {nights:()=>state.nights||[],files:()=>state.files||[],file(id){if(!(state.files||[]).includes(id)){state.files=[...state.files||[],id];save()}},kin:id=>state.kin?.[id]?.[0]||0,since:id=>state.kin?.[id]?day()-state.kin[id][1]:0,hold(id,stage){if((state.kin?.[id]?.[0]||0)<stage){state.kin={...state.kin,[id]:[stage,day()]};save()}},told:id=>state.done[id]!==undefined,night(id){if(!(state.nights||[]).includes(id)){state.nights=[...state.nights||[],id];state.kb=BATCH;save()}},dueRow,dues:()=>due().length,saved,streak:()=>state.streak,known17:a=>theSeventeen.slice(...part17.find(r=>r[0]===a)).filter(id=>state.cards[id]?.[0]>0).length,half:()=>run?.p&&!run.over?run.p:null,first:()=>Object.keys(state.done).length||run?.p?null:nextPatient(),page,after,back,leave,start,resume,quick,seven,practise,shockRun,shock,tap,check,next,wipe,busy:()=>on||!!part||nightWard.on(),
  at:()=>nightWard.on()?'night':on?'run':part?'part'+part:'',place(){const a=on,p=part,n=nightWard.on();return ()=>{nightWard.back(n);if(a&&run)on=true;else if(on)leave(true);part=p}},
  reset:()=>{nightWard.leave(true);on=false;part=null;sure=false},pocket:i=>{pocket=pocket===i?-1:i;learnV3.redraw(true);document.querySelector('#learnV3 .t'+i+' .pocket').focus({preventScroll:true})},
  part:k=>{part=k;learnV3.redraw();focus()},read:()=>state.read,markRead:i=>{state.look=state.look.filter(x=>x!==i);if(!state.read.includes(i))state.read.push(i);save()},look:()=>state.look,markLook:i=>{if(!state.look.includes(i)){state.look.push(i);save()}},
  test:{get ask(){return ask},get run(){return run},get state(){return state},level,due,day,grade,load:()=>{state=load()}}}
})()
