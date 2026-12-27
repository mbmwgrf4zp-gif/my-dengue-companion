// Colour and pictures for Tools and Meds, and Cik Aedes at every calculator (owner's decision, 25 Dec 2026).
// She repeats a result the app has already shown. She never calculates. Her tone turns serious on the app's own warning words and flags, a falling HCT, an HCT rise shown as 20% or more, or a pulse pressure of 30 or less. She always lands in her own space.
const mate=(()=>{
 // 24 px line drawings. One stroke, no fill.
 const art={
  drop:'<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/>',tube:'<path d="M8 3h8M9 3v14a3 3 0 0 0 6 0V3M9 12h6"/>',jug:'<path d="M6 4h12l-1.5 16h-9zM7 10h4M7.4 14h4"/>',bag:'<path d="M7 5h10v11a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3zM12 2v3M12 19v3M7 11h10"/>',
  lungs:'<path d="M12 4v8M12 12l-3 2M12 12l3 2M9 7c-4 1-6 6-6 11 0 2 5 2 6-1zM15 7c4 1 6 6 6 11 0 2-5 2-6-1z"/>',mask:'<path d="M5 8c4-3 10-3 14 0v5c0 4-4 6-7 6s-7-2-7-6zM9 13h6M5 9L2 8M19 9l3-1"/>',kidney:'<path d="M9 4c-4 0-6 4-6 8s2 8 5 8 2-3 2-5 3-2 3-6-1-5-4-5zM13 9c3 0 5 1 5 4v7"/>',belly:'<path d="M7 3c0 5-2 6-2 10s3 8 7 8 7-4 7-8-2-5-2-10M12 12v3"/><path d="M9 9l3 3 3-3"/>',
  clot:'<path d="M4 12h3l2-5 3 10 3-8 2 3h3"/><circle cx="12" cy="12" r="10"/>',cell:'<circle cx="12" cy="12" r="8"/><circle cx="10" cy="11" r="3"/><path d="M15 15h.01M16 10h.01"/>',gauge:'<path d="M4 17a9 9 0 1 1 16 0M12 14l4-5"/><circle cx="12" cy="15" r="1.5"/>',tap:'<path d="M4 8h9a4 4 0 0 1 4 4v2M8 8V4M5 4h6M14 14h6M17 18v3"/>',scale:'<path d="M12 4v16M7 20h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z"/>',screen:'<path d="M3 5h18v11H3zM9 20h6M6 11h3l2-3 2 5 2-2h3"/>',person:'<circle cx="10" cy="7" r="4"/><path d="M3 20c0-5 3-7 7-7 1.500 0 2.800.3 3.900.9M18 13v4M18 20.500v.01"/>',home:'<path d="M4 11l8-7 8 7M6 10v10h12V10M10 20v-6h4v6"/>',
  scan:'<path d="M9 3h6l1 5H8zM5 21a9 9 0 0 1 14 0M8 17a6 6 0 0 1 8 0M11 13h2"/>',heart:'<path d="M12 20C5 15 3 12 3 8.500a4.500 4.500 0 0 1 9-1 4.500 4.500 0 0 1 9 1c0 3.500-2 6.500-9 11.500z"/>',temp:'<path d="M10 4a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0zM12 9v7"/>',liver:'<path d="M3 9c5-4 13-4 18-1 0 5-5 6-8 7s-3 4-6 4-4-5-4-10zM12 7v5"/>',bug:'<circle cx="12" cy="12" r="5"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.500 2.500M15.500 15.500L18 18M18 6l-2.500 2.500M8.500 15.500L6 18"/>',salt:'<path d="M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4M12 11v10"/>',brain:'<path d="M12 5a3 3 0 0 0-6 1 3 3 0 0 0-1 6 3 3 0 0 0 3 5 3 3 0 0 0 4 2zM12 5a3 3 0 0 1 6 1 3 3 0 0 1 1 6 3 3 0 0 1-3 5 3 3 0 0 1-4 2"/>',sugar:'<path d="M12 3l7 4v8l-7 4-7-4V7zM9 11h6"/>',pill:'<path d="M5 13l8-8a4.200 4.200 0 0 1 6 6l-8 8a4.200 4.200 0 0 1-6-6zM9 9l6 6"/>',stop:'<circle cx="12" cy="12" r="9"/><path d="M6 6l12 12"/>',film:'<path d="M4 3h16v18H4zM12 6v12M12 9H8M12 9h4M12 12.500H7.500M12 12.500h4.500M12 16H8.500M12 16h3.500"/>',needle:'<path d="M4 20l4-4M7 13l4 4 8-8-4-4zM14 4l6 6M12 10l2 2"/>'}
 const pic=k=>'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">'+art[k]+'</svg>'
 // Tools: picture and group colour. Red and yellow stay free for danger.
 const look={'Fluid volume':['drop',1],'HCT change':['tube',1],'Urine output':['jug',1],'Blood products':['bag',1],ROX:['lungs',2],HACOR:['mask',2],'AKI stage':['kidney',2],'Abdominal pressure':['belly',2],'DIC score':['clot',2],'HLH screen':['cell',2],'Pulse pressure':['gauge',3],'Reduce or stop IV?':['tap',3],'Fluid accumulation':['scale',3],'ICU measures':['screen',3],Ultrasound:['scan',3],'Chest X-ray':['film',3],Discharge:['home',3],'High-risk patients':['person',3]}
 // Meds: the same lists, gathered under four headings. [heading, colour, [[place in the app's list, picture]…]]
 const shelves=[
  [['Circulation',1,[[1,'gauge'],[2,'heart'],[5,'drop']]],['Blood, salts, sugar',2,[[7,'bag'],[8,'salt'],[11,'sugar']]],['Organs and infection',3,[[4,'liver'],[3,'cell'],[9,'brain'],[6,'bug']]],['Comfort, airway, own medicines',4,[[0,'temp'],[10,'needle'],[12,'pill'],[13,'stop']]]],
  [['Circulation',1,[[2,'gauge'],[3,'heart'],[7,'drop'],[15,'heart']]],['Blood, salts, sugar',2,[[9,'bag'],[16,'clot'],[10,'salt'],[14,'sugar'],[17,'sugar']]],['Organs and infection',3,[[6,'liver'],[4,'cell'],[5,'cell'],[11,'brain'],[8,'bug']]],['Comfort and airway',4,[[0,'temp'],[1,'pill'],[12,'needle'],[13,'needle']]]]]
 const strip=(text,hint)=>'<button type="button" class="askStrip" onclick="cik.open()">'+cik.bug('smug')+'<span><b>'+text+'</b><small>'+hint+'</small></span></button>'
 function dressTools(){
  const box=$('matches');if(!box?.dataset.tools||box.dataset.dressed)return
  box.dataset.dressed='1'
  for(const b of box.querySelectorAll('.choice')){const [k,t]=look[b.firstChild.textContent]||['drop',3],hint=b.querySelector('small');b.classList.add('tint'+t);const w=document.createElement('span');w.append(b.firstChild,hint);b.innerHTML=pic(k);b.append(w)}
  box.insertAdjacentHTML('beforeend',strip('Can’t choose?','Ask me.'))
 }
 function dressMeds(){
  const list=$('mdList'),grid=list?.querySelector(':scope>.medPair');if(!grid||grid.dataset.dressed||!/browse\(/.test(grid.innerHTML))return
  grid.dataset.dressed='1'
  const all=[...grid.children],plan=shelves[all.length>14?1:0]
  if(plan.reduce((n,s)=>n+s[2].length,0)!==all.length)return // the list has changed: leave it as the app drew it
  for(const [name,t,rows] of plan){const h=document.createElement('h3');h.textContent=name;grid.append(h);for(const [i,k] of rows){const b=all[i];b.classList.add('tint'+t);b.innerHTML=pic(k)+'<span>'+b.innerHTML.replace('hyperinfl','hyper&shy;infl').replace('Immunomod','Immuno&shy;mod')+'</span>';grid.append(b)}}
  list.insertAdjacentHTML('beforeend',strip('Not sure which drug? Ask me.','Say it the way you’d say it on the ward.'))
 }

 // ---- at the calculators ----
 const idle={fluid:'Go on. Feed me numbers.',hct:'Baseline first. I love it when you forget.',urine:'Measure it. Don’t guess.',blood:'Right patient, right bag. Check both.',ROX:'High-flow, is it? Show me.',HACOR:'One hour in. How’s that mask?',KDIGO:'Kidneys next. I’m listening.',Abdominal:'Tight belly? Measure it properly.',Overt:'My favourite topic. Yours, less so.',hlh:'Nine questions. I’ll wait.',pp:'Two numbers. Mind the gap.',stop:'Seven answers. Then we talk.',accum:'In, out, weight. Simple.',icu:'Pick one. I’ll stay out of the way.',home:'Leaving me already?',drug:'I’ll read it back. You check it.'}
 const quips=['You typed it. I just carried it.','Now go and look at the patient.','Write it down before you forget.','Check the units. I would.','I could have told you that.','I read it. You decide.']
 const grave=['No jokes. Check the patient now.','This one matters. Look at the patient.','I’m serious for once. Go and check.']
 let turn=0,last='',side=0,timer=0
 const shown=e=>!!e&&!!e.offsetParent,text=e=>e?.innerText.trim().replace(/\s+/g,' ')||''
 // Where the result is, and what it says in the app's own words.
 function where(){
  const med=$('medPanel').open&&$('mdOutput')
  if(med)return {key:'drug',at:med.closest('.medCalc')||med,say:/\d/.test(text(med))?text(med).split(/(?<=\d [^.]{1,24})\. /)[0].slice(0,90):'',tint:0,plain:true}
  if($('medPanel').open)return null
  if($('library').open){
   const r=$('rgResult');if(!shown(r))return null
   const t=text(r),name=text($('library').querySelector('.rg h2')),key=/ROX/.test(name)?'ROX':/HACOR/.test(name)?'HACOR':/AKI/.test(name)?'KDIGO':/Abdominal/.test(name)?'Abdominal':/DIC/.test(name)?'Overt':/accumulation/.test(name)?'accum':'stop'
   const waiting=/^(Complete the remaining|Check values)/.test(t)
   return {key,at:r,say:waiting?'':key==='stop'?t.split('. ')[0]:t.split(' · ')[0].replace(/ \([\d +]+\)/,''),tint:/stop|accum/.test(key)?3:2,plain:!/^(ROX.*no listed|HACOR.*at or below|No selected|APP.*IAP below 12|ISTH.*below overt|Pattern supports|Review step-down|-?[\d.]+ L net)/.test(t)}
  }
  if(shell33.view()!=='tool'||document.querySelector('dialog[open]'))return null
  if(tab===7){const out=$('btBody')?.querySelector('.btNote strong,output,#btDelta');return $('btBody')?{key:'blood',at:$('btBody'),say:/\d/.test(text(out))?text(out).slice(0,70):'',tint:1,plain:true}:null}
  const box=shortMode?$('shortResult'):$('result');if(!shown(box))return null
  const ms=[...box.querySelectorAll('.metric')].slice(0,2).map(m=>[text(m.querySelector('b')),text(m.querySelector('span'))]).filter(([x])=>/\d/.test(x)&&!/unknown/.test(x))
  const key=tab===1?'fluid':tab===2?'hct':tab===3?'urine':tab===4?'hlh':tab===5?'home':tab===6?'icu':'pp',scored=tab!==4||!/^0\//.test((text(box).match(/\d+\/9/)||['0/9'])[0])
  const say=tab===4?(scored&&ms[0]?ms[0].join(' '):''):ms.map(([a,b])=>a+(b?(b==='%'?'':' ')+b:'')).join(', ')
  const f=facts(),pct=tab===2&&ms[1]?parseFloat(ms[1][0].replace('−','-')):0,moved=pct<0||pct>=20||f.d<0 // the percentage on the screen
  // What the page itself says about the result comes first, so she never contradicts it.
  const vd=tab===4?box.querySelector('.vdHl')?.dataset.vd:$('shortCard')?.dataset.vd,line=text(box.querySelector('.vdSay'))
  return {key,vd,top:box,at:$('vdNext')||box,say:say||line,tint:tab===4||tab===6?tab===4?2:3:tab===0||tab===5?3:1,plain:vd?/bad|watch/.test(vd):tab===6||moved||tab===0&&f.pp<=30||shown(document.querySelector('#flags .note'))}
 }
 const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('stillAir')
 // Out of the glass: only here is she loose.
 const free=svg=>{for(const e of [...svg.children])if(e.matches('ellipse[fill="#cbd4e0"],path[fill-opacity=".55"],path[stroke="#8d9db5"],path[stroke="#fff"]'))e.remove();svg.setAttribute('viewBox','20 22 200 200')}
 function sync(){
  dressTools();dressMeds()
  const s=where(),page=s?.key||'';if(page!==placed){placed=page;redraw()};panel.picture(s?.top?{...s,at:s.top}:s,art);knock()
  const old=document.querySelector('.perch')
  document.body.style.setProperty('--tool',s?.tint?'var(--tint'+s.tint+')':'transparent');document.body.classList.toggle('tooled',!!s?.tint)
  if(!s){if(old){old.remove()}last='';return}
  const say=s.say,flagged=shown(document.querySelector('#flags .note,#shortInfo.held')),mood=say?s.plain?'caught':'furious':flagged?'caught':'smug',mark=s.key+'|'+say+'|'+mood
  let box=old
  if(!old||old.previousElementSibling!==s.at){old?.remove();box=document.createElement('div');box.className='perch';box.setAttribute('aria-hidden','true');box.innerHTML='<div class="mateBug"></div><p></p>';box.onclick=dodge;s.at.after(box);last=last.split('|')[0]===s.key?last:''}
  if(mark===last&&box.dataset.mark===mark)return
  last=box.dataset.mark=mark
  box.classList.toggle('right',!!side);box.classList.toggle('plain',!!say&&s.plain)
  box.firstChild.innerHTML=cik.bug(mood);free(box.firstChild.firstChild)
  const p=box.lastChild;p.textContent='';if(say){const b=document.createElement('b');b.textContent=say.replace(/\.$/,'')+'.';p.append(b,' ')}
  p.append(say?s.key==='drug'||s.key==='blood'?'Read it back to someone.':s.key==='icu'&&!s.vd&&!flagged?'I read it. You decide.':(s.plain?grave:quips)[turn++%(s.plain?grave:quips).length]:flagged?document.querySelector('#shortInfo.held')?'Stop. Read the warning first.':'Waiting for the numbers. Read the warning on this page.':idle[s.key])
 }
 // Everywhere she is under the glass, she knocks on it from inside. Only the picture moves; buttons and words stay still.
 // The Pause button beside the vessel stops her too, and she is still with reduced motion.
 const NS='http://www.w3.org/2000/svg'
 function knock(){for(const bug of document.querySelectorAll('.bug:not([data-knock])'))if(!bug.closest('.mateBug'))rouse(bug)}
 function rouse(bug){
  const arms=bug.querySelectorAll(':scope>g[fill="none"]')[1],arm=arms?.querySelectorAll('path')
  if(arm?.length!==4)return
  bug.dataset.knock='1'
  const box=c=>{const g=document.createElementNS(NS,'g');g.setAttribute('class',c);return g},she=box('sheIs'),fist=box('fist'),pane=[...bug.children].filter(e=>e.matches('path[fill-opacity=".55"],path[stroke="#8d9db5"],path[stroke="#fff"]'))
  for(const e of [...bug.children])if(!pane.includes(e)&&!e.matches('ellipse[fill="#cbd4e0"]'))she.append(e)
  pane[0].after(she)
  // The shine on the glass lies behind her: in front, it cut off the tip of her antenna.
  for(const e of pane)if(e.matches('path[stroke="#fff"]'))she.before(e)
  // Her right arm: upper part still, forearm swings to the glass.
  arm[2].setAttribute('d','M134 128L164 126');arm[3].setAttribute('d','M134 128L164 126')
  for(const e of [arm[2],arm[3]]){const f=e.cloneNode();f.setAttribute('d','M164 126L182 96');fist.append(f)}
  arms.append(fist)
  const tap=box('tap');tap.innerHTML='<path d="M216 100l14 -7M218 114h15M217 128l13 7" stroke="#a5122b" stroke-width="5" stroke-linecap="round"/>';bug.append(tap)
 }
 // Tap her and she moves to the other side.
 function dodge(e){side^=1;e.currentTarget.classList.toggle('right',!!side)}
 // A new page gets its coloured line and her place before it is first drawn. Adding them a moment later wiped the page on iPhone.
 let placed=''
 const redraw=()=>shell33.animate($('library').open?$('library').querySelector('.rg'):document.querySelector('main'))
 const soon=()=>{if((where()?.key||'')!==placed){clearTimeout(timer);sync();return}clearTimeout(timer);timer=setTimeout(sync,document.querySelector('.perch')?450:60)}
 const ours=n=>n.nodeType===1&&n.closest?.('.perch,.resPic,.bug')||n.parentElement?.closest('.perch,.resPic,.bug')
 new MutationObserver(list=>{dressTools();dressMeds();if(list.some(m=>!ours(m.target)&&![...m.addedNodes,...m.removedNodes].some(x=>/^(perch|resPic)$/.test(x.className))))soon()}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['open','class']})
 sync()
 return {sync,where,look,shelves,art}
})()
