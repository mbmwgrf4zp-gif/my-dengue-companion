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
 // Two pages on dengue tests, side by side.
 const both=()=>'<div class="bpRow bpBoth" role="group" aria-label="Dengue tests">'+[['rdt','Rapid test'],['tests','Initial investigations']].map(([k,s])=>'<button type="button" data-bp="tab'+k+'" aria-pressed="'+(at===k)+'" onclick="bedPages.turn(\''+k+'\')">'+s+'</button>').join('')+'</div>'
 const body={
  isit:()=>isIt.page(),call:()=>ward.call(),tests:()=>both()+ward.tests(),
  rdt:()=>both()+'<h2>Days of fever</h2><div class="bpRow three" role="group" aria-label="Days of fever">'+pick('day','early','Before day&nbsp;5')+pick('day','5','Day&nbsp;5')+pick('day','late','After day&nbsp;5')+'</div><h2>Result</h2>'+[['ns1','NS1'],['igm','IgM'],['igg','IgG']].map(([k,s])=>'<div class="bpTest" role="group" aria-label="'+s+'"><b>'+s+'</b>'+pick(k,1,'Positive')+pick(k,0,'Negative')+'</div>').join('')+
   '<button type="button" class="bpVac" data-bp="vac" aria-pressed="'+!!t.vac+'" onclick="bedPages.set(\'vac\','+!t.vac+')">Qdenga vaccine in the last 30 days</button>'+(Object.keys(t).length?'<button type="button" class="usClear" onclick="bedPages.clear()">Clear all</button>':'')+badge('vRdt')+badge('vRdtVac'),
  lines:()=>'<div class="bpCards">'+[
   ['Fast fluid','Large peripheral line, 14G or 16G. It runs faster than a standard central line.'],
   ['Vasopressor','A well-working peripheral line can be used for a short time, typically under 2 hours. Watch closely for leakage into the skin.'],
   ['Central line','For long vasopressor infusions or poor peripheral access. Trained operator, with ultrasound. <b>Avoid subclavian:</b> you cannot press on it if it bleeds.'],
   ['Arterial line','For continuous BP, repeated blood gases, or PPV.'],
   ['Platelets or FFP first?','<b>Not routine</b> for a central or arterial line. Bleeding risk is low. For a central line, consider them if platelets are under 20 × 10⁹/L or INR is above 2. If given, put the line in during or within 30–60 minutes.'],
   ['Gastric tube','<b>Through the mouth, not the nose.</b>'],
   ['Urinary catheter (CBD)','<b>Consider early</b> if urine is hard to measure and the patient is high-risk. Aim for 0.5–1 mL/kg/h. The CPG gives no platelet cut-off for a CBD.</p><p>Not in the dengue CPG: if platelets are low or the patient is bleeding, discuss with your senior first.']].map(([a,b])=>'<section><h2>'+a+'</h2><p>'+b+'</p></section>').join('')+'</div><div class="bpWays">'+go(['proc','urine'])+'</div>'+badge('vLines')+badge('vCbd'),
  signs:()=>[['h','Heart'],['b','Brain, nerve and muscle']].map(([g,s])=>'<h2>'+s+'</h2><div class="bpGrid" role="group" aria-label="'+s+'">'+Object.entries(S).filter(([,x])=>x[0]===g).map(([k,x])=>'<button type="button" data-bp="'+k+'" aria-pressed="'+(sign===k)+'" onclick="bedPages.see(\''+k+'\')">'+x[1]+'</button>').join('')+'</div>').join('')+badge('vHeart',true)+badge('vBrain',true)}
 function draw(focus){
  const d=box(),y=d.scrollTop,h0=d.querySelector('.usAnswer')?.offsetHeight||0
  d.innerHTML='<div class="medNav">'+backButton('bedPages.back()')+'<strong tabindex="-1">'+pages[at]+'</strong><i></i></div><div class="usTop" aria-live="polite">'+top()+'</div><div class="usBody bpBody">'+body[at]()+'</div>'
  srcLine.run() // the source line is part of the height, so it is there before the scroll is put back
  if(focus!==undefined){const h1=d.querySelector('.usAnswer')?.offsetHeight||0;d.scrollTop=y+(y>40?h1-h0:0);d.querySelector('[data-bp="'+focus+'"]')?.focus({preventScroll:true})}}
 function open(p=at,s=''){at=p;if(s)sign=s;open_=false;const d=box();draw();if(!d.open)d.showModal();d.scrollTop=0}
 return {at:()=>at,open,read,answer,
  set(k,x){t[k]=k!=='vac'&&t[k]===x?undefined:x;if(t[k]===undefined||x===false)delete t[k];draw(k==='vac'?'vac':k+x)},
  see(k){sign=sign===k?'':k;draw(k)},
  turn(k){at=k;draw('tab'+k)},redraw(k){draw(k)},
  scan(){box().close();pocus.open()},
  clear(){t={};draw();box().scrollTop=0},back(){box().close()},keep(x){open_=x}}
})()
