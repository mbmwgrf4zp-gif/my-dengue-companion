// Adult reference data. External doses have their own attribution.
const meds=(()=>{
const urls={"3":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=813e8ca2-de54-4a7c-a2d2-8bd44396c341","5":"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=71b48f4d-9936-448c-9e3a-33f1182e1039","6":"https://www.medicines.org.uk/emc/product/571/smpc","7":"https://iris.who.int/bitstream/handle/10665/381804/9789240111110-eng.pdf#page=84","8":"https://pharmacy.moh.gov.my/sites/default/files/document-upload/critical-care-pharmacy-handbook-2nd-edition-07122022_0.pdf#page=20","9":"https://sites.google.com/moh.gov.my/nag/contents/section-a-adult/a12-sepsis","12":"https://sites.google.com/moh.gov.my/nag/contents/section-a-adult/a11-respiratory-infections","16":"https://www.medicines.org.uk/emc/product/11550/smpc","17":"https://sps.nhs.uk/articles/hypokalaemia/","18":"https://rightdecisions.scot.nhs.uk/media/1540/hypophosphataemia-in-primary-and-secondary-care.pdf#page=1","19":"https://sps.nhs.uk/articles/treating-acute-hypomagnesaemia-in-adults/","20":"https://www.dbth.nhs.uk/wp-content/uploads/2025/04/PAT-T-49-v-5-In-hospital-management-of-Hypoglycaemia.pdf#page=16","21":"https://diabetesjournals.org/care/article/doi/10.2337/dci24-0032/156808/Hyperglycemic-Crises-in-Adults-With-Diabetes-A","22":"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b73f192c-2912-4ec3-9b4f-05a58d9b35ba","23":"https://www.dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=e235eb7d-5ce2-4884-9d16-493c90d7beba&type=display","24":"https://doclibrary-rcht.cornwall.nhs.uk/DocumentsLibrary/RoyalCornwallHospitalsTrust/Clinical/Neurology/ManagementOfConvulsiveStatusEpilepticusInHospitalClinicalGuideline.pdf#page=2","25":"https://admin.rightdecisions.scot.nhs.uk/emergency-medicine-rie/clinical-guidelines/resus/airway-rapid-sequence-induction-agent-guidance/","29":"https://dailymed.nlm.nih.gov/dailymed/getFile.cfm?name=7e5649da-75be-4a42-8eeb-4aeba562c401&setid=7e5649da-75be-4a42-8eeb-4aeba562c401&type=pdf#page=1","32":"https://www.medicines.org.uk/emc/product/14800/smpc","33":"https://www.endocrinology.org/media/txbkbhvb/jbmr_4691.pdf#page=8","36":"https://www.thewaltoncentre.nhs.uk/Downloads/Information%20for%20healthcare%20professionals/Status%20Epilepticus%20Guidelines%20July%202020.pdf#page=19","37":"https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?audience=professional&setid=3acf8e6c-827d-11e2-9e96-0800200c9a66","38":"https://pmc.ncbi.nlm.nih.gov/articles/PMC8486643/","39":"https://sccm.org/clinical-resources/guidelines/guidelines/guidelines-rapid-sequence-intubation","41":"https://pmc.ncbi.nlm.nih.gov/articles/PMC7901103/","42":"https://www.medicines.org.uk/emc/product/5164/smpc","43":"https://www.medicines.org.uk/emc/medicine/20883/spc","44":"https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7053066/"}
const docs={3:'DailyMed · Milrinone',5:'DailyMed · Furosemide injection',6:'Dexamethasone injection · SmPC',7:'WHO · Arboviral disease guidance',8:'MOH Critical Care Pharmacy Handbook · 2nd ed. · Table 2.2',9:'MOH NAG A12 · Sepsis',12:'MOH NAG A11 · Respiratory infections',16:'Metoclopramide injection · SmPC',17:'NHS SPS · Hypokalaemia',18:'NHS Scotland · Hypophosphataemia',19:'NHS SPS · Hypomagnesaemia',20:'DBTH · Adult hypoglycaemia',21:'Hyperglycaemic crises in adults · 2024 consensus',22:'DailyMed · Rocuronium',23:'DailyMed · Succinylcholine',24:'Royal Cornwall · Convulsive status epilepticus',25:'NHS Lothian · Rapid sequence induction',29:'DailyMed · Privigen',32:'Ondansetron injection · SmPC',33:'International hypoparathyroidism workshop · acute calcium',36:'Walton Centre · Status epilepticus',37:'DailyMed · Propofol',38:'Surviving Sepsis Campaign · 2021',39:'SCCM · RSI guideline',41:'Erstad & Barletta · Haemodynamic support in obesity',42:'Paracetamol tablets · SmPC',43:'Calcium gluconate 10% injection · SmPC',44:'Succinylcholine dose for RSI · systematic review 2020'}
const groups=['Fever & nausea','Persistent shock','Low cardiac output','HLH & hyperinflammation','Acute liver failure','Fluid overload','Secondary infection','Major bleeding','Electrolyte disturbance','Seizures','Intubation','Glucose emergencies','Existing medicines','Medicines to avoid']
const classes=['Analgesics','Antiemetics','Vasopressors','Inotropes','Corticosteroids','Immunomodulation','Liver support','Diuretics','Antibiotics','Blood products','Electrolytes','Anticonvulsants','Induction agents','Neuromuscular blockers','Glucose control','Cardiovascular','Antithrombotics','Diabetes medicines']
const rows=`
Paracetamol|0|0|CPG ICU|Fever or pain with normal liver enzymes|Use the lowest effective oral dose briefly. Standard adult label ≥50 kg without risk factors · 1 g at least 4 h apart, ceiling 4 g per 24 h across all products.|Avoid or discontinue with deranged liver enzymes. Lower limits may apply with malnutrition or low weight. Check combination products.|34|42|acetaminophen
Metoclopramide|0|1|ICU|Short-term symptomatic nausea|10 mg IV over ≥3 min. At least 6 h apart. Daily maximum is the lower of 30 mg and 0.5 mg/kg. Limit to 5 days.|Avoid with GI bleeding, obstruction or Parkinsonism. Stop for extrapyramidal effects. Reduce daily dose by 50% for CrCl above 15 to 60 or severe hepatic impairment, 75% for CrCl ≤15.||16|maxolon
Ondansetron|0|1|ICU|Established postoperative nausea or vomiting|4 mg once by slow IV injection. This example is specific to postoperative use.|Check QT, potassium and magnesium. Avoid congenital long QT. Check hepatic daily limit. Reassess persistent vomiting as a warning sign.||32|zofran
Noradrenaline|1|2|CPG MOH|Preferred vasopressor for persistent shock after adequate resuscitation|IV infusion · titrate to perfusion and pressure. MOH septic shock reference 0.01–3 micrograms/kg/min. No fixed dengue dose.|Review bleeding, leakage and myocardial function with rising requirements. Check rhythm, distal perfusion and line site. Use central access for concentrated or prolonged infusions.|66,69|8,41|norepinephrine norad
Adrenaline|1,2|2|CPG MOH|Selected low-output states or refractory hypotension|Refractory hypotension · 0.04–1 microgram/kg/min IV infusion. Not a bolus or arrest regimen.|Review tachyarrhythmia and ischaemia. May increase glucose and lactate. Assess flow as well as BP.|66|8,41|epinephrine
Vasopressin|1|2|CPG MOH|Adjunct for vasoplegia with increasing noradrenaline needs|MOH infusion rate reference · 0.01–0.03 units/min IV. Fixed units, independent of weight.|CPG discusses consideration above approximately 0.2 micrograms/kg/min of noradrenaline in vasoplegia. Assess limb and gut perfusion, sodium and cardiac output. No automatic trigger.|66|8|vasoplegia
Dobutamine|2,1|3|CPG MOH|Reduced cardiac output with myocardial dysfunction|IV infusion · initiate 0.5–1 microgram/kg/min and titrate. Usual range 2.5–20 micrograms/kg/min.|Follow echo or flow and perfusion. Reconsider if hypotension or tachyarrhythmia worsens. Handbook ceiling 40 micrograms/kg/min.|66|8|inotrope
Milrinone|2|3|CPG MOH|Selected RV dysfunction, pulmonary hypertension or beta-blockade|Maintenance only · 0.375–0.75 micrograms/kg/min IV with normal renal function. Loading often omitted in hypotension.|Vasodilation can worsen shock. Monitor BP, rhythm and renal function. MOH reduced rates for CrCl 10–30 are 0.23–0.33 and below 10 are 0.2–0.23 micrograms/kg/min. Do not extrapolate to dialysis.|66|8,3|PDE3
Dexamethasone|3,13|4|CPG Limited|Dengue-associated HLH · specialist review|Published HLH practice · 10 mg/m² daily for 3–4 days. Route and formulation require a specialist order. No routine role in dengue.|No randomised dengue-HLH trials cited. Discuss with haematology. Review infection, glucose, GI bleeding and organ trends. Confirm base versus phosphate before converting to volume.|63,34|6,7|dexa steroid cytokine storm ferritin hscore
Hydrocortisone|6,1,13|4|Guideline|Separate indication · persistent vasopressor-dependent septic shock|SSC adult septic shock example · 50 mg IV every 6 h or 200 mg/day by continuous infusion. No routine dengue course.|Review ongoing pressor need, infection, glucose and sodium. Review chronic steroid use and adrenal risk before changes.|34|38,7|sepsis steroids
IV immunoglobulin|3|5|CPG Limited|Dengue-associated HLH with inadequate steroid response or concern about infection|Specialist regimen only. No uniform dose specified in this CPG passage. Use the exact product infusion schedule.|Review renal and thrombotic risk, prior reactions and fluid load. Stop and assess infusion reactions.|63|29|ivig
Etoposide|3|5|CPG Limited Rescue|Refractory dengue-associated HLH|Haematology rescue only. Select a protocol with oncology pharmacy. No standalone dose calculator.|Review marrow suppression, infection and renal and hepatic function before each dose. Do not infer a dose from HScore.|63||HLH
Acetylcysteine|4|6|CPG Limited|Acute liver failure · not isolated transaminitis|Reported IV option · 150 mg/kg over 15–60 min, then 12.5 mg/kg/h for 4 h, then 6.25 mg/kg/h. Confirm duration with hepatology.|Separate reported option · 100 mg/kg/day by continuous infusion for up to 5 days. Do not combine regimens. Monitor reactions and fluid load. Paracetamol toxicity follows a separate protocol.|61||NAC N-acetylcysteine hepatitis
Furosemide|5|7|CPG ICU|Overload in haemodynamically stable heart failure|General oedema example · 20–40 mg IV slowly over 1–2 min once. Individualise for prior exposure and renal status.|Review perfusion and phase first. Avoid anuria. Reassess BP, urine, creatinine, potassium and magnesium before repeating.|74|5|frusemide lasix
Amoxicillin/clavulanate|6|8|MOH|Severe community-acquired pneumonia · preferred NAG option|1.2 g IV every 8 h for 5–7 days.|Consider atypical coverage according to NAG. Review beta-lactam allergy and previous drug-related jaundice.||12,9|augmentin co-amoxiclav CAP
Ceftriaxone|6|8|MOH|Severe community-acquired pneumonia · alternative|2 g IV every 24 h for 5–7 days.|Check allergy and calcium-containing IV solutions. Review indication when microbiology returns.||12,9|CAP
Azithromycin|6|8|MOH|Atypical cover alongside a beta-lactam for selected severe CAP|500 mg IV or oral daily for 3 days. Infuse IV product according to label.|Check QT, interactions and liver injury. Do not use alone for severe CAP.||12,9|atypical
Piperacillin/tazobactam|6|8|MOH|Late HAP/VAP or pseudomonal risk · NAG option|4.5 g IV every 6–8 h for 7 days. For 8-hourly dosing infuse over 3–4 h.|Check allergy, sodium burden and renal clearance. Review local susceptibility.||12,9|tazosin tazocin pip-taz
Cefepime|6|8|MOH|Late HAP/VAP or pseudomonal risk · NAG option|2 g IV every 8 h for 7 days.|Review renal clearance and new confusion, myoclonus or seizures.||12,9|pseudomonas
Meropenem|6|8|MOH|Late HAP/VAP with high MDR risk · alternative|1 g IV every 8 h for 7 days.|Confirm resistance risk. Check renal dosing and concurrent valproate. Narrow therapy when possible.||12,9|carbapenem
Packed red cells|7|9|CPG|Clinically significant bleeding|5–10 mL/kg PRBC. Check the labelled volume of each bag.|Reassess HCT and perfusion together. Control the source and include actual transfusion volume in balance.|56,57||prbc rbc blood
Fresh frozen plasma|7|9|CPG MOH|Significant bleeding with clotting factor deficiency|General adult reference · 10–20 mL/kg. Confirm the indication separately.|Consider with fibrinogen ≥100 mg/dL and PT or aPTT above 1.5 times normal in significant bleeding. Recheck coagulation and congestion.|56,57||FFP
Cryoprecipitate|7|9|CPG MOH|Significant bleeding with fibrinogen below 100 mg/dL|General adult reference · 10 individual units. Verify local pool size.|Still bleeding: give below 150 mg/dL, consider below 200 (not in the dengue CPG). Not bleeding: do not give it for the number alone. Repeat fibrinogen. Record actual volume.|56||cryo
Platelets|7|9|CPG MOH|Selected bleeding or procedural indications|General adult reference · 4–6 random donor concentrates. Verify pooled or apheresis equivalent.|Avoid routine prophylaxis for an isolated low count. Review procedure, bleeding and response.|57,69||thrombocytopenia
Potassium chloride|8|10|ICU|Confirmed hypokalaemia requiring IV replacement|Use premixed fluid and a pump. Peripheral concentration generally ≤40 mmol/L, routine rate ≤10 mmol/h. Never IV push.|Choose amount from current potassium, magnesium, ECG, urine and renal function. Repeat potassium before additional replacement.||17|KCl
Magnesium sulphate|8|10|ICU|Hypomagnesaemia when oral therapy is unsuitable|Initial IV reference 1–5 g (4–20 mmol) according to severity. Confirm dilution and rate locally.|Review renal clearance, calcium, potassium and ECG. Recheck magnesium after each IV dose. This is not an eclampsia protocol.||19|MgSO4
Calcium gluconate|8|10|Guideline|Acute symptomatic hypocalcaemia|90–180 mg elemental calcium IV over 10–20 min with ECG monitoring. About 10–20 mL of calcium gluconate 10%. Check exact elemental content.|Elemental calcium differs from salt mass. Check ionised calcium, magnesium and phosphate. Avoid mixing with phosphate.||33,43|Ca
Sodium glycerophosphate|8|10|ICU|Confirmed hypophosphataemia requiring IV therapy|Example with preserved renal function · 20 mmol phosphate in 500 mL glucose 5% over 12 h. Check fluid tolerance first.|Review sodium load, renal function and calcium. Recheck phosphate, potassium and calcium. Verify local product.||18|phosphate
Lorazepam|9|11|Guideline|Convulsive status · initial benzodiazepine|Royal Cornwall adult pathway · 4 mg IV slowly, 2 mg if below 40 kg. Account for prehospital doses.|Support ventilation. Reassess at 5 min. Follow one local protocol for repeat and second-line therapy.||24|seizure
Levetiracetam|9|11|Guideline|Convulsive status after benzodiazepine|60 mg/kg IV over 15 min, maximum 4,500 mg for this load.|Review response and airway. Adjust maintenance separately for kidney function and dialysis.||24|keppra
Phenytoin|9|11|Guideline|Alternative loading for convulsive status|20 mg/kg IV, maximum 2 g. Do not exceed 50 mg/min. Slower if cardiovascular risk.|Check prior dosing and level. Monitor ECG and BP continuously. Review free fraction with hypoalbuminaemia or renal dysfunction.||36|seizure
Ketamine|10|12|ICU|RSI induction · clinician selected|Reference 1–2 mg/kg IV. Standard doses may be excessive in shock.|Prepare haemodynamic support. Review tachycardia and myocardial dysfunction.||25,39|RSI
Etomidate|10|12|ICU|Alternative induction in haemodynamic compromise|Reference 0.1–0.3 mg/kg IV once for induction.|Consider adrenal suppression and individual haemodynamic risk. No ongoing sedation infusion.||25,39|RSI
Propofol|10|12|ICU|Induction in selected stable patients|ASA III–IV label reference 1–1.5 mg/kg IV titrated. Not a shock regimen.|May cause marked hypotension. Reassess agent and dose in circulatory compromise.||37,25|RSI
Rocuronium|10|13|Guideline ICU|RSI neuromuscular blockade|0.6–1.2 mg/kg IV after adequate induction. Confirm dose basis in obesity.|Ensure ventilation and continuing sedation and analgesia. Expect possible prolongation with organ dysfunction.||22,39|RSI
Suxamethonium|10|13|Guideline ICU|Alternative RSI neuromuscular blocker|Reference 1 mg/kg IV for rapid sequence, after induction. Use the local RSI protocol only after contraindication review.|Avoid with hyperkalaemia risk including substantial muscle injury or denervation and malignant hyperthermia susceptibility. Ensure induction and ventilatory support.||23,39,44|succinylcholine RSI
Soluble insulin|11|14|Guideline CPG|Confirmed DKA · separate metabolic pathway|Initial adult fixed-rate IV infusion 0.1 units/kg/h under DKA protocol. If potassium is low, replace first and defer until above 3.5 mmol/L.|Monitor glucose, ketones, pH and potassium. Adjust glucose substrate and rate as glucose falls. HHS alone uses a different pathway. Coordinate fluid with leakage status.|76|21|regular insulin actrapid
Dextrose|11|14|ICU|Adult hypoglycaemia with unsafe oral intake and IV access|10% glucose 200 mL IV over 10–15 min. Recheck glucose after treatment.|Confirm IV patency. Review insulin exposure, recurrence and fluid burden. Provide ongoing carbohydrate as indicated.||20|glucose
Metformin|12|17|CPG|Acute hospital admission|Withhold during acute inpatient illness. Review insulin requirement.|Reassess perfusion, renal and hepatic function, lactate and intake before restarting.|76||diabetes
SGLT2 inhibitors|12|17|CPG|Acute illness or reduced intake|Withhold. Check for ketoacidosis even with normal glucose.|Review ketones, acid–base status, renal function and recovery before resumption.|33,76||empagliflozin dapagliflozin
Beta-blockers|12|15|CPG|Existing hypertension or cardiac indication|Review continuation against baseline BP, heart rate and indication. Consider withholding if hypotensive.|Tachycardia may be masked. Reassess bradycardia and the original indication.|76,77||bisoprolol metoprolol
ACE inhibitors / ARBs|12|15|CPG|Renal or hypotensive risk|Consider withholding during acute instability. No automatic restart.|Review BP, potassium, creatinine and hydration before gradual resumption.|76,77||perindopril losartan
Aspirin|12,13|16|CPG Avoid|Avoid as an antipyretic or analgesic|Existing antiplatelet indication requires individual review.|Check coronary stent timing, bleeding and thrombosis risk. Discuss recent PCI with cardiology before interruption.|32,34||ASA
Clopidogrel|12|16|CPG|Pre-existing antiplatelet treatment|Individualise continuation. Do not stop dual therapy automatically.|Balance active bleeding against stent thrombosis with cardiology.|32,34||PCI
Anticoagulants|12|16|CPG|Existing therapeutic anticoagulation|Review indication, agent, last dose, organ function, procedure and bleeding.|Monitor closely. Use agent-specific interruption or reversal guidance. No universal platelet trigger.|32,74||warfarin apixaban heparin enoxaparin
NSAIDs|13|0|CPG Avoid|Acute dengue pain or fever|Avoid ibuprofen, diclofenac and other NSAIDs for dengue symptoms.|Review bleeding, renal function and any independent chronic indication.|32,34||ibuprofen diclofenac naproxen
`.trim().split('\n').map((row,id)=>{
 const [name,g,c,tags,why,dose,watch,pages,refs,alias]=row.split('|')
 return {id,name,g:g.split(',').map(Number),c:+c,tags:tags.split(' '),why,dose,watch,pages,refs:refs?refs.split(','):[],alias}
})
// amount, final mL, diluents, dose limits, maximum supported strength
const pumps={3:[4,50,['Glucose 5%','Glucose 5% in saline'],0.01,3,320],4:[3,50,['Glucose 5%','Saline 0.9%'],0.04,1,60],5:[100,100,['Saline 0.9%','Glucose 5%'],0.01,0.03,1],6:[250,50,['Glucose 5%','Saline 0.9%'],0.5,40,5000],7:[10,50,['Glucose 5%','Saline 0.9%'],0.375,0.75,200]}
const role={3:'First choice',4:'Selected cases',5:'Adjunct',6:'Inotrope',7:'Alternative',8:'Specialist',9:'Septic shock only',10:'Adjunct',11:'Rescue',14:'Preferred · CAP',15:'Alternative · CAP',16:'Add-on',17:'HAP / VAP',18:'HAP / VAP',19:'Alternative · MDR',28:'First line',29:'Second line',30:'Alternative'}
const portal=()=>$('medPanel')
const btn=(s,fn,attr='')=>'<button type="button" '+attr+' onclick="meds.'+fn+'">'+s+'</button>'
const details=(title,body)=>'<details><summary>'+title+'</summary>'+body+'</details>'
const tags=list=>'<div class="medTags">'+list.map(k=>'<span class="med'+k+'">'+k+'</span>').join('')+'</div>'
const label=(s,b)=>'<div class="medBlock"><b>'+s+'</b><p>'+b+'</p></div>'
const opts=(id,title,items,sel=0,fn='')=>'<label>'+title+'<select id="md'+id+'" '+(fn?'onchange="meds.'+fn+'"':'')+'>'+items.map((t,i)=>'<option value="'+i+'" '+(i===sel?'selected':'')+'>'+t+'</option>').join('')+'</select></label>'
const num=(id,title,value='',fn='calc()')=>'<label>'+title+'<input type="number" min="0" step="any" autocomplete="off" inputmode="decimal" id="md'+id+'" value="'+value+'" oninput="meds.'+fn+'"></label>'
const get=k=>$('md'+k)?.value??''
const positive=x=>Number.isFinite(x)&&x>0
const fmtM=x=>Number.isFinite(x)?Number(x.toPrecision(6)).toString():'–'
const link=(name,url)=>'<a href="'+url+'" rel="noopener" target="_blank">'+name+' ↗</a>'
const patient={kidney:0,liver:0,mode:0,flow:'',cr:''}
let recent=[],active=-1,category=-1,query='',reverse=false
const mass=()=>bodyMass(+v.kg,+v.height,+v.sex)
const top=back=>'<div class="medNav">'+backButton(back?'meds.'+back:'this.closest(\'dialog\').close()')+'<strong tabindex="-1">Medications</strong><i></i></div>'
function paint(html){
 const d=portal(),previous=d.querySelector('h2')?.textContent
 d.innerHTML=html
 if(typeof shell33!=='undefined'&&previous&&active>=0)shell33.animate(d,'10px')
 if(!d.open)d.showModal()
 d.scrollTop=0
 ;(d.querySelector('h2')||d.querySelector('.medNav strong'))?.focus({preventScroll:true})
}
function open(g=-1){
 if(v.age!==''&&v.age!=null&&+v.age<18){paint(top()+'<p>Adult references only. Check the patient age in Assessment.</p>');return}
 query='';category=g;menu()
}
// The first page: size follows importance (owner's decision, 27 Dec 2026). Shock drugs are one tap away, then what to avoid, then the problems.
const names={1:'Shock',2:'Cardiac',3:'HLH',4:'Liver failure',5:'Overload',6:'Infection',7:'Bleeding',8:'Electrolytes',11:'Glucose',12:'Own medicines',13:'Avoid in dengue'}
const cardFor=(i,ic,cls,hint='')=>btn('<span><b>'+(names[i]||groups[i])+'</b>'+(hint?'<small>'+hint+'</small>':'')+'</span>','browse('+i+')','class="'+cls+'" data-ic="'+ic+'"')
const front=()=>'<div class="mdGrid">'+
 '<div class="mdShock">'+cardFor(1,'gauge','mdHead','Tap a drug for the rate')+'<div>'+[3,5,4,6].map(i=>btn(rows[i].name+'<small>'+role[i]+'</small>','card('+i+')')).join('')+'</div></div>'+
 cardFor(13,'stop','mdAvoid','Aspirin, NSAIDs, routine steroids')+
 [[7,'bag',2],[10,'needle',3],[9,'brain',3],[4,'liver',3]].map(([i,k,c])=>cardFor(i,k,'mdMid tint'+c)).join('')+
 [[6,'bug',3],[8,'salt',2],[11,'sugar',2],[5,'drop',1],[2,'heart',1],[3,'cell',2],[0,'temp',4]].map(([i,k,c])=>cardFor(i,k,'mdSmall tint'+c)).join('')+
 cardFor(12,'pill','mdOwn tint4','Stop, hold or continue?')+'</div>'+(recent.length?'<div class="mdRecent"><span>Recent</span>'+recent.map(i=>btn(rows[i].name,'card('+i+')')).join('')+'</div>':'')
function menu(){
 active=-1
 paint(top(category>=0?'browse(-1)':'')+(category<0?'':'<h2 tabindex="-1">'+(names[category]||groups[category])+'</h2>')+'<input id="mdSearch" type="search" placeholder="Search drug, problem or class" aria-label="Search medications" oninput="meds.filter()"><div id="mdList"></div>')
 $('mdSearch').value=query;filter()
}
function matches(q){return rows.filter(r=>[r.name,r.alias,r.why,classes[r.c],...r.g.map(i=>groups[i]+' '+(names[i]||'')+(i===2?' weak heart dysfunction':''))].join(' ').toLowerCase().includes(q.toLowerCase()))}
function entry(r){
 return btn('<span>'+r.name+'<small>'+(role[r.id]||r.why)+'</small></span><span>›</span>','card('+r.id+')','class="medRow"')
}
function filter(){
 query=get('Search').trim()
 let html=''
 if(query)html=matches(query).map(entry).join('')||'<p>No match. Ask Cik Aedes, top right.</p>'
 else if(category<0)html=front()
 else html=(category===3?'<p>HLH treatment is specialist directed. The cytokine storm branch does not specify dexamethasone or its dose.</p>':'')+(category===6?'<p>For suspected bacterial co-infection. Select by focus and local susceptibility. The antibiotic examples here cover pneumonia only.</p>':'')+rows.filter(r=>r.g.includes(category)).map(entry).join('')
 $('mdList').innerHTML=html
}
function browse(i){query='';category=i;menu()}
function references(r){
 const add=r.id===17||r.id===19
 return details('Evidence and sources', (r.pages?'<p>Malaysian adult dengue CPG · 4th ed. · printed pp. '+r.pages+'</p>'+r.pages.split(',').map(p=>link('CPG p. '+p,'./cpg-2026.pdf#page='+(+p+22))).join(''):'')+
 (r.id===8?link('Algorithm 4 · p. xvii','./cpg-2026.pdf#page=22'):'')+
 r.refs.map(k=>link(docs[k],urls[k])).join('')+
 (add?link('MOH Critical Care Pharmacy Handbook · antimicrobial renal tables',urls[8].split('#')[0]):'')+
 (r.id===8?'<p>BSA · Mosteller, NEJM 1987. The reported HLH regimen has limited evidence.</p>':'')+
 '<p>Badges describe the indication and its sources. ICU doses and preparations may come from separate references. Check the local product and protocol.</p>')
}
function context(){
 return details('Kidney, dialysis and liver',opts('Kidney','Renal context',['Not assessed','Stable, preserved','Stable impairment','Changing function / AKI','Intermittent HD','CRRT'],patient.kidney,'contextChange()')+
 '<div id="mdKidneyFields">'+renalFields()+'</div>'+opts('Liver','Hepatic context',['Not assessed','No known dysfunction','Raised enzymes','Severe dysfunction / failure'],patient.liver,'saveContext()')+
 '<p>Shared across medication cards until reset. Use measured or independently assessed clearance. No automatic renal or hepatic dose changes.</p>'+btn('Clear organ settings','clearContext()'))
}
function renalFields(){
 return patient.kidney===2?num('Cr','CrCl · mL/min',patient.cr,'saveContext()'):patient.kidney===5?opts('Mode','Modality',['Unconfirmed','CVVH','CVVHD','CVVHDF'],patient.mode,'saveContext()')+num('Flow','Delivered effluent · mL/kg/h',patient.flow,'saveContext()'):''
}
function contextChange(){
 patient.kidney=+get('Kidney');patient.cr='';patient.flow='';patient.mode=0
 $('mdKidneyFields').innerHTML=renalFields();saveContext()
}
function clearContext(){
 $('mdKidney').value='0';$('mdLiver').value='0';contextChange()
}
function saveContext(){
 patient.liver=+get('Liver');patient.mode=+get('Mode')
 for(const k of ['Cr','Flow'])patient[k.toLowerCase()]=positive(+get(k))?String(+get(k)):''
 calc()
}
function organNote(id,p){
 const k=p.kidney,cr=+p.cr
 let out=[]
 if(k>=2){
 out.push(['','','Stable impairment'+(cr?' · CrCl '+cr+' mL/min':''),'AKI · static clearance estimates may mislead.','Intermittent HD · check removal and timing against the dialysis session.',(['CRRT','CVVH','CVVHD','CVVHDF'][p.mode])+(p.flow?' · '+p.flow+' mL/kg/h':' · effluent unconfirmed')+' · verify delivered clearance, residual urine and downtime.'][k])
 if(id===17&&k>=4)out.push(k===4?'MOH severe infection HD examples · 3.375 g every 12 h over 4 h or 2.25 g every 8 h. Check post-HD timing.':(['Confirm modality before selecting a regimen.','MOH CVVH · 2.25–3.375 g every 6–8 h.','MOH CVVHD · 2.25–3.375 g every 6 h.','MOH CVVHDF · 3.375 g every 6 h or 4.5 g every 8 h.'][p.mode]))
 else if(id===19&&k!==3)out.push(k===2?(cr>50?'Review standard interval.':cr>=26?'MOH · usual dose every 12 h.':cr>=10&&cr<=25?'MOH · half dose every 12 h.':cr>0&&cr<10?'MOH · half dose every 24 h.':'Confirm CrCl and dosing band.'):k===4?'MOH intermittent HD · 0.5–1 g every 24 h. Confirm dialysis timing.':(['Confirm CRRT modality.','MOH CVVH · after 1 g load, 500 mg every 8 h or 1 g every 8–12 h.','MOH CVVHD · after 1 g load, 500 mg every 6–8 h or 1 g every 8–12 h.','MOH CVVHDF · after 1 g load, 500 mg every 6–8 h or 1 g every 8–12 h.'][p.mode]))
 else if(id===1&&k===2&&cr)out.push(cr<=15?'Reduce total daily dose by 75%.':cr<=60?'Reduce total daily dose by 50%.':'Check indication and product limits.')
 else if(id===7)out.push('Renal clearance reduced. Standard converter withheld. Review maintenance rate.')
 else out.push('No automated adjustment for this setting. Verify the regimen before use.')
 if(k===5)out.push('Published examples are not scaled to the entered effluent rate. Confirm with ICU pharmacy.')
 }
 if(p.liver>=2)out.push(id===0?'Avoid or discontinue paracetamol with deranged enzymes.':id===1&&p.liver===3?'Severe hepatic impairment · halve total daily metoclopramide. Do not stack adjustments.':'Liver dysfunction · review hepatic clearance, toxicity and contraindications. No automatic adjustment.')
 return out.join(' ')
}
const checkpoints={
0:'Normal liver enzymes, total daily exposure checked and no significant hepatic risk?',
1:'No GI bleeding, obstruction or movement disorder and renal dose checked?',
2:'Postoperative indication, QT and electrolytes reviewed?',
3:'Persistent shock after adequate resuscitation, with bleeding and pump failure assessed?',
4:'Refractory hypotension or impaired cardiac output with haemodynamic monitoring?',
5:'Vasoplegia despite noradrenaline and adequate resuscitation?',
6:'Low output demonstrated with perfusion deficit and pressure support considered?',
7:'RV or low-output indication with adequate BP and renal function reviewed?',
9:'Septic shock with ongoing vasopressor dependence independently established?',
10:'HLH team has reviewed response to steroids and the risk of co-infection?',
11:'Refractory HLH with a haematology-directed rescue protocol?',
12:'Acute liver failure assessed with hepatology, beyond isolated enzyme elevation?',
13:'Overloaded and haemodynamically stable with ongoing leakage and renal function assessed?',
20:'Significant bleeding suspected or established?',
21:'Significant bleeding, fibrinogen ≥100 mg/dL and PT or aPTT >1.5 times normal?',
22:'Significant bleeding and fibrinogen below 100 mg/dL, or still bleeding and below 200?',
23:'Bleeding or a specific procedural indication beyond platelet count alone?',
36:'DKA confirmed, potassium above 3.5 mmol/L and monitoring in place?',
37:'Hypoglycaemia confirmed, oral route unsafe and IV access patent?'}
function indication(r){
 if(r.id===8)return '<div class="medBlock"><b>Is dexamethasone indicated?</b>'+opts('Dex','Clinical setting',['Choose indication','Routine dengue or shock alone','Suspected HLH','HLH treatment agreed with specialist','Cytokine storm without confirmed HLH','Independent steroid indication'],0,'dexa()')+'<div id="mdDexNote"></div></div>'
 const question=checkpoints[r.id]||({8:'Compatible bacterial focus, allergy, resistance risk and renal regimen reviewed?',10:'Current deficiency confirmed and clearance and ECG reviewed?',11:'Seizure stage and prior anticonvulsant doses checked?',12:'Induction plan reviewed for haemodynamic compromise?',13:'Induction, ventilation, contraindications and ongoing sedation addressed?'})[r.c]
 if(!question)return ''
 return details('Is this indicated?',opts('Check',question,['Choose','Yes','No','Uncertain'],0,'check()')+'<p id="mdAnswer"></p>')
}
function check(){
 $('mdAnswer').textContent=['','Confirm formulation, organ function and monitoring with the treating team.','Reassess the indication before using the reference dose.','Clarify the diagnosis and contraindications before proceeding.'][+get('Check')]
}
function dexa(){
 let i=+get('Dex')
 $('mdDexNote').innerHTML=['',tags(['Avoid'])+'No routine steroid treatment for dengue or dengue shock.',tags(['Limited'])+'Review sepsis and HLH together. Persistent or recurrent fever, cytopenias, ferritin trend and organ dysfunction warrant assessment. Neither ferritin nor HScore alone selects treatment.','Specialist-directed HLH regimen. Review infection and response daily.','Algorithm 4 allows consideration of steroids in this branch. It gives no specific drug or dose. Do not transfer the HLH regimen.', 'Follow the independent indication and review existing steroid exposure.'][i]
 $('mdHlh').hidden=i!==3
 calc()
}
function sharedWeight(){
 const m=mass()
 return btn(m.Actual?'Weight · '+fmtM(m.Actual)+' kg actual'+(m.bmi?' · BMI '+m.bmi.toFixed(1):'')+' · Edit':'Set weight & height','weight()','class="medWeight"')
}
function weight(){
 const i=active
 $('gate').addEventListener('close',()=>{
 if(!portal().open||active!==i)return
 const w=portal().querySelector('.medWeight')
 if(w)w.outerHTML=sharedWeight()
 calc()
 },{once:true})
 editWeight()
}
function weightUI(id){
 const m=mass(),isPressor=[3,4].includes(id)
 return sharedWeight()+(m.bmi>=50?'<p>Extreme obesity · confirm dosing weight independently. No extra multiplier.</p>':'')+
 opts('Basis','Dosing basis',['Select weight','Actual','Ideal','Adjusted','Manual override'],0,'calc()')+
 '<div id="mdManual" hidden>'+num('Custom','Confirmed dosing kg')+'</div>'+
 details('How weight is used','Select the prescribed weight. The fluid weight is separate. An override applies to this card only. Ideal weight uses the shared height and sex coefficient. Adjusted = ideal + 0.4 × (actual − ideal). '+(isPressor?'In obesity, review ideal or adjusted weight for initial vasopressor dosing.':'Confirm drug-specific weight in obesity. No universal substitution.'))
}
function pumpUI(id){
 const [amt,vol,dils]=pumps[id]
 return '<section class="medCalc"><h3>IV infusion</h3>'+(id===5?'<p>Fixed units/min · weight independent</p>':weightUI(id))+
 '<div class="medPair">'+num('Amount',id===5?'Units':id===3?'Base · mg':'Drug · mg',amt)+num('Vol','Final mL',vol)+'</div>'+opts('Dil','Diluent',dils,0,'calc()')+
 '<small>Final volume includes drug. Use only a verified local preparation. Compatibility and line suitability are not calculated.</small><div id="mdStrength"></div><div class="medPair">'+btn('Dose → rate','direction(0)','id="mdForward" aria-pressed="true"')+btn('Rate → dose','direction(1)','id="mdReverse" aria-pressed="false"')+'</div><div id="mdOperand">'+num('Input',unit(id))+'</div><output id="mdOutput" aria-live="polite"></output>'+details('Calculation','Rate in mL/h = dose × 60 × dosing kg ÷ concentration in micrograms/mL. For vasopressin omit weight and use units/mL. Reverse mode inverts the equation. Results use unrounded inputs. No pump rounding applied.')+'</section>'
}
function unit(id){return id===5?'units/min':'micrograms/kg/min'}
function direction(i){
 if(reverse===!!i)return
 reverse=!!i
 $('mdForward').setAttribute('aria-pressed',String(!reverse));$('mdReverse').setAttribute('aria-pressed',String(reverse))
 $('mdOperand').innerHTML=num('Input',reverse?'mL/h':unit(active));calc()
}
function convert(id,a,b,w,x,rev){
 const p=pumps[id]
 if(!p||![a,b,w,x].every(positive))return null
 const c=(id===5?1:1000)*a/b
 const factor=60*(id===5?1:w)/c,dose=rev?x/factor:x,rate=rev?x:x*factor
 if(![c,dose,rate].every(positive)||c>p[5]+1e-8||c<({3:4,4:4,5:0.1,6:1,7:200})[id])return null
 const outside=dose<p[3]-1e-10||dose>p[4]+1e-10||id===3&&c===320&&rate>19
 return {c,dose,rate,outside}
}
function calc(){
 const id=active,m=mass(),p=pumps[id]
 if(typeof shell33!=='undefined')shell33.medPill(id,m)
 const note=organNote(id,patient)
 $('mdOrgan').textContent=note
 const dose=portal().querySelector('.medDose')
 if(dose&&id===8){
 dose.hidden=+get('Dex')!==3
 }else if(dose){dose.classList.toggle('medReference',!!note);dose.textContent=(note?'Unadjusted reference · ':'')+rows[id].dose}
 if(id===8){
 const ok=positive(m.Actual)&&positive(+v.height)&&Number.isFinite(m.Actual*v.height)&&+get('Dex')===3
 const b=Math.sqrt(m.Actual*+v.height/3600)
 $('mdBsa').textContent=ok?'BSA '+b.toFixed(3)+' m² · '+(10*b).toFixed(2)+' mg/day before clinical rounding. Check the BSA policy in obesity.':'Set actual weight and height.'
 return
 }
 if(!$('mdOutput'))return
 let w=1,why=''
 if(id!==5){
 const i=+get('Basis');$('mdManual').hidden=i!==4
 w=[0,m.Actual,m.Ideal,m.Adjusted,+get('Custom')][i]
 why=['','actual','ideal','adjusted','override'][i]
 }
 const out=$('mdOutput')
 if(!p){
 out.textContent=positive(w)?fmtM(w)+' kg '+why+' · '+fmtM(Math.min(id===29?4500:2000,w*(id===29?60:20)))+' mg loading dose after cap. Verify weight basis and prior doses.':'Confirm dosing weight for the selected loading regimen.'
 return
 }
 const a=+get('Amount'),b=+get('Vol'),x=+get('Input'),c=(id===5?1:1000)*a/b
 $('mdStrength').textContent=positive(c)?fmtM(c)+(id===5?' units/mL':' micrograms/mL · '+fmtM(c/1000)+' mg/mL')+' · '+p[2][+get('Dil')]:'Check quantity and total volume.'
 out.textContent=''
 if(id===7&&patient.kidney!==1){out.textContent='Confirm preserved kidney function in the organ settings before using this standard rate.';return}
 if(!positive(w)){out.textContent='Select a valid dosing weight.';return}
 if(!positive(x)){out.textContent='Enter a positive '+(reverse?'rate':'dose')+'.';return}
 const r=convert(id,a,b,w,x,reverse)
 if(!r){out.textContent='Check inputs. Strength outside supported conversion limits.';return}
 if(r.outside){out.textContent='Outside this reference range. Verify dose, strength and protocol.';return}
 if(id===3&&c>160&&r.rate>19){out.textContent='Review concentration and rate against the high-strength MOH limit.';return}
 out.textContent=(id===5?'':fmtM(w)+' kg '+why+' · ')+fmtM(r.dose)+' '+unit(id)+' = '+fmtM(r.rate)+' mL/h'
}
function adjunct(id){
 if(id===20&&typeof prbcPanel42==='function')return prbcPanel42()
 if(id>=20&&id<=23)return (id===20?badge(78):badge(['ffp','cryo','plt'][id-21]))+btn('Open component calculator ›','component('+id+')')
 if(id===8)return '<div id="mdHlh" hidden>'+sharedWeight()+'<output id="mdBsa"></output>'+details('Formula','Mosteller BSA = √(actual kg × height in cm ÷ 3600). Daily amount = 10 × BSA in mg. Confirm the regimen with haematology. No validated extreme obesity adjustment is applied.')+'</div>'+btn('Open HLH screen ›','leave(4)')
 if(pumps[id])return pumpUI(id)
 if(id===29||id===30)return '<section class="medCalc"><h3>IV loading dose</h3>'+weightUI(id)+'<output id="mdOutput"></output></section>'
 return ''
}
function leave(i){
 portal().close()
 if($('walk').open)walkClose()
 tool(i)
}
function component(id){
 if(v.btProduct!==id-20){delete v.btMl;delete v.btAt}
 v.btProduct=id-20;v.btPage=1;delete v.btWeight
 leave(7)
}
function card(id){
 const r=rows[id];active=id;reverse=false
 recent=[id,...recent.filter(i=>i!==id)].slice(0,3)
 let extra=''
 if(r.c===8)extra='Adult pneumonia example with preserved organ function. Review cultures, source control, local susceptibility and allergy. Reassess at 48–72 h and narrow or stop if appropriate.'
 if(r.c===10)extra='Check current levels and urine output. Follow local ICU replacement protocol. Include diluent in intake and avoid automatic repeats.'
 if(r.c===12||r.c===13)extra='Assess pre-induction BP, oxygenation and drug sensitivity. Prepare ventilation and ongoing analgesia and sedation before paralysis.'
 if(r.c===2||r.c===3)extra='Use an infusion pump. Reassess perfusion, rhythm and BP during titration. Review ongoing need as shock resolves. Confirm exact formulation and access before using any mixture.'
 if(r.c===11)extra='Review seizure duration, prior drugs, glucose and airway. Reassess for persistent seizure activity and reversible causes.'
 if(id===8)extra='HScore and ferritin support assessment. Neither is a treatment threshold. Review the diagnosis and response with haematology before extending treatment.'
 const related=rows.filter(x=>x.id!==id&&x.g.includes(r.g[0])&&x.g[0]===r.g[0]).slice(0,5)
 const relatedHtml=related.length?details('Other drugs for this problem',related.map(entry).join('')):''
 const hlh=id===8
 paint('<div class="medNav">'+backButton('meds.menu()')+'<strong id="drug33">'+r.name+'</strong><button id="drugBasis33" class="pill33" hidden onclick="meds.weight()">Set weight</button></div>'+'<h2 tabindex="-1">'+r.name+'</h2>'+(hlh?'':tags(r.tags))+
 (hlh?tags(['Avoid'])+'<p>Routine dengue and dengue shock alone</p>'+tags(r.tags):'')+
 '<h3>'+r.why+'</h3><div id="mdOrgan"></div>'+
 (hlh?indication(r):'')+
 '<div class="medDose" '+(hlh?'hidden':'')+'>'+r.dose+'</div>'+
 (id===7?context():'')+adjunct(id)+
 (!hlh?indication(r):'')+
 details('Precautions and reassessment','<p>'+r.watch+'</p>'+(extra?'<p>'+extra+'</p>':''))+
 (id!==7?context():'')+references(r)+relatedHtml)
 calc()
}
function contextual(k,p){
 const g=({hlh:3,liver:4,cardiac:2,resp:10,neuro:9,metabolic:11,overload:5,infection:6,major:7,occult:7,blood:7,mixed:7,bloodReview:7,shock:1,comp:1,decomp:1,febrile:0,recovering:12,recovery:12})[k]??([20,21,22].includes(p)?1:-1)
 return g===-1?'':'<div class="rgLinks">'+btn('Medications · '+groups[g],'open('+g+')')+'</div>'
}
return {open,browse,menu,filter,card,contextual,weight,direction,calc,dexa,check,leave,component,contextChange,saveContext,clearContext,rows,matches,convert,organNote}
})()
