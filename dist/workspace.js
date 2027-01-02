// Presentation layer only. Reads the existing session state; never writes clinical values.
const workspace=(()=>{
 const wide=matchMedia('(min-width:1024px)')
 const panes=['hub','library','medPanel','usPanel','cxPanel','clPanel','bpPanel','learnV3','roundPanel','walk','lesson','sourcesApp','ask']
 const behind=()=>[document.querySelector('header'),document.querySelector('.focusBar'),$('companion'),document.querySelector('main'),$('casePane'),$('appFoot')]
 let depth=20,ready=false,skipped=''
 const item=(key,label,fn)=>'<button type="button" data-key="'+key+'" onclick="workspace.go(()=>'+fn+')">'+label+'</button>'
 const icons={home:'M4 11l8-7 8 7M6 10v10h12V10',assess:'M7 5H4v16h16V5h-3M8 3h8v4H8zM8 12h8M8 16h5',icu:'M3 5h18v11H3zM9 20h6M6 11h3l2-3 2 5 2-2h3',library:'M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01',medPanel:'M5 13l8-8a4.2 4.2 0 0 1 6 6l-8 8a4.2 4.2 0 0 1-6-6zM9 9l6 6',learnV3:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',ask:'M4 5h16v11h-8l-5 4v-4H4zM9 10h.01M12 10h.01M15 10h.01'}
 // Seven places. Assess and ICU open a short list; everything else opens as before. Nothing was removed.
 const places=[['home','Home','shell33.home()'],['assess','Assess',"workspace.hub('assess')"],['icu','ICU',"workspace.hub('icu')"],['library','Tools','libraryOpen()'],['medPanel','Meds','meds.open()'],['learnV3','Learn','learnV3.open()'],['ask','Cik Aedes','cik.open()']]
 const hubs={
  assess:['Assess',[['Guided assessment','Bedside findings, one question at a time','walkOpen(0)'],['What am I missing?','When the patient is not following the plan','roundUI.open(1)'],['Observation record','Enter and save a set of observations','(leaveFocus(),openTab(0,false))'],['Discharge review','Ready to go home?','tool(5)'],['Disease trajectory','Where the patient is in the illness','roundUI.open(3)'],['CPG and sources','The full guideline',"showInfo('sourcesApp')"]]],
  icu:['ICU',[['Need ICU?','Call, discuss or stay in ward',"journey.open('icu')"],['ICU assessment','Perfusion, gases, ventilation, echo','walkOpen(6)'],['Bedside ultrasound','Tap what you see, with moving pictures','pocus.open()'],['Chest X-ray','Tap what you see, with real films','cxr.open()'],['ABG and ventilator','P/F, lactate, driving pressure','tool(6)'],['Fluid responsive?','PPV, SVV and flow change','(tool(6),openTab(6,true,3))'],['Consultant round','Questions for the round','roundUI.open(0)'],['ICU scores and all tools','ROX, HACOR, AKI, DIC, HLH','libraryOpen()']]]}
 const under={usPanel:'icu',cxPanel:'icu',clPanel:'library',bpPanel:'library',t0:'assess',walk0:'assess',round1:'assess',t5:'assess',round3:'assess',sourcesApp:'assess',walk6:'icu',t6:'icu',round0:'icu',t1:'library',t2:'library',t3:'library',t4:'library',t7:'library'}
 const openPanes=()=>panes.map($).filter(d=>d.open)
 const docked=()=>openPanes().filter(d=>!d.matches(':modal'))

 function init(){
  $('rail').innerHTML='<div class="railBrand"><img src="icon.svg" alt="" width="30" height="36"><strong>MY Dengue Companion</strong></div>'+
   '<button type="button" id="railResume" class="primary" hidden onclick="workspace.go(()=>shell33.resume())">Resume assessment</button>'+
   '<div class="railTop">'+places.map(([k,t,fn])=>item(k,(k==='learnV3'?shell33.cpg:'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>')+t,fn)).join('')+'</div>'+
   '<div class="railEnd"><button type="button" onclick="shell33.more()"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h.01M12 12h.01M19 12h.01"/></svg>More</button></div>'
  // On a workstation these panels sit beside the rail instead of covering the page.
  for(const id of panes){
   const d=$(id),modal=d.showModal
   d.showModal=function(){
    if(!wide.matches)modal.call(this)
    else if(!this.open){this.style.zIndex=++depth;this.show()}
    settle()
   }
  }
  document.addEventListener('close',settle,true)
  document.addEventListener('keydown',keys)
  for(const type of ['input','change','click'])document.addEventListener(type,()=>setTimeout(()=>{patient();markEstimated()},0))
  document.addEventListener('input',e=>{if(e.target.closest?.('#form')&&['kg','height'].includes(e.target.id)){v.measured='';shell33.weight()}})
  document.addEventListener('input',e=>{if(e.target.id==='preg'&&e.target.closest('#form')){if(v.pw)v.kg=v.measured='';v.pw='';pregClear44();if(!yn('preg'))weightRefresh44();shell33.weight()}})
  new MutationObserver(groupLibrary).observe($('library'),{childList:true,subtree:true})
  new MutationObserver(markMed).observe($('medPanel'),{childList:true})
  const pdf=$('sourcesApp');pdf.addEventListener('click',readPdf)
  const size=()=>{document.body.toggleAttribute('data-wide',wide.matches);settle()}
  wide.addEventListener('change',size);ready=true;size();render()
 }
 function closeAll(){
  learnV3.forget()
  for(const d of openPanes())d.id==='walk'?walkClose():d.close()
 }
 function go(fn){closeAll();fn();settle()}
 function hub(k){
  const [title,list]=hubs[k],d=$('hub');d.dataset.key=k;d.setAttribute('aria-label',title)
  d.innerHTML='<div class="rgNav">'+backButton("$('hub').close()")+'<i></i></div><h1 tabindex="-1" autofocus>'+title+'</h1><div class="hubList">'+list.map(([t,hint,fn])=>'<button type="button" onclick="workspace.go(()=>'+fn.replaceAll('"','&quot;')+')">'+t+'<small>'+hint+'</small></button>').join('')+'</div>'
  if(!d.open)d.showModal()
 }
 // The patient panel starts folded. It is remembered only while the app is open.
 let unfolded=false
 function panel(on=!unfolded){unfolded=on;document.body.classList.toggle('caseOpen',on);patient();$('casePane').querySelector('.caseTab')?.focus({preventScroll:true})}
 function settle(){
  const dock=docked(),on=dock.length>0
  for(const el of behind())el.inert=on
  document.body.classList.toggle('docked',on)
  const med=dock.includes($('medPanel'))
  if(med&&$('medIndex').hidden)medList()
  $('medIndex').hidden=!med||tooYoung()
  document.body.classList.toggle('medDock',!$('medIndex').hidden)
  $('medIndex').style.zIndex=$('medPanel').style.zIndex
  mark()
 }
 function mark(){
  const top=openPanes().sort((a,b)=>(+a.style.zIndex)-(+b.style.zIndex)).at(-1)
  let key=shell33.view()==='tool'?'t'+tab:shell33.view()==='journey'&&journey.page()==='icu'?'icu':['home','journey'].includes(shell33.view())?'home':''
  if(top)key=top.id==='walk'?'walk'+tab:top.id==='roundPanel'?'round'+['Consultant round','What am I missing?','','Disease trajectory'].indexOf(top.querySelector('h2')?.textContent):top.id==='lesson'?'learnV3':top.id==='hub'?top.dataset.key:top.id
  key=under[key]||key
  for(const b of $('rail').querySelectorAll('[data-key]'))b.dataset.key===key?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')
 }
 function render(){
  if(!ready)return // The protected app draws once before start-up finishes; init() draws again.
  const v=shell33.view()
  $('railResume').hidden=current==='start'||v==='home'||v==='journey'||v==='question'||v==='review'||v==='result'&&!reference
  layout();weightStep();patient();mark();markEstimated()
 }
 // Place supporting material beside the question or treatment on wide screens. Order in the page is unchanged.
 function layout(){
  const page=$('companion').querySelector('.newScreen')
  if(!page||page.querySelector(':scope > .lead'))return
  if(typeof quota!=='undefined')quota.dock(page)
  const kids=[...page.childNodes],actions=page.querySelector(':scope > .resultActions')
  const treat=kids.find(n=>n.id==='routeTreatment44')
  const split=treat?kids.indexOf(treat)+1:kids.findIndex(n=>n.classList?.contains('cpgNote'))
  if(split>0){
   const lead=document.createElement('div'),side=document.createElement('div')
   lead.className='lead';side.className='side'
   kids.forEach((n,i)=>{if(n!==actions)(i<split?lead:side).append(n)})
   page.prepend(lead);lead.after(side)
  }
  // Give the calculated regimen its own block. The conditions above it stay above it.
  const dose=page.querySelector('[data-dose44]')
  if(dose){
   const box=document.createElement('div');box.className='dose'
   const head=dose.previousElementSibling;head.before(box);box.append(head,dose);dial(box,head.textContent)
  }
  const guard=$('routeGuard44'),hct=$('advice41')
  if(guard&&hct){
   const jump=document.createElement('button')
   jump.type='button';jump.className='guardJump';jump.textContent='Treatment is hidden until HCT is reconciled. Go to the warning'
   jump.onclick=()=>{guard.scrollIntoView({block:'center'});guard.querySelector('button')?.focus({preventScroll:true})}
   hct.after(jump)
   const sync=()=>jump.hidden=!guard.textContent
   sync();new MutationObserver(sync).observe(guard,{childList:true})
  }
 }
 // The drip bag holds the dose and the stated time. Any other wording keeps the plain block. The fill level means nothing.
 function dial(box,text){
  const m=/^IV (?:crystalloid|colloid) · [^·]+ · (15–30 min|1 h)$/.exec(text.trim())
  if(!m)return
  // Amount and time each keep their own line, so neither can break in the middle. The words are unchanged.
  const out=box.querySelector('[data-dose44]'),split=()=>{
   const strong=out.querySelector('strong'),t=strong?.lastChild,p=t?.nodeType===3&&/^([\d.,–]+ mL(?:\/h)?)( · )(.+)$/.exec(t.data.trim())
   if(p)t.replaceWith(...[['amt',p[1]],['sep',p[2]],['dur',p[3]]].map(([c,x])=>Object.assign(document.createElement('span'),{className:c,textContent:x})))
   const amount=strong?.querySelector('.amt')
   box.classList.toggle('dial',!!amount);box.classList.toggle('range',amount?.textContent.length>8);box.classList.toggle('longRange',amount?.textContent.length>13)
  }
  split();new MutationObserver(split).observe(out,{childList:true})
box.style.setProperty('--ring','url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 330" fill="none"><path d="M122 30V8H178V30M150 300V328" stroke="#93c8ff" stroke-width="6"/><path d="M138 298H162V310H138Z" stroke="#93c8ff" stroke-width="5"/><rect x="21" y="30" width="258" height="268" rx="34" fill="#0a0f1c"/><path d="M21 118C64 102 107 134 150 118S236 102 279 118V264Q279 298 245 298H55Q21 298 21 264Z" fill="#1f5582"/><rect x="21" y="30" width="258" height="268" rx="34" stroke="#93c8ff" stroke-width="6"/></svg>')+'")')
  nextTwo(box)
 }
 // Under the bag: bloods and rechecks are one tap away, in full. Wide screens show them open.
 function nextTwo(box){
  const page=box.closest('.newScreen'),send=[...box.parentElement.children].find(e=>e.tagName==='P'&&/^Send before the bolus/.test(e.textContent.trim())),again=page.querySelector('.recheck37')
  const row=document.createElement('div');row.className='nextTwo'
  for(const [name,el] of [['Send bloods before the bolus',send],['What to recheck',again]])if(el){const d=document.createElement('details'),s=document.createElement('summary');s.textContent=name;d.open=innerWidth>=1024;d.append(s,el);row.append(d)}
  if(row.children.length)box.after(row)
 }
 // Shock: ask for weight before the dose, with a one-tap way past it. A skip covers this treatment page only.
 function weightStep(){
  const page=$('companion').querySelector('.newScreen'),dose=page?.querySelector('[data-dose44]')
  if(reference||reviewing||!dose||page.querySelector('.weightStep')||plans[dose.dataset.dose44]?.page===19||dose.querySelector('.hold45'))return
  const here=path.join()+JSON.stringify(answers)+current
  if(Number.isFinite(quotaWeight44())||skipped===here)return
  const rest=[...page.children],step=document.createElement('section'),title=page.querySelector('h1').textContent
  step.className='weightStep'
  step.innerHTML=bloodCard45(dose.dataset.dose44)+'<h1 tabindex="-1">Weight for fluid volume</h1><p>'+textSafe(title)+'. Do not delay treatment to find a weight. An estimate is accepted.</p>'+fluidWeightFields44()+'<p class="stepNeed" role="status"></p><button type="button" class="action stepShow">Show treatment</button><button type="button" class="stepSkip">Treat now, skip weight<small>Shows mL/kg without a volume</small></button>'
  for(const el of rest)el.hidden=true
  page.prepend(step)
  const show=step.querySelector('.stepShow'),need=step.querySelector('.stepNeed')
  const check=()=>{
   const m=bodyMass(+v.kg,+v.height,+v.sex),ok=Number.isFinite(quotaWeight44())
   show.disabled=!ok
   need.textContent=ok?'':yn('preg')&&!v.pw?'Choose which weight this is.':!v.kg&&!v.height?'':!Number.isFinite(m.Actual)?'Enter a weight from 10 to 500 kg.':!(m.bmi>0)?'Enter height as well. It decides whether adjusted weight is needed.':'BMI is above 27.5. Select the IBW coefficient.'
  }
  const reveal=()=>{step.remove();for(const el of rest)el.hidden=false;markEstimated();scrollTo(0,0);page.querySelector('h1').focus({preventScroll:true})}
  step.addEventListener('input',()=>setTimeout(check,0));step.addEventListener('change',()=>setTimeout(check,0))
  show.onclick=()=>{bedsideHome();scrollTo(0,0);$('companion').querySelector('h1').focus({preventScroll:true})}
  step.querySelector('.stepSkip').onclick=()=>{skipped=here;reveal()}
  check();step.querySelector('h1').focus({preventScroll:true})
 }
 // Every other output that draws on the shared weight carries the same label.
 function markEstimated(){
  if(!ready)return
  const words=[estimated44()?'Estimated':'',pregLabel44()].filter(Boolean).join(' · '),est=!!words,manual=$('mdBasis')?.value==='4'
  for(const el of document.querySelectorAll('.prbc42 output,#ffp44,#quota43,#urine43,#btBody .btNote strong,#shortResult,main article,#mdOutput')){
   const t=el.textContent.trim(),tool=el.id==='shortResult'||el.tagName==='ARTICLE',med=el.id==='mdOutput'
   const uses=tool?[1,3].includes(tab)&&/\d/.test(t):med?!!$('mdBasis')&&!manual:true
   if(est&&uses&&/\d\s*(mL|mg|micrograms|units|mmol)/.test(t)&&!/^(Enter|Confirm|Select|Check)/.test(t)||est&&tool&&uses)el.dataset.est=words==='Estimated'?'Estimated weight':words;else el.removeAttribute('data-est')
  }
 }
 const tooYoung=()=>v.age!==''&&v.age!=null&&+v.age<18
 function patient(){
  const el=$('casePane')
  if(!ready)return
  const row=(k,x)=>'<div><dt>'+k+'</dt><dd>'+x+'</dd></div>'
  const {pp,u,b,c,d}=facts(),num=k=>Number.isFinite(n(k)),read=[]
  if(num('sbp')&&num('dbp'))read.push(row('BP',fmt(n('sbp'))+'/'+fmt(n('dbp'))+' mmHg'))
  if(Number.isFinite(pp))read.push(row('Pulse pressure',fmt(pp)+' mmHg'))
  if(num('hr'))read.push(row('Heart rate',fmt(n('hr'))+' bpm'))
  if(Number.isFinite(d))read.push(row('HCT',fmt(b)+' to '+fmt(c)+'%'),row('HCT change',fmt(d/b*100)+'% relative'))
  if(Number.isFinite(u))read.push(row('Urine',fmt(u,2)+' mL/kg/h'))
  const steps_=path.filter(k=>answers[k])
  const kg=+v.kg>0?fmt(+v.kg,1)+' kg':'No weight',tag='<button type="button" class="caseTab" aria-expanded="'+unfolded+'" onclick="workspace.panel()"><span>'+(unfolded?'Fold patient panel':'Patient: '+kg+(+v.kg>0&&estimated44()?', estimated':''))+'</span></button>'
  const html=tag+'<section><h2>Weight</h2>'+(+v.kg>0?'<dl>'+row(weightName44('Actual')+(estimated44()?' (estimated)':' (measured)'),fmt(+v.kg,2)+' kg')+row('Fluid',v.dose>0?textSafe(weightName44(v.fb))+' '+fmt(+v.dose,2)+' kg':'Not set')+row('Urine',v.uw>0?textSafe(weightName44(v.ub||''))+' '+fmt(+v.uw,2)+' kg':'Not set')+'</dl>':'<p>Not entered. Needed for volumes and rates.</p>')+'<button type="button" onclick="editWeight()">'+(+v.kg>0?'Edit weight':'Set weight')+'</button></section>'+
   (journey.state.at?'<section><h2>Journey</h2>'+journey.summary()+'</section>':'')+
   '<section><h2>Assessment</h2>'+(steps_.length?'<ol>'+steps_.map(k=>'<li>'+textSafe(steps[k].title)+'<b>'+textSafe(shown(k))+'</b></li>').join('')+'</ol>'+(shell33.done()&&!reviewing?'<button type="button" onclick="workspace.go(()=>reviewAnswers(true))">Edit answers</button>':''):'<p>Not started.</p>')+'</section>'+
   (read.length?'<section><h2>Entered readings</h2><dl>'+read.join('')+'</dl></section>':'')+
   '<section class="caseEnd"><button type="button" onclick="shell33.action(5)">New patient</button><p>Readings are kept in this window only. Weight, height and conditions stay on this device for 24 hours, or until New patient.</p></section>'
  if(el.dataset.html!==html){el.dataset.html=html;el.innerHTML=html}
 }
 // Search results arrive as one long list; add headings that match what each entry opens.
 // Tools: only what turns a number into an answer, or a short bedside check. Name, plain-words hint, action.
 // Picture tiles, all on one screen: size follows importance, colour is the body system, and tools of one system stay side by side
 // (owner's decision, 30 Dec 2026). [name, spoken hint, action, picture, colour, size]. Size: xl, pic (photo), w wide, t tall, or one square.
 const at=(i,j)=>'tool('+i+');openTab('+i+',true,'+j+')'
 const toolbox=[
  ['High-risk patient?','','roundsGuide.show(3)','risk',6,'strip'],
  // Who is the patient, are they in danger, is it dengue: asked before any fluid (owner's decision, 31 Dec 2026). Red is for these two only. Tests stay beside warning signs because a negative test does not rule dengue out.
  ['Warning signs','',at(0,3),'warn',6,'w'],['Dengue tests','Rapid test and initial investigations','bedPages.open(\'rdt\')','kit',7,'w'],
  ['Fluid volume','Bolus and rate','tool(1)','bag',1,'xl'],['Ultrasound','Tap what you see','pocus.open()','',3,'pic'],['Chest X-ray','Tap what you see','cxr.open()','',3,'pic'],
  ['HCT change','Leak or bleed','tool(2)','hct',1,'w'],['Blood products','Cells, plasma','tool(7)','blood',1,'w'],
  ['Pulse pressure','',at(0,0),'pp',3,'w'],['Perfusion','',at(0,2),'finger',3],
  ['Urine output','','tool(3)','jug',1,'t'],['Lines','Lines and tubes','bedPages.open(\'lines\')','body',1,'t'],['In and out','Fluid accumulation','roundsGuide.show(8)','io',1],['Stop IV?','Reduce or stop IV?','roundsGuide.show(1)','tap',1],
  ['Lactate','',at(6,1),'lac',2],['P/F ratio','',at(6,0),'lung',2],['Vent','Driving pressure',at(6,2),'vent',2],['ROX','For HFNC','roundsGuide.show(9)','rox',2],['HACOR','For NIV','roundsGuide.show(10)','mask',2],
  ['AKI','Stage, KDIGO','roundsGuide.show(11)','kidney',5],['DIC','Score, ISTH','roundsGuide.show(13)','clot',5],['HLH','Screen, HScore','tool(4)','cell',5],['Heart, brain','Signs to act on','bedPages.open(\'signs\')','ecg',5,'s two'],
  ['Call doctor?','Numbers on the monitoring chart','ward.open()','phone',4,'s two'],['Go home?','Discharge checks','tool(5)','home',4],
  // Need kit most wards do not have, so they sit last and quieter. The owner brought them back into the
  // grid on 2 Jan 2027: they are tools, and anyone may move one up with rearrange.
  ['PPV / SVV','Needs an arterial line',at(6,3),'ppv',3,'s',1],['Flow change','After a leg raise or fluid',at(6,4),'flow',3,'w',1],
  ['IAP','Intra-abdominal pressure','roundsGuide.show(12)','belly',5,'s',1]]
 // Everything that is read rather than calculated. Shown on "Bleeding or other problems".
 const ref=(...ks)=>ks.map(k=>[refs[k][0],"openReference('@"+k+"')"])
 const rounds=(...xs)=>xs.map(([t,i])=>[t,'roundsGuide.show('+i+')'])
 const shelf=()=>[
  ['Shock, fluid and HCT',[...ref('comp','decomp','shock','fluid','blood','urine'),['Fluid paradox','roundUI.open(2)']]],
  ['Lungs, heart, brain, liver',[...ref('resp'),...rounds(['Respiratory support',5]),...ref('cardiac'),...rounds(['Myocarditis',7]),...ref('neuro','liver'),...rounds(['Acute liver failure',6]),...ref('muscle','metabolic')]],
  ['Fever and infection',ref('hlh','infection')],
  ['Pregnancy and other conditions',rounds(['Pregnancy & anaesthesia',2],['High-risk patients',3],['Medication review',4])],
  ['Review the whole patient',[...rounds(['Monitoring schedule',0]),['Consultant round','roundUI.open(0)'],['What am I missing?','roundUI.open(1)'],...[['Guided assessment',0],['ICU assessment',6]].map(([t,i])=>[t,'walkOpen('+i+')']),...ref('febrile','critical','recovery')]]]
 let fold=-1
 const guides_=()=>'<h2>Read a guide</h2><div class="shelf">'+shelf().map(([t,rows],i)=>'<details name="shelf"'+(i===fold?' open':'')+' ontoggle="workspace.fold('+i+',this.open)"><summary>'+t+'</summary><div>'+rows.map(([s,fn])=>'<button type="button" onclick="'+fn+'">'+s+'</button>').join('')+'</div></details>').join('')+'</div>'
 function setFold(i,on){if(on)fold=i;else if(fold===i)fold=-1}
 // High-risk comes first because it changes how the other tools are read. Once a condition is tapped, the strip names it and what it can mislead.
 function riskStrip(){
  const e=document.querySelector('#matches .strip');if(!e)return
  const n=patientHas.names(),w=patientHas.misleads(),mark=n.join()+'|'+w.join();if(e.dataset.was===mark)return // written only when it changes: this page is watched for changes
  e.dataset.was=mark;const [a,b]=e.querySelector('span').childNodes
  e.classList.toggle('on',!!n.length)
  const two=n.slice(0,2).join(', '),show=n.length>2||two.length>24?1:2 // short enough for one line; all of them are on the page behind it
  a.data=!n.length?'High-risk patient?':show===2?two:n[0]+' and '+(n.length-1)+' more'
  b.textContent=!n.length?'Pregnancy, heart, kidney, diabetes':w.length?w.join(', ').replace(' output','').replace(' rate','').replace(/, ([^,]*)$/,' and $1').replace(/^./,x=>x.toUpperCase())+' can mislead':'High-risk. Tap for advice'
  n.length?e.setAttribute('aria-label','High-risk patient: '+n.join(', ')+'. '+b.textContent):e.removeAttribute('aria-label')}
 function groupLibrary(){
  const box=$('matches');if(!box)return;if(box.dataset.tools)return riskStrip()
  box.dataset.tools='1';$('look').hidden=true;$('library').querySelector('h2').textContent='Tools'
  box.innerHTML=toolbox.map(([s,hint,fn,pic,c,size='s',kit])=>'<button type="button" class="choice tile '+size+' tone'+c+(kit?' kit':'')+'" onclick="'+fn+'"'+(hint&&size!=='xl'?' aria-label="'+s+'. '+hint+'"':'')+'>'+tiles.pic(pic)+'<span>'+s+(size==='xl'?'<small>'+hint+'</small>':size==='strip'?'<small></small>':'')+'</span></button>').join('')
  riskStrip()
  box.insertAdjacentHTML('afterend','<nav class="footBar" aria-label="Main">'+shell33.bar('tools','closeLibrary();')+'</nav>')
 }
 function medList(){
  $('medIndex').innerHTML='<label>All medications<input type="search" id="medFind" placeholder="Drug, indication or class" autocomplete="off"></label><div id="medRows"></div>'
  $('medFind').oninput=medRows;medRows()
 }
 function medRows(){
  const q=$('medFind').value.trim(),list=(q?meds.matches(q):[...meds.rows]).sort((a,b)=>a.name.localeCompare(b.name))
  $('medRows').innerHTML=list.map(r=>'<button type="button" data-med="'+r.id+'" onclick="workspace.med('+r.id+')">'+r.name+'</button>').join('')||'<p>No match in this library.</p>'
  markMed()
 }
 function med(id){tooYoung()?meds.open():meds.card(id)}
 function markMed(){
  const name=$('drug33')?.textContent
  for(const b of $('medIndex').querySelectorAll('[data-med]'))name&&b.textContent===name?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')
 }
 // Guideline sections open beside the index when the browser can show PDFs; otherwise the link behaves as before.
 function readPdf(e){
  const a=e.target.closest('a.jumpPage,a.pdfOpen')
  if(!a||!wide.matches||!navigator.pdfViewerEnabled||e.ctrlKey||e.metaKey||e.shiftKey)return
  e.preventDefault()
  $('sourcesApp').querySelector('iframe')?.remove()
  const f=document.createElement('iframe');f.title='Management of Dengue in Adults, 4th edition';f.src=a.getAttribute('href')+(a.hash?'&navpanes=0':'')
  $('sourcesApp').classList.add('reading');$('sourcesApp').append(f)
  for(const x of $('sourcesApp').querySelectorAll('.jumpPage,.pdfOpen'))x===a?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current')
 }
 function keys(e){
  if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey)return
  const typing=e.target.closest?.('input,select,textarea')
  if(e.key==='Escape'&&!document.querySelector('dialog:modal')){
   const top=docked().sort((a,b)=>(+a.style.zIndex)-(+b.style.zIndex)).at(-1)
   if(top){e.preventDefault();top.id==='walk'?walkClose():top.close();settle()}
   return
  }
  if(e.key==='/'&&!typing&&wide.matches&&!document.querySelector('dialog:modal')){e.preventDefault();go(()=>cik.open());return}
  // Arrow keys move between answers. Enter still confirms, so a stray key cannot change the pathway.
  if(!typing&&(e.key==='ArrowDown'||e.key==='ArrowUp')&&document.body.dataset.view==='question'&&!document.querySelector('dialog[open]')){
   const list=[...$('companion').querySelectorAll('.choice')],at=list.indexOf(document.activeElement)
   if(at<0&&document.activeElement!==$('companion').querySelector('h1')&&document.activeElement!==document.body)return
   e.preventDefault();list[Math.max(0,Math.min(list.length-1,at+(e.key==='ArrowDown'?1:-1)))]?.focus()
  }
 }
 return {init,go,hub,panel,render,patient,med,guides:guides_,fold:setFold}
})()
