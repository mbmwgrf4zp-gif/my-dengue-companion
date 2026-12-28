// Ask Cik Aedes: a finder, not AI. She quotes approved lesson text word for word and opens pages in this app.
// She writes no dose of her own. When a drug is named she shows the Meds text (directdose.js). Trigger words, her lines and the few new sentences are listed in CLINICAL-CHANGE-v8.0.md.
const cik=(()=>{
 const wire=(k,s)=>{const p=k.map(([x,y])=>x+' '+y).join('L');return '<path d="M'+p+'" stroke="#232a3a" stroke-width="'+s+'"/><path d="M'+p+'" stroke="#f7f9fc" stroke-width="'+(s-1.6)+'" stroke-dasharray="5 15" stroke-dashoffset="-10"/>'}
 // Original drawing. Moods: caught, smug, furious.
 function bug(mood='caught',label=''){
  const pick=(a,b,c)=>({caught:a,smug:b,furious:c})[mood],D='#232a3a',E='#39435a',W='#f7f9fc'
  const wing=s=>'<g transform="translate(120 122) scale('+s+' 1) rotate('+pick(26,14,-6)+')"><g class="wing"><path d="M8 0C40-26 84-22 88-4C88 14 42 18 8 8Z" fill="#c9d9ee" fill-opacity=".85" stroke="#8ea3c0" stroke-width="2"/><path d="M14 2C40-8 62-9 80-5M16 5C40 4 58 5 72 3" stroke="#8ea3c0" stroke-width="1.5" fill="none"/></g></g>'
  const legs=[[[108,142],[76,150],[62,186],[50,206]],[[132,142],[164,150],[178,186],[190,206]],[[110,150],[88,172],[84,204],[74,212]],[[130,150],[152,172],[156,204],[166,212]]]
  const arms=pick([[[106,128],[78,126],[58,102]],[[134,128],[162,126],[182,102]]],[[[106,130],[84,146],[112,152],[138,146]],[[134,130],[156,146],[128,158],[102,150]]],[[[106,128],[74,116],[70,86]],[[134,128],[166,116],[170,86]]])
  const g=a=>'<g fill="none" stroke-linecap="round" stroke-linejoin="round">'+a+'</g>',[px,py]=pick([0,2],[6,1],[0,3]),nose=pick('M120 102Q119 118 112 132','M120 102Q124 116 136 124','M120 102V136')
  const eye=x=>'<circle cx="'+x+'" cy="84" r="17.5" fill="'+W+'"/><circle cx="'+(x+px)+'" cy="'+(84+py)+'" r="8" fill="#a5122b"/><circle cx="'+(x+px)+'" cy="'+(84+py)+'" r="4.2" fill="#18060b"/><circle cx="'+(x+px+3)+'" cy="'+(81+py)+'" r="2" fill="#fff"/>'
  const glass='M30 230L42 26Q43 12 58 12H182Q197 12 198 26L210 230Q120 246 30 230Z'
  return '<svg class="bug" viewBox="0 0 240 250" '+(label?'role="img" aria-label="'+label+'"':'aria-hidden="true"')+'><ellipse cx="120" cy="232" rx="104" ry="13" fill="#cbd4e0"/><path d="'+glass+'" fill="#fff" fill-opacity=".55"/>'+
   wing(1)+wing(-1)+g(legs.map(l=>wire(l,5)).join(''))+
   '<path d="M104 142C94 166 98 200 120 212C142 200 146 166 136 142Z" fill="#c8213b"/><path d="M101 158Q120 168 139 158M100 174Q120 185 140 174M103 190Q120 200 137 190" stroke="'+D+'" stroke-width="5" fill="none"/><path d="M108 150Q103 164 105 178" stroke="#ff8c98" stroke-width="4" stroke-linecap="round" fill="none"/>'+
   '<ellipse cx="120" cy="130" rx="23" ry="20" fill="'+D+'"/><path d="M108 116Q101 128 109 142M132 116Q139 128 131 142M117 121V139M123 121V139" stroke="'+W+'" stroke-width="2.6" fill="none" stroke-linecap="round"/>'+g(arms.map(l=>wire(l,6)).join(''))+
   '<g transform="rotate('+pick(0,-7,0)+' 120 100)"><path d="M104 62Q92 40 74 38M136 62Q148 40 166 38" stroke="'+D+'" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M95 48L92 38M85 42L80 32M145 48L148 38M155 42L160 32" stroke="'+D+'" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="120" cy="86" rx="37" ry="31" fill="'+D+'"/>'+eye(102)+eye(138)+
   '<path d="'+pick('M83 78a19 19 0 0 1 38 0ZM119 78a19 19 0 0 1 38 0Z','M83 84a19 19 0 0 1 38 0ZM119 78a19 19 0 0 1 38 0Z','M82 66L121 82L121 62L90 58ZM158 66L119 82L119 62L150 58Z')+'" fill="'+E+'"/><path d="'+pick('M107 108Q113 105 116 107','M124 107Q134 110 139 101','M106 109L111 105L115 109')+'" stroke="'+W+'" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'+
   '<path d="'+nose+'" stroke="'+D+'" stroke-width="9" fill="none" stroke-linecap="round"/><path d="'+nose+'" stroke="#8d99b0" stroke-width="4" fill="none" stroke-linecap="round"/></g>'+
   (mood==='furious'?'<path d="M36 70l-14-6M34 86h-14M204 70l14-6M206 86h14" stroke="#a5122b" stroke-width="4" stroke-linecap="round"/>':'')+
   '<path d="'+glass+'" fill="none" stroke="#8d9db5" stroke-width="4"/><path d="M60 42L53 168" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M73 38L71 76" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>'
 }

 // Where a button goes. Pages close this panel; the rest open on top of it.
 const page=(t,fn)=>[t,fn,true],over=(t,fn)=>[t,fn,false]
 const ref=k=>{openReference(k)}
 // Opens the exact Blood products section. A choice the user has already made there is kept, never overwritten.
 function bloodTo(p,i){tool(7);bloodPick('btPage',p);const k=p?'btProduct':'btReason';if(i!=null&&(v[k]==null||p&&!v.btMl))bloodPick(k,i)}
 const to={
  shock:page('Treat shock',()=>journey.open('shock')),needicu:page('Need ICU?',()=>journey.open('icu')),rapid:page('Start rapid assessment',()=>shell33.start(8)),warn:page('Warning signs without shock',()=>shell33.start(0)),bleed:page('Suspected bleeding',()=>shell33.start(4)),organ:page('Organ dysfunction',()=>shell33.start(5)),need:page('Further fluid?',()=>shell33.start(6)),recover:page('Recovery assessment',()=>shell33.start(7)),
  starting:page('Is leakage starting?',()=>journey.open('start')),ending:page('Is leakage ending?',()=>journey.open('end')),febrile:page('Febrile phase',()=>journey.open('febrile')),critical:page('Critical phase',()=>journey.open('critical')),
  fluid:page('Fluid volume',()=>tool(1)),hct:page('HCT change',()=>tool(2)),urine:page('Urine output',()=>tool(3)),hlh:page('HLH screen',()=>tool(4)),discharge:page('Discharge review',()=>tool(5)),icu:page('ABG and ventilator',()=>tool(6)),blood:page('Blood products',()=>tool(7)),
  dic:over('Overt DIC · ISTH',()=>roundsGuide.show(13)),infect:page('Possible secondary infection (bacterial)',()=>{$('ask').close();openReference('@infection')}),
  monitor:over('Monitoring schedule',()=>roundsGuide.show(0)),stop:over('Reduce or stop IV?',()=>roundsGuide.show(1)),preg:over('Pregnancy & anaesthesia',()=>roundsGuide.show(2)),others:over('High-risk patients',()=>roundsGuide.show(3)),resp:over('Respiratory support',()=>roundsGuide.show(5)),liver:over('Acute liver failure',()=>roundsGuide.show(6)),heart:over('Myocarditis',()=>roundsGuide.show(7)),congest:over('Fluid accumulation',()=>roundsGuide.show(8)),
  persist:page('Persistent shock',()=>shell33.start(3)),comp:page('Compensated shock',()=>shell33.start(1)),decomp:page('Decompensated shock',()=>shell33.start(2)),neuro:page('Altered consciousness',()=>ref('@neuro')),cardiac:page('Cardiac review',()=>ref('@cardiac')),metabolic:page('Metabolic review',()=>ref('@metabolic')),
  lactate:page('Lactate change',()=>openTab(6,true,1)),ppvcalc:page('PPV / SVV calculator',()=>openTab(6,true,3)),flow:page('Flow change calculator',()=>openTab(6,true,4)),echocalc:over('Bedside ultrasound',()=>pocus.open()),cxrpage:over('Chest X-ray',()=>cxr.open()),rdtpage:over('Rapid test reader',()=>bedPages.open('rdt')),isitpage:over('Is it dengue?',()=>bedPages.open('isit')),linespage:over('Lines and tubes',()=>bedPages.open('lines')),callpage:over('Call the doctor?',()=>ward.open()),testspage:over('First blood tests',()=>bedPages.open('tests')),signspage:over('Heart and brain signs',()=>bedPages.open('signs')),clotpage:over('Bleeding: what is missing?',()=>clot.open()),intakelog:page('48-hour intake',()=>quota.open()),dischcheck:page('Discharge checks',()=>openTab(5,true,0)),
  prbccalc:page('PRBC calculator',()=>bloodTo(1,0)),ffpcalc:page('FFP calculator',()=>bloodTo(1,1)),cryocalc:page('Cryoprecipitate reference',()=>bloodTo(1,2)),pltcalc:page('Platelet reference',()=>bloodTo(1,3)),bloodind:page('Blood products: indication',()=>bloodTo(0)),bloodproc:page('Blood products: planned procedure',()=>bloodTo(0,2)),bloodlow:page('Blood products: isolated low platelets',()=>bloodTo(0,3)),
  hacor:over('HACOR · NIV',()=>roundsGuide.show(10)),pf:page('P/F ratio',()=>openTab(6,true,0)),driving:page('Driving pressure',()=>openTab(6,true,2)),vent:over('Guide: ventilator',()=>guides.show(2)),arterial:over('Guide: arterial line',()=>guides.show(0)),muscle:page('Muscle injury review',()=>ref('@muscle')),
  rox:over('ROX · HFNC',()=>roundsGuide.show(9)),kdigo:over('KDIGO · AKI',()=>roundsGuide.show(11)),iapcalc:over('Abdominal pressure',()=>roundsGuide.show(12)),medreview:over('Medication review',()=>roundsGuide.show(4)),plrguide:over('Guide: passive leg raise',()=>guides.show(5)),ppvguide:over('Guide: PPV',()=>guides.show(3)),lungguide:over('Guide: lung ultrasound',()=>guides.show(4)),echoguide:over('Guide: echo and VTI',()=>guides.show(12)),weight:over('Patient weight',()=>editWeight()),
  curve:over('Disease trajectory',()=>roundUI.open(3)),miss:over('What am I missing?',()=>roundUI.open(1)),meds:over('Medications',()=>meds.open()),cpg:over('Open the CPG',()=>showInfo('sourcesApp'))}
 const drug=name=>{const r=meds.rows.find(r=>r.name===name);return over('Open '+name+' in Meds',()=>workspace.med(r.id))}
 const lessonLink=i=>page('Lesson: '+dengueLessons[i].title,()=>learnV3.topic(i))

 // Short answers the lessons do not give directly. Wording checked against the CPG page shown with each one (V0.9.2-CIK-AEDES.md).
 const facts={
  serology:['When to send dengue tests','Send the combined rapid test (NS1, IgM and IgG) when you suspect dengue. It is the CPG’s first-line test in adults. NS1 appears early, IgM from about days 3–5, and IgG later. If fever is under 5 days and the test is negative but the story still fits, repeat it. In secondary infection NS1 can clear by days 6–7, so read all three results together.','§7.2 · pp. 17–21 · Table 5 · Recommendation 1'],
  aspirin:['Aspirin and other antiplatelets','Do not use aspirin for fever or pain in dengue. If the patient already takes it for heart disease or stroke, continuing or stopping is a clinical decision. After a recent stent, discuss it with the cardiologist, neurologist or vascular surgeon: weigh stent thrombosis against bleeding. In heart failure, the CPG suggests a temporary stop if platelets are below 100 ×10⁹/L, if bleeding occurs, or for a few days in the critical phase.','Antiplatelet, p. 32 · Heart failure, §10.2, p. 74'],
  cryo:['Cryoprecipitate','For clinically significant bleeding with fibrinogen below 100 mg/dL. Do not correct a laboratory result alone when there is no significant bleeding.','§9.4.2(e) · p. 56'],
  ffp:['Fresh frozen plasma','May be considered for clinically significant bleeding when fibrinogen is at least 100 mg/dL but PT or aPTT is more than 1.5 times normal. Do not correct a laboratory result alone when there is no significant bleeding.','§9.4.2(e) · p. 56'],
  teg:['TEG and ROTEM','An adjunct to guide targeted transfusion in selected patients with significant or refractory bleeding. Not for routine use: evidence in dengue is limited.','§9.4.2(d) · pp. 55–56']}
 // [lesson, section], word groups that must all be present, buttons, her line (none on grave topics).
 const topics=[
  [['f','serology'],['serology when','serology','test when','ns1 when'],['+2'],'Test too early and I may hide.'],
  [['f','aspirin'],['aspirin','aspirin give','aspirin stop','aspirin platelet low','aspirin bleed'],['=Aspirin']],
  [['f','cryo'],['cryo','cryo transfuse','cryo when','cryo give','fibrinogen low'],['blood','bleed']],
  [['f','ffp'],['ffp','ffp transfuse','ffp when','ffp give'],['blood','bleed']],
  [['f','teg'],['teg','teg when','teg bleed'],['clotpage','bleed']],
  [[5,1],['hct low','hct bleed','hct stable'],['bleed','hct'],'Good news or bad news? Look at the patient, not just the number.'],
  [[5,0],['hct high','hct','hct calc','haemoconcentration'],['hct','starting'],'That can be plasma escaping. My work.'],
  [[5,2],['platelet low','platelet','platelet high','platelet nadir'],['starting','monitor'],'Watch it. Don’t panic over it alone.'],
  [[11,2],['platelet transfuse','plasma transfuse','prophylactic transfuse'],['blood','bleed'],'Not just for a number.'],
  [[11,1],['transfuse','redcell','redcell transfuse','bleed transfuse'],['bleed','blood']],
  [[11,0],['bleed','occult bleed','gum bleed','menses','petechiae','haematuria','hb','hb low'],['bleed','blood']],
  [[16,0],['urine low','urine','catheter'],['urine','warn','shock']],
  [[16,1],['lactate','acidosis','abg','lactate high','bicarbonate'],['shock','miss']],
  [[16,2],['dialysis','aki','creatinine','potassium','sodium','renal injury'],['organ','urine']],
  [[7,1],['nsaid','nsaid give'],['=NSAIDs'],'No. Pity, I’d have enjoyed that.'],
  [[7,1],['steroid','steroid give'],['=Dexamethasone','hlh'],'Not as a routine. Nice try.'],
  [[7,0],['paracetamol','fever medicine','pain medicine','fever high medicine'],['=Paracetamol'],'Go easy. The liver has enough trouble.'],
  [[1,0],['headache','diarrhoea','leucopenia','nausea','febrile','fever','febrile phase','day early'],['febrile','starting'],'My opening act.'],
  [[1,1],['critical','fever settle','critical phase','fever low','defervescence','when leak'],['starting','critical'],'Fever gone? That’s when I get interesting.'],
  [[1,2],['fluid stop','recovery','recovery phase','reabsorption','fluid stop when'],['stop','ending','recover'],'I’m leaving. Go easy on the drip.'],
  [[6,0],['fluid oral','fluid maintenance','fluid febrile','oral','fluid','maintenance','holliday'],['febrile','fluid'],'If they can drink, let them drink. I do.'],
  [[6,1],['quota','fluid quota','fluid critical','b2','fluid limit','deficit'],['warn','fluid'],'A limit, not a target. Even I can count.'],
  [[2,1],['test negative','ns1','igm','igg','pcr','ns1 negative'],['+2'],'Test too early and I may hide.'],
  [[2,0],['test','test which','rapid test','diagnosis'],['+2'],'Which day is it? That changes everything.'],
  [[2,2],['vaccine test','vaccine ns1','vaccine igm'],['+2']],
  [[0,0],['serotype','virus','second infection','immune'],['+0'],'Four kinds. Try not to collect them.'],
  [[0,0],['secondary infection','secondary infection what'],['infect']],
  [[0,1],['leak','plasma leak','leak why','leak what','effusion what','haemoconcentration why'],['starting','curve'],'Yes. That was me.'],
  [[0,2],['shock why','shock what','shock mechanism'],['shock','+0']],
  [[8,0],['normalbp','fastheart','compensated','shock compensated','shock compensated what','pulsepressure'],['shock','+8']],
  [[8,1],['slowheart','decompensated','shock decompensated','shock decompensated what'],['shock','+8']],
  [[9,1],['shock persistent','refractory','tamponade','shock mechanism persistent'],['shock','miss']],
  [[9,1],['sepsis','crp','antibiotic'],['infect','shock']],
  [[11,2],['inr','dic','fibrinogen','coagulopathy'],['dic','blood','bleed']],
  [[3,0],['warningsign','abdominal','vomit','lethargy','warningsign what','liver enlarge','postural'],['warn','starting']],
  [[3,1],['severe what','classification','severe dengue','severity'],['+3']],
  [[4,0],['admit','outpatient','send home','admit when','clinic'],['monitor','+4'],'Daily review. I’m persistent too.'],
  [[4,1],['monitor','monitor often','observation','vitals often','bloods often','chart'],['monitor'],'Watch closely. I do.'],
  [[4,2],['handover','refer','escalate','transfer'],['+4']],
  [[18,0],['discharge','discharge when','home when'],['discharge','recover'],'Finally. Tick every box first.'],
  [[18,2],['discharge advice','followup'],['discharge']],
  [[10,1],['plr','responsive','svv','ppv','vti'],['need','icu']],
  [[10,2],['tolerance','overload risk','fluid more','fluid need'],['need','congest']],
  [[12,0],['noradrenaline','vasopressor','inotrope','pressor'],['shock','=Noradrenaline']],
  [[13,0],['overload','fluid overload','effusion','oedema','congestion','ascites','oxygen'],['congest','resp','stop']],
  [[13,2],['ventilation','niv','hfnc','intubate'],['resp','icu']],
  [[14,0],['sugar','bilirubin','liver','ast','liver high','jaundice','liver failure'],['liver','organ']],
  [[14,1],['heart','myocarditis','echo','troponin','ecg'],['heart','organ']],
  [[14,2],['brain','muscle','ck','encephalitis','weakness'],['organ']],
  [[15,1],['triglyceride','spleen','hscore','hlh score','hlh test','hlh calc'],['hlh','+15']],
  [[15,0],['hlh','fever return','ferritin','fever persistent'],['hlh','+15']],
  [[17,0],['pregnant','pregnant dengue','postpartum','caesarean','epidural','spinal'],['preg']],
  [[17,1],['kidney disease','heart disease','cirrhosis','esrd'],['others']],
  [[17,2],['obese','elderly','hypertension','weight','obese weight'],['others','fluid']],
  [[17,1],['diabetes'],['others']]]
 // Ward words, short forms and common Malay, in the order they are replaced.
 const words=[
  [/\b(no|poor|low|less|tak|minimal|reduced|drop\w*) (urine|pee|uo|u\/o|kencing)( output)?\b|\b(urine|uo|u\/o)( output)? (is )?(poor|less|minimal|nil|reduced)\b|\b(oliguri\w*|anuri\w*)\b|\bnot passing urine\b/g,' urine low '],
  [/\b(bp|blood pressure|sbp|systolic) (is |still |now )?(ok|okay|normal|stable|fine|good|maintain\w*|preserved|holding)\b|\b(normal|stable|good|ok) (bp|blood pressure)\b/g,' normalbp '],[/\btachy\w*\b|\bnadi laju\b|\b(hr|heart rate|pulse|pulse rate) (is )?(high|fast|up|naik|laju|rapid)\b|\b(hr|heart rate|pulse rate) ?(1[0-9]\d|2\d\d)\b/g,' fastheart '],[/\bbrady\w*\b/g,' slowheart '],
  [/\b(ph|hco3|bicarb|be) ?-?\d[\d.]*\b|\bbase (excess|deficit)\b/g,' acidosis '],[/\bhigh flow\b/g,' hfnc '],[/\bdemam (balik|semula|datang balik)\b/g,' fever return '],[/\bthird spac\w*\b/g,' leak '],[/\b(wbc|twc|white cells?) (is )?(high|up|raised|naik)\b/g,' sepsis '],[/\b(wbc|twc|white cells?)( count)?( (is )?(low|drop\w*|turun))?\b/g,' leucopenia '],
  [/\b(high|raised|elevated|uncontrolled|naik|tinggi) (bp|blood pressure)\b|\b(bp|blood pressure|sbp) (is |very |so )?(high|raised|elevated|up|naik|tinggi|uncontrolled)\b/g,' hypertension '],[/\b(secondary|superimposed|bacterial|super) ?(bacterial )?infections?\b|\bsuperinfection\b/g,' secondary infection '],
  [/\bfever (is )?(gone|settl\w*|subsid\w*|resolv\w*|down|stopp?ed|touching)\b|\b(no more|no) fever\b|\bafebrile\b|\bdeferv\w*\b|\btemp\w* (is )?(settl\w*|drop\w*|down|fall\w*)\b|\bdemam (hilang|kebah|turun)\b/g,' fever settle '],
  [/\bfever (again|is back|came back|comes back|back|recur\w*|return\w*)\b|\b(recurrent|second|new) fever\b/g,' fever return '],
  [/\b(second|2nd|another|repeat) (dengue|infection|time)\b|\bdengue (again|twice)\b/g,' second infection '],
  [/\bpulse pressure\b|\bpp\b/g,' pulsepressure '],[/\bwarning signs?\b|\bred flags?\b/g,' warningsign '],[/\bpacked (red )?cells?\b|\bred cells?\b|\bprbcs?\b|\bpint\w*\b|\brbc\b/g,' redcell '],
  [/\bfresh frozen plasma\b/g,' ffp '],[/\b(day )?\bbody weight\b/g,' weight '],[/\bfollow ?up\b/g,' followup '],[/\bsend (him |her |them |patient )?home\b|\bbalik rumah\b/g,' send home '],[/\bgo(ing)? home\b/g,' discharge '],[/\bdizz\w*\b.{0,12}\bstand\w*\b|\bpostural (drop|dizz\w*)\b/g,' postural '],[/\bkidney injury\b/g,' aki '],[/\bplasma leak\w*\b/g,' leak '],
  [/\b(third|3rd) space\b/g,' leak '],[/\bheart failure\b/g,' heart disease '],[/\b(ckd|eskd|esrf|kidney failure|renal failure)\b/g,' esrd ']]
 const same={hct:'pcv haematocrit hematocrit',platelet:'plt plts platelets platlet trombosit',urine:'uo u/o pee kencing oliguria',fluid:'fluids ivf ivd drip drips iv saline hartmann hartmanns crystalloid air',low:'drop drops dropping dropped fall falls falling fell down decrease decreasing decreased turun rendah reducing',high:'rise rises rising rose up increase increasing increased naik raised tinggi elevated',
  stop:'off taper wean tapering weaning reduce cut discontinue berhenti',transfuse:'transfusion transfusing',nsaid:'nsaids ibuprofen brufen diclofenac voltaren ponstan mefenamic naproxen celecoxib ketorolac arcoxia',aspirin:'cardiprin asa antiplatelet antiplatelets dapt clopidogrel plavix ticagrelor',teg:'rotem viscoelastic',steroid:'steroids dexa dexamethasone hydrocort hydrocortisone prednisolone pred methylpred',paracetamol:'pcm panadol acetaminophen paracetemol perfalgan',medicine:'medication meds med drug drugs ubat',pain:'myalgia sakit',headache:'kepala',diarrhoea:'cirit diarrhea loose',nausea:'nauseous loya',sepsis:'septic pneumonia procalcitonin pct',crp:'esr',antibiotic:'antibiotics abx',inr:'aptt',coagulopathy:'coagulopathic',triglyceride:'triglycerides tg',spleen:'splenomegaly',haematuria:'hematuria',
  bleed:'bleeding bleeds blood darah haemorrhage hemorrhage berdarah',fever:'demam temperature temp',settle:'settling',test:'tests testing kit rtk dx rdt',negative:'neg',admit:'admission ward masuk',discharge:'dc d/c',vomit:'vomiting muntah',abdominal:'abdo abdomen perut tummy',lethargy:'lethargic lemah',
  pregnant:'pregnancy mengandung antenatal obstetric',postpartum:'postnatal delivered',caesarean:'lscs caesar cesarean',epidural:'neuraxial',obese:'obesity bmi fat gemuk',elderly:'older geriatric tua',hypertension:'htn hypertensive',diabetes:'dm diabetic dka metformin',sugar:'glucose dxt hypoglycaemia hypoglycemia gula',heart:'cardiac trop troponins arrhythmia',disease:'failure',
  noradrenaline:'norad norepinephrine nora',vasopressor:'vasopressors',overload:'overloaded congested creps crepts crackles crepitations',effusion:'effusions pleural',oedema:'edema',oxygen:'o2 spo2',liver:'hepatic hepatitis transaminitis',ast:'alt lft lfts transaminase transaminases',ck:'cpk rhabdo rhabdomyolysis myositis',brain:'neuro',weakness:'weak',hlh:'hemophagocytic haemophagocytic macrophage',
  dialysis:'crrt rrt sled haemodialysis',aki:'renal',creatinine:'creat',potassium:'k k+ hyperkalaemia hyperkalemia',lactate:'lac lact lactic',acidosis:'acidotic',monitor:'monitoring',often:'frequency frequent hourly',leak:'gallbladder leaking leakage leaks leaked',critical:'crit',recovery:'recover recovering convalescent sembuh',quota:'allowance',
  vaccine:'vaccination vaccinated qdenga dengvaxia vaksin',ventilation:'ventilator ventilated',intubate:'intubation tube',persistent:'refractory ongoing',mechanism:'cause causes',why:'how',serotype:'serotypes denv',petechiae:'epistaxis',hb:'haemoglobin hemoglobin',sodium:'na hyponatraemia hyponatremia electrolyte electrolytes',menses:'period menstruation menorrhagia',cryo:'cryoprecipitate',ffp:'',classification:'classify class',refer:'referral',more:'extra further tambah',need:'needs',calc:'calculate calculator',plr:'legraise',echo:'pocus ultrasound scan',tolerance:'tolerate',responsive:'responsiveness',oral:'drink drinking minum orally makan eat eating intake'}
 const canon={};for(const [k,list] of Object.entries(same)){canon[k]=k;for(const w of list.split(' '))if(w)canon[w]=k}
 for(const [,groups] of topics)for(const w of groups.join(' ').split(' '))canon[w]??=w
 const serious='shock hypotension hypotensive collapse collapsed clammy mottled thready bleeding haematemesis malaena unconscious unresponsive drowsy confused seizure restless breathless'.split(' ')
 function near(a,b){ // one letter added, missing, wrong or swapped
  if(Math.abs(a.length-b.length)>1||a===b)return a===b
  let i=0;while(i<a.length&&a[i]===b[i])i++
  return a.slice(i+1)===b.slice(i+1)||a.slice(i)===b.slice(i+1)||a.slice(i+1)===b.slice(i)||a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2)
 }
 const known=Object.keys(canon).filter(w=>w.length>4),plain=new Set('stock short sorted should shows shown there their where which would could about after start still other later right seven kenal orang renal bleed breed blend liver river fever never'.split(' '))
 const tidy=q=>' '+cikIntent.plain(q).replace(/→|⇒|->|=>/g,' to ').replace(/[’‘]/g,"'").replace(/[^a-z0-9<>=%.\/+'\s-]/g,' ').replace(/\b(s?bp|sys|systolic|crt|pp|map|rr|hr|gcs|spo2|sats?|plts?|hct|hb)(\d)/g,'$1 $2').replace(/(\d)o\b/g,(_,d)=>d+'0').replace(/\s+/g,' ').trim()+' '
 const spell=q=>q.replace(/[a-z]{4,}/g,w=>canon[w]||plain.has(w)||serious.includes(w)?w:serious.find(k=>near(w,k))||w)

 // Emergencies are checked first, on the words as typed. False alarms are cheap; a miss is not.
 // danger.js reads the message first, in full. The older patterns below run on both the typed and the cleaned words, as a second net.
 function urgent(raw){
  const D=cikDanger.read(raw);if(D.kind==='arrest'||D.kind==='child')return D.kind
  // What danger.js has already settled is not left for the older patterns to misread: a baby still to be born, GCS under sedation, a glucose that has come back up.
  const net=s=>{let t=cikDanger.past(s);if(D.mum)t=t.replace(/\b(?:baby|babies|bayi)\b/gi,' fetal ');if(D.sedated)t=t.replace(/\bgcs\b[^,;]{0,12}?\d{1,2} ?t?\b/gi,' ');if(D.sugarOk)t=t.replace(/\b(?:glucose|gluc|dxt|gula|sugar|cbs|bsl|rbs|hypoglyc\w*|reflo)\b/gi,' ');if(D.hbOk)t=t.replace(/\b(?:hb|hgb|ha?emoglobin)\b/gi,' ');return t}
  const old=words_(net(cikDanger.light(raw)))||words_(net(D.q))
  return old==='child'||old==='arrest'?old:D.kind==='shock'||old==='shock'?'shock':D.kind||old
 }
 // One alarm for the whole message: every emergency found, the first action, and treatments to hold.
 function alarmFor(raw,kind){
  const D=cikDanger.read(raw),q=cikIntent.clear(spell(tidy(cikDanger.past(cikDanger.light(raw))))),base=cikIntent.aim(q,kind)||{},C=cikDanger.cards,ids=D.finds.map(x=>x.id),why=Object.fromEntries(D.finds.map(x=>[x.id,x.why]))
  const add=id=>{if(!ids.includes(id))ids.push(id)}
  if(kind==='shock'&&!/^Low glucose/.test(base.title||''))add('shock')
  if(cikIntent.sugar(q)&&!D.sugarOk)add('sugar');if(cikIntent.loss(q)&&!D.hbOk||base.to?.[0]==='bleed')add('bleed');if(kind==='rapid'&&cikIntent.brain(q))add('brain')
  if(kind==='rapid'&&cikIntent.lungs(q))add('breath')
  if(kind==='rapid'&&!ids.length&&base.to?.includes('resp'))add('breath')
  if(kind==='rapid'&&!ids.length&&base.to?.includes('neuro'))add('brain')
  if(kind==='rapid'&&!ids.length&&base.to?.includes('kdigo'))add('urine')
  ids.sort((a,b)=>cikDanger.order.indexOf(a)-cikDanger.order.indexOf(b))
  const st=stageNow(raw),late=st.n>=2&&ids.includes('shock')
  const both=ids.includes('shock')&&ids.includes('bleed'),one=ids.length===1?C[ids[0]]:null,mine=one&&!/^(shock|bleed|breath|brain)$/.test(ids[0])
  const first=both&&!base.to?.includes('congest')?['bleed',...(base.to||[])]:mine?one.to:base.to||one?.to||[]
  const to=[...new Set([...(late&&!ids.includes('bleed')?['persist']:[]),...first,...(ids.length>1?ids.flatMap(k=>C[k].to.slice(0,2)):[])])].slice(0,5)
  return {kind,finds:ids.map(id=>({id,why:why[id]||''})),stop:cikDanger.hold(D.q,Object.fromEntries(ids.map(k=>[k,1]))),odd:D.odd||[],title:ids.length>1?'More than one emergency':late&&ids[0]==='shock'?'Persistent shock after two boluses':/^(lowk|mother|lowna|highsugar)$/.test(ids[0])?one.title:base.title||one?.title||(kind==='shock'?'This could be shock':'This could be an emergency'),why:late&&ids.length===1&&ids[0]==='shock'?later(raw):mine||why.breath&&one?one.act:base.why||one?.act||'Assess the patient now.',src:one?.src||'',to:to.length?to:['rapid','shock'],topic:ids.length===1&&ids[0]==='shock'?'shock':ids.length===1&&ids[0]==='bleed'?'blood':'sick'}
 }
 function words_(raw){
  const q=cikIntent.clear(spell(tidy(raw))),num=re=>[...q.matchAll(re)].map(m=>+m[1]),has=re=>re.test(q)
  const child=/\b(child(?! ?-?(?:pugh|[abc]\b))|children|kid|kids|baby|babies|infant|toddler|neonate|newborn|paed\w*|ped(s|iatric\w*)|budak|bayi|month\w* old|mo old)\b/
  if(has(child)&&!has(/\bbaby\b.*\b(born|delivered)\b/)||num(/\b(\d{1,2}) ?-?(?:yo\b|y\/o|y\.o|yrs?\b|years?[ -]old|tahun)/g).some(x=>x<18))return 'child'
  if(has(/\b(cardiac arrest|arrest(ed|ing)?|no pulse|pulseless|asystole|cpr|vf|pea|not breathing|stopped breathing|apnoe\w*|apne\w*)\b/))return 'arrest'
  const study=cikIntent.study(q)||has(/^ (what is|what's|whats|define|explain|meaning of|difference between|teach me|why (does|do|is|can) (dengue|shock|plasma))\b/)&&!has(/\d|\b(patient|my|now|pt|he|she)\b/)
  const bp='(?:s?bp|systolic|sys|(?<!(?:abdominal|abdo|pulse|airway|plateau|driving|venous|peak) )pressure|tekanan darah)',bad='(?:low|drop\\w*|fall\\w*|fell|crash\\w*|unrecord\\w*|soft|down|rendah|turun|jatuh|borderline|no reading|tak dapat|(?:can\'?t|cannot|unable to|not able to|could not|couldn\'?t) (?:get|record|measure|read|hear|feel)|not (?:recordable|picking|reading|coming|responding|improving)|keeps? going|worse\\w*|unstable|labile|swinging|not stable|tak stabil|undetect\\w*)'
  const pair=[...q.matchAll(/(\S*\s\S*\s)?\b(\d{2,3}) ?\/ ?(\d{2,3})\b/g)].some(m=>{const s=+m[2],d=+m[3];return !/hct|pcv|crit|\bplt/.test(m[1]||'')&&s>d&&d>=20&&s>=40&&s<=260&&(s<=90||s-d<=20)})
  if(!study&&(has(/\b(shock\w*|dss|collaps\w*|hypotens\w*|clammy|mottl\w*|thready|poor(ly)? perfus\w*|hypoperfus\w*|underperfus\w*|(ha?emodynamic\w*|patient|pt|he|she|very|now) (is )?(very )?(unstable|not stable|instability|crashing|collapsing)|tak stabil)\b/)||has(new RegExp('\\b'+bp+'\\b.{0,18}\\b'+bad+'\\b'))||has(new RegExp('\\b'+bad+' '+bp+'\\b'))||pair||
   num(new RegExp('\\b'+bp+'\\D{0,10}(\\d{2,3})\\b(?! ?\\/)','g')).some(x=>x>=30&&x<=90)||num(/\bmap\D{0,8}(\d{2,3})\b/g).some(x=>x<65)||num(/\b(?:pp|pulse pressure)\b(?! variation)\D{0,8}(\d{1,3})\b/g).some(x=>x<=20)||has(/\b(narrow\w*) (pp|pulse pressure)\b|\b(pp|pulse pressure) (is )?(narrow\w*)/)||
   has(/\btachy\w*\b.{0,12}\bcold\b|\bcold\b.{0,12}\btachy\w*\b|\b(patient|pt|he|she|very|but|still) (is )?(cold|clammy)\b|\bbp\b.*\bcold\b/)||has(/\b(cold|cool|sejuk|pale)\b.{0,14}\b(hands?|feet|foot|limbs?|legs?|extremit\w*|peripher\w*|skin|sweat\w*|tangan|kaki)\b|\b(hands?|feet|limbs?|extremit\w*|peripher\w*|tangan|kaki)\b.{0,10}\b(cold|cool|sejuk)\b/)||
   num(/\b(?:crt|cap(?:illary)? refill(?: time)?)\D{0,6}(\d+(?:\.\d)?)/g).some(x=>x>3)||has(/\b(crt|cap(illary)? refill( time)?) ?(>|more than|over) ?[23]/)||has(/\b(crt|cap(illary)? refill( time)?)\b.{0,8}\b(slow|delay\w*|prolong\w*|long|poor)\b|\b(slow|delay\w*|prolong\w*|poor) (crt|cap(illary)? refill)\b/)||has(/\b(pale|pallor|pucat|berpeluh|diaphor\w*|sweating|sweaty|nadi lemah|nadi tak rasa)\b/)||has(/\b(weak|absent|feeble|no) (radial )?pulses?\b|\bno radial\b|\bpulses? (is |are )?(weak|absent|feeble)\b/)||cikIntent.shock(q)))return 'shock'
  if(!study&&(has(/\b(massive\w*|major|torrential|heavy|heavily|severe|profuse\w*|uncontrolled|active\w*|a lot of|lots of|banyak) (\w+ )?(bleed\w*|blood|darah|haemorrh\w*|hemorrh\w*)\b|\b(ha?ematemesis|mal?a?ena|melena|melaena|haemoptysis|hemoptysis|coffee ground\w*|(black|tarry|bloody) stools?|(blood|darah) in (the )?(stools?|vomit\w*)|ugib|ich|intracranial\w*)\b|\b(vomit\w*|cough\w*|muntah) (up )?(fresh )?(blood|darah)\b|\bbleed\w* (out|a lot|heavily|everywhere|non ?stop)\b|\b(pr|pv|rectal|gi) bleed\w*/)||
   has(/\b(can'?t|cannot|can not|unable to|difficult\w*|hard to|struggling to|trouble) (breath\w*)\b|\b(gasping|respiratory distress|sob|breathless\w*|short(ness)? of breath|tachypn\w*|desat\w*|sesak|cyanos\w*)\b|\b(spo2|sats?|saturation|oxygen|o2) (is )?(low|drop\w*|fall\w*|down|poor)\b/)||num(/\b(?:spo2|sp02|sats?|saturation)\D{0,8}(\d{2,3})\b/g).some(x=>x>=40&&x<=94)||num(/\brr\D{0,6}(\d{2})\b/g).some(x=>x>=30)||
   has(/\b(unconscious|unresponsive|drowsy|drowsiness|confus\w*|fitting|fitted|having fits?|seiz\w*|convuls\w*|sawan|restless\w*|agitat\w*|irritab\w*|altered|deliri\w*|sleepy|somnolen\w*|faint\w*|syncop\w*|black ?out|passed out|pengsan|not (himself|herself|ok|okay)|deteriorat\w*|worsening|(getting|got|looks?|looking|gone) (worse|bad|off|sick|unwell|ill)|(patient|pt) (very |is )?(sick|unwell|ill|bad)|unwell|fits|makin teruk|teruk|obtunded|comatose|coma|not (waking|respond\w*|a?rous\w*|talking|opening)|unrous\w*|gcs (is )?(low|drop\w*|fall\w*|down)|tak sedar|encephalopath\w*)\b/)||num(/\bgcs\D{0,6}(\d{1,2})\b/g).some(x=>x>=3&&x<15)||cikIntent.rapid(q)))return 'rapid'
  return ''
 }

 function read(raw){
  let q=cikIntent.clear(tidy(raw)).replace(/ no(bleed|shock) /g,' ')
  for(const [re,to_] of words)q=q.replace(re,to_)
  const out=new Set()
  for(const w of q.replace(/[^a-z0-9\/+\s]/g,' ').split(' ').filter(Boolean)){
   const c=canon[w]||(w.length>4&&!plain.has(w)?canon[known.find(k=>near(w,k))]:'')||(w.length>4&&w.endsWith('s')?canon[w.slice(0,-1)]:'')||w
   out.add(c)
  }
  return out
 }
 const generic=new Set('blood glucose diabetes seizure cap rsi hlh pci ca phosphate liver steroid sodium regular gas co time red packed'.split(' '))
 const drugs=()=>meds.rows.flatMap(r=>[r.name.toLowerCase().split(/[ \/]+/)[0],...(r.alias||'').toLowerCase().split(/\s+/)].filter(w=>w.length>2&&!generic.has(w)).map(w=>[w,r]))
 function find(raw){
  const set=read(raw),hits=[]
  topics.forEach((t,n)=>{let best=0;for(const g of t[1]){const ws=g.split(' ');if(ws.every(w=>set.has(w)))best=Math.max(best,ws.length*10+(ws.length===1?0:1))}if(best&&set.has('pregnant')&&t[1].includes('pregnant'))best+=15;if(best)hits.push([best,-n,t])})
  hits.sort((a,b)=>b[0]-a[0]||b[1]-a[1])
  return {set,topic:hits[0]?.[2],also:hits.slice(1,3).map(h=>h[2])}
 }
 // Everything the old search listed, still reachable by its own title and tags.
 function titles(raw){
  const list=[],ws=tidy(raw).trim().split(' ').filter(w=>w.length>2&&!/^(the|and|for|with|what|when|how|can|does|this|that|about|give|patient|dengue|from|have|has|his|her|she|who|you|your|are|was|not|but|should|which|why|show|open|tell|need|get|any|more)$/.test(w))
  if(!ws.length)return []
  const add=(t,h,fn)=>{const hay=(t+' '+h).toLowerCase(),n=ws.filter(w=>new RegExp('\\b'+w.replace(/[^a-z0-9]/g,'')).test(hay)).length;if(n)list.push([n+(ws.some(w=>t.toLowerCase().includes(w))?1:0),t,fn])}
  namesQuick.forEach((t,i)=>add(t,['pressure triage','weight infusion','haematocrit hematocrit','oliguria','hscore ferritin','recovery','abg peep ppv vti echo','transfusion prbc ffp cryoprecipitate fibrinogen rotem teg'][i],page(t,()=>tool(i))))
  const wrap=(t,h,fn)=>{const m=/^(roundUI\.open|roundsGuide\.show)\((\d+)\)$/.exec(fn);if(m)add(t,h||'',over(t,()=>m[1]==='roundUI.open'?roundUI.open(+m[2]):roundsGuide.show(+m[2])))}
  roundUI.add(wrap);roundsGuide.add(wrap)
  guides.topics.forEach((t,i)=>add(t+' trend','chart graph',over('Visual guide: '+t+' trend',()=>guides.show(13+i))))
  dengueLessons.forEach((t,i)=>add(t.title,t.tags||'',lessonLink(i)))
  return list.sort((a,b)=>b[0]-a[0]).slice(0,4).map(x=>x[2])
 }
 const chat=[[/^ (hi|hello|hey|hai|yo|salam|assalam\w*|good (morning|evening|night))\b/,'You again.','Type what you see on the ward. Short forms are fine.'],
  [/\b(who|what) are you\b|\bare you (ai|real|a bot|human)\b|\bchatgpt\b/,'A mosquito. Not AI, and not a doctor.','This finds pages in the app and quotes them. It does not generate answers.'],
  [/^ (thanks?|thank you|tq|terima kasih|ty)\b/,'Don’t tell the others.','']]

 const isFact=i=>i==='f'
 // The exact words shown, and their source, for a lesson section or a short answer.
 const quote=([i,j])=>isFact(i)?{fact:j,head:facts[j][0],text:facts[j][1]}:{lesson:i,head:dengueLessons[i].sections[j][0],text:dengueLessons[i].sections[j][1]}
 // Suggested questions. Every one is tested: it must have an answer here and must not be an emergency.
 const starters={'':['plt low','blood transfusion','cryo','TEG','FFP','aspirin','when to send dengue serology'],
  febrile:['when to send dengue serology','warning signs','PCM for fever','when to admit','aspirin'],
  critical:['HCT rising','no urine','plt low','how often to monitor','fluid quota'],
  recovery:['when to stop drip','when to discharge','overload','fever came back','HCT falling']}
 const follow={0:['why plasma leak','critical phase','warning signs'],1:['warning signs','when to stop drip','HCT rising'],2:['when to send dengue serology','NS1 negative','vaccine and NS1'],3:['when to admit','how often to monitor','HCT rising'],4:['warning signs','when to discharge','HCT rising'],
  5:['HCT rising','HCT falling','plt low','blood transfusion'],6:['when to stop drip','no urine','fluid quota','overload'],7:['PCM for fever','can give steroid?','aspirin','can give NSAID?'],8:['lactate high','HCT rising','PPV'],9:['lactate high','CRP high','blood transfusion'],10:['overload','PPV','more fluid?'],
  11:['cryo','FFP','TEG','plt low','blood transfusion'],12:['lactate high','echo','more fluid?'],13:['when to stop drip','HFNC','more fluid?'],14:['liver high','ferritin','creatinine high'],15:['ferritin','HScore','can give steroid?'],16:['no urine','lactate high','creatinine high','overload'],17:['obese','epidural','kidney disease','when to admit'],18:['when to stop drip','when to discharge','overload'],
  serology:['NS1 negative','vaccine and NS1','warning signs'],aspirin:['plt low','can give NSAID?','PCM for fever'],cryo:['FFP','TEG','blood transfusion'],ffp:['cryo','TEG','plt low'],teg:['cryo','FFP','blood transfusion']}
 const bank=[...new Set([...Object.values(starters),...Object.values(follow),['urine dropping','DIC','HLH','dengue in pregnancy','second dengue','can send home?','platelet transfusion','potassium','diabetes','discharge advice']].flat())]
 const key=q=>tidy(q).trim()
 function suggest(){
  const last=log.at(-1);if(last?.kind)return []
  // After an answer she can follow, offer the natural next questions.
  if(last?.intent){const t=subject()?.t,next=[['fail','No improvement?'],['drop','HCT drops?'],['stop','When to stop?'],['tests','Other tests?'],['much','How much?']].filter(([k,q])=>t&&cikAnswers.follow(k,t,last.drug)&&!log.some(r=>cikAnswers.kindOf(cikIntent.tidy(r.q))===k)).map(x=>x[1]).slice(0,2);if(next.length>1)return next}
  const at={febrile:'febrile',start:'febrile',critical:'critical',end:'recovery',recovery:'recovery'}[journey.state.at]||'',mine=last&&(last.fact||last.lesson!=null)?follow[last.fact??last.lesson]:null,asked=new Set(log.map(r=>key(r.q))),seen=new Set(last?.head?[last.head]:[])
  if(!last)return starters[at]
  return [...(mine||[]),...starters[at],...starters['']].filter(q=>{const t=find(q).topic,h=t&&quote(t[0]).head;if(asked.has(key(q))||!h||seen.has(h))return false;seen.add(h);return true}).slice(0,3)
 }
 // While typing: match whole words from the start, or a ward word that means the same.
 function typing(raw){
  if(raw.trim().length<2||urgent(raw))return []
  const ts=key(raw).split(' ').filter(Boolean)
  return bank.filter(q=>{const ws=key(q).split(' ');return key(q)!==key(raw)&&ts.every(t=>ws.some(w=>w.startsWith(t)||t.length>2&&canon[t]&&canon[t]===canon[w]))}).slice(0,3)
 }
 const chips=list=>list.map(q=>'<button type="button" onclick="cik.put(this.textContent)">'+q+'</button>').join('')
 function typed(el){const box=$('askTips'),list=typing(el.value),on=el.value.trim().length>1;box.classList.toggle('list',on);box.innerHTML=chips(on?list:log.length?suggest():[]);box.hidden=!box.innerHTML}

 const links_=list=>list.map(k=>k[0]==='='?drug(k.slice(1)):k[0]==='+'?lessonLink(+k.slice(1)):to[k])
 // An answer to the particular question. No joke on any of them.
 const TYPES={CPG:'Short answer summarised from the CPG.',MOH:'MOH reference, not the dengue CPG.',ICU:'Supplementary critical care guidance.',CALC:'A scoring or bedside tool.',APP:'A rule of this app.',JUDGEMENT:'Needs individual clinical judgement.'}
 function dress(x){
  if(x.id==='drug'){const m=meds.rows.find(m=>m.name===x.drug),cpg=m.tags.includes('CPG');Object.assign(x,{text:(/insulin/i.test(m.name)?'Check glucose and potassium first: no insulin until potassium is above 3.5 mmol/L. ':'')+'Listed for: '+m.why+'.',src:(cpg&&m.pages?'CPG p. '+m.pages:'Listed in Meds with its source')+(/insulin/i.test(m.name)?' · Potassium limit: 2024 ADA/EASD consensus, not the CPG':''),type:cpg?'CPG':m.tags.includes('MOH')?'MOH':'ICU'})}
  evidence['intent_'+x.id]=[x.src,TYPES[x.type],x.type]
  return {...x,intent:x.id,line:'',to:links_(x.to),near:x.also||[],also:null}
 }
 function intent(raw){const x=cikIntent.find(raw);return x&&dress(x)}
 // Follow-up questions. She remembers the subject of the last answer for 30 minutes, never the numbers.
 const KEEP=30*60*1000
 const subject=()=>{for(let i=log.length-1;i>=0&&i>=log.length-3;i--){const r=log[i];if(r.newpt)return null;if((r.none||r.ask)&&!r.fresh)continue;if(Date.now()-(r.at||0)>KEEP)return null;if(r.kind==='child'||r.kind==='arrest')return null;const t=r.none||r.ask?'':r.topic||(r.intent==='drug'?'drug':cikAnswers.topicOf(r.intent||'',r.kind)||(r.fact?cikAnswers.factTopic[r.fact]:r.lesson!=null?cikAnswers.lessonTopic[r.lesson]:''));return t?{t,q:r.q,drug:r.drug}:null}return null}
 let fresh=false
 function followUp(raw,given){
  const kind=cikAnswers.kindOf(cikIntent.tidy(raw));if(!kind)return null
  const s=given?{t:given}:fresh?null:subject(),x=s&&cikAnswers.follow(kind,s.t,s.drug)
  if(!x&&!given&&/\b(bolus|drip|cairan|fluids?|transfusion|dengue)\b/.test(raw.toLowerCase())&&intent(raw))return null
  if(!x){const c=cikAnswers.choose[kind];return {line:'',ask:true,head:'About what?',text:'I can’t tell what this is about, and I won’t guess.',choices:c.map(([label,t])=>[label,raw,t]),to:[]}}
  // Nobody has said how many boluses are in: say so, and give both answers instead of assuming.
  if(s.t==='shock'&&/^(fail|repeat)$/.test(kind)&&stageNow(raw).n===null&&!given)x.text='You have not said how many boluses are in. <b>None yet:</b> start the pathway. <b>One:</b> repeat HCT, look for bleeding and check the lungs before a second. <b>Two:</b> do not repeat. Go to Algorithm 4 and call ICU.'
  return {...dress({...x,id:'f_'+s.t+'_'+kind,also:[],now:'Recheck the patient before acting.',check:'BP and pulse pressure, refill, pulse, urine'+(s.t==='blood'||s.t==='hct'||s.t==='shock'?', HCT':'')}),topic:s.t,after:given?'':s.q,drug:s.drug}
 }
 // Where treatment has got to in this patient's messages. Kept in this chat only, and never put into a calculator.
 function stageNow(raw){
  let n=null,wet=false,bled=false
  const read=t=>{const s=cikDanger.stage(t);if(s)n=s.n===0?0:Math.max(n||0,s.n);if(cikDanger.wetLungs(t))wet=true;if(/\b(?:bleed\w*|ha?ematemesis|m[ae]la?ena|melaena|berdarah)\b/i.test(cikDanger.past(t))&&!/\bno bleed/i.test(t))bled=true}
  if(!fresh){let i=log.length;while(i>0&&!log[i-1].newpt&&Date.now()-(log[i-1].at||0)<=KEEP){i--;if(log[i].fresh)break}for(;i<log.length;i++){if(log[i].stage!=null)n=log[i].stage;else read(log[i].q)}}
  if(raw)read(raw)
  return {n,wet,bled}
 }
 const later=raw=>{const s=stageNow(raw);return 'Two boluses are already in, so do not repeat them by habit. Find the type of shock now: bleeding, leakage, heart, sepsis or tamponade. There may be more than one. Repeat HCT, gas and lactate, scan the heart and lungs, and call ICU.'+(s.bled?' Bleeding has been mentioned: treat it first and crossmatch.':'')+(s.wet?' The lungs may be wet: no more fluid until heart and lungs are checked.':'')}
 // A follow-up after two boluses gets the later stage, whatever words are used.
 const onward=/\b(?:now what|what (?:should|do|to|can) (?:i |we )?do|what (?:next|now|else)|next step|so how|then how|how much|berapa|(?:still |if )?(?:no|not|tak|tiada) (?:improv\w*|respon\w*|better|getting better|work\w*|elok|jalan)|still (?:the same|low|hypotensive|shocked|in shock|bad|no \w+)|(?:more|another|third|3rd|repeat|extra|lagi) (?:fluids?|bolus\w*|drip|crystalloid|colloid)|(?:bolus|fluids?|cairan) lagi|tambah (?:air|cairan|drip|bolus)|macam mana|what if)\b/
 function afterTwo(raw){
  const s=stageNow(raw),q=cikDanger.canon(raw),t=subject()?.t
  if(s.n>=2&&onward.test(q)&&(!t||/^(shock|sick|over|resp|hct)$/.test(t))&&q.trim().split(' ').length<9)return {...dress({id:'f_shock_late',also:[],to:['persist','bleed','cardiac','congest'],head:'After two boluses: persistent shock',text:later(raw),src:'Algorithm 4 · p. xvii',type:'CPG',now:'Reassess the patient before any more fluid.',check:'BP and pulse pressure, refill, pulse, urine, HCT, lactate'}),topic:'shock',after:log.at(-1)?.q||''}
  if(s.n===1&&s.wet&&onward.test(q))return {...dress({id:'f_shock_wet',also:[],to:['congest','persist','cardiac'],head:'One bolus in, and the lungs may be wet',text:'Do not give the second bolus until heart and lungs are checked. If perfusion is still poor, look for bleeding, heart dysfunction and sepsis, and call ICU.',src:'Algorithms 2–4 · pp. xv–xvii',type:'CPG',now:'Check breathing, lungs and perfusion now.',check:'SpO₂, breathing rate, BP and pulse pressure, refill, urine'}),topic:'shock',after:log.at(-1)?.q||''}
  return null
 }
 const name=k=>links_([k])[0][0],oddText=list=>list.map(([n,x,s])=>textSafe(n+' '+x)+' cannot be right.'+(s?' '+s:'')).join(' ')
 const log=[],links=[]
 let spoken=0,quiet=false,buzz=false
 const say=line=>{if(!line||quiet||spoken>=3)return '';spoken++;return line}
 // A new patient ends the memory. Numbers in the app itself are cleared only by the New patient button, so she says so.
 const held=()=>v.kg||v.sbp||v.hct1||v.hct2||v.height?'The app still holds the last patient’s weight or readings. Clear them before you calculate anything.':'Nothing from the last patient is entered in the app.'
 const clearApp=over('New patient: clear the app',()=>shell33.action(5))
 function reply(typed_){
  // Asked by name only. With any other word it goes the usual way, so an alarm is still an alarm.
  if(/^\W*(?:what(?:'s| is)? |apa (?:itu |maksud )?)?(?:the |an? )?(?:age|elderly)[ -]*(?:adjusted )?shock ?-?index\W*$/i.test(typed_||''))return reply('asi')
  if(/^\W*(?:what(?:'s| is)? |apa (?:itu |maksud )?)?(?:the |a )?shock ?-?index\W*$/i.test(typed_||''))return reply('when to call doctor')
  const bed=log.findLast(r=>r.bed)?.bed,P=cikDanger.patient(typed_,bed),empty=!/[a-z0-9]/i.test(P.rest.replace(/\b(please|pls|pula|now|ok|okay|then|here|today|yes|hi|hello)\b/gi,''))
  if(P.fresh&&empty)return {line:'',newpt:true,bed:P.bed,head:'New patient',text:'I have forgotten the earlier questions. '+held(),to:[clearApp,to.rapid]}
  fresh=P.fresh;const r=answer(P.fresh?P.rest:typed_);fresh=false
  // An illustrated lesson on the same subject is offered last, and never beside an alarm or a reading to recheck.
  const i=r.kind||r.check_||r.asks?-1:lessonFor(typed_)
  if(i>=0){
   const l=lessonLink(i)
   if(r.none||r.ask)Object.assign(r,{none:false,ask:false,options:null,head:null,line:'',plain:true,text:'There is a lesson on this:',to:[l]})
   else if(!r.to.some(x=>x[0]===l[0]))r.to=[...r.to,l]
  }
  return {...r,bed:P.bed,...(P.fresh?{fresh:true}:{})}
 }
 // Two HCT readings said newest first (“48 from 40”) are put in order before any rule reads them.
 const hctText=x=>{const p=cikIntent.hctPair(x);if(!p||p.unsure||p.was===p.now)return null;const d=(p.now-p.was)/p.was*100,up=d>0,big=Math.abs(d)>=19.95
  return {line:'',head:'HCT '+p.was+' to '+p.now+': a '+(up?'rise':'fall')+' of '+Math.abs(d).toFixed(0)+'%',text:up?'I read '+p.was+' as the earlier value and '+p.now+' as the latest. '+(big?'The CPG treats a relative rise of 20% or more as a marker of plasma leakage.':'This is below the 20% rise the CPG uses as a marker of plasma leakage, but the trend matters.')+' Check perfusion and warning signs now.':'I read '+p.was+' as the earlier value and '+p.now+' as the latest. If the patient is not clearly better, suspect bleeding, which may be hidden. If the patient is well and passing urine, leaked fluid may be returning. Check perfusion first.',to:up?[to.starting,to.hct,to.warn]:[to.bleed,to.hct,to.ending],cite_:'hct',unsure:cikDanger.bedside(x)}}
 function answer(raw){
  raw=cikIntent.hctOrder(raw)
  const kind=urgent(raw)
  if(kind){quiet=true;return kind==='arrest'||kind==='child'?{kind,raw}:{raw,...alarmFor(raw,kind)}}
  const bad=cikDanger.read(raw).odd;raw=cikDanger.light(raw)
  if(bad.length)return {line:'',check_:true,head:'Recheck this reading',text:oddText(bad)+' Check the number, the unit and the sample. If the patient looks unwell, assess now and do not wait for the repeat.',to:[to.rapid]}
  const q=tidy(raw)
  for(const [re,line,text] of chat)if(re.test(q)&&q.trim().split(' ').length<6)return {line,text,plain:true}
  if(cikDanger.read(raw).sedated)return {line:'',check_:true,head:'GCS cannot be read under sedation',text:'A low score may be the sedative and the tube, so it does not prove coma, and it does not rule it out. Check pupils, both sides moving, glucose and perfusion. Ask the ICU senior about a sedation break. If anything is new or one-sided, treat it as an emergency.',to:[to.rapid,to.neuro]}
  const pair_=cikIntent.hctPair(raw);if(pair_?.unsure&&pair_.was!==pair_.now&&!/\b(or|vs|versus|\d ?%? ?(difference|change))\b/i.test(raw))return {line:'',check_:true,head:'Which HCT came first?',text:'I see '+pair_.was+' and '+pair_.now+' but not which is the latest. Type it oldest first, like this: “HCT 40 to 48”. If the patient looks unwell, assess now.',to:[to.hct,to.rapid]}
  // Nothing but the two readings: answer with the change itself.
  if(pair_&&raw.replace(/[^a-z]+/gi,' ').replace(/\b(hct|pcv|ha?ematocrit|to|now|was|from|yesterday|today|day|ke|baseline|previously|semalam|hari ini|then|is|the|and)\b/gi,' ').trim()===''){const t=hctText(raw);if(t)return t}
  const two=afterTwo(raw);if(two)return two
  // Insulin asked about after a low glucose or low potassium in the same chat: the warning comes before the medicine.
  if(/\b(insulin|actrapid)\b/i.test(raw)&&!fresh&&!cikDanger.values(cikDanger.canon(raw),'k').length&&!cikDanger.values(cikDanger.canon(raw),'sugar').length){
   for(let i=log.length-1;i>=0&&!log[i].newpt&&Date.now()-(log[i].at||0)<=KEEP;i--){
    const r=log[i],c=cikDanger.canon(r.q),k=r.finds?.some(x=>x.id==='lowk'),g=r.finds?.some(x=>x.id==='sugar')
    if(k||g)return {line:'',check_:true,head:'Hold insulin',text:(k?'You told me the potassium was low. Do not start insulin until it is above 3.5 mmol/L. Repeat the level first.':'You told me the glucose was low. Do not give insulin. Treat it and repeat the reading first.')+' You wrote: “'+textSafe(r.q)+'”.',to:[k?drug('Potassium chloride'):drug('Dextrose'),to.metabolic]}
    if(cikDanger.values(c,'k').length||cikDanger.values(c,'sugar').length||r.fresh)break}}
  const fu=followUp(raw);if(fu)return fu
  const asked=intent(raw);if(asked&&!asked.soft)return asked
  const trend_=/\b(hct|pcv|ha?ematocrit)\b/i.test(raw)&&hctText(raw);if(trend_)return trend_
  const {set,topic,also}=find(raw),named=drugs().filter(([w])=>q.split(/[^a-z0-9-]+/).includes(w)||w.length>5&&q.split(/[^a-z0-9-]+/).some(x=>x.length>5&&near(x,w))).map(x=>x[1])
  if(asked&&!/^(paracetamol|nsaid|steroid)$/.test(topic?.[1][0]))return asked
  const wantsDose=/\b(dose|doses|dosage|dosing|how much|how many|berapa|rate|ml\/kg|mcg|mg|bolus|calculate|kira)\b/.test(q.replace(/\b(urine|uo|u\/o|kencing)\b[^,;?]{0,18}?\d[\d.]* ?(ml\/kg(\/h\w*)?|ml\/h\w*)/g,' urine ')),med=named[0]
  // A volume or a drip rate of plain fluid: open the calculator for it.
  if(!med&&/\b(how much|how many|how fast|berapa|rate|calculate|kira|dose|volume)\b|\d ?ml\/kg/.test(q)&&/\b(bolus|drips?|fluids?|cairan|crystalloids?|ivf|ivd|pints?)\b|\d ?ml\/kg\b/.test(q)&&!/\b(urine|uo|kencing|oral|quota|blood|darah|prbc|transfus\w*|ffp|cryo|platelets?|albumin|colloid|dialysis|crrt)\b/.test(q)&&!/^(quota|paracetamol)$/.test(topic?.[1][0]))return {line:'',head:'Fluid volume',text:'Doses are calculated inside each pathway or medicine page, using the patient’s weight.',plain:true,to:[to.fluid,to.shock,to.warn]}
  // Which of the patient’s own medicines to hold.
  if(!med&&/\b(withhold|hold|omit|stop|continue|review|which|what|tahan)\b/.test(q)&&/\b(medications?|medicines?|meds|drugs|ubat(?:an)?)\b/.test(q)&&!/\b(fever|pain|demam|sakit)\b/.test(q))return {line:'',text:'Closest pages in this app:',plain:true,to:[to.medreview,to.others]}
  // A medicine the app does not hold is said so, not answered with a general page.
  if(!med&&/\b(fentanyl|morphine|midazolam|dormicum|dexmedetomidine|precedex|remifentanil|atracurium|cisatracurium|labetalol|gtn|amiodarone|adenosine|digoxin|salbutamol)\b/.test(q)&&wantsDose)return {line:'',none:true,to:[to.meds,to.cpg]}
  if(med&&!['NSAIDs','Aspirin','Dexamethasone','Hydrocortisone','Paracetamol','Platelets','Fresh frozen plasma','Cryoprecipitate','Packed red cells','Potassium chloride'].includes(med.name)&&(wantsDose||!topic||topic[0][0]!==12))return {line:'',text:(/insulin/i.test(med.name)?'Check glucose and potassium first: no insulin until potassium is above 3.5 mmol/L. ':'')+'<b>'+med.name+'</b> is listed for: '+med.why+'.',plain:true,to:[drug(med.name)]}
  if(wantsDose&&!(topic&&/paracetamol|nsaid|steroid|quota/.test(topic[1][0]))){return {line:say('I don’t do doses. The app does, with a weight.'),text:'Doses are calculated inside each pathway or medicine page, using the patient’s weight.',plain:true,to:[to.shock,to.warn,to.fluid,to.meds]}}
  if(topic){
   const [at,,go_,line]=topic,said=quote(at),list=go_.map(k=>k[0]==='='?drug(k.slice(1)):k[0]==='+'?null:to[k]).filter(Boolean)
   return {line:say(line),...said,to:[...list,...(said.fact?go_.filter(k=>k[0]==='+').map(k=>lessonLink(+k.slice(1))):[lessonLink(said.lesson)])],unsure:cikDanger.bedside(raw),also:also.filter(a=>a[0]+''!==topic[0]+'').map(a=>a[0])}
  }
  const near_=cikIntent.closest(raw)
  const unsure=!cikDanger.general(cikDanger.canon(raw))
  // The page asked for by its own name, and nothing else in the question.
  if(/^\W*(pesakit )?(high[ -]?risk|(be)?risiko tinggi|co-?morbid\w*)( (patients?|groups?|conditions?|cases?|dengue))*\W*$/i.test(raw))return {line:'',text:'Closest pages in this app:',plain:true,unsure,to:[to.others,to.preg]}
  if(near_.length)return {line:'',ask:true,unsure,head:'Did you mean one of these?',text:'I am not sure I understood.'+(unsure?'':' If you are worried about the patient, start a rapid assessment.'),options:near_,to:[to.rapid]}
  const list=titles(raw)
  if(list.length)return {line:'',text:'Closest pages in this app:',plain:true,unsure,to:list}
  return {line:unsure?'':say('I bite people. I don’t know everything.'),none:true,unsure,to:[to.rapid,to.cpg]}
 }
 dengueLessons.forEach((t,i)=>{evidence['lesson'+i]=['Printed pp. '+t.pp,'Quoted from the lesson “'+t.title+'”, a teaching summary of the CPG.']})
 for(const k in facts)evidence['fact_'+k]=[facts[k][2],'Short answer summarised from the CPG.']
 const button=(l,cls='')=>'<button type="button" class="'+cls+'" onclick="cik.go('+(links.push(l)-1)+')">'+l[0]+'</button>'
 // What she read comes first, so a wrong reading can be seen and corrected.
 const danger=r=>{const C=cikDanger.cards,many=r.finds.length>1,seen=r.finds.map(x=>x.why).filter(Boolean).join(' ')
  return '<h3 tabindex="-1">'+r.title+'</h3>'+(seen&&!many?'<p class="seen">I read: '+textSafe(seen)+'</p>':'')+(r.stop.length?'<p class="holdIt"><b>Hold.</b> '+r.stop.join(' ')+'</p>':'')+
   (many?'<ul class="finds">'+r.finds.map(x=>'<li><b>'+C[x.id].name+'.</b> '+(x.why?textSafe(x.why)+' ':'')+C[x.id].act+'</li>').join('')+'</ul>':'<p>'+r.why+'</p>')+(many&&r.why&&!r.finds.some(x=>C[x.id].act===r.why)?'<p>'+r.why+'</p>':'')+
   (r.odd.length?'<p class="seen">'+oddText(r.odd)+' Recheck it, but do not wait for it.</p>':'')+links_(r.to).map((l,i)=>button(l,i?'':'siren')).join('')+(r.src?'<p class="seen">'+r.src+'.</p>':'')}
 const alarm={
  shock:r=>danger(r),
  rapid:r=>danger(r),
  arrest:()=>'<h3 tabindex="-1">Call your resuscitation team now</h3><p>This app has no cardiac arrest guide.</p>',
  child:()=>'<h3 tabindex="-1">This app is for adults only</h3><p>Do not use its doses for a child. If the child is unwell, call for senior or paediatric help now.</p>'}
 const todo=r=>{const s=r.now?[r.now,r.check]:r.lesson!=null&&!r.fact?cikAnswers.lesson[r.lesson]:null;return s?'<dl class="todo"><div><dt>Do now</dt><dd>'+s[0]+'</dd></div><div><dt>Recheck</dt><dd>'+s[1]+'</dd></div></dl>':''}
 // She did not understand. Five dangers to tap, so a missed word is not a missed emergency. Each one goes through the same alarm as if it had been typed.
 const five=['Cold, clammy or low BP','Hard to breathe','Drowsy or confused','Bleeding a lot','No urine for 4 hours']
 const anyOf=()=>'<div class="anyOf"><p><b>Does the patient have any of these now?</b></p><div class="picks">'+chips(five)+'</div>'+button(to.rapid,'siren')+'</div>'
 function draw(r,n){
  const me='<p class="me">'+textSafe(r.q)+'</p>'
  if(r.kind)return me+(r.fresh&&held().startsWith('The app')?'<p class="notThis">New patient. '+held()+'</p>':'')+'<section class="alarm">'+alarm[r.kind](r)+'</section>'+((r.kind==='shock'||r.kind==='rapid')&&!r.finds.some(x=>/^(sugar|lowk)$/.test(x.id))?'<p class="notThis">Not an emergency? <button type="button" onclick="cik.anyway('+n+')">Show the answer</button></p>':'')
  return me+(r.line?'<div class="she">'+bug()+'<p>'+r.line+'</p></div>':'')+
   (r.none?'<section class="found">'+(r.unsure?anyOf():'')+'<p><b>No match in this app.</b> Try other words, or look in the full guideline. If you are worried about the patient, start a rapid assessment.</p>'+r.to.filter(l=>!r.unsure||l!==to.rapid).map(l=>button(l)).join('')+'</section>':
    r.text?'<section class="found">'+(r.fresh?'<p class="after">New patient. '+held()+'</p>'+button(clearApp):'')+(r.unsure?r.options||/^Closest pages/.test(r.text)?anyOf():'<p><b>Is the patient unwell now?</b></p>'+button(to.rapid,'siren'):'')+(r.after?'<p class="after">Following on from: “'+textSafe(r.after)+'”. Earlier numbers are not reused.</p>':'')+(r.head?'<h3>'+r.head+'</h3>':'')+'<p>'+r.text+'</p>'+(typeof directDose!=='undefined'?directDose.html(r):'')+todo(r)+(r.choices?'<div class="picks">'+r.choices.map(([label],i)=>'<button type="button" onclick="cik.pick('+n+','+i+')">'+label+'</button>').join('')+'</div>':'')+(r.options?'<div class="picks">'+r.options.map(([id,h])=>'<button type="button" onclick="cik.show(\''+id+'\')">'+h+'</button>').join('')+'</div>':'')+(r.intent?badge('intent_'+r.intent)+(r.type==='CPG'?'':'<p class="suppl">'+({CALC:'A scoring or bedside tool, not dengue CPG advice.',JUDGEMENT:'The dengue CPG does not cover this. It needs clinical judgement.',APP:'A rule of this app. Not from the dengue CPG.'}[r.type]||'Not from the dengue CPG.')+'</p>'):r.fact?badge('fact_'+r.fact):r.lesson!=null?badge('lesson'+r.lesson):'')+(r.to||[]).filter(l=>!r.unsure||l!==to.rapid).map((l,i)=>button(l,i||r.unsure||r.choices||r.options||r.plain?'side':'lead')).join('')+(r.near?.length?'<p class="also">Also in your question: '+r.near.map(([id,h])=>'<button type="button" onclick="cik.show(\''+id+'\')">'+h+'</button>').join('')+'</p>':'')+(r.also?.length?'<p class="also">Also: '+r.also.map(a=>'<button type="button" onclick="cik.also('+(isFact(a[0])?'\'f\',\''+a[1]+'\'':a)+')">'+quote(a).head+'</button>').join('')+'</p>':'')+'</section>':'')
 }
 function render(focus){
  links.length=0
  const d=$('ask'),last=log.at(-1)
  d.classList.toggle('urgent',!!last?.kind);d.classList.toggle('buzz',buzz&&!log.length)
  d.innerHTML='<div class="askHead">'+backButton('cik.close()')+'<h2>Ask Cik Aedes</h2><button type="button" onclick="cik.all()">All tools</button></div>'+
   '<div class="askLog" role="log" aria-live="polite">'+(log.length?log.map(draw).join(''):'<div class="caught">'+bug('caught','Cik Aedes, a mosquito trapped under a glass')+'<h3>Fine. You caught me.</h3><p>I started this mess, so I know where everything is. Ask.</p><div class="hints">'+chips(suggest())+'</div>'+button(page('Guide me step by step instead',()=>shell33.start(8)),'stepBy')+'</div>')+'</div>'+
   '<form class="askBar" onsubmit="event.preventDefault();cik.put(this.q.value)"><div id="askTips" class="hints" role="group" aria-label="Suggested questions"'+(log.length&&suggest().length?'':' hidden')+'>'+(log.length?chips(suggest()):'')+'</div><label><span>Your question</span><input name="q" id="askQ" type="text" maxlength="160" autocomplete="off" autocapitalize="off" enterkeyhint="search" placeholder="Ask in ward language" oninput="cik.typed(this)"></label><button class="primary">Ask</button><p>Not AI. Nothing you type is sent. <button type="button" class="unwell" onclick="cik.unwell()">Patient unwell? Assess now</button></p></form>'
  if(focus){
   const asked=[...d.querySelectorAll('.me')].at(-1);asked?.scrollIntoView({block:'start'})
   if(last?.kind)d.querySelector('.askLog>.alarm:last-of-type h3')?.focus({preventScroll:true});else if(matchMedia('(min-width:1024px)').matches)$('askQ').focus({preventScroll:true})
  }
 }
 function put(q){q=String(q).trim();if(!q)return;log.push({q,at:Date.now(),...reply(q)});render(true)}
 function show(id){const x=cikIntent.byId(id);if(x){log.push({q:x.head,at:Date.now(),...dress(x)});render(true)}}
 function pick(n,i){const [label,q,t]=log[n].choices[i];log.push({q:label+': '+q,at:Date.now(),...followUp(q,t)});render(true)}
 function anyway(n){const q=log[n].q,{topic}=find(q),x=intent(q),r=x?{...x,to:[to.shock,...x.to.filter(t=>t!==to.shock)]}:topic?(x=>({...x,to:[to.shock,...(x.fact?[]:[lessonLink(x.lesson)])]}))(quote(topic[0])):{none:true,to:[to.shock,to.cpg]};log.push({q,...r});render(true)}
 function also(i,j){const x=quote([i,j]);log.push({q:x.head,...x,to:x.fact?[to.blood]:[lessonLink(i)]});render(true)}
 function go(n){const [,fn,leaves]=links[n];if(leaves){for(const id of ['ask','library','learnV3','medPanel','usPanel','cxPanel','clPanel','roundPanel','lesson','sourcesApp','sheet33','aboutApp','handCard','hub'])if($(id).open)$(id).close();if($('walk').open)walkClose()}
  // A page already open behind her would only change there, out of sight. Close it first, so it opens again on top.
  else for(const id of ['library','medPanel','usPanel','cxPanel','clPanel','lesson','roundPanel','sourcesApp','sheet33','aboutApp','handCard'])if($(id).open)$(id).close()
  fn()}
 function open(){buzz=!log.length;render();if(!$('ask').open)$('ask').showModal();const l=$('ask').querySelector('.askLog');l.scrollTop=log.length?l.scrollHeight:0;if(matchMedia('(min-width:1024px)').matches)$('askQ').focus({preventScroll:true})}
 function close(){$('ask').close()}
 function all(){close();if(!$('library').open)libraryOpen()}

 // Quiz faces. Shock, critical care, complications and any case about bleeding or poor perfusion stay straight-faced.
 const cheer={right:['Who told you?!','Lucky guess.','I hate this one.','Stop studying.'],wrong:['One point to me.','I knew you’d pick that.','Read it again. I’ll wait.','Delicious.']}
 let turns=0
 const grave=t=>/shock|complication/i.test(t.group)||/shock|bleed|haemorrh|perfusion|hypotens|cool extrem|collaps|pregnan/i.test(t.q+t.options[t.correct])
 const quiz=(ok,t)=>grave(t)?'':'<div class="she '+(ok?'cross':'smug')+'">'+bug(ok?'furious':'smug')+(turns<8?'<p>'+cheer[ok?'right':'wrong'][(turns++>>1)%4]+'</p>':'')+'</div>'
 const entry=(cls='')=>'<button type="button" class="askEntry '+cls+'" onclick="cik.open()">'+bug()+'<span><b>Ask Cik Aedes</b><small>Type it the way you’d say it on the ward</small></span></button>'
 // Home: still until tapped, then her wings buzz and the page opens.
 const home=()=>'<button type="button" class="askHome" onclick="cik.poke(this)">'+bug()+'<span>Not sure?<br>Ask Cik Aedes</span></button>'
 function poke(b){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return open();b.classList.add('buzz');setTimeout(()=>{b.classList.remove('buzz');open()},260)}
 // A lesson group finished. Shock, critical care and complications are completed without her.
 const done=(group,n,plain)=>plain||/shock|complication/i.test(group)?'<section class="groupDone"><h4>'+group+' complete</h4><p>All '+n+' lessons done.</p></section>':'<section class="groupDone">'+bug('furious')+'<h4>All '+n+' done. Rude.</h4><p>'+group+' complete.</p></section>'
 document.getElementById('aboutBug').innerHTML=bug('smug')
 return {redraw:()=>{const l=$('ask').querySelector('.askLog'),y=l?.scrollTop;render();const n=$('ask').querySelector('.askLog');if(n)n.scrollTop=y},weigh:()=>{$('gate').addEventListener('close',()=>{if($('ask').open)cik.redraw()},{once:true});editWeight()},unwell:()=>{links.push(to.rapid);go(links.length-1)},show,pick,name,test:k=>{links.push(to[k]);go(links.length-1)},done,open,home,poke,close,all,put,go,also,anyway,bug,quiz,grave,entry,urgent,find,reply,typed,typing,suggest,quote,bank,starters,follow,facts,topics,log,cheer,chat,near}
})()
