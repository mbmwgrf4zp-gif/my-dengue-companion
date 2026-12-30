// Illustrated lessons, stage 2: clinic and emergency, ultrasound, ward, shock and complications. Loaded after lessons.js.
;(()=>{
const C='Clinic and emergency',U='Bedside ultrasound',W='Ward care',S='Shock & critical care',X='Complications'
const add=x=>dengueLessons.push({guides:[],art:'v3-learn.webp',figs:[],...x}),grow=(i,x)=>Object.assign(dengueLessons[i],{figs:[],...x})

add({group:C,title:'Home, observe or admit?',tags:'group A B1 B2 C admission disposition outpatient referral severity table 6',draw:'group',pp:'27–29',pdf:50,cards:'cla',figs:['tab-6','tab-7'],
intro:'Groups A, B1, B2 and C, and why no single number decides.',
sections:[['Four groups','Group A goes home with daily review. Group B1 has no warning signs but has another illness, a high-risk state or a social reason to be watched. Group B2 has warning signs near or in the critical phase and is admitted. Group C has severe dengue and needs emergency treatment.'],
['Total picture','The CPG prints this under its table: the decision must not rest on one clinical parameter. A platelet count of 90 does not admit a patient by itself, and a count of 150 does not send one home.'],
['Before a transfer','Stabilise first, and keep treating on the way. Call the receiving team before the patient leaves. Send the clerking sheet, fluid chart, monitoring chart and results.']],
at:'Ask five things: which day of fever, drinking, urine in the last 6 hours, other illnesses and medicines, and who is at home. The last one changes the plan as often as the blood count does.',
slips:['Sending a patient home because the platelets are “still above 100”.','Forgetting that pregnancy, age 65 or more and living far from care are reasons to observe, even in a well patient.','Transferring a patient in shock before starting fluid.'],
take:'Judge the whole patient, then place the group.',
q:'A 66-year-old man on day 3, no warning signs, drinks well, lives with his daughter ten minutes away. His diabetes is well controlled. Where does he fit?',
options:['Group A: he is well.','Group B1: possible referral for observation, because of age and diabetes.','Group C: he is over 65.'],correct:1,why:'He has no warning signs, but age 65 or more and diabetes put him in B1. He may need close observation. B1 is not an order to admit, and it is not a discharge either.',tool:['Warning signs without shock','warn']})

add({group:C,title:'Safe at home',tags:'home care advice oral fluid 200 mL urine outpatient follow up plain water ORS',draw:'cups',pp:'29–34',pdf:53,cards:'opd',figs:['app-4','app-5'],
intro:'What to drink, what to count, and when to come back.',
sections:[['Drink by the clock','About 200 mL every hour while awake, with salts and some sugar. Water is fine too, but not water only. Patients with a fluid restriction need their own plan.'],
['Count the urine','Four to six times a day, and at least once every 6 hours. It is the cheapest monitor there is.'],
['See them every day','In the febrile and critical phases, review daily. Each time, re-examine the diagnosis and the group, and update the clerking sheet and the monitoring record.'],
['Say it and write it','The CPG asks for clear home advice, both spoken and written. Appendix 5 has the record and the advice.']],
at:'Ask the patient to tell you back what would make them return tonight. If they cannot, they have not been told yet.',
slips:['“Drink plenty of water.” How much, how often and of what?','Reviewing only if the patient feels worse. Many feel better on the day the danger starts.'],
take:'One cup an hour, four to six times urine, seen every day.',
q:'A Group A patient calls on day 5. No fever since morning, feels tired, last passed urine 7 hours ago. What do you advise?',
options:['Sleep and call tomorrow.','Come in now for assessment.','Drink more plain water and wait.'],correct:1,why:'No urine for more than 6 hours, on the day the fever settled. This may be the start of leakage. She needs to be examined.',tool:['Urine output','urine']})

add({group:C,title:'Triage: ask, look, touch',tags:'triage MTS Malaysian triage scale red yellow green zone emergency primary secondary',draw:'triage',pp:'34–36, 108',pdf:56,cards:'eme',figs:['app-7','tab-8'],
intro:'Walk one patient from the door to the right zone.',
sections:[['Two rounds','Primary triage finds what can kill now: first ask, first look, first touch. Secondary triage looks for warning signs, other illness, unstable vital signs and bedside test results.'],
['Shock is always red','Decompensated shock is level 1. Compensated shock is level 2. Both go to the red zone, even though the second still has a normal systolic pressure.'],
['Tests at once','Blood count, rapid dengue test and glucose for every suspected case. Add blood gas, lactate, liver and kidney tests, clotting, crossmatch and ECG when dengue looks severe. Troponin and CK only when you suspect the heart or muscle.'],
['In an outbreak','Open a separate fever clinic, and plan space and beds before you need them.']],
at:'Touch every hand. Capillary refill, temperature and pulse volume take fifteen seconds, and they find the patient that the blood pressure machine misses.',
slips:['Sorting by temperature. The patient whose fever has just gone may be the sickest in the queue.','Leaving a patient in the same zone for hours without looking again.','Routine chest X-ray in uncomplicated dengue. Do it for breathing distress.'],
take:'Your hand is the first triage tool.',
q:'Walk-in, day 5, afebrile, talking. BP 108/86, pulse 118, hands cool. Which zone?',
options:['Green: he walked in.','Red: narrow pulse pressure, fast pulse and cool hands.','Yellow: systolic pressure is normal.'],correct:1,why:'Pulse pressure is 22 and the shock index is 1.09. With cool hands, this is compensated shock: level 2, red zone.',tool:['Rapid assessment','rapid']})

add({group:C,title:'Capillary refill, done properly',tags:'CRT capillary refill time perfusion 10 seconds CCTVR peripheral',draw:'crt',pp:'34, 107',pdf:129,cards:'eme',figs:['app-6'],
intro:'Capillary refill time (CRT) is how long the skin takes to regain its colour after you press. Ten seconds of pressure, then count. Try both patients in real time.',
sections:[['Why a method matters','The same patient can look normal to one person and abnormal to another. A standard way makes today’s number comparable with the next one.'],
['The method','Warm room. Hand at heart level. Press the pulp of the index fingertip firmly for 10 seconds. Let go and time the return of the original colour. More than 3 seconds is abnormal.'],
['Part of a set','CCTVR stands for colour, capillary refill, temperature, pulse volume and pulse rate. Read all five together.']],
at:'Write the number of seconds, not “CRT normal”. A move from 2 to 3.5 seconds is news, and the word “normal” hides it.',
slips:['Pressing for one second.','Testing a hand that hangs down from the bed.','Reassurance from a normal CRT when the pulse pressure is 18.'],
take:'Press for 10. More than 3 is abnormal.',
q:'You press for 2 seconds and the colour returns in 2 seconds. What do you record?',
options:['CRT 2 seconds, normal.','Repeat it with 10 seconds of pressure.','CRT 4 seconds.'],correct:1,why:'The method needs 10 seconds of firm pressure. A short press gives a result you cannot rely on.',tool:['Rapid assessment','rapid']})

grow(7,{group:C,draw:'drugs',cards:'opd',at:'Read the patient’s own medicine bag, not only the referral letter. Look for painkillers, cold and flu tablets, blood thinners, SGLT2 inhibitors and steroids.',slips:['Stopping aspirin automatically in a patient with a new stent.','Forgetting to withhold an SGLT2 inhibitor.','Giving an injection into the muscle. It can cause a large bruise.'],tool:['Medication review','medreview']})

add({group:U,title:'Seeing the leak',tags:'POCUS ultrasound gallbladder wall pleural effusion ascites scan plasma leakage FAST',draw:'usleak',pp:'24, 36–39, 109',pdf:58,cards:'eme',figs:['fig-10','app-8'],
intro:'Gallbladder, right chest and abdomen, before the haematocrit moves.',
sections:[['Why look','Serial ultrasound found early leakage more often than haematocrit alone in one cohort. The gallbladder wall can thicken before the blood results change.'],
['Three places','Gallbladder wall above 3 mm. A dark space above the diaphragm. A dark rim around the liver or in the pelvis.'],
['Who to scan first','If the machine is busy, platelets below 97 or liver enzymes above 51 help to pick patients whose scan is more likely to show a leak.'],
['What it cannot do','It adds to the examination. It does not replace it, and it needs a trained person. The CPG says there are no firm predictive limits yet.']],
at:'Scan the same places in the same order each time, and write the time. One picture tells you there is fluid. Two pictures tell you which way it is going.',
slips:['“There is an effusion, so stop all fluid.” Fluid in the chest can sit beside empty vessels.','Calling every thick gallbladder cholecystitis. In dengue the wall can thicken from leakage, and surgery carries a high risk of bleeding.','A normal scan on day 3 taken as proof for day 5.'],
take:'Fluid outside the vessels says leak. It does not say how full the vessels are.',
q:'Day 4. HCT 42%, baseline 41%. Ultrasound shows a 5 mm layered gallbladder wall. What does it mean?',
options:['Nothing. The haematocrit is normal.','Leakage may have started. Watch more closely.','He needs his gallbladder removed.'],correct:1,why:'A wall above 3 mm can appear before the haematocrit rises. It calls for closer monitoring, not for surgery or a bolus.',tool:['Is leakage starting?','starting']})

add({group:U,title:'Heart, vena cava and lungs',tags:'POCUS echo IVC LVOT VTI B-lines vexus cardiac function tolerance ultrasound lung',draw:'usheart',pp:'37, 50–53, 109',pdf:59,cards:'res',figs:['app-8','fig-13'],
intro:'Five findings, and the question each one answers.',
sections:[['By phase','Appendix 8 goes with the illness: a flat vena cava and small, fast heart suggest a dry patient early; a low outflow trace and cardiac dysfunction matter in shock; a wide vena cava and B-lines point to too much fluid in recovery.'],
['The vena cava is a hint','The CPG rates it as only moderately accurate and says it should not guide fluid by itself.'],
['Types of shock','Ultrasound helps to tell an empty heart from a weak one, a wide-open circulation or a squeezed heart. This is the first step of Algorithm 4.'],
['Real images','The Appendix 8 pictures are illustrations, and the heart is our drawing. Learn the real thing with a trained operator, on real patients.']],
at:'Ask one question before you pick up the probe: “Is the heart weak?” or “Are the lungs wet?” A scan without a question gives you pictures and no decision.',
slips:['Giving a bolus for a flat vena cava in a patient with good perfusion.','Reading B-lines as fluid overload when he has pneumonia.','Scanning while the patient waits for his first bolus.'],
take:'One question, one view, one answer. Then look at the patient again.',
q:'Persistent shock after two boluses. Vena cava wide and still, heart squeezing poorly, new B-lines. What now?',
options:['A third bolus.','Suspect cardiac dysfunction. Hold further boluses and call ICU about inotropes.','Nothing, he is in recovery.'],correct:1,why:'The heart is weak and the lungs are wet. Fluid will not raise the flow much and can harm him. Algorithm 4 points to vasoactive support.',tool:['Persistent shock','persist']})

grow(4,{draw:'watch',cards:'mon',figs:['tab-9','tab-10'],at:'Set the next check time before you leave the bedside, and say who will do it. “Monitor closely” is not a plan.',slips:['The same 6-hourly chart from day 2 to day 6.','Results without a time beside them.','Recording blood pressure and leaving out the pulse pressure and the hands.'],tool:['Rapid assessment','rapid']})

add({group:W,title:'When does the leak start and stop?',tags:'critical phase duration 24 48 hours onset plasma leakage timing indicators defervescence',draw:'peak',pp:'42–43',pdf:64,cards:'flu',figs:['fig-11'],
intro:'A clock for the critical phase, and two patients who break it.',
sections:[['Four signs that it has begun','A quick drop in temperature, haematocrit up by 20% or more, platelets below 100, or fluid on ultrasound. The CPG calls the falling platelet count the earliest and most useful sign.'],
['The usual shape','It builds up, peaks at about 24 hours and usually ends within 48.'],
['Not everyone leaks','Many patients never enter a critical phase with significant leakage. Do not give fluid to a clock.'],
['Two exceptions','A patient who arrives in shock may be halfway through. A patient who was badly dehydrated while febrile may be only at the beginning.']],
at:'Write “critical phase started about: day, time” in the notes. Everybody after you will use it: for the quota, the next blood count and the time to stop.',
slips:['Starting the 48 hours at admission for everybody.','Running the IV fluid to 48 hours because the chart says so, in a patient who is eating and passing urine.'],
take:'Find the start, expect the peak, plan the stop.',
q:'She arrived in shock at 8 a.m. and responded to fluid. The next morning she is eating and passing urine. Her chart plans the IV fluid for another 24 hours. What do you do?',
options:['Follow the chart.','Review her now. She may be past the leak, so reduce or stop the IV fluid.','Give a bolus before stopping.'],correct:1,why:'She may have been leaking for up to 24 hours before arrival, so the 48 hours may be over. She looks like recovery. Continuing risks overload.',tool:['Is leakage ending?','ending']})

add({group:W,title:'Maintenance fluid',tags:'Holliday Segar maintenance hourly rate weight 70 kg cap febrile phase intravenous oral',draw:'hs',pp:'40–42',pdf:63,cards:'flu',figs:['tab-11','tab-13'],
intro:'4, 2, 1, and the 70 kg limit.',
sections:[['Mouth first','In the febrile phase most patients need no IV fluid. Start one only if the patient cannot drink or is dehydrated, and stop when he drinks again.'],
['The formula','First 10 kg at 4 mL/kg/h, next 10 kg at 2, the rest at 1. The answer is the total for oral and IV fluid together.'],
['Why a limit','More than half of Malaysian adults are overweight or obese. The CPG limits maintenance and quota calculations to 70 kg, to prevent overload. For a body mass index above 27.5, use the adjusted weight.'],
['Common pitfalls the CPG names','Boluses in the febrile phase. Fixed rates that nobody reviews. Fluid that runs on into recovery. A bolus for one number, such as a rising haematocrit or a fast pulse. Albumin as maintenance.']],
at:'Ask what he drank since midnight before you write the rate. Subtract it.',
slips:['Writing full maintenance on the IV fluid for a patient who also drinks two litres.','Using 95 kg in the formula.'],
take:'Total need, minus what he drinks, equals the IV fluid.',
q:'A 50 kg man in the febrile phase needs 90 mL an hour in total. He drinks about 60 mL an hour. What should the IV fluid give?',
options:['90 mL an hour.','About 30 mL an hour, and less when he drinks more.','150 mL an hour.'],correct:1,why:'The formula covers oral and IV fluid together. 90 minus 60 is 30.',tool:['Fluid volume','fluid']})

grow(6,{draw:'quota',cards:'flu',figs:['app-11','alg-1'],at:'Keep one running total: every cup, every IV fluid, every bag of blood. Check it at each handover.',slips:['Treating the quota as a target to be finished.','Holding a patient in shock to the quota.','Counting only the IV fluid.'],tool:['48-hour intake','intakelog']})

add({group:W,title:'Warning signs, step by step',tags:'algorithm 1 group B2 warning signs fluid 3-5 mL/kg/h titrate taper',draw:'alg1',pp:'44–46, xiv',pdf:19,cards:'flu',figs:['alg-1','app-11'],
intro:'Algorithm 1: choose what happens to the patient, one decision at a time.',
sections:[['Before you start','He is near or in the critical phase, has warning signs, and is not in shock. If he drinks enough, he may not need IV fluid.'],
['The pattern','Start, look, and reduce if he is better. If he is not better, ask first whether this is shock. The answer decides the page.'],
['What “better” means','General condition, vital signs, colour, CRT, temperature, pulse and urine together. A better blood pressure alone is not improvement.'],
['A small difference','The flow chart says 3 to 5 mL/kg/h for 1 hour. The text on p. 44 says 1 to 2 hours. Both ask you to reassess before you go on.']],
at:'Stay long enough to see the first hour’s result, or name the person who will. The first reassessment is part of the prescription.',
slips:['Leaving 5 mL/kg/h running overnight.','Raising the rate for a third time without asking about shock or bleeding.'],
take:'Start small, look often, step down.',
q:'After 1 hour at 4 mL/kg/h she is no better: CRT 4 seconds, BP 100/80, cold hands. Next step?',
options:['Raise to 5 to 7 mL/kg/h and recheck in 4 hours.','This is shock. Leave Algorithm 1 and use the compensated shock algorithm now.','Continue, she is within the quota.'],correct:1,why:'CRT above 3 seconds, cold hands and a pulse pressure of 20 are shock. The quota no longer applies.',tool:['Warning signs without shock','warn']})

grow(5,{draw:'trend',cards:'lab',figs:['fig-8'],at:'Draw the last four haematocrits in a row, with the fluid given between them. Then ask how his hands feel. That one line answers most questions about the trend.',slips:['Giving a bolus for a rising haematocrit in a patient with good perfusion.','Celebrating a fall while the patient gets worse.'],tool:['HCT change','hct']})

grow(8,{draw:'shock',cards:'dss',figs:['tab-1','alg-2','alg-3'],at:'Do the subtraction every time: systolic minus diastolic. Then feel the hands. Together they take ten seconds.',slips:['“BP 114/90, stable.” Pulse pressure 24 is not stable.','Reassurance because he is alert. In compensated shock the mind is clear.'],tool:['Treat shock','shock']})

add({group:S,title:'Compensated shock, step by step',tags:'algorithm 2 compensated shock 10 mL/kg crystalloid bolus haematocrit colloid group C',draw:'alg2',pp:'47–49, xv',pdf:20,cards:'dss',figs:['alg-2','tab-14'],
intro:'Algorithm 2: choose the response and see where the CPG takes you.',
sections:[['First hour','Bloods and crossmatch, then crystalloid 10 mL/kg over 1 hour. Start where the patient is. Do not wait for an ICU or HDU bed.'],
['Is it working?','Clearer mind, warm hands, CRT 3 seconds or less, steadier pressure, wider pulse pressure, slower pulse, more urine, slower breathing. In the blood: a suitable fall in haematocrit, and better acid and lactate. Read them together.'],
['Second hour','If he is not better, repeat the haematocrit and give the second 10 mL/kg while you wait. A fall of 20% or more sends you to look for bleeding. A smaller fall, or hardly any rise, does not rule it out. Still in shock after the second bolus: repeat the haematocrit and give a colloid, 10 to 20 mL/kg over 1 hour.'],
['After improvement','Come down in steps, and look at him before each step. Shock can return for 24 to 48 hours.']],
at:'Say aloud what you expect from this bolus and when you will look again. For example: “10 mL/kg over the hour, I am back at quarter past.”',
slips:['Repeating boluses without repeating the haematocrit.','Leaving the bolus rate running.','Using the full actual weight in a very obese patient. The CPG uses adjusted weight.'],
take:'Bloods, 10 mL/kg, look, haematocrit, decide.',
q:'After two boluses of crystalloid, no improvement. HCT was 48% and is now 36%, a fall of 25%. What does the algorithm say?',
options:['Third bolus of crystalloid.','Suspect significant bleeding and go to Algorithm 4.','Wean the fluid, since haematocrit is better.'],correct:1,why:'The haematocrit fell by more than 20% and he is no better. That is bleeding until proven otherwise.',tool:['Compensated shock','comp']})

add({group:S,title:'Decompensated shock, step by step',tags:'algorithm 3 decompensated hypotensive shock 20 mL/kg 15 30 minutes bolus group C',draw:'alg3',pp:'47–49, xvi',pdf:21,cards:'dss',figs:['alg-3','tab-14'],
intro:'Algorithm 3: twice the volume, a quarter of the time.',
sections:[['Now','Crystalloid 20 mL/kg within 15 to 30 minutes, through large peripheral cannulas. Bloods and crossmatch at the same time.'],
['Not better','Second bolus of 10 to 20 mL/kg, colloid or crystalloid, while the haematocrit is repeated.'],
['The haematocrit decides','Up 20% or more: go on with the second bolus. Down 20% or more: transfuse. Little change: go to Algorithm 4.'],
['The one difference to remember','In compensated shock, an unchanged haematocrit still earns another bolus. In decompensated shock, it sends you straight to look for the type of shock.']],
at:'Give people jobs: one for the airway, one for the lines, one for the clock, one for the blood bank. Say the time out loud at 15 and 30 minutes.',
slips:['Putting in a central line first. A 14G or 16G peripheral cannula runs faster.','Waiting for the haematocrit before giving blood to a patient who is clearly bleeding.','Forgetting glucose.'],
take:'20 mL/kg in 15 to 30 minutes, then think.',
q:'BP 72/60, drowsy, 20 mL/kg given in 20 minutes with little change. HCT is the same as before. Where next?',
options:['Repeat 20 mL/kg until he improves.','Algorithm 4: find the type of shock with ultrasound and call ICU.','Wait one hour.'],correct:1,why:'The second bolus runs while you wait for the haematocrit. When it comes back unchanged and he is no better, the algorithm sends you to look for the type of shock.',tool:['Decompensated shock','decomp']})

add({group:S,title:'Which fluid?',tags:'crystalloid colloid albumin gelatin saline Hartmann balanced choice of fluid resuscitation',draw:'bags',pp:'47–48',pdf:69,cards:'dss',figs:[],
intro:'Crystalloid first. Then what, and when.',
sections:[['Start with crystalloid','Balanced solution or saline. The review the CPG quotes found no clear difference in deaths or kidney injury. Only a few of those trials were in dengue, and in children.'],
['Where colloid fits','Shock that goes on after enough crystalloid. The CPG chooses albumin 5%. If there is none, go on with crystalloid and think about bleeding.'],
['Where it does not fit','Maintenance. Both kinds of fluid leak while the lining is damaged.']],
at:'Look at the chloride on the blood gas after the third litre of saline. If it is high and the lactate is normal, change the bag.',
slips:['Choosing gelatin because it is on the shelf.','Running albumin for days “to hold the fluid in”.'],
take:'Crystalloid to start. Albumin for shock that persists. No colloid for maintenance.',
q:'A stable patient with an effusion is on a maintenance IV fluid. A colleague suggests albumin 5% as the maintenance fluid. Your answer?',
options:['Yes, it keeps fluid in the vessels.','No. The CPG lists this as a pitfall. It leaks too.','Yes, but only half.'],correct:1,why:'Colloids are for resuscitation. As maintenance in a leaking patient, the CPG calls them unnecessary.',tool:['Fluid volume','fluid']})

add({group:S,title:'Which weight?',tags:'adjusted body weight ABW IBW obesity BMI 27.5 dosing weight fluid calculation',draw:'abw',pp:'40, 48',pdf:70,cards:'obe',figs:['tab-13'],
intro:'Actual, ideal or adjusted, and how much fluid the choice costs.',
sections:[['When to adjust','Body mass index above 27.5. Adjusted weight is the ideal weight plus 40% of the extra.'],
['A small difference','Table 13 (p. 48) says above 27.5. The ward sheet (p. 111) says 27.5 or more. This app adjusts above 27.5. At exactly 27.5, write down which weight you used.'],
['Two rules, not one','Resuscitation volumes use adjusted weight. Maintenance and the quota use adjusted weight too, and stop at 70 kg.'],
['Measure','A height by eye and a weight by guess can be further apart than all these formulas.']],
at:'Weigh the patient in the bed if you can. Record which weight you used beside the prescription, so that the next person does not change it.',
slips:['Using ideal weight in a thin patient. Use the actual weight.','Mixing two weights in one shift.'],
take:'Above 27.5, adjust. For maintenance and quota, stop at 70.',
q:'Actual weight 90 kg, ideal 53 kg. What is the adjusted weight?',options:['90 kg','About 68 kg','53 kg'],correct:1,why:'53 + 0.4 × (90 − 53) = 53 + 14.8 = 67.8 kg.',tool:['Patient weight','weight']})

grow(10,{draw:'three',cards:'res',figs:['fig-12','fig-13'],at:'Before each bolus after the first, say the three answers aloud. If one of them is “I don’t know”, find out before you hang the bag.',slips:['“He is fluid responsive, so he needs fluid.” Healthy people are fluid responsive.','“He has an effusion, so he cannot have fluid.” Look at lungs, veins and perfusion together.','Holding back the first resuscitation to do tests.'],tool:['Further fluid?','need']})

add({group:S,title:'The curve behind every bolus',tags:'Frank-Starling preload stroke volume cardiac output curve responsiveness',draw:'frank',pp:'49–50',pdf:71,cards:'res',figs:['fig-12'],
intro:'Move along the curve and see what the same fluid buys.',
sections:[['Fluid works only on the slope','More filling stretches the heart, and it pumps more, up to a point. After that, more filling gives only more pressure.'],
['A response, in numbers','A rise in stroke volume or cardiac output of 10 to 15% or more after a standard challenge, about 4 mL/kg over 5 to 15 minutes.'],
['Why not just try a bolus','Each “try” stays in the patient. Repeated challenges add up to overload, so tests that can be undone are better.']],
at:'Think of where the patient was an hour ago and where the last bolus moved him. He is not on the same point any more.',
slips:['Reading a high vena cava or venous pressure as proof of the point on the curve. Static numbers do this badly.','Forgetting that a sick heart has a lower curve.'],
take:'Same fluid, different heart, different result.',
q:'After 4 mL/kg over 10 minutes, stroke volume goes from 50 to 52 mL. How do you read it?',options:['A clear response.','Little or no response: a rise of 4%.','A dangerous fall.'],correct:1,why:'52 is 4% above 50, below the 10 to 15% that defines a response. More fluid is unlikely to help.',tool:['Flow change calculator','flow']})

add({group:S,title:'Choosing the right test',tags:'PPV SVV EEOT tidal volume challenge VTI dynamic test ventilated intubated figure 13 threshold',draw:'dyn',pp:'50–52',pdf:74,cards:'res',figs:['fig-13','tab-dyn'],
intro:'Four questions about the ventilator and the rhythm choose the test for you.',
sections:[['Dynamic beats static','Tests that change something and watch the result are better than a single pressure or a vena cava width.'],
['When PPV lies','Spontaneous breaths, irregular rhythm, small tidal volumes, stiff lungs, a very fast breathing rate, right heart failure, high intra-abdominal pressure or an open chest.'],
['Leg raise fits almost everybody','It works with or without a ventilator. It is less reliable with high intra-abdominal pressure.'],
['Vena cava','An extra clue when nothing else can be done. Never the only one.']],
at:'Look at the ventilator and the monitor before you read the PPV: any patient effort, any ectopic beats, what tidal volume? If one fails, use another test.',
slips:['Quoting a PPV of 16% in atrial fibrillation.','Reading blood pressure instead of flow during a leg raise.'],
take:'Check that the test fits the patient before you read the number.',
q:'Ventilated, deeply sedated, sinus rhythm, tidal volume 6 mL/kg. PPV 9%. What can you say?',options:['Not responsive. PPV is under 12%.','PPV alone is unreliable at this tidal volume. Do a leg raise, a hold or a tidal volume challenge.','Responsive.'],correct:1,why:'Small breaths make PPV falsely low. The CPG’s path sends him to a different test.',tool:['PPV / SVV calculator','ppvcalc']})

add({group:S,title:'The passive leg raise',tags:'PLR passive leg raise manoeuvre cardiac output VTI contraindications positive test',draw:'plr',pp:'50, 115–116',pdf:137,cards:'res',figs:['app-12','app-12b'],
intro:'Five steps, 30 to 90 seconds, and a bolus you can take back.',
sections:[['What it does','It moves about 150 to 300 mL of the patient’s own blood to the heart. Lower the legs and it goes back.'],
['What to measure','Flow: cardiac output, stroke volume or VTI. The CPG calls blood pressure an indirect and less reliable sign.'],
['When it misleads','Very low blood volume, because the legs are empty too. Pain or fright, because the pulse goes up.'],
['When not to','Head injury with a risk of raised pressure, clot in the leg veins, broken or amputated legs. Compression stockings also spoil it.']],
at:'Get the probe or monitor ready first. If you raise the legs and then look for the gel, the moment has passed.',
slips:['Starting flat.','Lifting the legs by hand.','A positive test taken as an order. Ask about need and tolerance as well.'],
take:'Trunk up, measure, tilt the bed, measure by 90 seconds, back.',
q:'During a leg raise VTI goes from 14 to 16.5 cm at 60 seconds. Perfusion is still poor and the lungs are clear. What does it show?',options:['No response.','Response: up 18%. A bolus is reasonable, with monitoring.','He must have no more fluid.'],correct:1,why:'16.5 is 18% above 14, more than the 10% limit. He needs it, responds and seems able to take it.',tool:['Flow change calculator','flow']})

grow(9,{draw:'alg4',cards:'dss',figs:['alg-4'],at:'Ask the team: “If it is not leakage, what is it?” Name one test for each of the four types and do them in the next ten minutes.',slips:['A fourth bolus as a way of thinking.','Stopping at the first cause. He can bleed and have cardiac dysfunction.'],tool:['Persistent shock','persist']})

add({group:S,title:'Acidosis that will not clear',tags:'metabolic acidosis lactate bicarbonate hyperchloraemic ketoacidosis persistent',draw:'acid',pp:'53–54',pdf:75,cards:'aci',figs:[],
intro:'Eight reasons to check before the next bag.',
sections:[['Usually lactate','The commonest cause in dengue shock is lactic acidosis, from poor perfusion.'],
['Do not chase it','In a patient who is no longer in shock, trying to make lactate normal with fluid can overload him. Read it with capillary refill and urine output.'],
['Bicarbonate','Not routine. The CPG considers it when arterial pH is 7.20 or less with moderate to severe kidney injury. Think about volume, sodium and calcium first.']],
at:'Compare two blood gases with the fluid between them. Lactate down but base deficit the same, after litres of saline? Look at the chloride.',
slips:['“Lactate 4, give another bolus.” Ask why it is 4.','Forgetting ketones in a diabetic with a normal glucose.'],
take:'Persistent acidosis is a question, not a fluid order.',
q:'Warm hands, CRT 2 seconds, good urine. Lactate 3.1, falling slowly. What next?',options:['Bolus until lactate is below 2.','No bolus. Follow the trend and check for other causes.','Bicarbonate.'],correct:1,why:'He is not in shock. Chasing a normal lactate can lead to too much fluid.',tool:['Lactate change','lactate']})

add({group:S,title:'The bleed that hides',tags:'occult bleeding haematocrit haemoconcentration gastrointestinal masked transfusion',draw:'hidden',pp:'55–59',pdf:77,cards:'ble',figs:[],
intro:'Occult bleeding is bleeding you cannot see. A normal haematocrit can hide it.',
sections:[['Two forces on one number','Leakage pushes the haematocrit up and bleeding pushes it down. Together they can look like nothing is happening.'],
['Three moments to suspect it','Haematocrit drops and he is no better in spite of enough fluid. Severe acidosis and failing organs in spite of enough fluid. Haematocrit too low for the degree of shock.'],
['Where to look','The gut is the usual place, and black stool can take hours to appear. Also the womb, the brain, the lungs and large muscles.'],
['The gut','Resuscitate, transfuse, give a proton pump inhibitor, and consider endoscopy when bleeding is significant or goes on.'],
['The brain','Rare and often fatal. New headache, drowsiness, fits or weakness need brain imaging early.']],
at:'Look at the stool yourself. Press on the thighs and the flanks. Ask when the last period started.',
slips:['Waiting for haemoglobin to fall before ordering blood.','Calling minor gum bleeding “severe”, or an occult bleed “minor”.'],
take:'Haematocrit that does not fit the shock means look for blood.',
q:'In shock for 6 hours. Baseline HCT 40%, now 43%. Lactate rising after enough fluid. No visible bleeding. What do you think?',options:['No bleeding: haematocrit has not fallen.','Occult bleeding is likely. Crossmatch, transfuse and look for the source.','He needs diuretics.'],correct:1,why:'A rise this small does not explain shock from leakage alone. With acidosis that persists, the CPG tells you to suspect occult bleeding.',tool:['Suspected bleeding','bleed']})

add({group:S,title:'Which blood product?',tags:'packed red cells platelets FFP cryoprecipitate fibrinogen transfusion ROTEM TEG tranexamic',draw:'product',pp:'56–58',pdf:78,cards:'ble',figs:[],
intro:'Switch the findings and see what the CPG supports.',
sections:[['Red cells first','5 to 10 mL/kg of packed red cells for significant bleeding, then judge the response.'],
['Then by the clotting tests','Fibrinogen below 100 mg/dL: cryoprecipitate. Fibrinogen 100 or more with PT or aPTT over 1.5 times normal: consider plasma. Not in the dengue CPG: if he is still bleeding, give cryoprecipitate below 150 and consider it below 200.'],
['Platelets','For significant bleeding, or to be considered before a high-risk procedure. For brain or eye surgery they may be needed at 100 or below. Not for gum bleeding or a nosebleed that stops by itself.'],
['ROTEM and TEG','They can help to choose products in selected patients with serious bleeding. There is no trial showing better outcome in dengue.'],
['What has not worked','Platelet-raising drugs, immunoglobulin and factor VII are not for routine use. Tranexamic acid has not clearly helped, although some guidelines still use it for heavy periods.']],
at:'Write why you are giving each unit. “Platelets 14” is not a reason. “Vomiting blood, platelets 14” is.',
slips:['Plasma to correct an INR in a patient who is not bleeding.','Leaving blood products out of the fluid total.'],
take:'Bleeding decides. The numbers only choose the bag.',
q:'Melaena and BP falling. Fibrinogen 80 mg/dL, platelets 30. Which plan fits the CPG?',options:['Platelets only.','Packed red cells now, cryoprecipitate, and consider platelets.','Wait for the haematocrit.'],correct:1,why:'Significant bleeding: red cells first. Fibrinogen below 100 calls for cryoprecipitate. Platelets can be considered because he is bleeding.',tool:['Blood products','blood']})

grow(11,{cards:'ble'})
grow(12,{draw:'press',cards:'icu',figs:['alg-4'],at:'Each time the dose goes up, ask what has changed: more leak, a bleed, a weaker heart, low calcium? Feel the hands as well as reading the monitor.',slips:['Turning noradrenaline up all night without looking at the heart.','Dopamine as the first drug.'],tool:['ABG and ventilator','icu']})
grow(13,{draw:'rox',cards:'icu',figs:['app-13'],at:'Count the breaths for a full minute. Then look at the fluid chart: how much has gone in, and is the IV fluid still running?',slips:['Mask ventilation in a patient who is vomiting or in shock.','Keeping a tired patient on high flow because the saturation is 95%.'],tool:['Respiratory support','resp']})

add({group:S,title:'ICU: who goes, and lines and tubes',tags:'ICU referral admission central line arterial line nasogastric orogastric subclavian invasive procedure',draw:'lines',pp:'64, 67–69',pdf:86,cards:'icu',figs:[],
intro:'When to call, and how to avoid causing a bleed.',
sections:[['Call ICU for','Dengue shock. Significant bleeding. A serious illness that needs close monitoring, such as end-stage kidney disease or severe heart failure. Any severe organ problem: breathing failure, severe hepatitis, a change in mental state, fits, arrhythmia or heart failure, kidney injury with acid, potassium or fluid trouble.'],
['Lines','Low platelets are a relative reason against a line, but the risk of bleeding is low. The CPG does not advise routine platelets or plasma beforehand, and asks you to decide for each patient.'],
['If you do give them','Put the central line in during the transfusion, or within 30 to 60 minutes.'],
['Ventilation','The same reasons as for other ICU patients. Tidal volume about 4 to 8 mL/kg predicted weight, plateau pressure below 30.']],
at:'Call early and say three things: the illness day, the fluid given so far and what has not improved.',
slips:['A nasogastric tube in a patient with platelets of 12.','A subclavian line.','Calling ICU after the third bolus.'],
take:'Call before he falls, and choose places you can press on.',
q:'Shock is improving, noradrenaline needed for the next day, platelets 25, no bleeding. Which plan fits the CPG?',options:['No central line until platelets are 100.','Ultrasound-guided central line at a site you can compress. Decide on platelets individually.','Subclavian line with routine platelets.'],correct:1,why:'Long vasopressor infusion is an indication. Routine platelets are not recommended. Avoid the subclavian site because it cannot be compressed.',tool:['ABG and ventilator','icu']})

grow(14,{draw:'organs',cards:'org',figs:['tab-15'],at:'When an organ fails, ask one question first: did shock do this, or did it start before shock? If it does not fit the leakage, investigate the organ itself.',slips:['“Drowsy because he is tired.” Check glucose and perfusion now.','Excluding myocarditis with one normal troponin.'],tool:['Organ dysfunction','organ']})
grow(15,{draw:'fever2',cards:'org',at:'Look at the temperature chart over the whole illness, not today only. The second rise is easy to see on paper and easy to miss at the bedside.',slips:['Calling every returning fever HLH without looking for infection.','Excluding HLH with one early low score.'],tool:['HLH screen','hlh']})
grow(16,{draw:'krt',cards:'icu',at:'Before you call for kidney replacement, check the catheter, the blood pressure and the drug chart. And check calcium: ionised calcium below 0.8 mmol/L is linked to more deaths in critical illness and weakens vasopressors.',slips:['Diuretics for low urine output in a patient who is still in shock.','Starting kidney replacement for a creatinine number.'],tool:['Metabolic review','metabolic']})

const at=t=>{const i=dengueLessons.findIndex(x=>x.title===t);if(i<0)throw Error('No lesson: '+t);return i}
const next=['Home, observe or admit?','Safe at home','Triage: ask, look, touch','Capillary refill, done properly',7,'Seeing the leak','Heart, vena cava and lungs',4,'When does the leak start and stop?','Maintenance fluid',6,'Warning signs, step by step',5,8,'Compensated shock, step by step','Decompensated shock, step by step','Which fluid?','Which weight?',10,'The curve behind every bolus','Choosing the right test','The passive leg raise',9,'Acidosis that will not clear',11,'The bleed that hides','Which blood product?',12,13,'ICU: who goes, and lines and tubes'].map(x=>typeof x==='number'?x:at(x))
const used=lessonOrder.filter(i=>dengueLessons[i].group==='The disease'||dengueLessons[i].group==='Tests and risk')
lessonOrder=[...used,...next,...dengueLessons.map((_,i)=>i).filter(i=>!used.includes(i)&&!next.includes(i))]
// More words for Cik Aedes to offer a lesson by. The stage 1 list is asked first.
const asks=[[/\bpassive leg\b|\bplr\b/,'The passive leg raise'],[/\bppv\b|\bsvv\b|\beeot\b|tidal volume challenge|dynamic test/,'Choosing the right test'],[/frank.?starling/,'The curve behind every bolus'],[/fluid (responsive|response|tolerance)/,'Fluid responsiveness and tolerance'],[/adjusted (body )?weight|\babw\b|ideal (body )?weight/,'Which weight?'],[/\bgelatin|\bcolloids?\b|\balbumin\b|\bhartmann|balanced (salt|solution|crystalloid)|which fluid/,'Which fluid?'],[/holliday|\bmaintenance\b/,'Maintenance fluid'],[/\bcapillary refill\b|\bcrt\b/,'Capillary refill, done properly'],[/\btriage\b/,'Triage: ask, look, touch'],[/\b(who|when|criteria).*\badmi(t|ssion)|\bgroup (a|b1|b2|c)\b/,'Home, observe or admit?'],[/\bhome (care|advice)|oral fluid/,'Safe at home'],[/gall ?bladder|\bascites\b/,'Seeing the leak'],[/\bivc\b|\bb.?lines\b|\bvti\b|\bpocus\b|\bultrasound\b/,'Heart, vena cava and lungs'],[/how long.*(leak|critical)|critical phase.*(last|start|begin|how long)/,'When does the leak start and stop?'],[/central line|\bcvl\b|\bcvc\b|nasogastric|arterial line/,'ICU: who goes, and lines and tubes'],[/\boccult\b|hidden bleed/,'The bleed that hides'],[/\bcryo|\bffp\b|\bfibrinogen\b/,'Which blood product?'],[/\bacidosis\b/,'Acidosis that will not clear']]
const before=lessonFor
globalThis.lessonFor=q=>{const i=before(q);if(i>=0)return i;const s=String(q).toLowerCase(),x=asks.find(([re])=>re.test(s));return x?at(x[1]):-1}
})()
