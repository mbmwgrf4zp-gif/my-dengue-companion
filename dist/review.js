// Bedside references are transient. No answers are written to the patient record.
const roundsGuide=(()=>{
const titles=['Monitoring schedule','Reduce or stop IV?','Pregnancy & anaesthesia','High-risk patients','Medication review','Respiratory support','Acute liver failure','Myocarditis','Fluid accumulation','ROX · HFNC','HACOR · NIV','KDIGO · AKI','Abdominal pressure','Overt DIC · ISTH']
const tags=['FBC HCT frequency shock timing vitals','fluids de-escalation recovery reabsorption','HELLP labour spinal delivery platelets postpartum','heart failure kidney CKD dialysis ESKD cirrhosis diabetes DKA hypertension elderly obesity thalassaemia haemoglobinopathy beta-blocker patient considerations comorbidity','anticoagulant antiplatelet aspirin insulin metformin antihypertensive SGLT2','intubation hypoxia ARDS ventilation oxygen','NAC hepatitis INR transplant','cardiac ECG echo troponin','balance overload percent','oxygen failure','GCS failure','renal urine creatinine','IAP APP compartment bladder','coagulation fibrinogen platelet D-dimer']
const source=(id,ref,note,type)=>{evidence['rg'+id]=[ref,note,type]}
source(0,'Tables 9–10 · pp. 38–39 · Recommendation 5','Use illness phase and severity to set the frequency. Reassess earlier if the patient changes.')
source(1,'Table 9 · p. 38 · Algorithms 1–4 · pp. xiv–xvii','Reassess IV requirements as leakage resolves. The questions below combine the algorithms with fluid tolerance assessment.')
source(2,'§10.1 · pp. 70–73 · Recommendation 11','Admit confirmed cases in pregnancy and coordinate multidisciplinary care.')
source('ob','SOAP consensus on obstetric thrombocytopenia · 2021','Assess cause, bleeding history and other risks. The consensus does not establish a dengue-specific safe count.','ICU')
source('hellp','WHO · Handbook for Clinical Management of Dengue · Table 9','Compare haemolysis, liver enzymes and platelets with maternal findings.','ICU')
source(3,'§§10.2–10.9 · pp. 73–80 · Recommendations 12–16','Individualise fluid plans and monitoring according to comorbidity.')
source(4,'pp. 32–34, 74, 76–77 · Recommendations 13–14','Distinguish inpatient acute illness from outpatient sick-day advice.')
source(5,'§9.5.1 · pp. 64–65 · Recommendation 10','Non-invasive support is for selected patients. Reassess the airway, effort and circulation frequently.')
source(6,'Liver involvement · pp. 60–61','Dengue liver injury may have several mechanisms. Evidence for NAC in acute liver failure remains uncertain.')
source('alf','AASLD acute liver failure position paper · 2011 update','Assess coagulopathy and mental state early. Discuss transfer before neurological deterioration.','ICU')
source(7,'ESC myocarditis and pericarditis guidelines · 2025','Integrate ECG, cardiac biomarkers and imaging. No isolated finding establishes the cause.','ICU')
source(8,'Fluid overload in the ICU · PMC4970195','100 × cumulative net litres / admission weight in kg. This estimates accumulation, not intravascular volume.','CALC')
source(9,'Appendix 13 · p. 117 · Roca et al. 2019','HFNC failure predictors were studied in pneumonia. Their predictive value in dengue is uncertain.')
source(10,'Appendix 13 · p. 117','Original HACOR score at one hour of NIV. Use the five simultaneous observations.')
source(11,'KDIGO AKI guideline · 2012 · Tables 1–2','Use the highest stage reached by creatinine, acute renal replacement therapy or sustained oliguria. Adult criteria only.','ICU')
source(12,'WSACS consensus definitions · 2013 · Table 1','Measure supine at end expiration with relaxed abdomen and transducer zeroed at the midaxillary line. Use at most 25 mL sterile saline for bladder measurement.','ICU')
source(13,'ISTH SSC overt DIC score · 2025 update','Use with an underlying disorder associated with DIC. Interpret serially. Dengue thrombocytopenia and liver injury can confound scoring.','ICU')
source('math','ROX','SpO₂ as a percentage divided by fractional FiO₂, then divided by respiratory rate.','CALC')
source('app','Abdominal perfusion pressure','MAP minus intra-abdominal pressure in mmHg.','CALC')
const cite=(id,adapt=false)=>badge('rg'+id,adapt)
const btn=i=>'<button type="button" onclick="roundsGuide.show('+i+')">'+titles[i]+' ›</button>'
const para=(a,b)=>'<div class="rgLine"><b>'+a+'</b><p>'+b+'</p></div>'
const fold=(a,b)=>'<details class="rgFold"><summary>'+a+'</summary>'+b+'</details>'
// One sentence, one line. The wording itself is never changed here.
const points=b=>'<ul>'+b.match(/.+?\.(?=\s|$)/g).map(x=>'<li>'+x.trim()+'</li>').join('')+'</ul>'
const card=(a,b)=>'<section class="rgCard"><h3>'+a+'</h3>'+b+'</section>'
const part=(a,b)=>'<h4>'+a+'</h4>'+points(b)
const phases=['Febrile','Critical','Shock','Reabsorption']
function schedule(i){
 const critical=i===1||i===2
 return para('Observations',['Every 4–6 h','Every 2–4 h','Every 15–30 min until stable, then every 1–2 h','Every 4–6 h'][i]+' · temperature, perfusion, BP, pulse pressure, HR, RR, SpO₂ and neurological state.')+
 para('FBC including HCT',['At least daily','Every 4–12 h according to clinical status','Before and after each fluid resuscitation and as clinically indicated','Daily'][i])+
 para('Urine output',['Every 6–8 h','Every 2–4 h','Hourly','Every 6–8 h'][i])+
 para('Intake, appetite, wellbeing and warning signs',critical?'At least twice daily and more often as needed.':i===0?'Daily, more often towards late fever.':'Daily or more often as needed.')+
 para('Renal profile, creatinine, LFT and AST',critical?'At least daily, more often if indicated.':'As indicated.')+
 para('Blood gas, lactate and coagulation','Monitor closely in severe dengue. Otherwise as indicated.')+
 fold('Other tests','ECG, POCUS, CRP, troponin, fibrinogen, LDH, ferritin and triglycerides as indicated.')+cite(0)+btn(1)
}
const modifiers=[
['Pregnancy','Admit confirmed cases. Coordinate obstetrics, anaesthesia, critical care and neonatal support.',2],
['Heart failure','Tailor volume to perfusion and congestion. Recheck electrolytes and ischaemia. Consider early cardiology input. Loop diuresis is a consideration only with overload and haemodynamic stability.'],
['CKD / ESKD','Compare Hb and HCT with the patient’s baseline. Adjust fluid for excretory capacity. Discuss renal support early with nephrology if oliguric and at risk of overload.',11],
['Cirrhosis','Review GI bleeding, hepatic decompensation and fluid tolerance together. Check cumulative paracetamol exposure.',6],
['Diabetes','Check glucose, ketones, pH and osmolality as indicated. Distinguish DKA or HHS from leakage and consider coexistence. Use the relevant DKA or HHS regimen with close reassessment.'],
['Hypertension','Compare BP with usual values. A seemingly normal reading can represent relative hypotension. Trend pulse pressure, peripheral perfusion and urine output.'],
['Older adult','Classical symptoms may be absent. Consider dengue with acute illness and leucopenia. Reassess renal function, bleeding and fluid tolerance frequently.'],
['Obesity','BMI above 27.5 · review adjusted fluid weight in the weight selector. Reassess after each intervention. No additional extreme BMI multiplier.'],
['Thalassaemia','Do not rely on HCT to find plasma leakage. Falling Hb is usually haemolysis. Consider early packed red cells for symptomatic anaemia, a rapid Hb fall, tissue hypoxia or shock.'],
['Beta-blocker','A normal pulse does not rule out shock. Discuss holding it with your senior, especially in the critical phase. Restart gradually in recovery when stable.']]
source('hacor','HACOR · original score','Sum heart rate (0–1), pH (0–4), GCS (0–10), P/F (0–6) and respiratory rate (0–4). Appendix 13, p. 117.','CALC')
source('dic','ISTH · points in input order','Platelets below 50 score 2, 50 to below 100 score 1. PT prolonged by 6 s or more scores 2, 3 to below 6 s scores 1. Fibrinogen below 100 mg/dL scores 1. D-dimer above 7× scores 3, above 3× to 7× scores 2. Other values score zero.','CALC')
// High-risk patients: the conditions tapped, newest first. Kept while the app is open, never stored, gone with New patient.
let chosen=[]
const riskCards=()=>chosen.map(k=>{const [a,b,i]=modifiers[k];return card(a,points(b)+(i!=null?btn(i):''))}).join('')
function risk(k){
 const on=!chosen.includes(k)
 chosen=on?[k,...chosen]:chosen.filter(x=>x!==k)
 $('rgRisk'+k).setAttribute('aria-pressed',on);$('rgCards').innerHTML=riskCards()
 $('rgSay').textContent=modifiers[k][0]+(on?' shown below':' removed')
}
const panels={
2:()=>cite(2)+card('Timing and mode',points('Where feasible, defer elective delivery through the critical phase until platelet recovery. Prefer vaginal delivery. Reserve Caesarean birth for obstetric indications.'))+
card('Dengue or HELLP?',part('Look for overlap','Fever, leucopenia and leakage support dengue. Check BP, proteinuria and evidence of haemolysis including film and LDH. Low platelets and raised transaminases can occur in both. Assess for coexistence with obstetrics.')+cite('hellp',true))+
card('Platelets and anaesthetic plan',part('CPG suggested counts · ×10⁹/L','Uncomplicated vaginal delivery >30. Instrumental delivery, Caesarean and spinal anaesthesia >50. Avoid routine prophylactic transfusion without bleeding. Individualise procedural support.')+cite(2)+part('No automatic neuraxial clearance','Review platelet trajectory, bleeding, coagulopathy, antithrombotics and urgency. Balance neuraxial haematoma risk against airway and haemodynamic risks of general anaesthesia. The spinal figure does not establish an epidural threshold.')+cite('ob',true))+
card('Prepare for haemorrhage',points('Cross-match early, minimise trauma and actively manage the third stage. Monitor closely for 24–48 h postpartum or longer as needed. Trend HCT and platelets alongside leakage, occult loss and postpartum bleeding.'))+btn(0),
3:()=>'<p>Tap all that apply.</p><div class="rgPicks">'+modifiers.map(([a],k)=>'<button type="button" id="rgRisk'+k+'" aria-pressed="'+chosen.includes(k)+'" onclick="roundsGuide.risk('+k+')">'+a+'</button>').join('')+'</div><p id="rgSay" class="icuSay" role="status"></p><div id="rgCards">'+riskCards()+'</div>'+cite(3)+btn(4),
4:()=>cite(4,true)+para('Diabetes · inpatient','Stop oral glucose-lowering drugs in acute hospitalised illness and consider insulin. Review lactate and renal function with metformin exposure. Consider euglycaemic DKA after SGLT2 inhibitors.')+
para('Antihypertensives','Consider withholding during the acute phase if hypotension is a concern. Review beta-blockade masking tachycardia and renal risk with ACE inhibitors, ARBs or diuretics. Reintroduce gradually after stabilisation.')+
para('Antiplatelets and anticoagulants','Review indication, latest dose, bleeding, platelet trend and planned procedures. Balance recent stent thrombosis against bleeding risk with cardiology. Monitor anticoagulated patients closely. Heart failure advice on p. 74 is context specific.')+
para('Analgesia','Avoid NSAIDs for dengue symptoms. Review liver injury and total paracetamol exposure.')+btn(3),
5:()=>cite(5)+para('Why is oxygen demand rising?','Assess effusion, pulmonary oedema, ARDS and cardiac dysfunction. Review respiratory effort and perfusion alongside ultrasound and blood gas.')+
para('HFNC / NIV','Consider in selected patients with a protected airway and stable circulation. Avoid NIV during vomiting, high aspiration risk or arrest. Upper airway obstruction precludes HFNC.')+
btn(9)+btn(10)+para('Review for intubation','Airway compromise, altered consciousness, increasing effort, persistent shock or deteriorating gas exchange warrant immediate review irrespective of score.')+
para('Invasive ventilation','Use lung protection with 4–8 mL/kg predicted body weight, plateau pressure below 30 cmH₂O and appropriate PEEP.'),
6:()=>cite(6)+para('Trend liver function','Review perfusion, drug exposure and other causes. Trend AST/ALT with INR, glucose, lactate, renal function and mental state. Avoid hepatotoxic drugs.')+
para('N-acetylcysteine','May be considered in acute liver failure. Evidence specific to dengue is uncertain. Include diluent in the fluid balance.')+
para('Transplant centre discussion','Acute injury with INR ≥1.5 and any hepatic encephalopathy within 26 weeks, usually without prior cirrhosis, suggests acute liver failure. Discuss early with hepatology and a transplant centre. Check glucose and alternative causes of confusion immediately.')+cite('alf',true)+btn(0),
7:()=>badge(84)+para('When shock persists','Consider cardiac involvement with arrhythmia, unexplained low output or disproportionate congestion. Reassess leakage and bleeding in parallel.')+
para('Assess myocardial injury','Review ECG, serial troponin, rhythm and echo for LV/RV dysfunction and effusion. Consider ischaemia and systemic illness. Discuss unstable rhythm or pump failure promptly with cardiology. Consider cardiac MRI when stable.')+cite(7,true)+btn(1)
}
const fluidQs=['Perfusion adequate without shock?','Ongoing plasma leakage?','HCT falling as perfusion improves?','Spontaneous diuresis?','Increasing oxygen requirement?','Pulmonary or venous congestion?','Oral intake adequate?']
const fields={
1:fluidQs.map(q=>[q,['Yes','No','Unsure']]),
8:[['Cumulative intake · mL',0],['Cumulative output · mL',0],['Admission weight · kg',0.01]],
9:[['SpO₂ · %',1,100],['FiO₂ · %',21,100],['RR · breaths/min',1,150]],
10:[['HR · beats/min',1,350,1],['Arterial pH',6,8.2],['GCS',3,15,1],['P/F · mmHg',1,1000,1],['RR · breaths/min',1,150,1]],
11:[['Creatinine · highest acute change',['No qualifying rise','≥26.5 µmol/L in 48 h or 1.5 to <2× in 7 days','2 to <3× baseline in 7 days','≥3× in 7 days or acute rise to ≥353.6 µmol/L with AKI','Unknown']],['Urine · highest sustained criterion',['None','<0.5 mL/kg/h for 6 to <12 h','<0.5 mL/kg/h for ≥12 h','<0.3 mL/kg/h for ≥24 h or anuria ≥12 h','Unknown']],['New renal replacement for AKI?',['No','Yes','Unknown']]],
12:[['Bladder pressure · mmHg',0,150,1],['MAP · mmHg',1,300]],
13:[['Platelets · ×10⁹/L',0],['PT above control · seconds',0],['Fibrinogen · mg/dL',0],['D-dimer · × lab upper limit',0]]}
const instructions={
1:'Leakage → Reabsorption → Recovery',
8:'Use all intake and output over the same period. Include blood products. Use actual admission weight.',
9:'Use simultaneous HFNC readings. Enter oxygen as a percentage.',
10:'Use readings at one hour of NIV. Enter P/F as a whole number. Sedation may confound GCS.',
11:'Select the highest criterion met in each group. Excludes maintenance dialysis.',
12:'Use end-expiratory pressure measured supine with a relaxed abdomen. Confirm raised readings serially.',
13:'Only score in a compatible clinical setting. Enter PT prolongation, not INR. Use the D-dimer ratio, not the raw assay result.'}
function evaluate(i,x){
 if(x.length!==fields[i].length||x.some(v=>v==null||v===''))return 'Complete the remaining fields.'
 if(x.some((v,k)=>{const [,min,max,whole]=fields[i][k];return !Number.isFinite(v)||(Array.isArray(min)?!Number.isInteger(v)||v<0||v>=min.length:v<min||v>max||whole&&!Number.isInteger(v))}))return 'Check values and units.'
 const [a,b,c,d,e,f,g]=x
 if(i===1){
 const congestion=e===0||f===0
 if(a!==0)return 'Clarify perfusion and assess for shock, concealed bleeding and pump dysfunction before changing fluid.'+(congestion?' Congestion also limits further fluid.':'')
 if(congestion)return 'Review for overload and other causes of hypoxaemia now. Reassess the need for ongoing IV fluid alongside leakage and perfusion.'
 if([b,c,d,e,f,g].includes(2))return 'Uncertain trajectory. Repeat perfusion, HCT, urine and respiratory assessment before deciding.'
 if(b===0)return 'Leakage may persist. Reassess the minimum IV requirement against oral intake, HCT and perfusion. Avoid automatic continuation.'
 if(c===0&&d===0&&g===0)return 'Pattern supports reabsorption. Review stopping IV fluid if stable and drinking adequately. Recheck perfusion and respiratory status.'
 return 'Review step-down as leakage resolves. Check oral intake, HCT, urine and perfusion before stopping. Investigate any unexplained HCT fall.'
 }
 if(i===8)return ((a-b)/1000).toFixed(2)+' L net · '+((a-b)/(10*c)).toFixed(2)+'% of admission weight. This does not establish congestion.'
 if(i===9){
 const low=[285,347,385].map((t,k)=>10000*a<t*b*c?[2,6,12][k]:0).filter(Boolean)
 return 'ROX '+(100*a/b/c).toFixed(2)+(low.length?' · below the '+low.join(' / ')+' h cut-off(s). Apply only the matching time.':' · no listed cut-off crossed. Failure remains possible.')
 }
 if(i===10){
 let s=Number(a>120)+(b>=7.35?0:b>=7.3?2:b>=7.25?3:4)+(c===15?0:c>=13?2:c>=11?5:10)+(d>200?0:d>175?2:d>150?3:d>125?4:d>100?5:6)+(e<=30?0:e<=35?1:e<=40?2:e<=45?3:4)
 return 'HACOR '+s+' · '+(s>5?'above the one-hour NIV failure risk threshold.':'at or below 5. Failure remains possible.')
 }
 if(i===11){
 let s=Math.max(a===4?0:a,b===4?0:b,c===1?3:0),partial=a===4||b===4||c===2
 return s?(partial&&s<3?'At least stage ':'Stage ')+s+' AKI'+(partial?' · incomplete data':''):partial?'Insufficient data to exclude AKI.':'No selected AKI criterion met.'
 }
 if(i===12)return 'APP '+Number((b-a).toFixed(2))+' mmHg · '+(a<12?'IAP below 12.':('If sustained or repeated, IAH grade '+(a<16?'I':a<=20?'II':a<=25?'III':'IV')+'.'))+(a>20?' Sustained IAP above 20 with new attributable organ dysfunction meets the abdominal compartment syndrome definition.':'')
 if(i===13){
 const parts=[a<50?2:a<100?1:0,b>=6?2:b>=3?1:0,c<1?1:0,d>7?3:d>3?2:0],s=parts.reduce((a,b)=>a+b)
 return 'ISTH '+s+' ('+parts.join(' + ')+') · '+(s>=5?'compatible with overt DIC.':'below overt DIC threshold. Evolving DIC remains possible.')+' Reassess serially. This score does not determine transfusion.'
 }
}
function controls(i){
 if(i===1)return fluidQs.map((q,k)=>'<fieldset class="rgPick"><legend>'+q+'</legend>'+['Yes','No','Unsure'].map((v,j)=>'<label><input type="radio" name="question'+k+'" value="'+j+'"><span>'+v+'</span></label>').join('')+'</fieldset>').join('')

return fields[i].map(([label,min,max,whole],k)=>'<div class="rgField"><label for="rg'+k+'">'+label+'</label>'+
 (Array.isArray(min)?'<select id="rg'+k+'"><option value="">Select…</option>'+min.map((t,j)=>'<option value="'+j+'">'+t+'</option>').join('')+'</select><small id=rgRead'+k+'></small>':'<input type="number" inputmode="'+(whole?'numeric':'decimal')+'" min="'+min+'" '+(max?'max="'+max+'"':'')+' step="'+(whole?1:'any')+'" id="rg'+k+'">')+'</div>').join('')
}
const after={
1:()=>cite(1,true)+btn(0)+btn(8),
8:()=>cite(8)+btn(1),
9:()=>para('HFNC failure predictors','2 h <2.85 · 6 h <3.47 · 12 h <3.85. Comparison uses unrounded values. Review worsening effort or shock regardless of ROX.')+cite(9)+cite('math')+btn(5),
10:()=>para('At one hour','A score above 5 predicts increased risk of NIV failure. Clinical deterioration takes priority.')+cite(10)+cite('hacor')+btn(5),
11:()=>cite(11)+badge(88)+btn(8),
12:()=>cite(12)+cite('app'),
13:()=>cite(13)+cite('dic')}
function update(i){
 const x=fields[i].map((_,k)=>i===1?(document.querySelector('.rgPick input[name=question'+k+']:checked')?.value??''):$('rg'+k).value).map(v=>v===''?null:Number(v))
 if(i===11)x.forEach((v,j)=>{$('rgRead'+j).textContent=v==null?'':fields[i][j][1][v]})
 // The score works in g/L; the box is in mg/dL.
 if(i===13&&x[2]!=null){if(fibUnit(x[2])){$('rgResult').textContent=fibAsk(x[2]);return}x[2]/=100}
 $('rgResult').textContent=evaluate(i,x)
}
function phase(k){
 $('rgTimes').innerHTML=schedule(k)
 phases.forEach((_,j)=>$('rgPhase'+j).setAttribute('aria-pressed',j===k?'true':'false'))
}
// The entered weight is offered, never assumed: a patient full of fluid weighs more than on admission.
function admission(){
 if(typeof v==='undefined'||!(+v.kg>0)||yn('preg'))return
 $('rg2').value=v.kg
 $('rgResult').insertAdjacentHTML('beforebegin','<p class="rgAsk"><b>Is '+fmt(+v.kg,2)+' kg the admission weight?</b> It is the weight you entered'+(estimated44()?', an estimate':'')+'. Change it if today’s weight includes extra fluid.</p>')
}
// The P/F ratio already worked out is carried into HACOR, says where it came from, and can be changed (owner's decision, 27 Dec 2026).
function fromGas(){
 if(typeof v==='undefined')return
 const o=+v.o2,f=+v.fio;if(!(o>0&&f>=21&&f<=100))return
 $('rg3').value=Math.round(100*o/f)
 $('rgResult').insertAdjacentHTML('beforebegin','<p class="rgAsk"><b>P/F '+Math.round(100*o/f)+' is from your P/F ratio</b> (PaO₂ '+fmt(o)+', FiO₂ '+fmt(f)+'%). Change it if that was not the gas at one hour of NIV.</p>')
}
function show(i){
 const el=$('library'),fromList=el.open&&!!$('look')
 if(fromList){historyStack=[];returnList=true}
 if(!el.open){historyStack=[];returnList=false;el.showModal()}
 let html='<div class="rgNav">'+backButton('roundsGuide.back()')+'</div><h2>'+titles[i]+'</h2>'
 if(i===0)html+='<p>Select the current state. Use Shock whenever present.</p><div class="rgPhases">'+phases.map((p,k)=>'<button id="rgPhase'+k+'" aria-pressed="false" onclick="roundsGuide.phase('+k+')">'+p+'</button>').join('')+'</div><div id="rgTimes"></div>'
 else if(panels[i])html+=panels[i]()
 else html+='<p class="'+(i===1?'rgTrack':'')+'">'+instructions[i]+'</p><form onsubmit="return false" oninput="roundsGuide.update('+i+')" onchange="roundsGuide.update('+i+')"><div class="'+(i===1||i===11?'rgStack':'rgInputs')+'">'+controls(i)+'</div><output aria-live="polite" id="rgResult">Complete the remaining fields.</output><button type="button" onclick="roundsGuide.show('+i+')">Clear</button></form>'+after[i]()
 if(!historyStack.length||historyStack.at(-1)!==i)historyStack.push(i)
 el.innerHTML='<div class="rg">'+html+'</div>'
 if(i===8)admission()
 if(i===10)fromGas()
 el.scrollTop=0
}
let historyStack=[],returnList=false
function back(){historyStack.pop();if(historyStack.length)show(historyStack.at(-1));else if(returnList)libraryOpen();else closeLibrary()}
function links(k){
 const special=({resp:5,cardiac:7,liver:6,urine:11,metabolic:4,blood:13,major:13,occult:13})[k]
 return '<div class="rgLinks">'+btn(0)+btn(1)+(special!=null?btn(special):'')+btn(3)+'</div>'
}
return {has:k=>chosen.includes(k),names:()=>chosen.map(k=>modifiers[k][0]),clear:()=>{chosen=[]},put:(k,on)=>{chosen=on?[k,...chosen.filter(x=>x!==k)]:chosen.filter(x=>x!==k)},show,risk,back,update,phase,links,evaluate,schedule,add:add=>titles.forEach((t,i)=>add(t,tags[i],'roundsGuide.show('+i+')'))}
})()
