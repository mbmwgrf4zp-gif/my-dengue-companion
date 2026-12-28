const steps={},refs={},answers={},path=[]
let current='start',picks=[]
const textSafe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
function question(key,area,title,why,choices,next,multi=false,visual=null){steps[key]={area,title,why,choices:choices.split('|'),next,multi,visual}}
const which=(k,i)=>answers[k]?.includes(i),choose=(k)=>answers[k]?.[0],result=k=>'@'+k
const pickNext=(k)=>typeof steps[k].next==='function'?steps[k].next():Array.isArray(steps[k].next)?steps[k].next[choose(k)]:steps[k].next
function ref(k,title,source,lead,review,avoid,tool=6,visual=7){refs[k]=[title,source,lead,[['Review now',review],['Pitfall',avoid]],visual,tool]}
for(let [i,k] of ['shock','fluid','blood','urine','resp','hlh','recovery'].entries())refs[k]=bedside[i].filter((_,j)=>j!==1)
ref('comp','Possible compensated shock','Algorithm 2 · p. xv','Escalate and follow the compensated shock pathway immediately. Preserved systolic pressure can coexist with poor perfusion.','Check pulse volume, refill, skin temperature and pulse pressure. Review HCT, lactate and clinical response to initial resuscitation.','Avoid relying on systolic BP alone. Persistent instability needs urgent reassessment of the mechanism.',6,8)
ref('decomp','Possible decompensated shock','Algorithm 3 · p. xvi','Activate emergency resuscitation now. Follow the decompensated shock pathway with senior support.','Check perfusion, oxygenation, bleeding and haemodynamic response. Obtain investigations in parallel when feasible.','Do not wait for HCT or ultrasound to start emergency care. Reassess before repeating fluid.')
ref('uncertain','Circulatory state remains uncertain','§9.2 · Table 14','Repeat the rapid assessment at the bedside. Seek immediate senior review if instability is possible.','Check airway, breathing, mentation, refill, extremity temperature, pulse quality, blood pressure and current support.','Missing data cannot establish stability.',0,8)
ref('febrile','Review the febrile phase','§4.2 · §9','Review warning signs and plan the next assessment as fever settles.','Check oral tolerance, urine, abdominal symptoms, bleeding, HCT and platelet trajectory.','Defervescence can precede deterioration. Reassess immediately for new warning signs.',0,8)
ref('critical','Critical phase review','§4.2 · Table 14','Compare perfusion and ongoing support before and after the most recent intervention.','Review plasma leakage, HCT, urine, lactate, bleeding and fluid tolerance. Confirm the critical phase start on the chart.','A fluid allowance is not a volume target.',6,7)
ref('phaseUnknown','Phase remains uncertain','§4.2','Review the fever curve, examination and lab trends with a senior.','Check for leakage or deterioration as fever settles. Revisit the phase after the next observations.','Do not assign phase by illness day alone.',0,8)
refs.possibleCritical=['Possible critical phase · confirm clinically',...refs.critical.slice(1)]
refs.possibleRecovery=['Possible recovery · confirm clinically',...refs.recovery.slice(1)]
ref('major','Major bleeding','§9.4.2 · Algorithm 4','Activate local major bleeding and resuscitation pathways now. Involve senior staff and the blood bank.','Identify and control the source, assess circulation and arrange urgent blood support. Review FBC, PT, APTT and fibrinogen in parallel.','Do not wait for a fall in HCT to act on major bleeding.',2,10)
ref('tamponade','Possible cardiac tamponade','Algorithm 4 · p. xvii','Escalate for emergency expert assessment and treatment now.','Confirm haemodynamic compromise and echo findings with the appropriate team.','An effusion alone does not establish tamponade.')
ref('cardiac','Possible cardiac involvement','Cardiac complications · pp. 61–62','Review circulation and rhythm urgently if support is increasing.','Review ECG, cardiac biomarkers and bedside echo. Reconsider myocardial dysfunction and mixed shock.','A single normal investigation cannot exclude cardiac involvement.',6,12)
ref('neuro','Acute neurological deterioration','Neurological complications · pp. 63–64','Escalate now. Check airway, oxygenation, circulation and bedside glucose.','Review seizures, focal signs, sedation, electrolytes, liver and renal dysfunction and possible intracranial bleeding.','Do not attribute altered consciousness to dengue alone.',0)
ref('liver','Hepatic dysfunction','Hepatic complications · §9.4','Assess synthetic function, glucose, mentation and perfusion. Seek urgent specialist review for severe dysfunction.','Review INR, glucose, lactate, renal function, shock exposure, paracetamol exposure and other causes of hepatitis.','Transaminases alone cannot establish acute liver failure.',6,1)
ref('infection','Possible secondary infection','Algorithm 4 · p. xvii','Review for sepsis alongside dengue complications.','Assess infection sources, cultures, recent antibiotics and organ function. Escalate suspected sepsis promptly under local guidance.','Recurrent fever is not specific for HLH.',0)
ref('metabolic','Metabolic deterioration','§9.4.1','Review glucose, blood gas, electrolytes, circulation and renal function urgently.','Compare lactate, bicarbonate and pH with earlier samples and the response to intervention.','Do not equate every acidosis with volume depletion.',6,1)
ref('muscle','Possible myositis or rhabdomyolysis','Myositis · p. 64','Review weakness, respiratory effort and renal risk. Escalate progressive weakness or ventilatory compromise.','Check CK, potassium, renal function and urine output.','Review other explanations including electrolyte disturbance.',3,6)
const icons=['M2 12h5l3-8 4 16 3-8h5','M12 3v8m0-3L7 13m5-5 5 5M9 9C6 3 1 15 2 19q1 3 7-1V9m6 0q3-6 7 8 1 6-7 1Z','M12 3 2 21h20ZM12 10v4m0 3v.2','M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0m5 0 3 3 5-6','M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0m6-3a3 3 0 1 1 4 3q-1 0-1 2m0 3v.1']
const jump=(label,to)=>'<button onclick="follow(\''+to+'\')">'+label+'</button>',toolBtn=i=>'<button onclick="tool('+i+')">'+namesQuick[i]+' ↗</button>',diagram=i=>'<button onclick="guides.show('+i+')">Visual guide</button>'
let focused=false,ownsScreen=false
function leaveFocus(){
 focused=false
 document.body.classList.remove('answering')
 if(ownsScreen && document.fullscreenElement===document.documentElement){
   ownsScreen=false
   document.exitFullscreen().catch(()=>{})
 }
}
function enterFocus(){
 if(focused)return
 focused=true
 document.body.classList.add('answering')
 const root=document.documentElement
 if(document.fullscreenEnabled && !document.fullscreenElement && root?.requestFullscreen){
  try{
   root.requestFullscreen().then(()=>{
    ownsScreen=document.fullscreenElement===root
    if(!focused)leaveFocus()
   }).catch(()=>{})
  }catch{}
 }
}
function toggleFocus(){
 if(focused)leaveFocus()
 else enterFocus()
 bedsideHome()
}
document.addEventListener?.('fullscreenchange',()=>{
 if(ownsScreen&&!document.fullscreenElement){
   ownsScreen=false
   if(focused){leaveFocus();bedsideHome()}
 }
})
document.addEventListener?.('keydown',e=>{
 if(e.key==='Escape'&&focused&&!document.fullscreenElement&&!document.querySelector('dialog[open]'))toggleFocus()
})
// Each route keeps the colour and position of the answer that opened it.
function sceneKey(id,i){
 return (Object.keys(steps).indexOf(id)+1)*37+i*53
}
function colourFor(seed){
 return '--tone:'+(339+seed%24)+';--edge:'+(seed%2?82:18)+'%;--level:'+(10+seed%74)+'%;--turn:'+((seed%61)-30)+'deg;--offset:'+((seed%25)-12)+'%'
}
function clinicalPhoto(id){
 const key=id.replace(/^@/,'')
 if(/^(hct|blood|bleeding|major|coag|hlh|liver|synthetic|perfusionTrend)$/.test(key))return 'blood'
 if(/^(fluid|need|response|tolerance|balance|urine|recover|recovery|previous|resus|method|limits|monitor|congestion|leak)$/.test(key))return 'drip'
 if(/^(phase|fever|febrile|infection|phaseUnknown|critical|initial)$/.test(key))return 'aedes'
 return 'team'
}
function paintScene(seed){
 $('scene').setAttribute('style',colourFor(seed)+';--photo:url('+clinicalPhoto(current)+'.webp)')
}
function restoreScene(){
 const parent=path[path.length-1]
 const index=picks.length?picks[picks.length-1]:null
 paintScene(index!==null?sceneKey(current,index):parent&&answers[parent]?.length?sceneKey(parent,answers[parent].at(-1)):44)
}
function missing(){let el=$('library');el.innerHTML='<div class=row>'+backButton('closeLibrary()')+'<h2>Persistent instability</h2><i></i></div>'+refs.shock[3].map(([a,b])=>'<p><b>'+a+'</b><br>'+b+'</p>').join('')+'<p>Check the arterial signal, recent ventilation changes, drug delivery and infusion lines. Review cardiac function and fluid tolerance.</p>'+cpgPage(22);if(!el.open)el.showModal();el.scrollTop=0}
function closeLibrary(){$('library').close()}
function tool(i){if(focused)leaveFocus();closeLibrary();openTab(i)}
function libraryOpen(){
 let el=$('library')
 el.innerHTML='<div class=row>'+backButton('closeLibrary()')+'<h2>Tools</h2><i></i></div><input aria-label="Search tools and guides" id=look type=search placeholder="Search HCT, bleeding, HLH…" oninput="filterLibrary()"><div id=matches></div>'
 if(!el.open)el.showModal();filterLibrary();el.scrollTop=0
}
function filterLibrary(){
 let val=$('look').value.trim().toLowerCase(),list=[],add=(title,hint,fn)=>{if((title+' '+hint).toLowerCase().includes(val))list.push('<button class=choice '+(fn.startsWith('roundUI.')?'data-round ':fn.startsWith('roundsGuide.')?'data-review ':'')+'onclick="'+fn+'">'+title+'<span class=arrow>›</span></button>')}
 ;[1,7,2,3,4,6,0,5].forEach(i=>add(namesQuick[i],['pressure triage','weight quota infusion','haematocrit hematocrit','oliguria','hscore ferritin','recovery','ABG PEEP PPV VTI echo FloTrac','blood bleeding transfusion PRBC packed red cells FFP plasma platelet cryoprecipitate fibrinogen ROTEM TEG'][i],'tool('+i+')'))
 add('Medications','dexamethasone drugs noradrenaline dose infusion steroid','closeLibrary();meds.open()')
 roundUI.add(add)
 roundsGuide.add(add)

 for(let k of ['comp','decomp','shock','fluid','blood','urine','resp','hlh','recovery','cardiac','neuro','liver','muscle','infection','metabolic','critical','febrile'])add(refs[k][0],refs[k].flat(2).join(' ')+(k==='blood'?' FFP platelet cryoprecipitate transfusion INR':''),"closeLibrary();openReference('@"+k+"')")
 add('Visual teaching guides','waveform arterial ultrasound PLR','closeLibrary();guides.show(0)')
 guides.topics.forEach((t,i)=>add(t+' trend · Example','chart graph bars','closeLibrary();guides.show('+(13+i)+')'))
 $('matches').innerHTML=(list.join('')||'<p>No matching card. Check the full guideline.</p>')+'<p><a target=_blank rel=noopener href="'+book+'">Full adult dengue CPG ↗</a></p>'
}
const menu=['Warning signs without shock','Compensated shock','Decompensated shock','Persistent or recurrent shock','Suspected bleeding','Organ dysfunction','Further fluid?','Recovery','Unsure, guide me']
const destinations=['b2','cStage','dStage','mechanism','bleeding','organ','need','recover','rapid']
const yesNo='Yes|No|Uncertain',direction='↑ Rising|→ Stable|↓ Falling|Unknown'
question('start','Adult dengue','What are you managing?','',menu.join('|'),destinations)
const detail={},plans={}
function ask(id,title,options,to,page,hint='',compare='',multi=false){
 question(id,'',title,hint,options,to,multi,null)
 detail[id]={page,section:-7,compare:compare?compare.split(' '):[]}
}
function plan(id,title,page,lead,review='',dose=null,next=''){
 const fluid=id==='cColloid'?'IV colloid':['dPending','dContinue'].includes(id)?'IV crystalloid OR IV colloid (one only)':['bInitial','bIncrease','bStep','bLow','cInitial','cPending','cContinue','cBetter','dInitial','dBetter'].includes(id)?'IV crystalloid':''
 plans[id]={title,page,lead,review,dose,next,fluid}
}
const perf='Compare circulation, capillary refill, mental state, vital signs and urine output before and after treatment.'
const signs='Worsening at defervescence, severe abdominal pain or tenderness, persistent vomiting, lethargy or restlessness, fluid accumulation, postural hypotension, hepatomegaly, bleeding, reduced urine or rising HCT with rapidly falling platelets.'
ask('rapid','Most urgent finding?','Poor perfusion|Respiratory distress|Major bleeding|Altered consciousness|No obvious instability|Uncertain',['bp','@resp','@major','@neuro','warning','@uncertain'],71,perf,'pp lac urine')
ask('bp','Systolic pressure maintained?',yesNo,['cStage','dStage','@uncertain'],71,'Assess against baseline, perfusion and current vasoactive support.','pp press')
ask('warning','Any warning signs?',yesNo,['phase','phase','@uncertainSigns'],32,signs,'hct plt urine')
ask('phase','Clinical phase?','Febrile|Critical|Recovery|Uncertain',()=>which('warning',0)?(which('phase',1)?'b2':'@uncertainSigns'):['@febrile','@critical','recover','@phaseUnknown'][choose('phase')],32,'Review defervescence, leakage and resolution of organ dysfunction.')
plan('uncertainSigns','Warning sign review',32,'Review warning signs and disease phase. Recheck perfusion and assess for severe dengue before applying the critical phase pathway for warning signs without shock.',signs)
ask('b2','Critical phase with warning signs and no shock?',yesNo,['bStage','@uncertainSigns','@uncertainSigns'],19,signs)
ask('bStage','What fluid so far?','Oral fluids only or IV not started|After 3–5 mL/kg/h for 1 h|After 2–3 mL/kg/h for 1–2 h|After increase to 5–7 mL/kg/h|Other or unclear',['oral','bFirst','bSecond','bHigh','@bReview'],19,'Count oral and IV intake together over the 48-hour window.')
ask('oral','Drinking at least 1–2 mL/kg/h?',yesNo,['@oral','@bInitial','@bReview'],66,'Review oral intake, losses and hydration.')
plan('oral','Oral intake',66,'Encourage oral intake as tolerated. Review hydration, warning signs and the 48-hour fluid quota.','Reassess the need for IV fluid with clinical change.')
const quotaNote='Include oral and IV fluids in the 48-hour M+5% quota. Check FBC every 4–12 h in the critical phase.'
plan('bReview','Check fluid given so far',19,'Confirm the current regimen, fluid balance and perfusion before choosing a rate.',quotaNote)
plan('bInitial','Warning signs, no shock: first fluid',19,'IV crystalloid for 1 hour. Reassess at 1 hour or sooner if deterioration occurs.',quotaNote,[3,5,'1 h'],'bFirst')
for(const id of ['bFirst','bSecond','bHigh'])ask(id,id==='bHigh'?'Clinical and laboratory improvement?':'Clinical improvement?',yesNo,[id==='bSecond'?'@bLow':'@bStep','bShock','@bReview'],19,perf,'pp urine hct lac')
ask('bShock','Shock present?','Compensated|Decompensated|Persistent|No shock|Uncertain',null,19,perf,'pp lac')
steps.bShock.next=()=>['cStage','dStage','mechanism',answers.bHigh?'@bReview':'@bIncrease','@uncertain'][choose('bShock')]
plan('bIncrease','Warning signs, no shock: not improving',19,'Check FBC, VBG and lactate. The algorithm increases crystalloid while awaiting results. Titrate on review.',quotaNote,[5,7,'until results and reassessment'],'bHigh')
plan('bStep','Warning signs, no shock: improving, reduce fluid',19,'Reassess after 1–2 hours or earlier if the condition changes.',quotaNote,[2,3,'1–2 h'],'bSecond')
plan('bLow','Warning signs, no shock: still improving',19,'Reduce to maintenance or the rate below. Stop IV fluid if oral intake is adequate.',quotaNote,[1,2,'review with oral intake'])
const bloods41='FBC/HCT, renal and liver profiles, glucose, coagulation, CK, lactate, bicarbonate and crossmatch.',after41='Reassess clinical response after each intervention.'
const baseline='Before resuscitation where feasible, obtain '+bloods41+' '+after41
for(const [x,p] of [['c',20],['d',21]]){
 const c=x==='c',name=c?'Compensated':'Decompensated'
 ask(x+'Stage',name+' shock · treatment stage?',c?'Not started|First crystalloid underway|After first crystalloid|After second crystalloid|After colloid|Persistent or recurrent shock|Other or unclear':'Not started|First bolus underway|After first bolus|After second bolus|Persistent or recurrent shock|Other or unclear',
 ['@'+x+'Initial','@'+x+'Monitor',x+'First',x+'Second',...(c?['cThird']:[]),'mechanism','@uncertain'],p,c?'Reduced perfusion with maintained systolic pressure.':'Hypotension with reduced perfusion.','pp urine lac')
 plan(x+'Initial',name+' shock',p,c?'IV crystalloid. Review response at 1 hour or earlier if unstable.':'IV crystalloid bolus. Review response immediately after the bolus.',baseline,c?[10,10,'1 h']:[20,20,'15–30 min',true],x+'First')
 plan(x+'Monitor','Resuscitation in progress',p,'Review the volume already given and the current response. Avoid duplicating the initial regimen.',perf,null,x+'First')
 for(const stage of ['First','Second',...(c?['Third']:[])]){
 const first=stage==='First'
 ask(x+stage,'Response to '+(first?'first crystalloid':stage==='Third'?'colloid':c?'second crystalloid':'second bolus')+'?','Improved|Unchanged|Worse|Recurrent shock|Uncertain',()=>which(x+stage,0)?'@'+x+'Better':which(x+stage,2)||which(x+stage,3)?'mechanism':which(x+stage,4)?'@uncertain':first?x+'Hct':c&&stage==='Second'?'cRepeat':'mechanism',p,perf,'pp urine lac press')
 }
 ask(x+'Hct','Repeat HCT vs baseline?','↑ ≥20%|↓ ≥20%|Change <20% either way|Pending|Baseline unavailable',()=>['@'+x+'Continue','@occult',c?'@cContinue':'mechanism','@'+x+'Pending','@noBase'][choose(x+'Hct')],p,'Relative change from the relevant baseline. Repeat HCT and review the second fluid intervention while awaiting results.','hct')
 const second=c?'Algorithm 2 specifies another crystalloid infusion at 10 mL/kg/h.':'Algorithm 3 specifies a second crystalloid or colloid bolus of 10–20 mL/kg.'
 plan(x+'Pending','Repeat HCT pending',p,second+' Check fluid already given and reassess while awaiting HCT.',perf,c?[10,10,'while awaiting HCT']:[10,20,'while awaiting HCT; 30–60 min if continued',true],x+'Hct')
 plan(x+'Continue','Review second '+(c?'crystalloid infusion':'bolus'),p,'Continue the second intervention if already underway. '+(c?'Crystalloid.':'Crystalloid or colloid.')+' Check what has already been given before proceeding.',perf,c?[10,10,'reassess response']:[10,20,'½–1 h',true],x+'Second')
 plan(x+'Better',name+' shock · improving',p,(c?'IV crystalloid. If improving after colloid, switch back to crystalloid.':'IV crystalloid after response to resuscitation.')+' Reassess before each reduction.',(c?'If improvement continues, 3–5 mL/kg/h for 2–4 h, then 2–3 mL/kg/h for 2–4 h. HCT every 4–6 h.':'If improvement continues, 5–7, then 3–5, then 2–3 mL/kg/h for 2–4 h each. HCT every 2–4 h or sooner if indicated.')+' Review HCT rise ≥20% for leakage and falling HCT for bleeding. Consider stopping IV fluids at 48 h of leakage. Recurrent shock → Algorithm 4.',c?[5,7,'1–2 h']:[10,10,'1 h'],'mechanism')
}
ask('cRepeat','After the second crystalloid, what is the current status?','Significant bleeding suspected|Still compensated; repeat HCT and assessment do not suggest significant bleeding|Bleeding uncertain|Now hypotensive with poor perfusion|Shock status uncertain',['@occult','@cColloid','@occult','dStage','@uncertain'],20,'Repeat HCT now. A fall of ≥20% triggers the bleeding branch; any fall with ongoing instability may indicate concealed bleeding.','hct')
plan('cColloid','Next fluid · IV colloid',20,'Repeat HCT now. IV colloid applies only if shock remains compensated after the second crystalloid. If HCT has fallen ≥20% from baseline or significant bleeding is suspected, follow the bleeding pathway instead.',perf,[10,20,'1 h'],'cThird')
plan('noBase','Baseline unavailable',77,'Review perfusion, serial HCT and bleeding. The percentage branch requires a reliable baseline.','Assess persistent shock with POCUS and haemodynamics.',null,'mechanism')
plan('occult','Possible significant bleeding',77,()=>which('dHct',1)?'Algorithm 3 · Consider significant occult or overt bleeding. Initiate transfusion with packed red cells and/or blood components. Evaluate concurrent shock mechanisms with POCUS and haemodynamics.':'Assess for occult or overt blood loss, crossmatch and review transfusion requirements.','Review coagulation and source of bleeding. Assess concurrent shock mechanisms.',null,'mechanism')
ask('mechanism','What does POCUS and haemodynamic assessment suggest?','Hypovolaemic|Distributive|Cardiogenic|Obstructive|Undetermined',()=>mechanismNext(-1),22,'If deterioration is ongoing, call ICU/senior help, recheck BP and perfusion, obtain HCT and crossmatch if bleeding is suspected; perform heart, lung and abdominal POCUS in parallel. Do not automatically repeat fluid. Select all likely mechanisms.','vti co press',true)
const causes=['loss','distribution','pump','obstruction']
function mechanismNext(i){
 const next=causes.find((k,j)=>j>i&&which('mechanism',j))
 return next||'@mixed'
}
;['Bleeding|Plasma leakage|Both|Unclear','Sepsis|Cytokine storm|Acute liver failure|Multiple or unclear','Myocardial dysfunction|Arrhythmia|Both|Unclear','Suspected tamponade|Other or unclear'].forEach((opts,i)=>ask(causes[i],['Likely volume loss?','Likely distributive cause?','Cardiac finding?','Evidence of tamponade?'][i],opts,()=>mechanismNext(i),22,'Review for concurrent mechanisms.',i===0?'hct pp urine':'co vti press'))
function mechanismSummary(){
 const parts=[
 ['Identify the bleeding source, check coagulation and assess blood component needs.','Review leakage on ultrasound or chest imaging and reassess fluid requirement.','Assess blood loss, coagulation, transfusion needs and ongoing leakage together.','Differentiate concealed blood loss from leakage.'],
 ['Review infection source, antibiotics and vasopressor support.','Review vasopressor support and the CPG discussion of cytokine storm.','Review supportive care for acute liver failure and vasopressor requirements.','Review sepsis, cytokine storm and acute liver failure.'],
 ['Review ventricular function and inotrope requirements.','Review rhythm and targeted anti-arrhythmic management.','Review rhythm and myocardial function together.','Assess myocardial function and rhythm.'],
 ['Urgent expert assessment for pericardiocentesis.','Evaluate for mechanical obstruction.']]
 return causes.map((k,i)=>answers[k]?'<b>'+shown(k)+'</b> · '+parts[i][choose(k)]:'').filter(Boolean).join('<br>')||'Use POCUS and haemodynamic assessment to identify the shock mechanism and fluid requirement. Consider mixed shock.'
}
plan('mixed','Persistent or recurrent shock',22,mechanismSummary,'Reassess perfusion and haemodynamics after each intervention.')
ask('bleeding','Bleeding concern?','Major or ongoing|Possible or concealed|Falling HCT without visible loss|Uncertain',['@major','hct','hct','hct'],77,'Review visible and concealed losses, fluid exposure and perfusion.')
ask('hct','HCT trajectory?',direction,'perfusionTrend',77,'Compare HCT with the pre-fluid value and the current clinical course.','hct plt')
ask('perfusionTrend','Perfusion after fluid replacement?','Improving|Stable|Persistent shock or deterioration|Insufficient data',()=>which('perfusionTrend',2)||which('bleeding',1)||which('hct',2)&&which('perfusionTrend',1)?'@occult':'hidden',77,perf,'pp urine lac be')
ask('hidden','Clues to occult bleeding?','HCT falls without clinical improvement|HCT lower than expected in shock|Severe acidosis and organ dysfunction despite fluid|None apparent|Uncertain',()=>choose('hidden')<3||which('perfusionTrend',2)||which('bleeding',1)||which('hct',2)&&which('perfusionTrend',1)?'@occult':'@bloodReview',77,'Interpret these findings in the context of adequate fluid replacement.','hct lac be')
plan('bloodReview','Bleeding review',77,()=>shown('hct')+' HCT · '+shown('perfusionTrend')+'. Review changes against fluid exposure and ongoing losses. HCT alone cannot exclude bleeding.','Reassess haemodynamics, metabolic acidosis and organ function if uncertainty persists.')
ask('need','Evidence of hypoperfusion?',yesNo,['response','@indication','@uncertain'],71,perf,'pp urine lac press')
plan('indication','Review fluid indication',71,'No hypoperfusion reported. Review intake, losses and congestion before further fluid.','A positive dynamic test alone does not establish a fluid requirement.')
ask('response','Fluid responsive?','Likely|Unlikely|Uncertain, choose a test',['tolerance','tolerance','intubated'],74,'Use a valid dynamic assessment in shock.','co sv vti')
const dynamic='For shock assessment only. Check test conditions and measurement quality.'
ask('intubated','Intubated?',yesNo,['passive','@plr','@plr'],74,dynamic)
ask('passive','Fully passive ventilation?',yesNo,['sinus','@plr','@plr'],74,dynamic)
ask('sinus','Sinus rhythm?',yesNo,['tidal','@eeot','@plr'],74,dynamic)
ask('tidal','Tidal volume >8 mL/kg?',yesNo,['@variation','@challenge','@eeot'],74,'Review current settings. This is a test selection criterion, not a ventilation target.')
for(const [key,test] of Object.entries({plr:'PLR with direct CO or SV measurement.',eeot:'PLR with direct CO or SV measurement, or end-expiratory occlusion testing.',challenge:'PLR with direct CO or SV measurement, EEOT or change in PPV with PLR or a tidal volume challenge.',variation:'Consider PPV, SVV or LVOT VTI variation if test conditions are valid.'}))plan(key,'Dynamic assessment · Figure 13',74,test,'Review fluid tolerance separately.',null,'dynamicResult')
ask('dynamicResult','Dynamic test response?','Likely responsive|Unlikely responsive|Indeterminate','tolerance',74,dynamic,'co sv vti')
ask('tolerance','Fluid intolerance?',yesNo,'previous',75,'Review oxygen needs, lung ultrasound and venous congestion.','fio peak plat')
ask('previous','Response to previous fluid?','Sustained improvement|Transient improvement|No improvement|Deterioration|No prior fluid|Unknown','@fluidReview',71,perf,'pp urine lac')
plan('fluidReview','Further fluid',74,()=>[1,2,3].includes(choose('previous'))?'Review bleeding, leakage and mixed shock before further fluid.':which('tolerance',0)?'Review congestion and cardiopulmonary function before further fluid.':which('tolerance',1)&&(choose('dynamicResult')??choose('response'))===0?'Review the applicable shock algorithm and reassess after each intervention.':'Recheck flow response, congestion and alternative causes of hypoperfusion before further fluid.',()=>[shown('dynamicResult' in answers?'dynamicResult':'response'),'Intolerance · '+shown('tolerance'),shown('previous')].join(' · '),null,'mechanism')
const organs=['cardiac','neuro','liver','urine','hlh','metabolic','muscle','infection','resp']
ask('organ','Which organ or concern?','Cardiac|Neurological|Liver|Kidney|Possible HLH|Metabolic|Muscle injury|Secondary infection|Respiratory',()=>organs[choose('organ')]+'Check',81,'Choose the most pressing concern.')
const checks=[
 ['Cardiac finding?',84,'Ventricular dysfunction|New arrhythmia|Shock disproportionate to leakage|Unclear','Echo and haemodynamics|ECG and rhythm|Myocardial dysfunction and other shock mechanisms|ECG, echo and perfusion','co vti press'],
 ['Neurological finding?',85,'Altered consciousness|Seizure|Focal deficit|Weakness','Airway, glucose and metabolic causes|Airway and seizure management|Intracranial bleeding and focal pathology|Neuromuscular and respiratory function',''],
 ['Hepatic concern?',83,'Rising transaminases|Coagulopathy|Hypoglycaemia or altered mentation|Unclear','Enzyme trajectory and perfusion|Synthetic function and bleeding|Acute liver failure and glucose|Liver profile and synthetic function','lac'],
 ['Renal concern?',88,'Falling urine output|Rising creatinine|Overload|Acidosis or electrolyte disturbance','Perfusion and urine trend|Renal trajectory and exposures|Congestion and cumulative balance|Urgent renal support indications','urine be'],
 ['Features suggesting HLH?',85,'Persistent or recurrent fever|Progressive cytopenias|Rising ferritin|Multiple features or uncertain','Fever course and infection|Serial blood counts and HScore|Ferritin trajectory and HScore|HScore and concurrent infection','plt'],
 ['Metabolic concern?',89,'Acidosis|Glucose abnormality|Electrolyte disturbance|Unclear','Perfusion, lactate and blood gas|Repeat glucose and hepatic function|Electrolytes and renal function|Blood gas, electrolytes and glucose','lac be'],
 ['Muscle involvement?',86,'Weakness|CK rising or dark urine|Respiratory weakness','Muscle power and CK|Renal function and electrolytes|Ventilation and respiratory muscle function','urine'],
 ['Infection concern?',22,'New source|Recurrent fever|Shock','Source and cultures|Secondary infection and HLH|Sepsis and concurrent shock mechanisms','lac press']]
checks.forEach(([title,p,opts,focus,metrics],i)=>{
 const k=organs[i]
 ask(k+'Check',title,opts,()=>i===7&&which('infectionCheck',2)?'mechanism':'@'+k,p,'Compare with the previous assessment.',metrics)
})
ask('respCheck','Respiratory change?','Increasing oxygen requirement|Increased work of breathing|Worse gas exchange|Unclear','lung',87,'Review oxygenation and work of breathing immediately.','fio')
ask('lung','Main respiratory finding?','Congestion or diffuse B-lines|Pleural effusion|Focal changes|Uncertain','ventilated',87,'Compare fluid balance, lung imaging and cardiac findings.')
ask('ventilated','Invasive ventilation?',yesNo,['airway','@resp','@resp'],87,'Review ventilation and oxygenation.')
ask('airway','ICU adjunct · airway pressure trend?','Ppeak rising alone|Ppeak and Pplat rising|Neither rising|Unknown','@resp',87,'Compare at similar settings with a valid plateau.','peak plat')
ask('recover','Clinical condition and appetite improving?',yesNo,['diuresis','@reviewRecovery','@reviewRecovery'],32,'Review the fever curve and improvement in symptoms.')
ask('diuresis','Diuresis with stable perfusion?',yesNo,['counts','@reviewRecovery','@reviewRecovery'],33,perf,'urine pp')
ask('counts','HCT stabilising and platelets rising?',yesNo,['normalising','@reviewRecovery','@reviewRecovery'],33,'Review serial results.','hct plt')
ask('normalising','Organ function normalising?','Yes or no dysfunction|No|Uncertain',['balance','@reviewRecovery','@reviewRecovery'],33,'Review trends in organ support.')
ask('balance','Fluid accumulation or rising oxygen needs?',yesNo,['@overload','@recovering','@reviewRecovery'],74,'Review intake, urine output and respiratory status.','fio urine')
plan('reviewRecovery','Recovery uncertain',33,'Review ongoing leakage, bleeding, perfusion and organ dysfunction before de-escalation.','Check fluid balance and oxygen requirements.')
plan('overload','Review congestion',74,'Review oxygenation, lung ultrasound and cumulative balance alongside ongoing IV fluid requirements.','Reassess the clinical phase and organ support.')
plan('recovering','Recovery review',33,'Review oral intake, cumulative balance and whether IV fluids are still needed.','Confirm sustained improvement. Discharge criteria require a separate assessment.')
const pages={comp:20,decomp:21,shock:22,major:77,tamponade:22,fluid:74,blood:77,resp:87,cardiac:84,neuro:85,liver:83,urine:88,hlh:85,metabolic:89,muscle:86,infection:22,recovery:32,possibleRecovery:32,critical:32,febrile:32,phaseUnknown:32,uncertain:71}

function advice(k){
 if(k==='resp')return 'Assess airway, oxygenation and ventilation now. Review fluid accumulation and respiratory support.'
 if(k==='uncertain')return 'Reassess circulation, support and perfusion before selecting a shock pathway.'
 if(k==='major')return 'Activate the local major haemorrhage pathway. Review source control, crossmatch and blood component requirements.'
 if(k==='neuro')return 'Assess airway, glucose, circulation and acute neurological causes immediately.'
 if(k==='hlh')return 'Review the HScore and serial findings. Early incomplete criteria do not exclude HLH.'
 return refs[k][2]
}
const units={hct:'HCT (%)',plt:'Platelets (×10⁹/L)',lac:'Lactate (mmol/L)',be:'Base excess (mmol/L)',pp:'Pulse pressure (mmHg)',urine:'Urine (mL/kg/h)',press:'Noradrenaline (µg/kg/min)',fio:'FiO₂ (%)',peak:'Ppeak (cmH₂O)',plat:'Pplat (cmH₂O)',vti:'LVOT VTI (cm)',sv:'Stroke volume (mL)',co:'Cardiac output (L/min)'}
const safeTitle={resp:'Respiratory review',urine:'Kidney review',blood:'Bleeding and HCT review',hlh:'Possible HLH',shock:'Persistent shock',fluid:'Further fluid',recovery:'Recovery review'}
let pairs={},older={},former={},carry={},priorAnswers={},reviewing=false,reference='',editing=false
const shown=(k,a=answers)=>a[k].map(i=>steps[k].choices[i]).join(', ')
function difference(k){
 const [x,y,h]=pairs[k]||[]
 if(k==='hct'&&[x,y].some(z=>z!==''&&z!=null&&!(+z>1&&+z<=100)))return 'Check HCT in % (e.g. 40 and 48).'
 if(!x||!y)return ''
 if(![x,y].every(z=>Number.isFinite(+z)&&(k==='be'||+z>=0)&&(!['hct','fio'].includes(k)||+z<=100))||h&&!(+h>0))return 'Check values, units and interval.'
 const d=+y-x,round=z=>+z.toPrecision(4)
 return textSafe(x)+' → '+textSafe(y)+' · Δ '+(d>0?'+':'')+round(d)+(k==='hct'||k==='fio'?' points':'')+(+x>0&&k!=='be'?' ('+round(100*d/x)+'% relative)':'')+(h?' · '+h+' h':'')
}
function comparison(k){
 let a=pairs[k]||[],prev=older[k]
 return '<fieldset><legend>'+units[k]+'</legend>'+(prev&&!a.length?'<button onclick="reusePair(\''+k+'\')">Use previous '+textSafe(prev[1]||prev[0])+' as baseline</button>':'')+'<div class=pair>'+[k==='hct'&&['cHct','dHct','cRepeat'].includes(current)?'Baseline':k==='hct'?'Pre-fluid':'Previous','Current','Hours'].map((s,i)=>'<label>'+s+'<input type=number step=any inputmode="'+(k==='be'?'text':'decimal')+'" value="'+textSafe(a[i]||'')+'" oninput="setPair(\''+k+'\','+i+',this.value)"></label>').join('')+'</div><output id="diff-'+k+'">'+difference(k)+'</output></fieldset>'
}
function setPair(k,i,x){
 if(k==='hct'&&i<2){writeHct44(i,x);repeat41=null}
 else (pairs[k]??=[])[i]=x
 $('diff-'+k).textContent=difference(k)
}
function percent44(x){const a=String(x??'').trim().replace(',','.');return /^\d+(?:\.\d+)?$/.test(a)&&Number.isFinite(+a)?+a:NaN}
function syncHct44(){
 const convert=x=>x==null||x===''?'':Number.isFinite(percent44(x))?String(Number((percent44(x)*(+v.unit===1?100:1)).toFixed(9))):String(x)
 const old=pairs.hct||[]
 const a=[convert(v.base),convert(v.cur),old[2]]
 if(a[0]!==''||a[1]!=='')pairs.hct=a
 else delete pairs.hct
 repeat41=null;v.hctEdited44=true
}
function writeHct44(i,x){
 const p=percent44(x),raw=String(x??'').trim(),k=i===0?'base':'cur'
 // Questionnaire inputs are explicitly percentages; keep invalid data visible, not silently converted.
 const valid=Number.isFinite(p)&&p>1&&p<=100
 v.hctEdited44=true
 v[k]=raw===''?'':valid?String(Number((p/(+v.unit===1?100:1)).toFixed(9))):'invalid'
 ;(pairs.hct??=[])[i]=valid?String(p):raw
 // An invalid number under the alternate unit must never look valid in the main tool.
 if(!valid&&raw!==''&&+v.unit===1)v[k]='invalid'
}
function hctBranch44(k){
 const id=path.filter(x=>['cHct','dHct','hct','cRepeat'].includes(x)).at(-1)
 if(!id)return null
 // Never reinterpret a new sample as though a prior fluid stage had not occurred.
 const later=path.slice(path.indexOf(id)+1)
 if(later.some(x=>['cStage','dStage','cSecond','dSecond','cThird','mechanism'].includes(x)))return null
 return id
}
function hctConflict44(k){
 const id=hctBranch44(k)
 const [a,b]=pairs.hct||[]
 const invalid=difference('hct').startsWith('Check')
 if(!id&&k!=='cColloid')return null
 if(invalid)return {id,reason:'The HCT values or units are invalid.'}
 if(!(a&&b))return (a||b||v.hctEdited44)&&id&&choose(id)<3?{id,reason:'Both baseline and current HCT are needed to reconcile the selected trend.'}:null
 const d=Number((100*(+b- +a)/+a).toFixed(9))
 if(k==='cColloid'&&d<=-20)return {id:'cRepeat',choice:0,reason:'The HCT has fallen by at least 20% from baseline. Assess concealed or overt bleeding now.'}
 if(!id||id==='cRepeat')return null
 const c=id==='hct'?(d>0?0:d<0?2:1):(d>=20?0:d<=-20?1:2)
 return c!==choose(id)?{id,choice:c,reason:'The entered HCT does not match the earlier answer.'}:null
}
function reconcileHct44(id,i){
 if(!steps[id]||!path.includes(id)||!steps[id].choices[i])return
 const at=path.indexOf(id)
 for(const k of path.splice(at))delete answers[k]
 current=id;carry={};invalidateClinical44();answer(i)
}
function guardHtml44(conflict){
 if(!conflict)return ''
 const {id,choice,reason}=conflict
 return '<div class="alert"><strong>Reconcile HCT before further treatment</strong><p>'+reason+' Recheck perfusion, bleeding and the volume already given now. Crossmatch if significant bleeding is suspected. For significant bleeding, control the source and initiate PRBC 5–10 mL/kg; do not wait for a marked HCT fall.</p>'+
 (id&&choice!=null?'<button class="action" onclick="reconcileHct44(\''+id+'\','+choice+')">Confirm at the same treatment stage: '+steps[id].choices[choice]+'</button>':'<p>Correct the values and units below.</p>')+'</div>'
}
function invalidateClinical44(){
 repeat41=null;keepIntake45()
 // These values are specific to a test or treatment stage; keep measurements in shared v.
 for(const k of ['flowBefore','flowAfter','testName','ppv44','svv44','vti44','challengeBefore','challengeAfter','qused'])delete clinical43[k]
}
function reusePair(k){const x=older[k][1]||older[k][0];if(k==='hct'){writeHct44(0,x);writeHct44(1,'')}else pairs[k]=[x];bedsideHome();$('compare').open=true}
const measurementKeys=new Set('sbp dbp hr crt ml hours base cur plt ast alt map cvp na ph co2 o2 fio bic be lac hb sat scv ven vt pbw rr peak plat peep ppv pmax pmin svv co ci sv svi svr svri vti ivcmax ivcmin creat wbc anc ferr tg fib'.split(' '))
function archiveReadings(){
 repeat41=null;keepIntake45()
 clinical43={}
 const oldUnit=v.unit||0
 const latest=Object.fromEntries(Object.entries(pairs).filter(([k,a])=>a.some(Boolean)&&!difference(k).startsWith('Check')))
 if(Object.keys(latest).length)older=latest
 pairs={}
 const previousForm=former
 former={}
 for(const [k,val] of Object.entries(v)){
 if(patient45.includes(k))continue
 if(val!==''&&names[k]&&Number.isFinite(+val)&&measurementKeys.has(k))former[k]=val
 delete v[k]
 }
 if(!Object.keys(former).length)former=previousForm
 else if(former.base||former.cur)former.unit=oldUnit
 v.time=v.when=now()
 $('form').innerHTML='';$('flags').innerHTML='';$('result').innerHTML=''
}
function previousReadings(){
 let list=Object.entries(older).map(([k,a])=>units[k]+' · '+textSafe(a[1]||a[0])).concat(Object.entries(former).filter(([k])=>k!=='unit').map(([k,x])=>textSafe(names[k])+' · '+textSafe(x)+(['base','cur'].includes(k)?(+former.unit===1?' L/L':'%'):'')))
 return list.length?'<details class=help><summary>Previous measurements</summary><p>'+list.join('<br>')+'</p>Reference only. Confirm before reuse.</details>':''
}
function restart(){
 keepIntake45();clinical43={}
 undo40=null
 leaveFocus()
 archiveReadings()
 for(const k of Object.keys(answers))delete answers[k]
 carry={};priorAnswers={};reviewing=editing=false;reference='';path.length=0;current='start';bedsideHome()
}
function backQ(){
 if(undo40)return restore40()
 if(reference){reference='';return bedsideHome()}
 if(reviewing){reviewing=false;return bedsideHome()}
 if(!path.length)return
 invalidateClinical44();carry={};delete answers[current];current=path.pop()
 if(current==='start'){delete answers.start;leaveFocus()}
 bedsideHome()
}
function advance(to){
 while(steps[to]&&carry[to]){
 answers[to]=carry[to];delete carry[to];path.push(to);to=pickNext(to)
 }
 current=to
 if(!steps[to])carry={}
 bedsideHome()
}
function answer(i){
 if(flowClash45(current,i))return
 undo40=null
 if(current==='start'){enterFocus();priorAnswers={}}
 if(['cHct','dHct','hct','cRepeat'].includes(current))v.hctEdited44=false
 if(current==='cRepeat')v.hctSeen45=(pairs.hct||[])[1]||''
 answers[current]=[i];path.push(current);advance(pickNext(current))
}
function reviewAnswers(edit){
 reviewing=true;editing=edit;bedsideHome()
}
function applyReview(changed){
 const n=path.findIndex(k=>changed.includes(k))
 priorAnswers={...answers}
 if(n>0&&editing)invalidateClinical44()
 if(!editing&&n>0)archiveReadings()
 reviewing=editing=false
 if(n<=0)return bedsideHome()
 current=path[n]
 for(const k of path.splice(n))delete answers[k]
 carry={};enterFocus();bedsideHome()
}
var undo40=null
function revisit40(k){
 if(!reviewing||path.indexOf(k)<1)return
 undo40={repeat41,clinical43:{...clinical43},current,path:path.slice(),answers:{...answers},pairs:JSON.parse(JSON.stringify(pairs)),older,former,priorAnswers,values:{...v},editing}
 applyReview([k])
}
function restore40(){
 const old=undo40
 undo40=null
 for(const obj of [answers,v])for(const k of Object.keys(obj))delete obj[k]
 Object.assign(answers,old.answers);Object.assign(v,old.values)
 path.splice(0,path.length,...old.path)
 repeat41=old.repeat41;clinical43=old.clinical43;current=old.current;pairs=old.pairs;older=old.older;former=old.former;priorAnswers=old.priorAnswers
 leaveFocus();reviewAnswers(old.editing)
}
function reviewPanel(){
 return '<h1 tabindex="-1">'+(editing?'Edit answers':'What has changed?')+'</h1><p>Tap the first answer to change. Later questions will be asked again.'+(editing?'':' Previous readings will be archived.')+'</p>'+path.slice(1).map(k=>'<button class="revisit40" onclick="revisit40(\''+k+'\')"><span>'+steps[k].title+'<b>Previous · '+shown(k)+'</b></span><span aria-hidden="true">›</span></button>').join('')+'<button class=link onclick="backQ()">Cancel</button>'
}
function guided40(k){
 const map={
 '-1':'rapid organ neuroCheck bleeding hidden','-2':'phase recover','-4':'warning b2','-5':'oral',
 '-7':'bStage cHct dHct cRepeat hct counts liverCheck hlhCheck muscleCheck normalising',
 0:'bp bFirst bSecond bHigh bShock cStage dStage cFirst dFirst cSecond dSecond cThird perfusionTrend need distribution infectionCheck',
 1:'respCheck metabolicCheck',2:'intubated passive tidal ventilated airway',3:'sinus',
 4:'cardiacCheck mechanism pump obstruction loss tolerance lung',5:'response dynamicResult previous',6:'diuresis balance urineCheck'
 }
 const j=Number(Object.keys(map).find(i=>map[i].split(' ').includes(k))??7)
 const label=j<0?['Urgent findings','Timing and phase','','Warning signs','Risk and oral intake','','HCT and blood tests'][-j-1]:getSections()[j][0]
 return '<button class="walkLink guide40" onclick="walkOpen('+(j<0?'0,'+(-j-1):'6,'+j)+')">Assess · '+label+' ›</button>'
}
function stage40(id){
 const q=steps[id]
 if(q.multi)return '<section class="stage40"><h2>If shock persists or recurs</h2><p>Select the mechanisms suggested by current POCUS and haemodynamics.</p><div id="stageMechanism44">'+q.choices.map((label,i)=>'<button aria-pressed="false" onclick="stagePick44(this,'+i+')">'+label+'</button>').join('')+'</div><button class="action" id="stageSubmit44" disabled onclick="stageSubmit44()">Assess selected causes</button></section>'
 return '<section class="stage40"><h2>'+q.title+'</h2>'+q.choices.map((label,i)=>'<button onclick="stageAnswer40(\''+id+'\','+i+')">'+label+'</button>').join('')+(trendKeys(id).some(k=>k!=='hct')?'<details class=help><summary>Compare observations before answering</summary>'+trendKeys(id).filter(k=>k!=='hct').map(comparison).join('')+'</details>':'')+'</section>'
}
let stageSelected44=[]
function stagePick44(el,i){
 stageSelected44=i===4?(stageSelected44.includes(4)?[]:[4]):stageSelected44.includes(i)?stageSelected44.filter(x=>x!==i):[...stageSelected44.filter(x=>x!==4),i]
 const buttons=$('stageMechanism44').querySelectorAll('button');buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(stageSelected44.includes(j))))
 $('stageSubmit44').disabled=!stageSelected44.length
}
function stageSubmit44(){
 if(!stageSelected44.length)return
 const chosen=[...stageSelected44];stageSelected44=[]
 proceedStage('mechanism')
 chosen.forEach(markMechanism);submitMechanisms()
}
function stageAnswer40(id,i){
 if(plans[current.slice(1)]?.next!==id||steps[id].multi||!steps[id].choices[i])return
 proceedStage(id);if(!flowClash45(id,i))answer(i)
}
function openReference(to){reference=to.slice(1);bedsideHome()}
const cpgNotes={
 19:['Algorithm 1 · Group B2','Group B2 is the CPG name for warning signs without shock. Count oral and IV intake together over 48 hours. Adjust IV fluid to the clinical response. If perfusion worsens, reassess for shock.'],
 20:['Algorithm 2 · Compensated shock','Systolic pressure is maintained despite reduced perfusion. Look for a weak pulse, cool extremities, refill over 3 seconds and narrowing pulse pressure.'],
 21:['Algorithm 3 · Decompensated shock','Hypotension accompanies poor perfusion. Look for cold, clammy skin, a thready pulse and prolonged capillary refill.'],
 22:['Algorithm 4 · Persistent shock','Use POCUS and haemodynamics to identify the cause and assess fluid need. More than one mechanism may be present.'],
 32:['Clinical phases','The critical phase often starts as fever settles, usually on illness days 3–7. A falling temperature alone does not confirm recovery.'],
 33:['Recovery','Look for returning appetite, diuresis, stable HCT, rising platelets and resolving organ dysfunction.'],
 66:['Oral and IV intake','Encourage oral intake as tolerated. Include it in the 48-hour fluid total for patients with warning signs in the critical phase.'],
 71:['Table 14 · Perfusion','Assess mentation, skin temperature, capillary refill, pulse, blood pressure and urine output together. Compare with earlier observations.'],
 74:['Figure 13 · Fluid response','Choose a dynamic test suited to ventilation and rhythm. A rise in flow does not establish that the patient can tolerate further fluid.'],
 75:['Fluid tolerance','Rising oxygen needs, pulmonary oedema or elevated JVP suggest limited tolerance. Ultrasound can help identify pulmonary and venous congestion.'],
 76:['Bleeding','Consider both visible and concealed losses. Review the clinical response to fluid alongside serial HCT.'],
 77:['Occult bleeding','Consider concealed blood loss if HCT falls without clinical improvement, or rises less than expected in shock. Review acidosis and organ dysfunction despite fluid replacement.'],
 81:['Organ involvement','Severe dengue can affect several organs at once. Review new dysfunction alongside haemodynamics and the clinical course.'],
 83:['Liver involvement','Assess liver injury alongside perfusion, glucose, coagulation and mental state.'],
 84:['Cardiac involvement','Consider myocardial dysfunction or arrhythmia when shock persists or is disproportionate to apparent leakage.'],
 85:['HLH','Persistent or recurrent fever may resemble sepsis. HScore estimates probability in adults. Early incomplete criteria do not exclude HLH.'],
 86:['Muscle involvement','Dengue myositis ranges from isolated CK elevation to severe weakness and rhabdomyolysis. Review respiratory muscle involvement.'],
 87:['Respiratory support','Assess oxygenation and work of breathing. In ventilated patients, review lung protection using predicted body weight, plateau pressure and PEEP.'],
 88:['Renal support','Review renal function, urine output, haemodynamics and cumulative fluid balance together.'],
 89:['Renal complications','Assess electrolyte and acid–base disturbances alongside renal function and clinical indications for renal support.']
}
function cpgPage(p,id=''){
 let [label,body]=cpgNotes[p]||[]
 if(!body)throw Error('Missing CPG note '+p)
 let more=''
 if(id==='b2'||id==='warning'){
 label='Warning signs · Critical phase'
 body='Usually days 3–7, as fever settles. Look for worsening symptoms, severe abdominal pain or tenderness, persistent vomiting (>3 times/day), bleeding or fluid accumulation.'
 more='<details><summary>All warning signs</summary><ul><li>No improvement or deterioration as fever settles</li><li>Severe abdominal pain or tenderness</li><li>Vomiting more than 3 times a day</li><li>Lethargy, restlessness, irritability or confusion</li><li>Fluid accumulation</li><li>Postural hypotension</li><li>Liver enlargement over 2 cm</li><li>Reduced or absent urine for 4–6 hours</li><li>Bleeding</li><li>Rising HCT with a rapid platelet fall</li></ul></details>'
 if(id==='b2')more+='<p>This pathway requires absence of shock. Preserved systolic pressure alone does not exclude compensated shock.</p>'
 }else if(['cHct','dHct'].includes(id)){
 label='Algorithm '+(p-18)+' · HCT change'
 body='Use relative change from baseline. A fall from 40% to 32% is a 20% fall. A change of less than 20% in either direction counts as unchanged in this algorithm.'
 }else if(/^[cd](First|Second|Third)$/.test(id)||['bFirst','bSecond','bHigh'].includes(id)){
 label='Algorithm '+(p-18)+' · Response'
 body='Compare mental state, vital signs, peripheral perfusion and urine output with the pre-treatment findings.'
 }else if(['neuro','neuroCheck'].includes(id)){
 label='Neurological involvement'
 body='Review acute neurological changes alongside circulation, oxygenation, glucose and other metabolic causes.'
 more=typeof cxr==='object'?cxr.mri():''
 }else if(['plr','eeot','variation','challenge','dynamicResult'].includes(id)){
 label='Figure 13 · Dynamic tests'
 body=({plr:'With passive leg raising, look for a rise of at least 10% in cardiac output or stroke volume.',eeot:'End-expiratory occlusion uses a rise in cardiac output of at least 5%. Passive leg raising uses a rise in cardiac output or stroke volume of at least 10%.',variation:'When conditions are valid, the thresholds are PPV ≥12%, SVV ≥12% or LVOT VTI variation ≥16%.',challenge:'With a tidal volume challenge, the figure lists an absolute PPV increase of 1–3 points. Interpret this only under valid test conditions.',dynamicResult:'Use the threshold for the test performed. Review congestion and perfusion separately.'})[id]
 }else if(['balance','overload'].includes(id)){[label,body]=cpgNotes[75]}
 else if(['metabolic','metabolicCheck'].includes(id)){label='ICU assessment';body='Review glucose, blood gas, electrolytes, renal function and perfusion together.';more=typeof ward==='object'?ward.acid():''}
 return '<section class="cpgNote"><strong>'+label+'</strong>'+badge(noteKey(p,id),[81,83,87,88,89].includes(p)||/Hct|neuro|metabolic/.test(id))+'<p>'+body+'</p>'+more+'</section>'
}
function trendKeys(id){
 return detail[id]?.compare||[]
}
function markMechanism(i){
 if(i===4)picks=[4]
 else picks=picks.includes(i)?picks.filter(j=>j!==i):[...picks.filter(j=>j!==4),i]
 answers.mechanism=picks
 bedsideHome()
}
function submitMechanisms(){
 if(picks.length)undo40=null
 if(!picks.length)return
 answers.mechanism=[...picks];path.push('mechanism');advance(mechanismNext(-1))
}
function proceedStage(id){
 if(!['response','dynamicResult','tolerance','previous'].includes(id))delete v.flow45
 enterFocus()
 if(path.includes(id)){
 const n=path.indexOf(id)
 for(const k of path.splice(n))delete answers[k]
 }
 invalidateClinical44();carry={};current=id;bedsideHome()
}
function regimen(plan){
 if(!plan.dose)return ''
 if(!plan.fluid)return '<p>Fluid type missing. Check the CPG before proceeding.</p>'
 const [lo,hi,time,bolus]=plan.dose
 const id=Object.keys(plans).find(k=>plans[k]===plan)||''
 drawn45=hold45(id)
 if(drawn45)return '<p hidden></p><div data-dose44="'+id+'" aria-live="polite">'+holdHtml45(id)+'</div>'+(drawn45==='quota'?'<details><summary>Confirm or edit fluid weight</summary>'+fluidWeightFields44()+'</details>':'')
 const label=lo+(lo===hi?'':'–'+hi)+(bolus?' mL/kg':' mL/kg/h')+' · '+time
 const solution=plan.fluid==='IV colloid'?'5% human albumin is the preferred colloid in DSS. Do not use colloid for maintenance.':plan.fluid.includes('OR')?'Choose ONE: isotonic balanced crystalloid (e.g. Hartmann’s) or 0.9% saline; 5% albumin may be considered in refractory shock after adequate crystalloid.':'Use an isotonic crystalloid: Hartmann’s or another balanced crystalloid, or 0.9% saline.'
 const m=bodyMass(+v.kg,+v.height,+v.sex),valid=!(yn('preg')&&!v.pw)&&m.bmi>0&&v.fb===(m.bmi>27.5?'Adjusted':'Actual')&&v.dose>0&&v.dose===m[v.fb]&&Number.isFinite(v.dose)
 return '<p><b>'+plan.fluid+(plan.page===19?'':' · '+label)+'</b></p><div data-dose44="'+id+'" aria-live="polite">'+fluidDoseDisplay44(plan)+'</div>'+(!valid?fluidWeightFields44():'<details><summary>Confirm or edit fluid weight</summary>'+fluidWeightFields44()+'</details>')+'<p>'+solution+'</p>'+badge(plan.page)+(valid?badge('fluid'):'')
}
// Actions are a bedside synthesis. Keep CPG regimens in plans and provenance in cpgPage.
function bedsideAction(k){
 const shockWatch='Check capillary refill, pulse pressure, mentation and BP every 15–30 min until stable, then every 1–2 h. Measure urine hourly and HCT before and after resuscitation. Act sooner if perfusion worsens.'
 const watch='If stable in the critical phase, check perfusion and urine every 2–4 h and FBC including HCT every 4–12 h. Recheck immediately if circulation deteriorates.'
 const blood='For significant bleeding, start packed red cells without waiting for a large HCT fall. Control the source and check coagulation and fibrinogen.'
 const response='Repeat HCT and compare perfusion after transfusion. If bleeding continues or HCT fails to rise appropriately, reassess source control and the need for more blood.'
 const plr='Measure CO or stroke volume before passive leg raising and again within 30–90 seconds. Use the change in flow rather than BP alone.'
 const testEnd='If the signal is unreliable, record an indeterminate result. Check congestion separately before giving fluid.'
 const chooseAction=(id,items,fallback)=>items[choose(id)]||fallback
 const organ={
 cardiac:['Repeat echo during hypotension. If contractility and forward flow are reduced, discuss inotropic support and reassess cardiac output.','Obtain a 12-lead ECG, check potassium and magnesium, and treat an unstable rhythm immediately under the local arrhythmia protocol.','Compare ventricular function, pericardial fluid and forward flow with evidence of bleeding or leakage before another bolus.','Obtain ECG, troponin and bedside echo. Check ventricular function and exclude tamponade.'],
 neuro:['Check airway protection and bedside glucose immediately. Correct hypoglycaemia and check sodium, blood gas and hepatic function.','Protect the airway, check glucose and treat an ongoing seizure under the local seizure protocol. Check electrolytes and look for intracranial bleeding.','Activate urgent neurological assessment and arrange brain imaging once stabilised. Exclude intracranial bleeding.','Document limb power, bulbar function and respiratory effort. Check potassium and CK and measure ventilatory capacity if weakness progresses.'],
 liver:['Repeat AST, ALT, INR and glucose. Compare with the BP and lactate trend and check recent paracetamol exposure.','Check INR, fibrinogen, glucose and active bleeding. If bleeding is significant, start the bleeding pathway.','Check and correct low glucose immediately. Assess airway protection, INR and mental state and involve the liver team urgently for suspected acute liver failure.','Obtain AST, ALT, bilirubin, INR and glucose now. Check mental state and perfusion.'],
 urine:['Check catheter patency and collection time, then calculate hourly mL/kg. Compare perfusion with lung and venous congestion before giving more fluid.','Compare creatinine with baseline, check potassium and blood gas, and adjust renally cleared drugs. Stop avoidable nephrotoxins.','Check oxygen requirement, lung ultrasound and net balance. Reduce unnecessary fluid intake and discuss renal support if pulmonary oedema persists.','Obtain ECG, potassium and blood gas now. Treat dangerous abnormalities immediately and involve renal services for refractory hyperkalaemia or acidosis.'],
 hlh:['Look for a new infection source and obtain cultures as indicated. Check FBC with differential, ferritin, triglycerides, fibrinogen and AST.','Repeat FBC with differential and check ferritin, triglycerides, fibrinogen and AST. Examine for splenomegaly.','Check FBC with differential, AST, triglycerides and fibrinogen. Examine for splenomegaly and look for a concurrent infection.','Obtain FBC, ferritin, triglycerides, fibrinogen and AST. Assess for splenomegaly and investigate infection in parallel.'],
 metabolic:['Repeat blood gas and lactate. If acidosis persists despite improved circulation, check renal function, glucose, ketones and concealed blood loss.','Repeat bedside glucose immediately, correct hypoglycaemia and recheck after treatment. Check liver function and current insulin or dextrose.','Repeat electrolytes and check renal function. Obtain ECG for suspected potassium disturbance and correct under the local protocol.','Obtain blood gas, lactate, bedside glucose, electrolytes and creatinine. Compare with the previous sample.'],
 muscle:['Document strength, swallowing and respiratory effort. Check CK, potassium and creatinine now.','Check CK, creatinine, potassium and urine output. Compare renal perfusion and congestion before increasing IV fluid.','Check ventilation and CO₂ immediately, assess cough and airway protection, and prepare ventilatory support if tiring.'],
 infection:['Examine lines, chest, urine and abdomen. Obtain appropriate cultures and arrange source control. Start local empiric treatment if bacterial infection is likely.','Repeat the infection screen and obtain cultures as indicated. If counts fall or ferritin rises, investigate HLH in parallel.']
 }
 const follow={
 cardiac:'After rhythm or circulatory treatment, repeat ECG, perfusion assessment and focused echo if shock persists.',
 neuro:'Repeat GCS and pupils after correction. Persistent altered consciousness or a new focal sign warrants urgent neurological assessment and imaging.',
 liver:'Track glucose, INR and mentation alongside transaminases. Rising INR or new encephalopathy warrants urgent liver team input.',
 urine:'Trend urine hourly if unstable. Repeat potassium and acid–base status after treatment and assess for renal replacement therapy if abnormalities persist.',
 hlh:'Compare fever, counts and ferritin with prior results. Discuss deterioration or persistent suspicion with haematology now, even with incomplete criteria.',
 metabolic:'Repeat the abnormal measurement after treatment. Persistent hypoperfusion warrants reassessment for bleeding, leakage and cardiac dysfunction.',
 muscle:'Repeat potassium, creatinine and CK with urine output. Escalate respiratory weakness or hyperkalaemia immediately.',
 infection:'Check perfusion, lactate and organ function after treatment. If shock develops, assess sepsis alongside leakage, bleeding and myocardial dysfunction.'
 }
 if(organ[k])return [chooseAction(k+'Check',organ[k],organ[k][0]),follow[k]]
 if(k==='resp'){
 const airway=chooseAction('airway',['Inspect tube and circuit for kinks or secretions, check patency and assess for bronchospasm.','Confirm plateau on a valid inspiratory hold. Check PEEP, compliance and lung ultrasound for oedema, collapse or pneumothorax.','Check SpO₂ signal, FiO₂, blood gas and ventilation. Compare with the previous settings.','Check tube position, circuit, peak and plateau pressures at comparable settings.'],'Assess airway and work of breathing now. Give oxygen for hypoxaemia and prepare ventilatory support if tiring.')
 return [airway,chooseAction('lung',['Compare B-lines with echo and cumulative balance. Reduce unnecessary IV fluid if perfusion is adequate.','Use ultrasound to quantify effusion and lung compression. Reassess oxygenation and ventilation after support changes.','Check imaging for consolidation or collapse. Obtain cultures if infection is suspected.','Perform lung and cardiac ultrasound and repeat blood gas after changing support.'],'Check blood gas, lung ultrasound and cardiac function. Reassess SpO₂ and work of breathing after each change.')]
 }
 if(k==='mixed'){
 const actions=[
 ['Identify and control the bleeding source. Crossmatch now. '+blood,'Repeat HCT and compare perfusion before and after fluid. Check for leakage on ultrasound and assess cardiac function and congestion before further fluid.',blood+' Check ultrasound for concurrent leakage and count blood in total intake.','Crossmatch and repeat HCT now. Look for concealed loss and scan for ascites and effusions.'],
 ['Obtain cultures without delaying antibiotics. Start local septic shock treatment and use noradrenaline for persistent hypotension after adequate resuscitation.','Support perfusion with vasopressors as indicated. Check FBC, ferritin and infection sources and discuss suspected hyperinflammation with ICU and haematology.','Check glucose, INR and mentation now. Correct hypoglycaemia, support BP and contact the liver team.','Check cultures, glucose, INR, FBC and ferritin. Treat likely sepsis promptly while investigating other causes.'],
 organ.cardiac.slice(0,2).concat(['Treat unstable rhythm immediately and repeat echo to determine whether low output persists.',organ.cardiac[3]]),
 ['Obtain urgent expert echo and prepare for pericardiocentesis if tamponade is confirmed.','Use immediate heart and lung ultrasound to look for tamponade, RV strain and pneumothorax. Treat a life-threatening obstruction without delay.']]
 const parts=[3,0,2,1].filter(i=>answers[causes[i]]).map(i=>'<b>'+shown(causes[i])+'</b><br>'+actions[i][choose(causes[i])])
 return [parts.join('<br><br>')||'Repeat focused echo and lung ultrasound now. Check ventricular function, pericardial fluid and signs of leakage alongside repeat HCT, lactate and a bleeding search.', 'After each intervention, repeat perfusion and flow assessment. '+shockWatch]
 }
 if(k==='fluidReview'){
 const r=answers.dynamicResult?choose('dynamicResult'):choose('response'),tol=choose('tolerance'),prior=choose('previous')
 const next=tol===0?'Avoid a reflex bolus. Check lung ultrasound, venous congestion and ventricular function now.':r===1?'Avoid repeating fluid solely for low BP. Check ventricular function, rhythm, vasodilation and obstruction.':r===0&&tol===1&&[0,4].includes(prior)?'If hypoperfusion persists and volume loss is likely, use the untreated compensated or decompensated regimen below ONLY if no resuscitation has already been given. If resuscitation has already started, check delivered volume and repeat HCT before any further bolus. Treat significant bleeding with blood.':'Do not prescribe an additional bolus until responsiveness and fluid tolerance are established. Repeat a valid PLR with measured flow and scan for congestion; if unstable, evaluate bleeding, cardiac function and obstruction now.'
 const first=chooseAction('previous',['Confirm that perfusion is still impaired after the initial response.','Search for continuing blood loss or leakage and repeat HCT now.','Repeat focused echo and check for occult bleeding before repeating the bolus.','Stop the ongoing challenge and check airway, perfusion, congestion and cardiac function immediately.','','Confirm the volume and timing already delivered.'],'')
 return [(first+' '+next).trim(),'Compare stroke volume, capillary refill and oxygen needs after intervention. If flow fails to improve or congestion worsens, reassess the shock mechanism.']
 }
 if(k==='occult'||k==='major')return [(k==='major'?'Activate the major haemorrhage pathway and crossmatch now. ':which('dHct',1)?'Decompensated shock with a ≥20% HCT fall. Initiate transfusion for suspected significant blood loss. ':'Crossmatch now. Look for GI, uterine and concealed bleeding and repeat HCT with perfusion assessment. Transfuse promptly if significant bleeding is suspected; do not wait for laboratory confirmation. ')+blood,response]
 if(k==='bloodReview')return ['No significant bleeding has been established on the reported findings. Do not transfuse solely for a falling HCT or isolated thrombocytopenia in a stable patient. Compare the pre-fluid HCT with a repeat sample, the volume given and current perfusion. Examine for GI, mucosal and uterine loss.',which('perfusionTrend',3)?'Measure BP, pulse pressure, refill and urine output now. If shock persists, investigate concealed bleeding immediately.':'If perfusion worsens or HCT falls without improvement, crossmatch and switch to the significant bleeding pathway.']
 if(k==='reviewRecovery'){
 const reason=!which('recover',0)?'Check fever, oral intake and new warning signs.':!which('diuresis',0)?'Measure hourly urine, verify catheter patency and check BP, capillary refill and congestion.':!which('counts',0)?'Repeat FBC and compare HCT with recent fluid and blood loss.':!which('normalising',0)?'Repeat the abnormal organ tests and check whether oxygen or circulatory support is still needed.':'Measure SpO₂ and net balance and scan for pulmonary congestion.'
 return [reason,'Defer discharge. If perfusion deteriorates, return to shock assessment. If oxygen needs rise, assess overload and cardiac function.']
 }
 const fixed={
 uncertain:['Repeat BP against baseline, calculate pulse pressure and check refill, mentation and urine output now. Check glucose, HCT and lactate.','If perfusion is poor, use the compensated pathway when systolic pressure is maintained and the decompensated pathway when hypotensive. Check for bleeding in parallel.'],
 uncertainSigns:['Check abdominal tenderness, vomiting frequency, bleeding, urine output and fluid accumulation. Compare serial HCT and platelets as fever settles.','If perfusion is impaired, assess shock now. If critical phase and warning signs are confirmed without shock, check whether oral intake is enough.'],
 febrile:['Encourage oral fluids if tolerated. Record intake and urine and establish a baseline FBC.','If admitted and stable, check observations every 4–6 h and FBC at least daily. Repeat assessment earlier for warning signs or defervescence.'],
 critical:['Compare pulse pressure, refill and urine with the previous observations. Check serial HCT and platelets and look for new leakage.',watch],
 phaseUnknown:['Establish fever onset and defervescence. Compare serial HCT, platelets, urine and oxygen needs and scan for leakage if uncertain.','Poor perfusion takes priority over phase classification. If leakage is suspected, increase monitoring now.'],
 oral:['Measure tolerated oral intake against 1–2 mL/kg/h and include it in the 48 h quota. If adequate and stable, avoid unnecessary IV fluid.',watch],
 bReview:['Reconstruct oral and IV intake, current rate and time since the last change. Repeat FBC, perfusion assessment and lactate if failing to improve.','If shock is present, leave this pathway and select the shock stage. If still deteriorating after increased fluid, obtain senior bedside assessment before another increase.'],
 indication:['Check oral intake, measured losses and net balance. If perfusion is adequate, avoid a bolus based only on a positive flow test.','Replace documented needs according to phase. Recheck perfusion and oxygen requirement before increasing IV fluid.'],
 plr:[plr,testEnd],eeot:[plr+' If fully passive, consider end-expiratory occlusion with direct CO monitoring to confirm.',testEnd],
 challenge:['At low tidal volume, avoid interpreting baseline PPV alone. '+plr,testEnd],
 variation:['Check the arterial waveform, passive ventilation and sinus rhythm. Use PPV or SVV only with reliable signals and no major confounders.','If low compliance, RV dysfunction or raised abdominal pressure limits interpretation, use direct flow assessment with an appropriate alternative test.'],
 noBase:['Retrieve the pre-fluid FBC and draw a repeat HCT now. Without a reliable baseline, avoid the percentage branches. Check for concealed bleeding and use focused echo to identify the shock mechanism.',shockWatch],
 overload:['Check SpO₂, oxygen requirement, lung ultrasound, cardiac function and net balance now. If perfusion is stable and leakage has resolved, reduce or stop unnecessary IV fluid.','Recheck oxygen needs and urine after the change. With poor perfusion, investigate mixed shock before removing fluid.'],
 recovering:['If drinking adequately with stable perfusion and resolving leakage, stop unnecessary IV fluids. Record urine output and net balance.','If stable, document observations and FBC according to phase. Confirm stable HCT off IV fluid and rising platelets before completing discharge checks.']
 }
 if(fixed[k])return fixed[k]
 const p=plans[k]
 if(p?.dose){
 let lead=p.lead,follow=p.review
 if(k==='bStep')lead='Reduce IV crystalloid to the rate below. Repeat perfusion assessment after 1–2 h or sooner if worse.'
 if(k==='bInitial')lead='Start IV crystalloid at the rate below. At 1 h, compare pulse pressure, refill, urine output and HCT with baseline.'
 if(k==='bIncrease')lead='Draw FBC, VBG and lactate. If still without shock, increase crystalloid while awaiting results. Recheck perfusion when results return or sooner if worse.'
 if(k==='bLow')lead='Stop IV fluid if oral intake is adequate. Otherwise step down to maintenance and count all intake against the remaining quota.'
 if(p.page===19)follow=p.review+' If perfusion worsens, assess for shock immediately.'
 else if(!k.endsWith('Better'))follow=shockWatch
 if(k==='cInitial'||k==='dInitial')lead=lead+' '+baseline
 if(k.endsWith('Pending'))lead='Repeat HCT now. If instability has worsened or congestion has appeared, reassess the mechanism urgently, not another automatic bolus. Check the volume already given before starting or continuing the second intervention below with '+(k==='cPending'?'crystalloid':'crystalloid or colloid')+'. If significant bleeding is suspected, initiate the bleeding pathway immediately.'
 if(k.endsWith('Continue'))lead='Confirm how much of the second '+(k==='cContinue'?'crystalloid infusion':'crystalloid or colloid bolus')+' has been given. Complete only the remainder if still indicated, then recheck perfusion and HCT.'
 return [lead,follow]
 }
 if(k==='cMonitor'||k==='dMonitor')return ['Check the bag, pump rate and volume delivered. Do not restart the initial dose. Compare perfusion with baseline '+(k==='cMonitor'?'at 1 h or sooner if worse.':'immediately after the bolus.'),shockWatch]
 return null
}

function referenceAction37(k){
 const cards={
 comp:'With poor perfusion and maintained systolic BP, check treatment already given. If untreated, start IV crystalloid 10 mL/kg/h for 1 h. Repeat perfusion assessment during infusion and HCT after it. If there is no response, follow Algorithm 2 using repeat HCT.',
 decomp:'For hypotension with hypoperfusion, check prior boluses and bleeding immediately. If untreated, Algorithm 3 starts crystalloid 20 mL/kg over 15–30 min. Recheck perfusion and HCT immediately after the bolus. Treat significant bleeding without waiting for a marked HCT fall.',
 shock:'Repeat HCT and lactate. Scan heart, lungs and abdomen for pump failure, tamponade, congestion and leakage. Crossmatch if bleeding is suspected. Recheck flow and perfusion after each intervention.',
 fluid:'Confirm hypoperfusion first. If uncertain about responsiveness, measure CO or stroke volume before passive leg raising and again within 30–90 seconds. Check oxygen needs and lung ultrasound before deciding on further fluid.',
 blood:'Crossmatch and look for concealed loss. For significant bleeding, give packed red cells and control the source. Repeat HCT and assess perfusion after transfusion.',
 urine:'Verify the catheter and collection interval. Calculate urine output in mL/kg/h, check creatinine and potassium and compare perfusion with congestion. If unstable, measure urine hourly.',
 resp:'Assess airway protection and respiratory effort. Give oxygen for hypoxaemia and check blood gas and lung ultrasound. Repeat SpO₂ and work of breathing after changing support.',
 hlh:'Obtain serial FBC, ferritin, triglycerides, fibrinogen and AST. Calculate HScore and check HLH-2004 separately. Involve haematology if features progress despite incomplete criteria.',
 recovery:'Confirm stable perfusion, improving intake and diuresis. Reduce or stop unnecessary IV fluid as leakage resolves. Recheck HCT off IV fluid and the platelet trend before discharge.',
 cardiac:'Obtain ECG, troponin and focused echo. Check rhythm, ventricular function and pericardial fluid. Repeat perfusion assessment after treatment.',
 neuro:'Check airway, glucose, pupils and GCS now. Correct hypoglycaemia and treat ongoing seizure immediately. Arrange urgent imaging for focal signs or persistent altered consciousness.',
 liver:'Check glucose, INR, bilirubin, AST and ALT. Correct hypoglycaemia and repeat glucose after treatment. Involve the liver team urgently for suspected acute liver failure.',
 muscle:'Check strength, breathing, CK, potassium and creatinine. Track urine output and repeat electrolytes if CK rises or urine falls.',
 infection:'Look for a source and obtain cultures without delaying indicated antibiotics. In shock, start local sepsis treatment promptly and reassess for concurrent leakage, bleeding and myocardial dysfunction.',
 metabolic:'Obtain blood gas, lactate, glucose, electrolytes and renal function. Correct urgent abnormalities and repeat the affected measurement after treatment.',
 critical:'Compare pulse pressure, refill, urine output and HCT with previous values. If stable, check observations and urine every 2–4 h and FBC every 4–12 h. Reassess immediately if perfusion deteriorates.',
 febrile:'Encourage oral fluids as tolerated and record intake and urine output. In stable inpatients, check observations every 4–6 h and FBC at least daily. Repeat assessment at defervescence or if warning signs develop.'
 }
 return cards[k]
}

function hlPanel39(){
 return '<section class="hlMode" id="hlInline39" aria-label="HLH assessment"><div id="hlResult39"></div><div id="hlNote39" aria-live="polite"></div><div id="hlForm39"></div></section>'
}
let repeat41=null
function hct41(x,y){
 const valid=z=>/^\d+(?:[.,]\d+)?$/.test(z)&&Number(String(z).replace(',','.'))>1&&Number(String(z).replace(',','.'))<=100
 const missing=z=>z==null||z===''
 if([x,y].some(z=>!missing(z)&&!valid(z)))return ['Use HCT in %','Enter 40 for 0.40 L/L. Check both samples.']
 if(missing(x)||missing(y))return ['','Enter both HCT values in %.']
 const a=Number(String(x).replace(',','.')),b=Number(String(y).replace(',','.'))
 const diff=b-a,relative=100*diff/a
 const fmt41=n=>(n>0?'+':'')+(Math.abs(n)>0&&Math.abs(n)<0.01?(n<0?'−':'')+'<0.01':+n.toFixed(2))
 return [fmt41(relative)+'% relative · '+fmt41(diff)+' percentage points',diff<0?'If shock persists after fluids, suspect significant bleeding, including concealed loss. Crossmatch now and assess for urgent transfusion.':diff>0?'A rise may reflect haemoconcentration. Check perfusion, fluid response and tolerance before further fluid.':'Unchanged HCT cannot exclude bleeding. Recheck perfusion and review fluids already given.']
}
function update41(i,value){
 if(!repeat41)repeat41=[...(pairs.hct||[])].slice(0,2)
 repeat41[i]=value
 writeHct44(i,value)
 const [change,note]=hct41(...repeat41)
 $('change41').textContent=change
 $('advice41').textContent=note
 const conflict=hctConflict44(current.slice(1)),guard=$('routeGuard44'),treatment=$('routeTreatment44')
 if(guard)guard.innerHTML=guardHtml44(conflict)
 if(treatment)treatment.hidden=!!conflict
 // Previously blocked pages are rebuilt only when all inputs reconcile, preserving the current field otherwise.
 if(!conflict&&change&&treatment?.dataset?.wasBlocked==='1')bedsideHome()
 else if(!conflict)live45()
}
function shockPanel41(showImages){
 if(!repeat41)repeat41=[...(pairs.hct||[])].slice(0,2)
 const [change,note]=hct41(...repeat41)
 const fields=['Pre-fluid HCT (%)','Current HCT (%)'].map((label,i)=>'<label>'+label+'<input type="text" inputmode="decimal" autocomplete="off" value="'+textSafe(repeat41[i]??'')+'" oninput="update41('+i+',this.value)"></label>').join('')
 const scans=showImages?'<div class="pocus41"><h2>Ultrasound · plasma leakage</h2><div class="pair41"><figure><img src="ascites41.webp" alt="Ascites between the liver and right kidney"><figcaption>Ascites</figcaption></figure><figure><img src="effusion41.webp" alt="Pleural fluid above the diaphragm"><figcaption>Pleural effusion</figcaption></figure></div><small>Malaysian adult dengue CPG · 4th ed. · Appendix 8, p. 109</small><p>Look for free fluid between liver and kidney, and above the diaphragm at both lung bases. These findings alone cannot establish fluid responsiveness.</p></div>':''
 return '<section class="panel41"><h2>HCT change</h2><div class="pair41">'+fields+'</div><div aria-live="polite"><strong id="change41">'+change+'</strong><p id="advice41">'+note+'</p></div>'+scans+'</section>'
}

// Result tools are rendered inline. Inputs are explicit and are discarded on restart.
let clinical43={}
function input43(key,label,initial=''){
 const val=sharedInput44(key,initial)
 return '<label>'+label+'<input type="text" inputmode="decimal" autocomplete="off" value="'+textSafe(val)+'" data-input44="'+key+'" oninput="clinicalInput43(\''+key+'\',this.value)"></label>'
}
function num43(x){
 const s=String(x??'').trim().replace(',','.')
 return /^\d+(?:\.\d+)?$/.test(s)&&Number.isFinite(+s)?+s:NaN
}
function output43(id,initial){return '<output id="'+id+'" aria-live="polite">'+initial+'</output>'}
function section43(title,body){return '<section class="panel41"><h2>'+title+'</h2>'+body+'</section>'}
function clinicalInput43(key,x){
 const page45=reference||current.slice(1)
 if(key==='uw'){
  const w=num43(x)
  v.uw=w>0?w:'';v.ub=w>0?'Entered':'';if(typeof shell33!=='undefined')shell33.weight()
 }else if(key==='uml'||key==='uh')v[key==='uml'?'ml':'hours']=x
 else if(key==='fib'){const f=num43(x);v.fibTyped=x;v.fib=!Number.isFinite(f)?x:fibUnit(f)?'':fibStore(f);delete v.band_fib}
 else if(['pt','aptt'].includes(key)){v[key]=x;delete v['band_'+key]}
 else clinical43[key]=x
 if(['flowBefore','flowAfter','ppv44','svv44','vti44'].includes(key))noteFlow45(page45)
 for(const [id,fn] of [['urine43',urineResult43],['dynamic43',dynamicResult43],['component43',componentResult43],['quota43',quotaResult43]]){
  const e=$(id);if(e)e.textContent=fn()
 }
 if(key==='qused')live45()
}
function sharedInput44(key,initial=''){
 if(key==='fib')return fibUnit(num43(v.fibTyped))&&!(num43(v.fib)>=0)?v.fibTyped:Number.isFinite(num43(v.fib))?fibText(num43(v.fib)):initial
 const map={uw:'uw',uml:'ml',uh:'hours',fib:'fib',pt:'pt',aptt:'aptt'}
 return map[key]?(v[map[key]]??initial):(clinical43[key]??initial)
}
function urineResult43(){
 const w=num43(v.uw),ml=num43(v.ml),hours=num43(v.hours)
 if(!(w>0&&ml>=0&&hours>0))return 'Enter confirmed weight, urine volume and measured collection time.'
 const r=Number((ml/w/hours).toFixed(9))
 if(!Number.isFinite(r))return 'Check collection time and weight.'
 return fmt(r,2)+' mL/kg/h · '+fmt(w,2)+' kg ('+textSafe(v.ub||'confirmed')+') · '+(r<0.5?'Below 0.5 mL/kg/h. Confirm catheter patency and check perfusion, congestion and renal function. Do not give fluid solely for oliguria.':'At least 0.5 mL/kg/h. Interpret with perfusion and renal trend.')
}
function urinePanel43(){
 return section43('Urine output · bedside calculator','<div class="pair41">'+input43('uw','Confirmed urine weight (kg)',v.uw>0?v.uw:'')+input43('uml','Measured urine (mL)')+input43('uh','Collection interval (h)')+'</div>'+output43('urine43',urineResult43())+'<p>Check hourly if unstable. Record creatinine, potassium, pH and cumulative balance. Do not use oliguria alone to trigger fluid.</p>'+badge('urine'))
}
function dynamicResult43(k=reference||current.slice(1)){
 if(k==='variation'){
 const tests=[['PPV','ppv44',12],['SVV','svv44',12],['LVOT VTI','vti44',16]]
 const out=tests.map(([name,key,cut])=>{const x=num43(clinical43[key]);return Number.isFinite(x)&&x<=100?name+' '+fmt(x,2)+'% · '+(x>=cut?'at/above':'below')+' threshold':''}).filter(Boolean)
 return out.join(' | ')||'Enter the measured variation in %. Confirm valid test conditions.'
 }
 if(k==='challenge'){
 const a=num43(clinical43.challengeBefore),b=num43(clinical43.challengeAfter)
 return a>=0&&a<=100&&b>=0&&b<=100?fmt(b-a,2)+' percentage points absolute change. Interpret against the validated protocol (CPG Figure 13: 1–3 points); check tolerance.':'Enter both PPV measurements in %.'
 }
 const cut=k==='eeot'?5:10,method=k==='eeot'?'EEOT':'PLR'
 const a=num43(clinical43.flowBefore),b=num43(clinical43.flowAfter)
 if(!(a>0&&b>=0))return 'Enter baseline and post-'+method+' flow in the same units.'
 const change=Number((100*(b-a)/a).toFixed(9))
 if(!Number.isFinite(change))return 'Check measurement values and units.'
 return fmt(change,2)+'% relative change · '+(change>=cut?'Meets '+method+' response threshold (≥'+cut+'%). Fluid tolerance and need must still be confirmed.':'Below '+method+' response threshold. Do not use if measurement conditions are unreliable.')
}
function dynamicPanel43(k='plr'){
 const title={plr:'Passive leg raise · direct flow response',eeot:'End-expiratory occlusion · CO response',variation:'Ventilatory variation · valid conditions only',challenge:'Tidal volume challenge · PPV change',fluidReview:'Passive leg raise · direct flow response'}[k]||'Passive leg raise · direct flow response'
 const note=k==='eeot'?'Hold end-expiration for the validated occlusion period while measuring cardiac output. ≥5% rise in CO supports responsiveness. Requires reliable direct measurement.':k==='variation'?'Use only with valid controlled ventilation, rhythm and tidal volume conditions. PPV ≥12%, SVV ≥12%, LVOT VTI variation ≥16% are the CPG thresholds.':k==='challenge'?'Compare PPV before and during a validated, brief tidal volume challenge. Absolute increase of 1–3 percentage points is reported in CPG Figure 13; use the validated threshold for the protocol and do not change ventilation solely to meet it.':'From semi-recumbent, lower the trunk and raise the legs. Measure CO or stroke volume with the same reliable method before and within 30–90 seconds of PLR. Do not use BP alone.'
 const val=k==='variation'?'<div class="pair41">'+input43('ppv44','PPV (%)')+input43('svv44','SVV (%)')+input43('vti44','LVOT VTI variation (%)')+'</div>':k==='challenge'?'<div class="pair41">'+input43('challengeBefore','Baseline PPV (%)')+input43('challengeAfter','PPV during challenge (%)')+'</div>':'<div class="pair41">'+input43('flowBefore','Baseline '+(k==='eeot'?'CO':'CO or SV'))+input43('flowAfter','Peak '+(k==='eeot'?'CO during EEOT':'CO or SV after PLR'))+'</div>'
 return section43(title,'<p>'+note+'</p>'+val+output43('dynamic43',dynamicResult43(k))+'<p>Record indeterminate if the reading is unreliable. Check fluid tolerance and hypoperfusion separately.</p>'+badge(74,true))
}
// Above the CPG's 100 mg/dL and still bleeding (owner's decision, 28 Dec 2026). Not in the dengue CPG, and it says so. f in g/L.
function fibMore43(f){return f>=1&&f<1.5?' Still bleeding at 100–149 mg/dL: give cryoprecipitate (not in the dengue CPG).':f>=1.5&&f<2?' Still bleeding at 150–199 mg/dL: consider cryoprecipitate, sooner if pregnant or just delivered (not in the dengue CPG).':''}
function componentResult43(){
 const f=num43(v.fib),pt=num43(v.pt),aptt=num43(v.aptt)
 if(!Number.isFinite(f)&&fibUnit(num43(v.fibTyped)))return fibAsk(num43(v.fibTyped))+' If it really is '+num43(v.fibTyped)+' mg/dL, it is far below 100: give cryoprecipitate for clinically significant bleeding.'
 if(!Number.isFinite(f))return 'Enter fibrinogen in mg/dL. PT and aPTT ratios are optional.'
 if(f<1)return 'If clinically significant bleeding: give cryoprecipitate (fibrinogen <100 mg/dL). Adult reference: 10 individual units; confirm local pool size. Recheck fibrinogen and bleeding.'
 if(pt>1.5||aptt>1.5)return 'If clinically significant bleeding: consider FFP (fibrinogen ≥100 mg/dL and PT or aPTT >1.5× normal). General adult reference: 10–20 mL/kg of a confirmed transfusion weight. Recheck coagulation and congestion.'+fibMore43(f)
 if(!(pt>0&&aptt>0))return 'Fibrinogen ≥100 mg/dL; enter PT and aPTT ratios to assess the FFP criterion.'+fibMore43(f)
 return 'No cryoprecipitate or FFP criterion on these values alone'+(fibMore43(f)?' in the dengue CPG':'')+'. Treat clinically significant bleeding; recheck after intervention.'+fibMore43(f)
}
function ffpVolume44(){const w=prbcWeight42();return w?fmt(w[1]*10,0)+'–'+fmt(w[1]*20,0)+' mL · '+w[0]+' '+fmt(w[1],2)+' kg (general adult reference)':'Confirm transfusion weight in PRBC panel above; use local component guidance.'}
function component43(){
 return section43('Blood components · significant bleeding only','<p>Check PT, aPTT and fibrinogen in parallel with PRBC. Do not correct isolated laboratory abnormalities or thrombocytopenia routinely.</p><div class="pair41">'+input43('fib','Fibrinogen (mg/dL)')+input43('pt','PT / normal ratio')+input43('aptt','aPTT / normal ratio')+'</div>'+output43('component43',componentResult43())+'<p><b>Platelets:</b> consider for significant bleeding or a high-bleeding-risk procedure, not an isolated low count. General adult reference: 4–6 random donor concentrates or equivalent adult dose; confirm with blood bank. Use local major-bleeding component packs when activated.</p><p><b>If FFP indicated, calculated volume:</b> <span id="ffp44">'+ffpVolume44()+'</span></p><p>Count delivered blood and components in total intake, not planned volumes. Recheck bleeding and relevant labs after treatment.</p>'+badge(78,true)+badge('ffp')+badge('cryo')+badge('plt'))
}
function quotaWeight44(){
 if(yn('preg')&&!v.pw)return NaN
 const m=bodyMass(+v.kg,+v.height,+v.sex)
 return m.bmi>0&&v.fb===(m.bmi>27.5?'Adjusted':'Actual')&&v.dose===m[v.fb]?Math.min(v.dose,70):NaN
}
function quotaUsed44(){
 if(clinical43.qused!==undefined&&clinical43.qused!=='')return num43(clinical43.qused)
 // CPG p. 55: blood and blood products count towards the cumulative volume.
 return yn('complete')===true&&hoursIn45()>=0&&hoursIn45()<48?recorded45():NaN
}
function quotaResult43(){
 const w=quotaWeight44(),q=quota45(w),{used,old}=intake45()
 if(!(w>0))return 'Set weight and height to see the 48-hour quota.'
 if(!q)return 'No CPG quota below 30 kg. Individualise with senior review.'
 const head='Quota '+fmt(q,0)+' mL (CPG row '+row45(w)+' kg'+(row45(w)===70?' or above':'')+') · '
 if(!Number.isFinite(used))return head+'Enter cumulative oral + IV intake since critical-phase onset.'
 return head+(old?'At least '+fmt(used,0)+' mL already recorded. Enter cumulative intake to update it. ':'')+(q-used>=0?fmt(q-used,0)+' mL remaining':'Exceeded by '+fmt(used-q,0)+' mL. Recheck the intake record, perfusion, oxygen requirement and congestion now; reduce unnecessary IV fluid if stable.')+' Not a volume target. Review clinical response, coexisting DKA/HHS and other fluid losses; shock requires the shock pathway, not quota restriction.'
}
function quotaPanel43(){
 return section43('48-hour intake limit','<p>Critical phase without shock only. Total oral + IV intake since critical-phase onset, including blood and other delivered fluids. DKA/HHS or additional losses may require an individual plan. If shock develops, leave this pathway.</p><label>Total oral + IV intake (mL)<input type="text" inputmode="decimal" autocomplete="off" value="'+textSafe(sharedInput44('qused',Number.isFinite(quotaUsed44())?quotaUsed44():''))+'" data-input44="qused" oninput="clinicalInput43(\'qused\',this.value)" onchange="leaveIntake45()"></label>'+output43('quota43',quotaResult43())+badge(19))
}
function hlTreatment43(){
 const a=+v.kg,h=+v.height,bsa=a>0&&h>0?Math.sqrt(a*h/3600):NaN
 const dose=Number.isFinite(bsa)?'<p>Mosteller BSA '+fmt(bsa,2)+' m² · reported daily amount '+fmt(10*bsa,1)+' mg/day. Actual weight and height used; confirm with haematology, especially in extreme body size.</p>':'<p>For the reported regimen, calculate BSA = √(actual kg × height in cm ÷ 3600); daily amount = 10 × BSA in mg. Confirm with haematology.</p>'
 return section43('If dengue-associated HLH is strongly suspected','<p>Involve haematology and ICU now; do not delay specialist discussion while waiting for every criterion. Investigate infection concurrently.</p><p>Published dengue-HLH experience: dexamethasone 10 mg/m² daily for 3–4 days, specialist-directed only. Consider IVIG if inadequate steroid response or concurrent infection is a concern. Etoposide is specialist rescue therapy. No randomised dengue-HLH trials; HScore alone is not a treatment trigger.</p>'+dose+'<p>No routine steroid therapy for dengue or shock without a separate indication.</p>'+badge(85,true))
}
function vaso43(pump=false){
 return section43(pump?'Low cardiac output with myocardial dysfunction':'Persistent hypotension after adequate resuscitation','<p>'+(pump?'If echo/flow confirms reduced cardiac output with impaired perfusion despite adequate preload, consider dobutamine or adrenaline; support pressure with noradrenaline if hypotensive.':'Noradrenaline is the preferred first vasopressor for persistent hypotension after adequate resuscitation. In vasoplegia consider adjunct vasopressin if noradrenaline exceeds approximately 0.2 µg/kg/min; not an automatic dose trigger.')+'</p><p>Monitor BP, rhythm, capillary refill, cardiac output and lactate trend during titration. Search for occult bleeding, leakage and obstruction alongside vasoactive treatment.</p>'+badge(88,true))
}
function untreatedStage44(id){if(current!=='@fluidReview'||choose('previous')!==4||!['cStage','dStage'].includes(id))return;proceedStage(id);answer(0)}
function mixedStage44(id){if(current!=='@mixed'||!['cRepeat','dHct'].includes(id))return;proceedStage(id)}
function inlineClinical43(k){
 let html=''
 if(['oral','bReview','bInitial','bStep','bLow','bIncrease'].includes(k))html+=quotaPanel43()
 if(['urine','overload','recovering','reviewRecovery','critical'].includes(k))html+=urinePanel43()
 if(['plr','eeot','challenge','variation'].includes(k)||k==='fluidReview'&&(choose('response')===2&&choose('dynamicResult')===2||choose('response')===2&&choose('dynamicResult')==null))html+=dynamicPanel43(k)
 if(k==='fluidReview'&&choose('tolerance')===1&&(answers.dynamicResult?choose('dynamicResult'):choose('response'))===0&&choose('previous')===4&&!flowClash45('response',0)){
  html+=section43('If not yet resuscitated and shock is due to volume loss','<p>Use isotonic crystalloid (e.g. Hartmann’s or 0.9% saline). Select current circulation status to show only the matching dose. Do not give crystalloid in place of blood when significant haemorrhage is suspected.</p><div class="pair41"><button onclick="untreatedStage44(\'cStage\')">Compensated: SBP maintained with poor perfusion</button><button onclick="untreatedStage44(\'dStage\')">Decompensated: hypotension with poor perfusion</button></div>')
 }
 if(reference&&['blood'].includes(k))html+=shockPanel41(false)
 if(k==='mixed'&&!which('loss',0)&&!which('loss',2)&&(which('loss',1)||which('loss',3)||which('mechanism',4))){
  html+=dynamicPanel43()
  html+=section43('If ongoing plasma leakage is driving shock','<p>Repeat HCT and lactate, inspect for significant bleeding, measure flow response and assess lung/venous congestion and ventricular function. If hypoperfusion persists despite adequate crystalloid, and the patient remains responsive and tolerant, 5% albumin is the CPG preferred colloid for refractory DSS. Do not use colloid as maintenance.</p><p>Do not repeat an already completed resuscitation dose. Choose a confirmed treatment stage only if an indicated intervention has not been completed.</p><div class="pair41"><button onclick="mixedStage44(\'cRepeat\')">Still compensated after two crystalloid infusions</button><button onclick="mixedStage44(\'dHct\')">After first bolus, second not yet completed</button></div><p>With completed resuscitation or recurrent shock, treat the identified cause and reassess perfusion after each intervention rather than restarting the initial regimen.</p>')
 }
 if(k==='mixed'&&answers.distribution)html+=vaso43()
 if(k==='mixed'&&answers.pump&&[0,2,3].includes(choose('pump'))||k==='cardiac'&&[0,2,3].includes(choose('cardiacCheck')))html+=vaso43(true)
 if(k==='liver'||k==='mixed'&&which('distribution',2))html+=section43('Severe hepatitis vs acute liver failure','<p>AST or ALT ≥1,000 IU/L indicates severe hepatic involvement. INR ≥1.5 with hepatic encephalopathy and no pre-existing cirrhosis suggests acute liver failure: manage in ICU, avoid hepatotoxic medicines and involve hepatology urgently.</p><p>Do not give NAC routinely for isolated transaminitis. For acute liver failure only, discuss IV NAC with the liver team: reported regimen 150 mg/kg over 15–60 min, then 12.5 mg/kg/h for 4 h, then 6.25 mg/kg/h thereafter; duration and diluent must be confirmed with the treating team.</p>'+badge(83,true))
 if(k==='urine'||k==='mixed'&&which('distribution',2))html+=section43('Urgent kidney replacement triggers','<p>Refractory pH &lt;7.20 despite resuscitation, life-threatening hyperkalaemia, refractory volume overload or symptomatic uraemia. Do not start KRT solely for creatinine or AKI stage. For unstable patients requiring KRT, continuous therapy is preferred where available.</p>'+badge(89,true))
 if(k==='resp')html+=section43('Respiratory support','<p>Escalate to invasive ventilation if unable to protect the airway, worsening respiratory failure, persistent shock or failing HFNC/NIV. NIV is unsuitable with vomiting, high aspiration risk or haemodynamic instability. For invasive ventilation use 4–8 mL/kg predicted body weight, plateau pressure &lt;30 cmH₂O and appropriate PEEP.</p><p>Repeat gas exchange and haemodynamics after changes. If oxygen need suddenly rises, assess lung and cardiac ultrasound, pneumothorax and tube/circuit issues.</p>'+badge(87,true))
 if(k==='febrile'||k==='uncertainSigns')html+=section43('Disposition','<p>Warning signs, poor oral intake, high-risk features or unreliable follow-up warrant in-person hospital assessment. Shock or major bleeding requires emergency care. Reassess at defervescence; an improving temperature does not establish recovery.</p>'+badge(32,true))
 return html
}

function vitals44(){
 const {pp,u}=facts(),sbp=n('sbp'),dbp=n('dbp'),hr=n('hr')
 // Warnings: CPG pulse pressure <20 mmHg, urine <0.5 mL/kg/h, pulse rate above SBP. Other values are plain readings.
 const out=[],plain=[]
 if(Number.isFinite(sbp)&&Number.isFinite(dbp)&&(!Number.isFinite(pp)||sbp<=0||dbp<=0))out.push('Invalid BP: repeat measurement before interpreting pressure. Treat clinical hypoperfusion urgently.')
 else if(Number.isFinite(pp))(pp<=30?out:plain).push('Pulse pressure '+fmt(pp,0)+' mmHg'+(pp<20?' · narrowed':pp<=30?' · 20–30 is seen in compensated shock'+(sbp>90?', even with a normal systolic BP':'')+'. Check perfusion':'')+(yn('preg')?' · normally wider in pregnancy, compare with her baseline':''))
 if(sbp>0&&hr>0&&Number.isFinite(pp))(hr>sbp?out:plain).push('Shock index '+fmt(hr/sbp,2)+(hr>sbp?' · above 1':'')+' (adjunct only)')
 if(Number.isFinite(u))(u<.5?out:plain).push('Urine '+fmt(u,2)+' mL/kg/h'+(u<.5?' · low (below 0.5)':''))
 return (out.length?'<div class="note">'+out.join('<br>')+'</div>':'')+(plain.length?'<p class="reading41">'+plain.join('<br>')+'</p>':'')
}
function risk44(k){
 const flags=[]
 if(yn('preg'))flags.push('Pregnancy/postpartum: involve obstetrics, assess obstetric bleeding/HELLP; individualise fluid and procedure decisions.')
 if(yn('card')||yn('renal'))flags.push('Cardiac/renal disease: assess oxygenation, congestion and perfusion before additional fluid; review with senior team.')
 if(k==='metabolic'||k==='bReview'||k==='bIncrease')flags.push('If acidosis or diabetes/SGLT2 inhibitor use: check bedside glucose, ketones and blood gas; DKA can occur without marked hyperglycaemia. Treat confirmed DKA/HHS under its protocol, with close haemodynamic review.')
 return flags.length?'<div class="note">'+flags.map(x=>'<p>'+x+'</p>').join('')+'</div>':''
}
function fluidDoseDisplay44(plan){
 const held=holdHtml45(Object.keys(plans).find(k=>plans[k]===plan)||'')
 if(held)return held
 const [lo,hi,time,bolus]=plan.dose,b2=plan.page===19
 const m=bodyMass(+v.kg,+v.height,+v.sex)
 const valid=!(yn('preg')&&!v.pw)&&m.bmi>0&&v.fb===(m.bmi>27.5?'Adjusted':'Actual')&&v.dose>0&&v.dose===m[v.fb]&&Number.isFinite(v.dose)
 if(!valid&&b2)return '<p class="hold44"><strong>Rate hidden: '+(yn('preg')&&!v.pw?'choose which weight this is':'weight and height needed')+'</strong><br>Enter them below. Estimates are accepted. If perfusion is poor, use a shock pathway now.</p>'
 if(!valid)return '<p>'+(yn('preg')&&!v.pw?'Pregnancy: choose which weight this is. ':'')+'Enter or confirm weight and height below for patient-specific volume. Use the stated weight-based regimen with clinical judgement if emergency treatment cannot wait.</p>'
 const w=b2?Math.min(v.dose,70):v.dose,range=fmt(lo*w,1)+(lo===hi?'':'–'+fmt(hi*w,1))
 return '<p><strong>'+plan.fluid+'<br>'+range+(bolus?' mL':' mL/h')+' · '+time+'</strong><br>'+(b2?lo+'–'+hi+' mL/kg/h · ':'')+weightName44(v.fb)+' '+fmt(v.dose,2)+' kg'+(b2&&v.dose>70?' · capped at 70 kg':'')+(estimated44()?' · <b class="est44">Estimated</b>':'')+(pregLabel44()?' · <b class="est44">'+pregLabel44()+'</b>':'')+'</p>'+quotaLine45(plan)+(m.bmi>=50?'<p>Extreme BMI · verify adjusted weight and fluid tolerance.</p>':'')
}
function fluidWeightFields44(){
 const preg=!!yn('preg')
 return '<label class="measured44"><input type="checkbox" data-preg44 '+(preg?'checked':'')+' onchange="pregEdit44(this.checked)"><span>Pregnant or recently delivered</span></label><div data-pregbox44 '+(preg?'':'hidden')+'><label>Which weight is this?<select data-pw44 onchange="pregWeight44(this.value)">'+pregOptions44()+'</select></label><p class="weightNote44">Use the booking or pre-pregnancy weight. CPG Appendix 9, p. 111.</p></div><div class="pair41"><label><span data-kgname44>'+kgName44()+'</span><input data-weight44="kg" type="number" min="1" max="500" step="any" inputmode="decimal" value="'+textSafe(v.kg??'')+'" oninput="fluidWeightEdit44(this)"></label><label>Height (cm)<input data-weight44="height" type="number" min="80" max="250" step="any" inputmode="decimal" value="'+textSafe(v.height??'')+'" oninput="fluidWeightEdit44(this)"></label><label>IBW coefficient<select data-weight44="sex" onchange="fluidWeightEdit44(this)"><option value="">Select if obese</option><option value="1" '+(+v.sex===1?'selected':'')+'>Male</option><option value="2" '+(+v.sex===2?'selected':'')+'>Female</option></select></label></div><label class="measured44"><input type="checkbox" data-measured44 '+(v.measured==='1'?'checked':'')+' onchange="measuredEdit44(this.checked)"><span>Weight and height were measured<small>Until ticked, volumes are labelled Estimated.</small></span></label><p class="weightNote44" aria-live="polite">Actual weight for BMI ≤27.5; adjusted weight above 27.5. Maximum 70 kg for maintenance and for warning signs without shock. Shock is not capped. If oedema or effusions, use pre-illness weight if known.</p>'
}
// Weight counts as estimated until the user confirms it was measured. Editing it withdraws that confirmation.
// What is still missing before a weight can be used, in plain words.
function weightGap44(){
 if(!(+v.kg>0))return 'Set weight.'
 if(yn('preg')&&!v.pw)return 'Choose which weight this is.'
 const m=bodyMass(+v.kg,+v.height,+v.sex)
 return !(m.bmi>0)?'Add height to use this weight.':m.bmi>27.5&&!(m.Adjusted>0)?'Choose male or female for the adjusted weight.':'Confirm weight.'
}
function estimated44(){return +v.kg>0&&v.measured!=='1'}
// Pregnancy or postpartum: the user states which weight was entered. No fluid volume is given until then.
function pregOptions44(){return [['','Choose'],['booking','Booking or pre-pregnancy'],['current','Current only, booking unknown']].map(([k,s])=>'<option value="'+k+'" '+((v.pw||'')===k?'selected':'')+'>'+s+'</option>').join('')}
function kgName44(){return !yn('preg')?'Actual weight (kg)':v.pw==='booking'?'Booking weight (kg)':v.pw==='current'?'Current weight (kg)':'Weight (kg)'}
function weightName44(basis){return basis==='Actual'&&yn('preg')&&v.pw?(v.pw==='booking'?'Booking':'Current'):basis}
function pregLabel44(){
 if(!yn('preg')||!(+v.kg>0))return ''
 if(v.pw==='booking')return 'Booking weight'
 if(v.pw!=='current')return 'Pregnancy: weight type not chosen'
 return bodyMass(+v.kg,+v.height,+v.sex).bmi>27.5?'Current pregnancy weight, BMI may not reflect obesity':'Current pregnancy weight, may overestimate'
}
function pregClear44(){Object.assign(v,{fb:'',dose:'',ub:'',uw:'',table:''});delete v.btWeight;delete v.btPrbc42}
function pregEdit44(yes){
 // Leaving a stated pregnancy weight behind would relabel it as an ordinary weight.
 if(v.pw){v.kg='';v.measured=''}
 v.preg=yes?'1':'2';v.pw='';pregClear44();pregDraw44()
}
function pregWeight44(x){
 if(v.pw&&x!==v.pw){v.kg='';v.measured=''}
 v.pw=['booking','current'].includes(x)?x:'';pregClear44();pregDraw44()
}
function pregDraw44(){
 for(const e of document.querySelectorAll('[data-preg44]'))e.checked=!!yn('preg')
 for(const e of document.querySelectorAll('[data-pregbox44]'))e.hidden=!yn('preg')
 for(const e of document.querySelectorAll('[data-pw44]'))e.value=v.pw||''
 for(const e of document.querySelectorAll('[data-kgname44]'))e.textContent=kgName44()
 for(const e of document.querySelectorAll('[data-weight44="kg"]'))e.value=v.kg??''
 for(const e of document.querySelectorAll('[data-measured44]'))e.checked=v.measured==='1'
 weightRefresh44()
}
function measuredEdit44(yes){
 v.measured=yes?'1':''
 for(const box of document.querySelectorAll('[data-measured44]'))box.checked=!!yes
 for(const out of document.querySelectorAll('[data-dose44]'))if(plans[out.dataset.dose44])out.innerHTML=fluidDoseDisplay44(plans[out.dataset.dose44])
 if(typeof shell33!=='undefined')shell33.weight()
}
function fluidWeightEdit44(el){
 const key=el.dataset.weight44
 if(!['kg','height','sex'].includes(key))return
 v[key]=el.value
 if(key!=='sex'){v.measured='';for(const box of document.querySelectorAll('[data-measured44]'))box.checked=false}
 weightRefresh44(el,key)
}
function weightRefresh44(el,key){
 const m=yn('preg')&&!v.pw?{}:bodyMass(+v.kg,+v.height,+v.sex)
 const basis=m.bmi>0?(m.bmi>27.5?'Adjusted':'Actual'):''
 v.fb=basis;v.dose=m[basis]
 if(!(v.dose>0))v.fb=''
 // Owner decision, v14: urine output uses the same weight as fluid. Adjusted above BMI 27.5, otherwise actual.
 v.ub=v.fb;v.uw=v.fb?v.dose:''
 delete v.btWeight;delete v.btPrbc42;v.table=''
 for(const field of document.querySelectorAll('[data-weight44]'))if(field!==el&&field.dataset.weight44===key)field.value=el.value
 for(const out of document.querySelectorAll('[data-dose44]'))if(plans[out.dataset.dose44])out.innerHTML=fluidDoseDisplay44(plans[out.dataset.dose44])
 const uw=document.querySelector('[data-input44="uw"]');if(uw)uw.value=v.uw||''
 for(const [id,fn] of [['quota43',quotaResult43],['urine43',urineResult43]]){const out=document.getElementById(id);if(out)out.textContent=fn()}
 for(const panel of document.querySelectorAll('.prbc42')){panel.querySelector('input').value='';panel.querySelector('output').innerHTML=prbcResult42('');const boxes=panel.querySelectorAll('button');boxes.forEach((b,i)=>{const w=bloodWeights()[i];b.hidden=!w;if(w)b.textContent=w[0]+' · '+fmt(w[1],2)+' kg';b.setAttribute('aria-pressed','false')})}
 const ffp=document.getElementById('ffp44');if(ffp)ffp.textContent=ffpVolume44()
 live45()
 if(typeof shell33!=='undefined')shell33.weight()
}
function findings(k){
 const plan=plans[k]
 if(reference){
 const [title,source,lead,parts,g,t]=refs[k]
 const concrete=referenceAction37(k)
 if(n('age')<18)return '<h1 tabindex="-1">Adult pathway unavailable</h1><p>Use paediatric guidance.</p>'
 if(pageStop45(k))return '<h1 tabindex="-1">'+title+'</h1>'+stopCard45(k)
 return '<h1 tabindex="-1">'+title+'</h1>'+recheckNote45(k)+'<p><b>ICU bedside suggestion</b><br>'+(concrete||lead)+'</p>'+(k==='hlh'?hlPanel39()+hlTreatment43():k==='blood'?prbcPanel42()+component43():'')+parts.map(([a,b])=>'<p><b>'+a+'</b><br>'+b+'</p>').join('')+inlineClinical43(k)+cpgPage(pages[k],k)
 }
 const page=plan?.page||pages[k],title=plan?.title||safeTitle[k]||refs[k][0]
 const read=x=>typeof x==='function'?x():x
 const suggestion=bedsideAction(k)
 let action=suggestion?.[0]||(plan?read(plan.lead):advice(k)),note=suggestion?.[1]||(plan?read(plan.review):''),extra=''
 const show41=k==='mixed'
 const leakage41=show41&&([1,2,3].includes(choose('loss'))||which('mechanism',4))
 const bleed41=show41&&[0,2].includes(choose('loss'))
 const readings=Object.keys(pairs).filter(j=>j!=='hct'&&difference(j)&&path.some(id=>trendKeys(id).includes(j))).map(j=>units[j]+' · '+difference(j))
 const h=['cHct','dHct','hct'].find(id=>answers[id])
 const [a,b]=pairs.hct||[]
 const delta=Number((100*(+b- +a)/+a).toFixed(9))
 const mismatch=!!hctConflict44(k)
 const minor=v.age!==''&&v.age!=null&&+v.age<18
 const fall38=k==='cColloid'&&a&&b&&delta<=-20&&!difference('hct').startsWith('Check')
 const conflict=hctConflict44(k)
 const stop45=!minor&&pageStop45(k),blocked=minor||stop45||!!conflict||mismatch||fall38||(k==='cColloid'&&difference('hct').startsWith('Check'))
 if(blocked){
 action=stop45?'Recheck perfusion, bleeding and BP at the bedside before any fluid decision.':minor?'Adult pathway unavailable. Use paediatric guidance.':fall38?'HCT has fallen at least 20% from baseline. Assess for significant occult or overt bleeding now. Review the bleeding pathway before further fluid.':'Check the HCT comparison against your selection. For shock, compare with baseline using relative percentage change.'
 note=extra=''
 }
 const held45=blocked?'':hold45(k)
 if(held45){action=held45==='bleed'?'Answer one question about bleeding, then the dose is shown.':held45==='quota'?'Reassess before more IV fluid. The 48-hour quota is reached or would be passed.':held45==='blood'?'Major bleeding is recorded. Start blood before a second bolus or colloid.':held45==='late'?'Reassess leakage before more routine IV fluid.':held45==='fell'?'Check the total intake before choosing a rate.':'Recheck the blood pressure before choosing a dose.';extra=''}
 // Untreated decompensated shock: the bolus leads and the bloods follow it.
 if(!blocked&&!held45&&bridge45(k)&&v.blood45!=='1')action='Give this crystalloid only while blood is coming. '+action
 if(k==='dInitial'&&!blocked&&!held45){action=action.replace(baseline,after41);extra='<b>Send before the bolus if this causes no delay</b><br>'+bloods41}
 let html='<h1 tabindex="-1">'+(minor?'Adult pathway unavailable':blocked?'Check inputs':title)+'</h1>'+(!minor&&['cInitial','cMonitor','dInitial','dMonitor'].includes(k)?'<div class="callNow"><b>Call your senior now. Arrange HDU or ICU.</b><p>'+(k.endsWith('Monitor')?'Fluid is already running. Do not wait for the bed.':'Start fluid now, do not wait for the bed.')+'</p></div>':'')+'<div id="routeGuard44" aria-live="polite">'+(!minor?guardHtml44(conflict):'')+'</div>'+(stop45?stopCard45(k):minor?'':recheckNote45(k)+bloodCard45(k))+'<div id="routeTreatment44" data-was-blocked="'+(blocked?1:0)+'"><div class=summaryBox><b>Next step</b>'+(blocked?'':'<small class="icu37">ICU bedside suggestion</small>')+'<p>'+action+'</p>'+(!blocked&&plan?regimen(plan):'')+(extra?'<p>'+extra+'</p>':'')+(stop45?'':walkAlerts())+(!minor?vitals44()+(v.flow45&&k==='fluidReview'?'<p class="reading41">'+flowLine45()+'</p>':'')+(v.noBleed45===bleedKey45()&&['cContinue','cPending','dPending','dContinue'].includes(k)?'<p class="reading41">Bleeding assessed: none found. Ask again if shock persists.</p>':'')+risk44(k):'')+'</div>'
 if(show41&&!blocked){
  html='<h1 tabindex="-1">Persistent or recurrent shock</h1><div id="routeGuard44" aria-live="polite"></div><div id="routeTreatment44" data-was-blocked="0"><div class=summaryBox><p>'+action+'</p>'+walkAlerts()+vitals44()+risk44(k)+'</div>'
 }
 const red42=['major','occult'].includes(k)||bleed41
 if(red42&&!blocked)html+=prbcPanel42()+component43()
 if(note)html+='<p class="recheck37"><b>Reassess</b><br>'+note+'</p>'
 if((k==='hlh'||show41&&which('distribution',1))&&!blocked)html+=hlPanel39()+hlTreatment43()
 if(!blocked)html+=inlineClinical43(k)
 if(k==='recovering'&&!blocked)html+='<section class="summaryBox"><b>Before discharge</b><p>Confirm clinical improvement, 24–48 h without fever, stable circulation, improving appetite and adequate oral intake.</p><p>Check urine output of 0.5–1.5 mL/kg/h, no active bleeding and no respiratory distress.</p><p>Confirm rising platelets, stable HCT off IV fluids and resolving organ dysfunction.</p>'+badge(106,true)+'</section>'
 if(readings.length)html+='<p>'+readings.join('<br>')+'</p>'

 if(!blocked&&plan?.next)html+=stage40(plan.next)

 if(fall38&&!minor)html+='<button class=action onclick="proceedStage(\'bleeding\')">Assess bleeding</button>'
 html+='</div>'
 if(!minor&&(h||show41||['major','occult','bloodReview','noBase','cContinue','dContinue','cColloid','cPending','dPending'].includes(k)))html+=shockPanel41(!!leakage41)




 html+=cpgPage(page,k)
 if(h&&page!==detail[h].page&&h!=='hct')html+=cpgPage(detail[h].page,h)
 if(!blocked&&!plan){
 const [_,source,lead,parts,g,t]=refs[k]
 html+='<details class=help><summary>Supporting guidance</summary><b>'+source+'</b>'+parts.map(([a,b])=>'<p><b>'+a+'</b><br>'+b+'</p>').join('')+(k==='hlh'?'':toolBtn(t))+diagram(g)+guides.trend(k)+'</details>'
 }



 return html+'<div class=resultActions><button onclick="handCard.open()">Copy handover</button><button onclick="reviewAnswers(true)">Edit answers</button><button class=primary onclick="reviewAnswers(false)">Reassess</button><button onclick="restart()">Other problem</button></div>'
}
// No longer on a button. Kept as it was for the original safety checks; handcard.js makes the handover now.
async function copyResult44(){
 if(v.age!==''&&v.age!=null&&+v.age<18){$('handover44').textContent='Adult pathway unavailable.';return}
 const {pp,u,b,c,d,day}=facts()
 const route=current.startsWith('@')?current.slice(1):''
 const plan=plans[route],guard=hctConflict44(route)
 const held45=pageStop45(route)?'stop':hold45(route)
 const regimenText=held45?'Planned regimen '+holdWords45[held45]:!guard&&plan?.dose&&plan.page===19&&!Number.isFinite(quotaWeight44())?'Planned regimen: weight and height needed before a rate is given':!guard&&plan?.dose?('Planned regimen: '+plan.fluid+' · '+plan.dose[0]+(plan.dose[0]===plan.dose[1]?'':'–'+plan.dose[1])+(plan.dose[3]?' mL/kg':' mL/kg/h')+' · '+plan.dose[2]):''
 const info=['MY Dengue Companion · '+now()+' MYT',Number.isFinite(day)&&day>0?'Illness day '+fmt(day,0):'Illness day not entered',typeof care!=='undefined'&&care.now()?'Now: '+care.now()+(care.line()?'. '+care.line():''):'',path.filter(k=>answers[k]).map(k=>steps[k].title+': '+shown(k)).join('\n'),'BP '+fmt(n('sbp'))+'/'+fmt(n('dbp'))+' mmHg; PP '+fmt(pp)+'; HR '+fmt(n('hr')),'HCT '+fmt(b)+' → '+fmt(c)+'% · '+fmt(d/b*100)+'% relative','Urine '+fmt(u,2)+' mL/kg/h; fluid weight '+fmt(v.dose,2)+' kg'+(estimated44()?' (estimated)':'')+(pregLabel44()?' ('+pregLabel44()+')':''),'Recorded intake '+fmt(ledger().a,0)+' mL; output '+fmt(ledger().o,0)+' mL (recorded only)',hctConflict44(route)?'HCT conflict: reconcile before further treatment.':held45?'Safety check: '+(signs45().all.map(x=>x[1]).join(', ')||'reassess before further fluid')+'.':(bedsideAction(route)?.map(x=>x.replace(/<[^>]+>/g,' ')).join('\n')||''),!guard&&bridge45(route)?'MAJOR BLEEDING: packed red cells 5–10 mL/kg'+(Number.isFinite(quotaWeight44())?' ('+prbcVolume42(v.dose)+')':'')+(v.blood45==='1'?', started.':' first. Crystalloid only while blood is coming.'):'',regimenText,flowLine45(),'Confirm dengue notification within 24 hours of diagnosis.']
 try{await navigator.clipboard.writeText(info.filter(Boolean).join('\n'));$('handover44').textContent='Handover copied'}catch{$('handover44').textContent='Copy unavailable. Use your chart or the Review tool.'}
}
function bedsideHome(){
 stageSelected44=[]
 document.body.classList.add('home')
 const q=steps[current],root=current==='start',el=$('companion')
 if((!q||reference)&&focused)leaveFocus()
 picks=[...(answers[current]||[])]
 restoreScene()
 let html=''
 if(reference)html=findings(reference)
 else if(reviewing)html=reviewPanel()
 else if(!q)html=findings(current.slice(1))
 else {
 let d=detail[current],keys=trendKeys(current)
 const area=root?'Adult ICU · Clinical preview':shown('start')
 html='<div class=topline>'+(!root&&!focused?'<button class=back onclick="backQ()">‹ Back</button>':'')+'<span>'+area+'</span>'+(!focused?'<button class="push link" onclick="toggleFocus()">Full screen</button>':'')+'</div>'+'<h1 tabindex="-1">'+q.title+'</h1>'
 if(!root&&priorAnswers[current])html+='<p>Previous · '+shown(current,priorAnswers)+'</p>'
 if(['cHct','dHct','hct','cRepeat'].includes(current)&&keys.includes('hct'))html+='<div id="compare" class="panel41">'+comparison('hct')+'</div>'
  if(current==='oral')html+='<p>CPG: IV fluid is not needed if oral intake reaches 1–2 mL/kg/h.'+(Number.isFinite(quotaWeight44())?' For this patient: '+fmt(quotaWeight44(),0)+'–'+fmt(2*quotaWeight44(),0)+' mL/h.':'')+'</p>'
  html+=flowPanel45(current)+'<div class=choices>'+q.choices.map((s,i)=>'<button '+(flowClash45(current,i)?'disabled ':'')+'class="choice '+(picks.includes(i)?'picked':'')+'" style="'+colourFor(sceneKey(current,i))+'" onpointerdown="paintScene('+sceneKey(current,i)+')" onpointercancel="restoreScene()" onpointerleave="restoreScene()" onclick="'+(q.multi?'markMechanism':'answer')+'('+i+')"><span>'+s+'</span><span aria-hidden=true class=arrow>'+(q.multi?(picks.includes(i)?'✓':'+'):'›')+'</span></button>').join('')+'</div>'
 if(['cHct','dHct'].includes(current))html+='<p>'+plans[current[0]+'Pending'].lead+'</p>'
 if(current==='mechanism')html+='<p>With ongoing instability: recheck BP, capillary refill and lactate, repeat HCT, crossmatch if bleeding is suspected and perform focused cardiac and lung ultrasound in parallel. Do not automatically repeat a bolus.</p>'
 if(q.multi)html+='<button class=action onclick="submitMechanisms()" '+(picks.length?'':'disabled')+'>Continue · select all that apply</button>'
 if(!root)html+=cpgPage(d.page,current)
 if(root)html+='<div class=rgLinks><button onclick="roundUI.open(0)">Consultant round</button><button onclick="roundUI.open(1)">What am I missing?</button></div>'+previousReadings()+'<details class=help><summary>Guided assessments</summary>'+walkLinks('start')+'</details>'
 else {
 if(keys.length&&!(['cHct','dHct','hct','cRepeat'].includes(current)&&keys.includes('hct')))html+='<details class=help id=compare><summary>Compare values</summary>'+badge('delta')+'<p>Optional · use comparable values. For shock HCT, enter baseline first.</p>'+keys.map(comparison).join('')+'</details>'
 html+=guided40(current)+'<details class=help><summary>More checks and tools</summary>'+(q.why===signs?'':'<p>'+q.why+'</p>')+(q.visual!=null?diagram(q.visual):'')+'<button onclick="walkOpen(6)">All ICU checks</button><button onclick="libraryOpen()">Quick Tools</button>'+guides.trend(current)+'</details>'
 }
 }
 el.innerHTML='<div class="newScreen '+(q&&!reference?'questionPage':'resultPage')+(root&&!reference?' launcher':'')+'">'+html+'</div>'
 if(html.includes('id="hlInline39"')&&hlInline39()){
  if($('form').querySelector('#hlFields'))$('form').innerHTML=''
  $('hlForm39').innerHTML=hlForm(true)
  hlRefresh39()
 }
 if(typeof shell33!=='undefined')shell33.sync()
 window.scrollTo(0,0);el.querySelector('h1')?.focus({preventScroll:true})
}
