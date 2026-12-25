// Illustrated lessons, stage 3: special patients. Loaded after lessons2.js.
;(()=>{
const P='Special patients'
const add=x=>dengueLessons.push({guides:[],art:'v3-learn.webp',figs:[],group:P,...x}),grow=(i,x)=>Object.assign(dengueLessons[i],{figs:[],...x})

// The combined lesson keeps every word and becomes the way in. Recovery stands on its own.
grow(17,{group:P,draw:'mask',cards:'hfa',at:'Ask every patient three things before you read the numbers: what is your usual blood pressure, what was your last blood count, and what medicines do you take? In these groups the old value matters more than the normal range.',slips:['Using “normal” as the baseline for a patient who was never normal.','One plan for “comorbidities”. Each illness bends a different sign.'],tool:['Patient considerations','others']})
grow(18,{group:'Recovery and prevention'})

add({title:'Pregnancy: the numbers have already moved',tags:'pregnancy pregnant obstetric physiological changes haemodilution gestational thrombocytopenia trimester',draw:'preg',pp:'70–72',pdf:92,cards:'prg',figs:['fig-14','tab-preg','tab-preg2'],
intro:'Move through the weeks, and see how a leak hides inside a normal pregnancy.',
sections:[['High risk from the start','In the studies the CPG quotes, progress to severe dengue was nearly five times as likely in pregnancy. Bad outcomes such as preterm birth, low birth weight and miscarriage were more than twice as likely.'],
['Every marker is shifted','Haematocrit is already low. Platelets may be mildly low. The pulse is faster, the blood pressure lower and the pulse pressure wider. PaCO₂ is low, so a blood gas needs care too. Each of these can hide leakage or shock, or look like it.'],
['Admit','Every pregnant patient with confirmed dengue is admitted, even without warning signs. Obstetric and medical teams lead together, and critical care is told early.'],
['How often','Without warning signs: review daily. With warning signs: vital signs and blood tests every 4 to 6 hours. Severe dengue: continuous, or every 1 to 2 hours. Follow the baby with ultrasound and CTG.'],
['Fluid and fever','Fluid is managed as in other adults, but given cautiously, because of pulmonary oedema. Paracetamol is safe. Avoid NSAIDs and aspirin.']],
at:'Find the booking blood count and the booking blood pressure in the antenatal book. They are the best baseline you will get. Then plot today beside them.',
slips:['“HCT 38%, normal, no leak.” In late pregnancy 38% may already be a big rise.','“Platelets 95, that is just pregnancy.” Dengue does it too, and it goes on falling.','Blaming a pulse of 120 on pregnancy without feeling the hands.','Stopping her aspirin for pre-eclampsia, or continuing it, without asking the obstetrician.'],
take:'In pregnancy, read the change, not the number.',
q:'She is 28 weeks pregnant. Booking HCT 35%. Day 5, afebrile, HCT 42%, pulse 112. The report prints no flag. What do you think?',
options:['Normal result. Repeat tomorrow.','A 20% rise from her baseline: leakage is likely. Assess perfusion now.','She is dehydrated from fasting, so give oral fluid only.'],correct:1,why:'42 minus 35 is 7, and 7 ÷ 35 is 20%. The value looks normal for a woman who is not pregnant, which is how leakage hides in pregnancy.',tool:['Pregnancy and anaesthesia','preg']})

add({title:'Delivery and anaesthesia with dengue',tags:'delivery labour caesarean spinal epidural neuraxial anaesthesia platelet threshold regional general spinal haematoma postpartum breastfeeding induction',draw:'deliver',pp:'72–73',pdf:95,cards:'prg',figs:['tab-preg2'],
intro:'When to wait, which platelet limits the CPG suggests, and why 50 is not a green light for a spinal.',
sections:[['Wait if you can','Avoid labour and delivery during the critical phase. Postpone planned induction or caesarean until platelets are recovering, ideally above 50.'],
['Vaginal birth first','It remains the preferred way. Caesarean is for obstetric reasons only. Cross-match early. Avoid tearing and difficult instrumental delivery, and manage the third stage actively.'],
['Suggested platelet limits','Above 30 for an uncomplicated vaginal delivery. Above 50 for an instrumental delivery, a caesarean or a spinal. The CPG calls these suggestions, and asks for a decision for each patient.'],
['Spinal: read the next sentence too','The same paragraph says that because of spinal haematoma, regional anaesthesia may be contraindicated when platelets are very low, and that the teams should discuss whether general anaesthesia is safe.'],
['Outside the CPG','A 2021 consensus led by the Society for Obstetric Anesthesia and Perinatology (SOAP) found the risk of spinal haematoma likely to be very low at 70 or above. That was for gestational and immune thrombocytopenia and hypertensive disease, without other risk factors. Dengue was not one of those groups, and in dengue platelet function and clotting may also be abnormal.'],
['After the birth','Watch closely for at least 24 to 48 hours: leakage, hidden bleeding, postpartum haemorrhage. Go on with haematocrit and platelets. Breastfeeding can continue. If she is too ill, help her to express.']],
at:'Before any block ask four things: which phase, which way the platelets are moving, any bleeding, and what are PT, aPTT and fibrinogen? Use a count taken within hours, not yesterday’s. Then decide with the obstetrician, and write down why.',
slips:['“Platelets 52, go ahead with the spinal.”','Yesterday’s platelet count in the critical phase.','Routine platelets for a woman who is not bleeding and not about to deliver.','Intramuscular oxytocic or vitamin injections by habit when platelets are low.'],
take:'The limit opens the discussion. It does not close it.',
q:'Pregnant at term, day 5 of dengue, obstetric reason for caesarean today. Platelets 54, down from 90 yesterday. Gums are bleeding. A colleague prepares a spinal. What do you do?',
options:['Go ahead: 54 is above 50.','Stop and discuss with obstetrics, medicine and haematology. The count is falling and she is bleeding.','Give a spinal after one unit of platelets, without discussion.'],correct:1,why:'She meets the number but not the safety. The count is falling fast in the critical phase and she is bleeding. The CPG says regional anaesthesia may be contraindicated and asks for a multidisciplinary decision, including the risks of general anaesthesia.',tool:['Pregnancy and anaesthesia','preg']})

add({title:'Heart failure: a narrow window',tags:'heart failure cardiac cardiomyopathy ejection fraction diuretic antiplatelet anticoagulant overload',draw:'window',pp:'73–74',pdf:95,cards:'hfa',
intro:'Too little fluid brings shock, too much brings pulmonary oedema, and the space between them is small.',
sections:[['Higher risk both ways','Dengue with heart failure carries more shock, more bleeding and more deaths. Standard fluid regimens can overload the patient.'],
['No exact recipe','The CPG says plainly that most guidelines give no precise fluid regimen here. The advice comes from consensus: admit early, even without warning signs, reduce the volume, and look again often.'],
['Call the cardiologist','Early, above all in the critical phase. Follow ischaemia and electrolytes.'],
['Antiplatelets and anticoagulants','The CPG advises stopping them for a time if platelets fall below 100 or bleeding occurs, or for a few days in the critical phase. A recent stent is different: page 32 asks for an individual decision with the specialist. A mechanical valve needs the same call.'],
['Diuretics','Consider a loop diuretic when he is overloaded and haemodynamically stable. Not in shock.']],
at:'Weigh him, listen to his lungs and write down his oxygen need before the first drop of fluid. Repeat all three after each small volume.',
slips:['The standard 48-hour quota copied onto the chart.','Stopping dual antiplatelets by reflex one month after a stent.','A diuretic for leg swelling while he is leaking and underfilled.'],
take:'Small volumes, short intervals, one senior in charge.',
q:'Ejection fraction 25%, day 4, no warning signs, eating a little. What fits the CPG?',
options:['Home with 200 ml an hour of oral fluid.','Early admission, a fluid plan made for him, and early cardiology advice.','Full maintenance by drip as for others.'],correct:1,why:'Heart failure is a reason for early admission even without warning signs. The usual oral and IV volumes may be too much for him.',tool:['Patient considerations','others']})

add({title:'Kidney disease: use his own haematocrit',tags:'chronic kidney disease CKD ESKD dialysis haemodialysis renal failure baseline anaemia nephrologist',draw:'own',pp:'74–75',pdf:96,cards:'ckd',
intro:'The same result read with the wrong baseline and with the right one.',
sections:[['Who dies','In the study the CPG quotes, kidney disease on arrival predicted death by itself. The strongest danger signs were a change in mental state and pulmonary oedema. In dialysis patients, warning signs went with leakage and severe bleeding.'],
['Haematocrit','Anaemia and extra fluid lower it before dengue begins. Compare it with his own earlier results, never with the population median.'],
['Urine tells you little','A patient who makes no urine cannot show you good perfusion that way. Use hands, refill, pulse pressure, mental state and lactate. This follows from the illness and is not spelled out in the CPG.'],
['Plan for stage 3b and above','Early admission even without warning signs. Less fluid. Talk to the nephrologist early about dialysis if he passes little urine and may overload.']],
at:'Call the dialysis centre. Ask for the last three haematocrits, the dry weight and the date of the last session. It takes five minutes and changes the whole reading.',
slips:['Baseline 46% from the table in a dialysis patient.','Following urine output in a patient with no urine.','A missed dialysis session that nobody asked about.','Heparin during dialysis by routine. Ask the nephrologist about dialysis without it.'],
take:'His last three results beat any table.',
q:'Dialysis patient, usual HCT 29 to 30%. Today 36%, no fever since last night. How do you read it?',
options:['Low: he is anaemic, no leak.','A 20% rise from his baseline of 30%: likely leakage. Assess him now.','Normal for a man.'],correct:1,why:'36 minus 30 is 6, and 6 ÷ 30 is 20%. Against the median of 46% it would look low, and the leak would be missed.',tool:['HCT change','hct']})

add({title:'Cirrhosis: old findings, new illness',tags:'cirrhosis chronic liver disease varices ascites vitamin K INR portal hypertension hepatic failure',draw:'oldnew',pp:'75',pdf:97,cards:'liv',
intro:'Low platelets, ascites and a high INR may have been there for years. Which ones are new?',
sections:[['Why it is confusing','Cirrhosis already gives low platelets, a long INR, ascites and a low blood pressure. Dengue adds the same things.'],
['Why it is dangerous','More severe dengue, more deaths, and a real risk of bleeding from the gut and of severe shock.'],
['What the CPG advises','Individual fluid plan with close monitoring when there are warning signs or severe dengue. Paracetamol with caution. Intravenous vitamin K may be needed if PT or INR is long. Treat liver failure with fluid and blood as it needs.'],
['Limits of the evidence','This advice comes mainly from consensus guidelines, not from trials.']],
at:'Put the last clinic results beside today’s, line by line. Then ask: what is new, and since when? Look at the stool and check for a flap at every review.',
slips:['“His platelets are always low.” How low, and how fast did they fall?','“He always has ascites.” Is it bigger, and is there a new effusion?','Long INR treated with plasma when he is not bleeding.'],
take:'Compare him with his last clinic visit.',
q:'Known cirrhosis. Usual platelets 70, INR 1.4, HCT 31%. Day 5: platelets 58, INR 1.5, HCT 38%, pulse pressure 26. Which change matters most?',
options:['Platelets 58.','HCT up 23% with a narrow pulse pressure: leakage with early shock.','INR 1.5.'],correct:1,why:'Platelets and INR have hardly moved from his usual. The haematocrit has risen 7 ÷ 31 = 23% and the pulse pressure is narrow. That is the new and dangerous part.',tool:['Patient considerations','others']})

add({title:'Diabetes: when good urine lies',tags:'diabetes diabetic DKA HHS ketoacidosis hyperglycaemia osmotic diuresis insulin metformin SGLT2 euglycaemic',draw:'sugar',pp:'75–76',pdf:97,cards:'dmx',
intro:'Raise the glucose and watch the urine go up while the vessels go down.',
sections:[['Two emergencies that look alike','Dengue can set off ketoacidosis or a hyperosmolar state. Both can look like dengue shock, and both can happen together with it. Fast breathing, vomiting, tummy pain and a fast pulse fit all three.'],
['The urine trap','High glucose pulls water out through the kidneys. He passes plenty of urine and is getting emptier.'],
['Check early, check again','Capillary glucose, ketones or acid-base, kidney function and electrolytes. Early and repeatedly.'],
['Medicines in hospital','Stop oral glucose-lowering medicines during the acute illness and use insulin. Metformin may cause lactic acidosis if he is dry or the liver is hurt.'],
['Which fluid plan','With DKA or HHS, follow the DKA or HHS regimen. With leakage and no DKA or HHS, let the clinical assessment guide you.'],
['A point to notice','Page 34 says metformin can be continued if there is no reason against it. Page 76 says to stop oral agents in patients who are in hospital. Read together: a well outpatient may continue, an admitted patient changes to insulin.']],
at:'Whenever urine output is better than the patient, check the glucose. And check ketones even when the glucose is normal if he takes an SGLT2 inhibitor.',
slips:['“Urine 1.5 ml/kg/hour, well filled.”','Insulin before the potassium result.','Treating the glucose and missing the shock, or the opposite.'],
take:'With high glucose, urine output is not a sign of good filling.',
q:'Diabetic, day 5. Urine 120 ml an hour, glucose 27, hands cool, BP 104/80. What is the urine telling you?',
options:['He is well filled. Slow the drip.','Very little. The glucose is driving it, and he looks shocked. Check ketones and gas, and treat shock now.','He needs a diuretic.'],correct:1,why:'Osmotic diuresis gives a false impression of good urine output. A pulse pressure of 24 with cool hands is shock.',tool:['Metabolic review','metabolic']})

add({title:'Hypertension: a normal pressure may be low',tags:'hypertension high blood pressure antihypertensive beta blocker ACE inhibitor calcium channel blocker relative hypotension',draw:'usual',pp:'76–77',pdf:98,cards:'htn',
intro:'Same reading today, two different patients.',
sections:[['Relative hypotension','A patient who lives at 165/95 may be in early shock at 118/84. His organs are used to more pressure.'],
['Ask, then follow','Ask for the usual blood pressure. Then follow the trend of blood pressure, pulse pressure, colour, refill, temperature, pulse volume, pulse rate and urine.'],
['Tablets change the signs','Beta-blockers can hide a fast pulse or make a slow one slower. Calcium channel blockers can make the pulse fast. ACE inhibitors, ARBs and diuretics add to the risk of kidney injury and low volume.'],
['What to do with them','They may be withheld in the acute illness, above all in the critical phase or when the patient is unstable or leaking. Restart gradually in recovery, once he is stable.']],
at:'Write his usual pressure at the top of the chart, in large figures. Then write today’s beside it, with the fall.',
slips:['“BP 118/84, better controlled than usual.”','“Pulse 72, not in shock,” in a patient on a beta-blocker.','Continuing the diuretic because it was on the list.','Forgetting to restart the tablets at discharge.'],
take:'Compare him with himself.',
q:'Usual BP 160/90 on atenolol. Day 5: 116/88, pulse 74, refill 4 seconds. What is this?',
options:['Good control. Continue.','Shock: a big fall for him, pulse pressure 28 and slow refill. The beta-blocker hides the pulse.','Bradycardia.'],correct:1,why:'Pulse pressure is 28, refill is above 3 seconds and the systolic has dropped by 44. The calm pulse is the tablet, not the patient.',tool:['Rapid assessment','rapid']})

add({title:'Older adults: dengue in a whisper',tags:'elderly older adult geriatric 60 65 atypical leucopenia delirium fall frailty bacterial coinfection',draw:'whisper',pp:'77–78',pdf:99,cards:'old',
intro:'Compare the same illness at 25 and at 78.',
sections:[['Quiet signs','Fever may be absent, low or late. Tiredness and poor appetite replace muscle pain, eye pain and rash. It can look like sepsis, a heart attack, a stroke, delirium or an old illness getting worse.'],
['The useful clue','A low white cell count comes early and points to dengue well in older adults. Low platelets come later. The haematocrit may hardly rise, above all with anaemia or chronic illness.'],
['Think of a second infection','Fever beyond 5 days, acute kidney injury, or high white cells and neutrophils suggest bacteria as well.'],
['Fluid','Individual and cautious. There is less reserve, and overload, pulmonary oedema and heart failure come easily.'],
['Admit earlier','Lower your threshold with other illness, an unsafe home or an unusual picture.']],
at:'Ask the family what is different from last week. “She stopped going to the garden” is a symptom.',
slips:['“No fever, so not dengue.”','“She fell, send to orthopaedics,” without a blood count.','Paracetamol, sleeping tablets and a diuretic all continued without review.'],
take:'Unwell, older and white cells low: think of dengue.',
q:'78 years old, confused since yesterday, temperature 37.2°C, no rash. White cells 2.4, platelets 140. Her grandson had dengue last week. What next?',
options:['Dengue is unlikely without fever.','Test for dengue now, check perfusion and admit, while looking for other causes of confusion.','Start a sedative.'],correct:1,why:'Fever may be absent and platelets fall later. The CPG says to consider dengue in an acutely unwell older adult with low white cells, even without classical features.',tool:['Rapid assessment','rapid']})

add({title:'Obesity: which weight, how much fluid',tags:'obese obesity BMI overweight adjusted body weight bolus OSA fatty liver',draw:'dose',pp:'78–79',pdf:100,cards:'obe',figs:['tab-13'],
intro:'One man, one bolus, three possible weights.',
sections:[['Common, and not harmless','In 2023, more than half of Malaysian adults were overweight or obese. In the review the CPG quotes, deaths and overall severe dengue were not higher in obese inpatients, but severe hepatitis, breathlessness and very low platelets were more common.'],
['Hard to examine','Pulse volume, liver edge and effusions are harder to feel. Rely on trends and on things you can measure.'],
['Two dangers','Too little fluid brings shock. Too much brings overload and pulmonary oedema.'],
['The answer','In shock, dose by adjusted body weight, with caution and frequent checks. The evidence is from septic shock.'],
['Look for company','Screen for diabetes, hypertension, sleep apnoea and fatty liver. Each needs its own plan. Consider admission, so that help comes early if he gets worse.']],
at:'Use the right cuff. A small cuff on a big arm reads too high and hides hypotension. That is general practice, not from the CPG.',
slips:['Reading “safe” because the liver edge could not be felt.','A bolus by actual weight.','Sedation or strong painkillers with untreated sleep apnoea.'],
take:'Adjusted weight, frequent checks, early help.',
q:'A man of 170 cm and 120 kg is in compensated shock. The first bolus is 10 ml/kg. About how much?',
options:['1200 ml','About 880 ml','About 660 ml'],correct:1,why:'Ideal weight is 66.4 kg. Adjusted weight is 66.4 + 0.4 × (120 − 66.4) = 87.8 kg, so 10 ml/kg is about 880 ml.',tool:['Patient weight','weight']})

add({title:'Thalassaemia: leave the haematocrit out',tags:'thalassaemia thalassemia haemoglobinopathy haemolysis sickle anaemia packed cells transfusion',draw:'thal',pp:'79–80',pdf:101,cards:'tha',
intro:'The same leak in two patients. Only one haematocrit shows it.',
sections:[['Why it fails','Red cells are breaking down while plasma leaks. The haematocrit can fall, stay the same or rise a little. It does not measure the leak.'],
['How it presents','Fever that goes on, worsening anaemia and low platelets. The CPG’s evidence comes from children and small series.'],
['What to use','Perfusion, pulse pressure, urine, mental state and ultrasound for fluid. The CPG asks for other ways of monitoring without naming them; this list follows from the rest of the guideline.'],
['Blood early','Consider packed red cells early for symptoms of anaemia, a rapid fall in haemoglobin, or signs of poor oxygen supply or shock. The usual cause is haemolysis, not bleeding.']],
at:'Ask for the usual pre-transfusion haemoglobin and the date of the last transfusion. Look at the urine colour, the eyes and the spleen.',
slips:['“HCT has not risen, so no leakage.”','Waiting for bleeding before giving blood.','Forgetting overload in a heart already hurt by iron.'],
take:'Judge the leak at the bedside, and follow haemoglobin for the red cells.',
q:'Thalassaemia, day 5. Usual Hb 9, now 6.4. HCT 20%. Breathless, pulse 124, cool hands, small effusion. What fits the CPG?',
options:['No leak, because HCT is low. Observe.','Leakage and a fast fall in haemoglobin. Treat shock and give packed red cells early.','Iron tablets.'],correct:1,why:'The haematocrit is unreliable here. The effusion and cool hands say leakage and shock. A rapid haemoglobin fall with symptoms is an indication for red cells.',tool:['Blood products','blood']})

const at=t=>{const i=dengueLessons.findIndex(x=>x.title===t);if(i<0)throw Error('No lesson: '+t);return i}
const mine=[17,...dengueLessons.map((_,i)=>i).filter(i=>i>17&&dengueLessons[i].group===P)]
lessonOrder=[...lessonOrder.filter(i=>!mine.includes(i)&&i!==18&&i<=52),...mine,18]
const asks=[[/\b(spinal|epidural|neuraxial|regional ana?esth\w*|caesarean|cesarean|lscs|c-?section|(?<!oxygen |drug |fluid )delivery|labou?r|breast ?feed\w*|postpartum)\b/,'Delivery and anaesthesia with dengue'],[/\bpregnan\w*|\btrimester\b|\bmengandung\b|\bgravid\b/,'Pregnancy: the numbers have already moved'],[/\bheart failure\b|\bhfr?ef\b|\bcardiomyopathy\b/,'Heart failure: a narrow window'],[/\b(ckd|eskd|esrd|esrf|dialysis|haemodialysis|hemodialysis|capd)\b/,'Kidney disease: use his own haematocrit'],[/\bcirrho\w*|\bchronic liver\b|\bvarices\b/,'Cirrhosis: old findings, new illness'],[/\b(diabet\w*|dka|hhs|ketoacidosis)\b/,'Diabetes: when good urine lies'],[/(?<!pulmonary |portal |abdominal )\bhypertensi\w*|\bantihypertensive\w*|\bbeta.?blocker/,'Hypertension: a normal pressure may be low'],[/\b(elderly|older adult|geriatric|warga emas)\b/,'Older adults: dengue in a whisper'],[/\bobes\w*|\bbmi\b/,'Obesity: which weight, how much fluid'],[/\bthal(assa?emia)?\b|\bhaemoglobinopath\w*/,'Thalassaemia: leave the haematocrit out']]
const before=lessonFor
globalThis.lessonFor=q=>{const s=String(q).toLowerCase(),x=asks.find(([re])=>re.test(s));return x?at(x[1]):before(q)}
})()
