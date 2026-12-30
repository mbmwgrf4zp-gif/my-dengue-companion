// Three bedside pages from the CPG: the rapid test, lines and tubes, heart and brain signs (owner's decision, 27 Dec 2026).
// Nothing is calculated or stored. What the CPG table does not list is said to be not in the table.
const bedPages=(()=>{
 Object.assign(evidence,{
  vRdt:['Table 5, p. 20 · Recommendation 1','The combined NS1, IgM and IgG rapid test is first line in adults. Read it with the day of fever, the story and local dengue. The table has rows for fever under 5 days and over 5 days, not for day 5 itself, and it does not list every combination.'],
  vRdtVac:['§7.3, p. 21 · Recommendation 1','Within 30 days of TAK-003 (Qdenga), PCR on serum taken within 5 days of symptoms is preferred. A positive PCR or NS1 may be the vaccine virus, and a negative NS1 does not fully exclude dengue. IgM and IgG cannot confirm dengue.'],
  vLines:['§9.5.5, pp. 67–68','Indications, access, blood products before a line, and the gastric tube route.'],
  vCbd:['§9.3.2, p. 44','Consider early catheterisation if urine output monitoring is difficult and is essential for high-risk categories. Optimal output 0.5–1 mL/kg/h. The CPG says nothing about platelets or bleeding risk for a urinary catheter.'],
  vHeart:['§9.4.3(b), p. 62','Slow sinus rhythm is the commonest ECG change and is often transient. ECG changes may be the only sign of heart involvement, with normal markers and echo.'],
  vBrain:['§9.4.3(d), pp. 63–64','Encephalopathy may follow prolonged shock, hypoxia, brain swelling, liver or kidney failure, low sodium or brain bleeding. Transverse myelitis can come in the first week or 1–2 weeks later.']})
 const box=()=>$('bpPanel'),pages={rdt:'Rapid test',lines:'Lines and tubes',signs:'Heart and brain signs',tests:'First blood tests',call:'Call the doctor?',isit:'Is it dengue?'}
 let at='rdt',open_=false,t={},sign=''
 const links={warn:['Warning signs','steadyBar.leave();openTab(0,true,3)'],shock:['Treat shock',"steadyBar.leave();journey.open('shock')"],bleed:['Suspected bleeding','steadyBar.leave();shell33.start(4)'],refractory:['Persistent shock','steadyBar.leave();shell33.start(3)'],cardiac:['Heart review',"steadyBar.leave();openReference('@cardiac')"],neuro:['Altered consciousness',"steadyBar.leave();openReference('@neuro')"],muscle:['Muscle injury review',"steadyBar.leave();openReference('@muscle')"],urine:['Urine output','steadyBar.leave();tool(3)'],scan:['Ultrasound','bedPages.scan()'],proc:['Platelets before a procedure','steadyBar.leave();tool(7);bloodPick(\'btPage\',0);bloodPick(\'btReason\',2)']}
 const go=ks=>'<div class="usGo">'+ks.map(k=>'<button type="button" onclick="'+links[k][1].replace(/"/g,'&quot;')+'">'+links[k][0]+'</button>').join('')+'</div>'
 // Table 5: [NS1, IgM, IgG] as 1 or 0. The CPG's printed words, letter for letter (owner's decision, 28 Dec 2026).
 const early={'100':['Acute dengue infection',''],'110':['Acute dengue infection',''],'101':['Acute dengue infection or secondary infection',''],'000':['Not dengue','But if history suggestive of dengue, repeat RDT.']}
 const late={'110':['Acute dengue infection','High risk for severe dengue.'],'010':['Acute or recent dengue infection',''],'011':['Acute, recent or secondary dengue',''],'001':['Unable to rule out secondary dengue','Proceed with dengue IgG high-titre.'],'000':['Not dengue infection','']}
 const differ='Negative test results require differential diagnosis to confirm cause of infection.'
 const none=['Not in the CPG table','Read it with the story and the day of fever. Ask the laboratory.']
 const care='The test does not show how sick the patient is. Decide from warning signs and perfusion.'
 function read(day=t.day,ns=t.ns1,m=t.igm,g=t.igg,vac=t.vac){
  if(!day||[ns,m,g].some(x=>x===undefined))return null
  const k=''+ns+m+g,pos=/1/.test(k),notify=pos&&k!=='001'?['Dengue diagnosed: notify within 24 hours.']:[]
  if(vac)return {c:'watch',t:'Recent vaccine: this test may mislead',line:'IgM and IgG cannot confirm dengue. Send PCR within 5 days of the first symptom.',more:['No PCR: NS1 may be used. A positive may come from the vaccine, and a negative does not fully rule out dengue.','Sick patient: treat on clinical findings. Do not wait for the result.'],src:'vRdtVac'}
  const e=early[k]||none,l=late[k]||none
  const neg=k==='000'?[differ]:[]
  // Table 5 has no row for day 5, so show what its two rows print.
  if(day==='5'){const a=early[k],b=late[k],say=([h,x])=>h+(x?(h==='Not dengue'?', '+x[0].toLowerCase()+x.slice(1):'. '+x):'.');return {c:'info',t:k==='000'?'Table 5 does not cover day 5':(a||b||none)[0],line:(a?'CPG, less than 5 days: '+say(a)+' ':'')+(b?'CPG, more than 5 days: '+say(b):'')||none[1],more:[...(k==='000'?[]:['Table 5 has no row for day 5 itself.']),...neg,care,...notify],src:'vRdt'}}
  const r=day==='early'?e:l
  return {c:day==='late'&&k==='110'?'watch':'info',t:r[0],line:r[1]||care,more:[...neg,...(r[1]?[care]:[]),...(k[0]==='1'&&r===none?['NS1 is highly specific, so a positive points to dengue.']:[]),...notify],src:'vRdt'}
 }
 // [group, tile, colour, title, first line, what to do, links]
 const S={
  slow:['h','Slow pulse','watch','Slow pulse: check perfusion now','The commonest ECG change in dengue, and often brief.',['Poor perfusion or low BP: treat as shock.','Do a 12-lead ECG. Check potassium and magnesium.','Ask about beta-blockers.'],['shock','cardiac']],
  block:['h','Heart block','bad','Heart block: call cardiology','Check perfusion and BP now. Monitor the rhythm.',['Do a 12-lead ECG, troponin and echo.','Check potassium and magnesium.','Unstable: treat now under your local arrhythmia protocol.'],['cardiac','shock']],
  af:['h','Atrial fibrillation','watch','Atrial fibrillation: is the patient stable?','Unstable: treat now under your local arrhythmia protocol.',['Check perfusion, potassium and magnesium.','Do a 12-lead ECG, troponin and echo.','Look for shock and bleeding as well.'],['cardiac','shock']],
  st:['h','ST or T changes','bad','ST or T changes: think of the heart','ST elevation or unstable: call cardiology now.',['This may be the only sign of heart involvement.','Normal troponin and echo do not rule it out.'],['cardiac','scan']],
  pump:['h','Shock despite fluid','bad','Look for bleeding and cardiac dysfunction','Reassess before any further bolus. Call ICU.',['Send HCT and crossmatch. Bleeding can be occult.','Do an ECG, troponin and bedside echo.','If the heart is weak, give just enough fluid to keep perfusion.'],['refractory','bleed','scan']],
  dull:['b','Confused or drowsy','bad','Emergency: airway, glucose, perfusion','Check breathing and pupils too. With low platelets, think of brain bleeding.',['Also look for: long shock, low oxygen, brain swelling, liver failure, kidney failure, low sodium.','Persistent drowsiness: image the brain urgently.'],['neuro','shock']],
  fit:['b','Seizure','bad','Protect the airway. Check glucose','Treat the seizure now under your local protocol.',['Check sodium, calcium and a blood gas.','Low platelets or a focal sign: image the brain urgently for bleeding.','Encephalitis usually comes 5–7 days after the fever starts.'],['neuro']],
  focal:['b','New focal sign','bad','Think of brain bleeding','Image the brain urgently once stable.',['Check airway, glucose, pupils and GCS first.','Send platelets, PT, aPTT and fibrinogen. Call neurosurgery early.'],['neuro','bleed']],
  weak:['b','Weak arms or legs','bad','Check breathing and swallowing first','Weakness can spread to the breathing muscles.',['Check potassium and CK.','Think of Guillain–Barré, transverse myelitis and myositis. They can come 1–2 weeks later.','Guillain–Barré: IVIG or plasma exchange, the usual treatment. Call neurology.'],['neuro','muscle']],
  muscle:['b','Severe muscle pain','watch','Check CK, potassium and creatinine','Watch the urine. Dark urine suggests muscle breakdown.',['Check strength, swallowing and breathing.','High potassium or weak breathing: call ICU now.'],['muscle']]}
 function answer(){
  if(at==='rdt'){const r=read();return r&&[r.c,r.t,r.line,r.more,['warn'],r.src]}
  if(at==='signs'&&sign){const s=S[sign];return [s[2],s[3],s[4],s[5],s[6],s[0]==='h'?'vHeart':'vBrain']}
  return null}
 function top(){
  if(at==='call')return ward.top()
  if(at==='isit')return isIt.top()
  const a=answer();if(!a)return ''
  const [c,h,line,more,ways]=a
  return '<div class="usAnswer" data-vd="'+c+'"><b>'+h+'</b><span>'+line+'</span><details'+(open_?' open':'')+' ontoggle="bedPages.keep(this.open)"><summary>What to do</summary><ul>'+more.map(x=>'<li>'+x+'</li>').join('')+'</ul>'+go(ways)+'</details></div>'}
 const pick=(k,val,label)=>'<button type="button" data-bp="'+k+val+'" aria-pressed="'+(t[k]===val)+'" onclick="bedPages.set(\''+k+'\','+(typeof val==='string'?"'"+val+"'":val)+')">'+label+'</button>'
 // The two test strips. A line that is not touched is not read yet; it becomes negative only when the doctor says there is no other line.
 const lineName={ns1:'NS1',igm:'IgM',igg:'IgG'}
 const kit=ks=>{const open=ks.filter(k=>t[k]===undefined),none=ks.some(k=>t[k]===0),all=ks.every(k=>t[k]===1)
  return '<div class="kit" role="group" aria-label="'+ks.map(k=>lineName[k]).join(' and ')+' strip"><div class="kitWin"><div class="kitC" aria-hidden="true"><i></i><b>C</b></div>'+ks.map(k=>'<button type="button" class="kitLine" data-bp="'+k+'1" data-s="'+(t[k]??'')+'" aria-pressed="'+(t[k]===1)+'" aria-label="'+lineName[k]+' line. '+(t[k]===1?'Seen, positive':t[k]===0?'No line, negative':'Not read yet')+'" onclick="bedPages.line(\''+k+'\')"><i></i><b>'+lineName[k]+'</b><small>'+(t[k]===1?'Positive':t[k]===0?'Negative':'Not read')+'</small></button>').join('')+'</div>'+
   '<button type="button" class="kitNo" data-bp="no'+ks[0]+'" aria-pressed="'+none+'"'+(all?' disabled':'')+' onclick="bedPages.rest(\''+ks.join(' ')+'\')">'+(ks.length>1&&ks.some(k=>t[k]===1)?'No other line':ks.length>1?'No IgM or IgG line':'No NS1 line')+'</button></div>'}
 // The body map: [label, small words, side, top %, dot x, dot y, ok, card]. Every word comes from the cards below it.
 const spots=[['Nose','avoid','l',8,180,83,0,5],['Mouth','gastric tube','l',21,180,106,1,5],['Central line','with ultrasound','r',9,203,136,1,2],['Subclavian','avoid','r',29,232,170,0,2],['14G or 16G','fast fluid','r',41,299,264,1,0],['Arterial line','BP, gases, PPV','l',78,57,322,1,3],['Urinary catheter','if urine is hard to measure','r',78,180,404,1,6]].map(s=>[...s.slice(0,4),Math.round(180+(s[4]-180)*.88),Math.round(22+(s[5]-22)*.88),...s.slice(6)])
 let spot=-1
 const map=()=>'<div class="lnMap" role="group" aria-label="Where each line goes"><svg viewBox="0 0 360 440" aria-hidden="true"><g transform="translate(180 22) scale(.88) translate(-180 -22)"><path class="man" d="M180 24c30 0 47 21 47 51 0 20-9 37-22 47v17c4 12 22 17 44 23 22 6 34 18 38 42l19 100c4 20 9 38 15 56 5 15-14 23-22 9-12-22-23-46-30-68l-20-54c-3 26-3 50 1 76l10 180H100l10-180c4-26 4-50 1-76l-20 54c-7 22-18 46-30 68-8 14-27 6-22-9 6-18 11-36 15-56l19-100c4-24 16-36 38-42 22-6 40-11 44-23v-17c-13-10-22-27-22-47 0-30 17-51 47-51z"/>'+
  '<path class="face" d="M163 69h8M189 69h8M172 106q8 4 16 0"/><path class="bone" d="M126 171q28-10 50 2M234 171q-28-10-50 2"/><path class="vein" d="M203 124q3 26-6 46-6 14-8 40M293 236q8 34 15 62"/><path class="vein sub" d="M193 180q26-14 56-6"/><path class="artery" d="M64 296q-5 20-11 42"/><path class="blad" d="M164 372q16-7 32 0 5 20-16 25-21-5-16-25z"/></g>'+
  spots.map(([,,side,top,x,y,ok])=>{const low=side==='l'&&top>50,iv=x>280,X=low?52:iv?300:side==='l'?100:256,Y=4.400*top+(low?2:iv?38:18);return '<path class="lead'+(ok?'':' no')+'" d="M'+X+' '+Y.toFixed(0)+'L'+x+' '+y+'"/>'}).join('')+
  spots.map(([,,,,x,y,ok],i)=>'<circle class="dot'+(ok?'':' no')+(spot===i?' on':'')+'" cx="'+x+'" cy="'+y+'" r="11"/><path class="mark" d="'+(ok?'M'+(x-4.5)+' '+(y+.5)+'l3.300 3.500 6-7':'M'+(x-4)+' '+(y-4)+'l8 8m0-8l-8 8')+'"/>').join('')+'</svg>'+
  spots.map(([a,b,side,top,,,ok],i)=>'<button type="button" class="'+side+(ok?'':' no')+'" style="top:'+top+'%" data-bp="spot'+i+'" aria-pressed="'+(spot===i)+'" onclick="bedPages.spot('+i+')"><b>'+a+'</b><small>'+b+'</small></button>').join('')+'</div>'
 // Heart strips to match with the one in your hand, and the part of the nervous system each sign points to.
 const tilePic={slow:()=>tiles.strip('slow'),block:()=>tiles.strip('block'),af:()=>tiles.strip('af'),st:()=>tiles.strip('st'),pump:()=>tiles.pump}
 const nerve=()=>'<svg class="nerve" viewBox="0 0 130 320" data-on="'+(S[sign]?.[0]==='b'?sign:'')+'" aria-hidden="true"><path class="man" d="M64 8c27 0 42 18 42 43 0 18-8 32-20 40v14c22 4 38 12 40 36l4 70v109H0V211l4-70c2-24 18-32 40-36V91C32 83 22 69 22 51 22 26 37 8 64 8z"/><path class="muscle" d="M11 150q14-10 18 6l-2 58q-10 8-17-2zM119 150q-14-10-18 6l2 58q10 8 17-2z"/><path class="cord" d="M64 84v196M64 136q-20 4-34 24M64 136q20 4 34 24M64 200q-14 4-22 30M64 200q14 4 22 30"/><path class="brainL" d="M62 24c-5-8-20-5-20 4-10 2-13 13-6 19-4 9 4 19 13 17 3 5 9 5 13 0z"/><path class="brainR" d="M66 24c5-8 20-5 20 4 10 2 13 13 6 19 4 9-4 19-13 17-3 5-9 5-13 0z"/><path class="spark" d="M69 27L54 45h11l-6 18 18-23H66z"/></svg>'
 // Two pages on dengue tests, side by side.
 const both=()=>'<div class="bpRow bpBoth" role="group" aria-label="Dengue tests">'+[['rdt','Rapid test'],['tests','Initial investigations']].map(([k,s])=>'<button type="button" data-bp="tab'+k+'" aria-pressed="'+(at===k)+'" onclick="bedPages.turn(\''+k+'\')">'+s+'</button>').join('')+'</div>'
 const body={
  isit:()=>isIt.page(),call:()=>ward.call(),tests:()=>both()+ward.tests(),
  rdt:()=>both()+'<h2>Days of fever</h2><div class="bpRow three" role="group" aria-label="Days of fever">'+pick('day','early','Before day&nbsp;5')+pick('day','5','Day&nbsp;5')+pick('day','late','After day&nbsp;5')+'</div><h2>Tap the lines you see</h2><p class="kitNote">Check that the control line, C, is there.</p><div class="kits">'+kit(['ns1'])+kit(['igm','igg'])+'</div>'+
   '<button type="button" class="bpVac" data-bp="vac" aria-pressed="'+!!t.vac+'" onclick="bedPages.set(\'vac\','+!t.vac+')">Qdenga vaccine in the last 30 days</button>'+(Object.keys(t).length?'<button type="button" class="usClear" onclick="bedPages.clear()">Clear all</button>':'')+badge('vRdt')+badge('vRdtVac'),
  lines:()=>'<div class="lnPage">'+map()+'<div class="bpCards">'+[
   ['Fast fluid','Large peripheral line, 14G or 16G. It runs faster than a standard central line.'],
   ['Vasopressor','A well-working peripheral line can be used for a short time, typically under 2 hours. Watch closely for leakage into the skin.'],
   ['Central line','For long vasopressor infusions or poor peripheral access. Trained operator, with ultrasound. <b>Avoid subclavian:</b> you cannot press on it if it bleeds.'],
   ['Arterial line','For continuous BP, repeated blood gases, or PPV.'],
   ['Platelets or FFP first?','<b>Not routine</b> for a central or arterial line. Bleeding risk is low. For a central line, consider them if platelets are under 20 × 10⁹/L or INR is above 2. If given, put the line in during or within 30–60 minutes.'],
   ['Gastric tube','<b>Through the mouth, not the nose.</b>'],
   ['Urinary catheter (CBD)','<b>Consider early</b> if urine is hard to measure and the patient is high-risk. Aim for 0.5–1 mL/kg/h. The CPG gives no platelet cut-off for a CBD.</p><p>Not in the dengue CPG: if platelets are low or the patient is bleeding, discuss with your senior first.']].map(([a,b],i)=>'<section id="lnCard'+i+'"'+(spots[spot]?.[7]===i?' class="on"':'')+'><h2 tabindex="-1">'+a+'</h2><p>'+b+'</p></section>').join('')+'</div></div><div class="bpWays">'+go(['proc','urine'])+'</div>'+badge('vLines')+badge('vCbd'),
  signs:()=>{const one=g=>Object.entries(S).filter(([,x])=>x[0]===g).map(([k,x])=>'<button type="button" data-bp="'+k+'" aria-pressed="'+(sign===k)+'" onclick="bedPages.see(\''+k+'\')">'+(tilePic[k]?.()||'')+x[1]+'</button>').join('')
   return '<h2>Heart</h2><div class="bpGrid heartG" role="group" aria-label="Heart">'+one('h')+'</div><p class="kitNote">Drawings, not real traces.</p><h2>Brain, nerve and muscle</h2><div class="nerveG">'+nerve()+'<div class="bpGrid" role="group" aria-label="Brain, nerve and muscle">'+one('b')+'</div></div>'+badge('vHeart',true)+badge('vBrain',true)}}
 function draw(focus){
  const d=box(),y=d.scrollTop,h0=d.querySelector('.usAnswer')?.offsetHeight||0
  d.innerHTML='<div class="medNav">'+backButton('bedPages.back()')+'<strong tabindex="-1">'+pages[at]+'</strong><i></i></div><div class="usTop" aria-live="polite">'+top()+'</div><div class="usBody bpBody">'+body[at]()+'</div>'
  srcLine.run() // the source line is part of the height, so it is there before the scroll is put back
  if(focus!==undefined){const h1=d.querySelector('.usAnswer')?.offsetHeight||0;d.scrollTop=y+(y>40?h1-h0:0);d.querySelector('[data-bp="'+focus+'"]')?.focus({preventScroll:true})}}
 function open(p=at,s=''){at=p;spot=-1;if(s)sign=s;open_=false;const d=box();draw();if(!d.open)d.showModal();d.scrollTop=0}
 return {at:()=>at,open,read,answer,
  set(k,x){t[k]=k!=='vac'&&t[k]===x?undefined:x;if(t[k]===undefined||x===false)delete t[k];draw(k==='vac'?'vac':k+x)},
  line(k){if(t[k]===1)delete t[k];else t[k]=1;draw(k+1)},
  rest(ks){ks=ks.split(' ');const open=ks.filter(k=>t[k]===undefined);if(open.length)open.forEach(k=>t[k]=0);else ks.forEach(k=>{if(t[k]===0)delete t[k]});draw('no'+ks[0])},
  spot(i){spot=i;draw();const e=$('lnCard'+spots[i][7]),d=box(),bar=d.querySelector('.medNav').offsetHeight;d.scrollTo({top:d.scrollTop+e.getBoundingClientRect().top-d.getBoundingClientRect().top-bar-14,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});e.querySelector('h2').focus({preventScroll:true})},
  see(k){sign=sign===k?'':k;draw(k)},
  turn(k){at=k;draw('tab'+k)},redraw(k){draw(k)},
  scan(){box().close();pocus.open()},
  clear(){t={};draw();box().scrollTop=0},back(){box().close()},keep(x){open_=x}}
})()
