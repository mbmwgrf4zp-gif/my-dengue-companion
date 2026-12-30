// Illustrated lessons, stage 1: the disease, tests and risk. Adds to dengueLessons without changing the first nineteen.
// draw = the drawing in draw.js. at = at the bedside. slips = easy to get wrong. figs = originals in atlas.js. cards = CPG map section to practise.
;(()=>{
const D='The disease',T='Tests and risk'
const add=x=>dengueLessons.push({guides:[],art:'v3-learn.webp',...x})
// The four Foundations lessons keep every word. They move into the new chapters and gain a drawing.
const grow=(i,x)=>Object.assign(dengueLessons[i],x)

add({group:D,title:'Dengue in Malaysia',tags:'epidemiology cases deaths fatality serotype surveillance',draw:'epi',pp:'2–4',pdf:23,cards:'epi',figs:['fig-1-2','fig-3'],
intro:'How often it peaks, who dies of it, and why a healthy adult is not a safe adult.',
sections:[
['It comes in waves','Dengue is always present in Malaysia, but it peaks about every 4 to 5 years. The CPG lists epidemics in 2015, 2019 and 2023. The number of cases stayed high through 2024 and then fell by more than half in 2025.'],
['Deaths are few, but not zero','Malaysia recorded 117 dengue deaths in 2024. That is a case fatality rate of 0.096%, below the national target of 0.2%. A low rate still means more than a hundred families in one year.'],
['The world picture','Fifty years ago fewer than 10 countries had endemic dengue. Now more than 130 do. In 2024 there were 14 million reported cases and more than 11,000 deaths, and WHO declared its highest level of emergency.'],
['The mosquito','Female Aedes aegypti and Aedes albopictus carry the virus from one person to the next when they bite.']],
at:'Ask about dengue at home, at work and after travel, whatever the patient’s age. Do not lower your guard because the patient has no other illness: 3 in 10 people who died in 2023 had none.',
slips:['Reading “0.096%” as “harmless”. The risk is not spread evenly: it sits with the few who leak, bleed or lose an organ.','Assuming a quiet year means no dengue. It is endemic: there are cases every year.'],
take:'Anyone can die of dengue. Being young and well does not remove the risk.',
q:'A 27-year-old runner with no illness has dengue, day 4, and feels weak as the fever settles. A colleague says he is low risk and can skip tomorrow’s review.',
options:['Agree. Deaths happen only in people with other illnesses.','Keep the review. Many who died had no other illness, and this is when patients worsen.','Agree, if he has no rash.'],correct:1,
why:'In 2023, 30% of those who died had no other illness. The days when fever settles are when the critical phase begins, so the review matters more now.'})

add({group:D,title:'Four serotypes, and the second infection',tags:'ADE antibody dependent enhancement DENV serotype secondary infection immunity',draw:'vir',pp:'3–4',pdf:25,cards:'vir',figs:['fig-3'],
intro:'Why having had dengue before can make the next one worse.',
sections:[
['One virus, four versions','Dengue virus has four serotypes: DENV-1, DENV-2, DENV-3 and DENV-4. They differ in the envelope protein that antibodies recognise. The mix in Malaysia keeps changing from year to year and from place to place.'],
['Lifelong for one, brief for the rest','After an infection you are immune to that serotype for life. Against the other three, protection is only partial and does not last.'],
['Antibody-dependent enhancement','A second infection with a different serotype carries a much higher risk of severe dengue. This is called antibody-dependent enhancement, or ADE. The old antibodies recognise the new virus but do not stop it.'],
['Lineage does not tell you severity','Serotypes are divided further into genotypes and lineages. The CPG found no significant link between lineage and how ill the patient becomes. Judge the patient, not the strain.']],
at:'Ask whether the patient has had dengue before. A yes should make you watch more closely, never less. A no is not reassuring either: many first infections go unnoticed, and a first infection can still be severe.',
slips:['“He has had dengue, so he is immune.” Only to the serotype he had.','Using one positive rapid IgG to declare a second infection. The rapid test cannot measure how much antibody there is. See “Reading the rapid test”.'],
take:'Past dengue is a reason to be more careful, not less.',
q:'A woman with fever for 3 days says, “I had dengue in 2019, so it cannot be that again.” What do you tell her?',
options:['She is right. Dengue immunity is lifelong.','It can be dengue again with another serotype, and the second time can be more severe.','A second infection is always mild.'],correct:1,
why:'Immunity is lifelong only for the serotype she had. Infection with a different one raises the risk of severe disease.'})

add({group:D,title:'The lining that holds plasma in',tags:'glycocalyx EGL endothelium NS1 plasma leakage pathophysiology syndecan cytokine permeability',draw:'egl',pp:'5–6',pdf:27,cards:'pat',figs:['fig-4','fig-5'],
intro:'The endothelial glycocalyx: what it does, what dengue does to it, and why the leak stops.',
sections:[
['A soft coat on the inside of every vessel','The endothelial glycocalyx layer, or EGL, is a fuzzy coat of sugars and proteins lining the vessel wall. In health it controls how much water and protein pass from the blood into the tissue.'],
['What dengue does to it','The viral protein NS1 injures the coat and the cells beneath it by switching on enzymes that cut it up: heparinase, sialidases and cathepsin L. The body’s own reply adds to the damage through cytokines such as IL-6, IL-8, TNF-α and IFN-γ, complement, and mast cells. In a second infection, antibody-dependent enhancement adds more.'],
['When it leaks','Leakage usually begins at the end of the febrile phase, peaks in the critical phase, and settles as the lining recovers. Plasma collects in the tissues, around the lungs and in the abdomen.'],
['Markers of the damage','IL-6, ferritin, angiopoietin-2 and syndecan-1 rise with worse leakage and organ damage in recent studies. They explain the disease. The CPG does not ask you to measure all of them to manage a patient.']],
at:'You cannot see the lining, so follow its effects over time: haematocrit trend, blood pressure and pulse, urine output, and fluid around the lungs or in the abdomen. Bedside ultrasound can help. Expect the leak to stop by itself.',
slips:['Thinking the vessel has “burst”. The leak is a temporary change in the wall, not a tear.','Thinking swelling proves there is enough fluid in the vessels. The fluid may be in the wrong place.'],
take:'The leak is temporary. Support the patient through it, and stop when it stops.',
q:'Day 5, fever gone since last night. HCT has risen from 40% to 47%, and there is a new small pleural effusion. What explains both?',
options:['Plasma is leaking out of the vessels.','The patient has been given too many red cells.','The fever has returned.'],correct:0,
why:'Plasma leaves and red cells stay, so the haematocrit rises. The plasma that left has collected around the lung.',
tool:['Work out an HCT change','hct']})

add({group:D,title:'Where the fluid goes',tags:'Starling revised lymphatic crystalloid colloid albumin overload reabsorption fluid creep',draw:'star',pp:'6–7',pdf:28,cards:'pat',figs:['fig-6'],
intro:'The old Starling model, the revised one, and what it means for the IV fluid.',
sections:[
['The old idea','For many years we taught that fluid leaves at the start of the capillary and that most of it is pulled back at the far end by protein. If that were true, you could keep pouring fluid in and expect it to stay or return.'],
['The revised idea','The glycocalyx is the real gatekeeper. Very little fluid is taken back by the veins. What leaves the vessel comes back through the lymphatics, and that takes time.'],
['In dengue','With the lining injured, the gate is open. Both crystalloids and colloids leak out. Neither is a plug.'],
['The bill arrives later','When the lining heals, the fluid in the tissues comes back through the lymphatics. If large volumes were given during the leak, this return plus the fluid still running can overload the circulation in recovery.']],
at:'Match fluid to the phase and to the patient in front of you. Reassess often, count everything already given, and cut down early when the patient improves.',
slips:['Choosing a colloid because it “stays in”. In dengue it leaks too.','Keeping the same IV fluid rate into recovery. The lymphatics are already refilling the vessels.','Giving more just because the last amount leaked out. Ask what the patient needs now, and whether they can tolerate it.'],
take:'What you pour in during the leak comes back in recovery.',
q:'Day 7, appetite back, passing plenty of urine, and the IV fluid still runs at yesterday’s rate. He is now short of breath. What is most likely?',
options:['A new leak that needs a bolus.','Fluid returning from the tissues on top of the IV fluid.','A second dengue infection.'],correct:1,
why:'In recovery the lymphatics return fluid to the circulation. Added to running IV fluid, it can cause overload. Stop unnecessary fluid and review his breathing now.',
tool:['Is leakage ending?','ending']})

grow(0,{tool:['Treat shock','shock'],group:D,draw:'spiral',cards:'sev',figs:['tab-1'],at:'Break the loop early. Check hands, capillary refill, pulse pressure, conscious level and urine output, and measure lactate if you are worried. A normal systolic pressure does not rule out shock.',slips:['Waiting for the blood pressure to fall before calling it shock.','Giving more and more fluid when shock persists without looking for bleeding or cardiac dysfunction.']})

add({group:D,title:'Why dengue bleeds',tags:'bleeding haemostasis platelet coagulopathy fibrinolysis DIC pathophysiology thrombocytopenia',draw:'bleed',pp:'7',pdf:29,cards:'ble',figs:[],
intro:'Six faults can act together. A low platelet count is only one of them.',
sections:[
['Six faults, not one','Severe bleeding comes from a mix of few platelets, platelets that work badly, abnormal clotting, clots dissolving too fast, injured vessel walls, and a damaged liver that makes fewer clotting factors.'],
['Why the count misleads','Because so much else is involved, the platelet count does not predict who will bleed. The CPG states there is no correlation. A patient with a count of 20 may not bleed, and one with 60 may.'],
['Bleeding without shock','Bleeding can come from the gums, the gut or inside the skull, and it can happen without shock.'],
['Shock makes bleeding worse','Long periods of poor perfusion and acidosis can set off disseminated intravascular coagulation (DIC) and massive bleeding. Treating shock early is also how you prevent bleeding.']],
at:'Look for bleeding, do not wait for a number. Ask about black stool, heavy periods and headache. Suspect occult bleeding when haematocrit falls but the patient gets worse.',
slips:['Transfusing platelets to “correct” a number in a patient who is not bleeding.','Feeling safe because platelets are rising while the patient looks worse.'],
take:'Treat the patient who bleeds, not the platelet count.',
q:'Platelets 18, no bleeding, warm hands, eating. The family asks for platelets. What does the science support?',
options:['Transfuse, because 18 will certainly bleed.','Watch closely for bleeding and shock. The count alone does not predict bleeding.','Transfuse until above 100.'],correct:1,
why:'The CPG finds no correlation between platelet count and bleeding, and advises against routine preventive platelets. Procedures and active bleeding are separate questions.',
tool:['Blood products','blood']})

grow(1,{group:D,draw:'course',cards:'cou',figs:['fig-7','fig-8'],at:'Count days from the first day of fever, and note the hour the fever settled. That hour is when to look hardest.',slips:['Telling the patient “fever gone, all clear”. For some, the dangerous part is just starting.','Expecting every patient to leak. Many go straight from fever to recovery.']})
grow(3,{tool:['Rapid assessment','rapid'],group:D,draw:'warn',cards:'cla',figs:['tab-3'],at:'Read each sign with four things beside it: blood pressure and pulse, haematocrit trend, urine output, and perfusion such as capillary refill above 3 seconds.',slips:['Calling every vomit on day 2 a warning sign. This leads to over-triage. Still treat dehydration.','Calling a sign “only a warning” when the patient is already in shock.']})

add({group:D,title:'What else could it be?',tags:'differential diagnosis mimic leptospirosis malaria typhoid chikungunya zika sepsis rickettsia',draw:'ddx',pp:'13',pdf:35,cards:'ddx',figs:['tab-2'],
intro:'Early dengue looks like many other fevers. Some of them need treatment today.',
sections:[
['Why it is hard','Fever, muscle pain, headache, pain behind the eyes and rash are not specific. The CPG lists viral, bacterial, parasitic and other mimics.'],
['The ones that cannot wait','Bacterial infections, malaria and an acute abdomen have their own treatment. A positive dengue test does not rule them out: a patient can have two problems.'],
['How to tell them apart','The CPG asks you to put four things together: where the patient has been, how the illness has moved over days, the trend in haematocrit, platelets and liver enzymes, and the right tests.'],
['If the tests are negative','Look for another cause. Interpret the result with the illness day, what is going around locally, and the patient in front of you.']],
at:'Ask about travel, floods and fresh water, jungle, animals, sick contacts and sexual exposure. These questions are general medicine; the CPG simply calls it epidemiological risk.',
slips:['Stopping the search once NS1 is positive in a patient who does not fit.','Blaming dengue for a high white cell count without looking for bacterial infection.'],
take:'Keep a second diagnosis in mind until the illness behaves like dengue.',
q:'Fever for 4 days after clearing a flooded house. NS1, IgM and IgG are negative. He is jaundiced with a high white cell count. What next?',
options:['Send him home. Dengue is excluded, so he is safe.','Look for another cause such as leptospirosis now, and repeat the dengue test if dengue is still suspected.','Give platelets.'],correct:1,
why:'Leptospirosis is on the CPG list of mimics, and jaundice with a high white cell count is not a typical dengue picture. Negative tests call for a search, not reassurance.'})

grow(2,{group:T,draw:'bio',cards:'dia',figs:['fig-9'],at:'Write the illness day on the request form and beside the result. The same result means different things on day 2 and day 8.',slips:['Sending IgM alone on day 2 and believing the negative.','Using a test result to judge how ill the patient is. It names the disease, not the severity.']})

add({group:T,title:'Reading the rapid test',tags:'RDT NS1 IgM IgG interpretation rapid test kit positive negative table 5',draw:'rdt',pp:'20–21',pdf:42,cards:'dia',figs:['tab-5','fig-9'],
intro:'Tap the lines and see what the CPG table says for early and late fever.',
sections:[
['Which test','The CPG’s first choice for adults is the combined rapid test for NS1, IgM and IgG. Reading the markers together is more useful than any one alone.'],
['The day changes the meaning','The table has two halves: fever for less than 5 days, and fever for more than 5 days. It does not say which half day 5 itself belongs to. The same lines can read differently in each. Early on, three negative lines mean “repeat if the story fits”.'],
['What rapid IgG cannot do','It shows that IgG is present, not how much. One positive IgG may be from an old infection. It should not be used by itself to diagnose acute or second dengue. A high-titre IgG capture ELISA is the test for that question.'],
['A pair is better than one','IgG that changes from negative to positive in two samples points to a current infection.']],
at:'Read the lines, then the day, then the patient. Treat a patient who looks like dengue as dengue while you repeat the test. Notify on suspicion; do not wait for a positive line.',
slips:['Reading a faint or absent line without checking the control line. This is a kit rule: follow the insert.','Reporting “second dengue” from a rapid IgG line.','Forgetting to ask about dengue vaccine in the last 30 days.'],
take:'Lines, then day, then patient.',
q:'Fever for 7 days. The rapid test shows only the IgG line. What does the CPG advise?',
options:['Diagnose acute dengue.','Second dengue cannot be ruled out: send a high-titre IgG test.','Exclude dengue.'],correct:1,
why:'After more than 5 days, IgG alone may be an old infection or a second one. The CPG table says to proceed with high-titre dengue IgG.'})

add({group:T,title:'How far to trust a test',tags:'sensitivity specificity accuracy PCR ELISA NS1 FIA immunochromatographic',draw:'trust',pp:'17–20',pdf:39,cards:'dia',figs:[],
intro:'How many of 100 people with dengue would each test find?',
sections:[
['Sensitivity in plain words','If 100 people really have dengue, sensitivity is how many the test finds. The rest are told “negative” even though they have it.'],
['Second infections hide NS1','NS1 finds about 95 to 98 of 100 first infections, but only 67 to 77 of 100 second infections. Old IgG sticks to NS1 and hides it. These are the patients at higher risk of severe disease.'],
['Two different early tests','In the first 4 days, PCR found 95 of 100 and NS1 ELISA 90 of 100 in one systematic review. IgM alone is unreliable that early.'],
['Studies disagree','The CPG quotes several studies with different kits, days and patients. NS1 ELISA appears as 90% in one place and 100% in another. Do not compare numbers from different studies as if they were a race.']],
at:'Before you rely on a negative, ask two things: how many days of fever, and has there been dengue before? If the answer worries you, repeat the test or send a different one.',
slips:['Trusting a negative NS1 most in the patients where it fails most.','Mixing up sensitivity and the chance that your patient has dengue. That also depends on how likely dengue was before the test.'],
take:'A negative NS1 is weakest in a second infection.',
q:'Known dengue 6 years ago, now fever for 3 days, everyone at home has dengue, NS1 negative. What is the best reading?',
options:['Dengue is excluded.','The negative is weak here. Keep treating as possible dengue and repeat the test.','The test proves a drug fever.'],correct:1,
why:'In second infections NS1 misses roughly a quarter to a third. With sick contacts and the right story, keep dengue on the list and repeat.'})

add({group:T,title:'Fever after a dengue vaccine',tags:'vaccination Qdenga TAK-003 post-vaccination PCR sequencing vaccine fever',draw:'vax',pp:'21',pdf:43,cards:'dia',figs:[],
intro:'For 30 days after the vaccine, the usual test reading does not hold.',
sections:[
['Why the vaccine confuses the test','TAK-003 (Qdenga) is a live vaccine. It can put a little vaccine virus in the blood, and it makes the same kind of antibodies as real dengue.'],
['Within 30 days','PCR is preferred, on serum taken within 5 days of the first symptom. NS1 may be used when PCR is not available. IgM and IgG should not be used to confirm dengue.'],
['A positive is not proof of wild virus','PCR can be positive from natural dengue, from the vaccine, or from both. NS1 has the same problem. Sequencing can separate them, and should be considered for severe cases, deaths, clusters or a vaccine safety review.'],
['A negative is not an all-clear','A negative NS1 does not fully exclude dengue or vaccine virus. The CPG tells you to rely on clinical judgement.']],
at:'Ask every patient with fever: any dengue vaccine in the last month, and on what date? Then manage the patient by phase and perfusion as usual. Shock is shock, vaccine or not.',
slips:['Calling it “just the vaccine” and sending a sick patient home.','Confirming dengue with IgM in week 3 after the vaccine.'],
take:'Ask about the vaccine before you read the antibodies.',
q:'Qdenga 12 days ago, fever for 2 days. Which test does the CPG prefer?',
options:['IgM and IgG rapid lines.','PCR on serum, within 5 days of the first symptom.','No test. It must be the vaccine.'],correct:1,
why:'Within 30 days of the vaccine, PCR is preferred. IgM and IgG may come from the vaccine itself.'})

add({group:T,title:'Tubes, transport and post-mortem samples',tags:'specimen sample collection tube container laboratory IMR MKAK SMIS post mortem autopsy tissue',draw:'tube',pp:'21–22, 100',pdf:122,cards:'dia',figs:['app-3'],
intro:'Which tube, how much, how cold, and where it goes.',
sections:[
['Get it right the first time','A sample in the wrong tube or left warm can be rejected, and the illness day will not come back. Appendix 3 of the CPG lists the tube, volume, storage and laboratory for each test.'],
['Two reasons for PCR','PCR for surveillance goes to MKAK and takes 14 days. PCR for diagnosis goes to IMR and takes 1 to 5 days. Choose the right form.'],
['After a death','PCR on cerebrospinal fluid or on liver, spleen or kidney tissue can confirm dengue. NS1 can be done on serum. The examination also looks for plasma leakage, bleeding, organ congestion and a second infection. Add a blood culture if bacteria are suspected.'],
['Why it matters','Every dengue death is tested as part of national surveillance. A clear answer helps the family and the review of care.']],
at:'Call your laboratory before sending PCR or tissue. Local handbooks and forms change; the CPG table is the starting point.',
slips:['Sending an EDTA tube for ELISA serology, which needs a plain tube.','Letting a PCR sample sit at room temperature overnight.'],
take:'Check the tube, the ice and the form before the needle.',
q:'A serum sample for surveillance PCR cannot leave until tomorrow morning, 14 hours from now. How should it be kept?',
options:['On the bench at room temperature.','At 2 to 8°C, and sent within 48 hours.','In a warm water bath.'],correct:1,
why:'Appendix 3: send at once, or keep at 2 to 8°C for up to 48 hours. Beyond that it should be stored at -70°C.'})

add({group:T,title:'Notify and code',tags:'notification ICD-11 ICD code Act 342 surveillance report 24 hours health office billing',draw:'code',pp:'16',pdf:38,cards:'not',figs:['tab-4'],
intro:'24 hours to notify, and the right ICD-11 code.',
sections:[
['It is the law','Under Act 342 a medical practitioner must notify suspected dengue to the nearest health office. Dengue cases are notified within 24 hours of the diagnosis.'],
['If you do not','Failing to notify can lead to a compound of up to RM10,000, up to two years in prison, or both.'],
['The codes','The Ministry of Health uses ICD-11 for billing and reporting: 1D20, 1D21, 1D22 and 1D2Z. They follow the 2009 classes. The older DF, DHF and DSS names are from 1997.'],
['What happens to your report','It enters an online database and starts a field investigation. Separately, blood from 53 sentinel sites is typed every week to spot a change in serotype.']],
at:'Notify when you suspect it, then update when the class changes. Write the illness day and the address where the patient spends the day.',
slips:['Waiting for a positive test before notifying.','Leaving the first code in place after the patient becomes severe.'],
take:'Suspect it, notify it, within 24 hours.',
q:'Day 5, abdominal pain, HCT rising and platelets falling, no shock, bleeding or organ failure. Which code fits?',
options:['1D20','1D21','1D22'],correct:1,
why:'This is dengue with warning signs, 1D21. If severe leakage, severe bleeding or organ involvement follows, it becomes 1D22.'})

add({group:T,title:'White cells, platelets and haematocrit',tags:'FBC HCT baseline median leucopenia leukocytosis platelet full blood count monitoring',draw:'hct',pp:'17',pdf:39,cards:'lab',figs:['fig-8'],
intro:'What a full blood count can tell you, and what it cannot.',
sections:[
['The usual order','Early on, the white cells and platelets are often normal. Then the white cells fall and the platelets follow. In recovery the white cells come back first and the platelets after.'],
['White cells that go up','A high white cell count together with low platelets predicts severe disease. Look for a reason, such as bacterial infection.'],
['Haematocrit is about change','A rise of 20% or more from the patient’s own baseline marks plasma leakage. From 40 to 48 is a 20% rise. If there is no baseline, the CPG gives Malaysian medians: men up to 60 years 46%, men over 60 years 42%, women 40%.'],
['The other tests','Liver tests, kidney profile, clotting, lactate and blood gases help follow the disease. Ask the treating doctor before sending troponin or CK.']],
at:'Find an old blood count before you use a median. Put the haematocrit beside the time, the fluid given since the last one, and the patient’s perfusion.',
slips:['Calling 40 to 48 “an 8% rise”. It is 8 points, and 20% of the baseline.','Rounding 46 to 55 up to “20%”. It is 19.6%. Do the sum first, then look at the patient, who matters more than one decimal.','Relaxing because haematocrit fell. It falls with recovery, with extra fluid, and with bleeding.','Using a median in a patient with anaemia or thalassaemia.'],
take:'Compare the patient with himself, not with the average.',
q:'A man of 35, no old results. HCT 56% on day 5. By the CPG median of 46%, how do you read it?',
options:['A rise of 10%, so no leak.','A rise of about 22%, which marks a leak if the median is close to his true baseline.','Normal for a man.'],correct:1,
why:'56 minus 46 is 10 points, and 10 ÷ 46 is 21.7%, about 22%. The median is a stand-in, so read it with his perfusion and the next result.',
tool:['Work out an HCT change','hct']})

add({group:T,title:'Who is likely to get worse?',tags:'predictors severe dengue risk factor odds ratio obesity diabetes gallbladder AST mortality',draw:'risk',pp:'23–26',pdf:45,cards:'pre',figs:['fig-10'],
intro:'What the CPG links to severe dengue and to death, with the numbers behind it.',
sections:[
['Four places to look','The CPG groups the clues as patient, bedside, laboratory and scan. Severe dengue is predicted by several of them together, not by one.'],
['The patient','Older age, body mass index above 25, poorly controlled type 2 diabetes, and other illnesses, above all two or more.'],
['The bedside','Several warning signs at once, bleeding from the gut, signs of leakage, and a change in mental state. New kidney injury or pneumonia in hospital adds risk.'],
['The laboratory and the scan','Platelets that fall early, platelets below 50, high white cells, AST rising early, ALT above 1000, and a long prothrombin time. On ultrasound: gallbladder wall above 3 mm, ascites, pleural effusion or an enlarged organ. Ultrasound can show leakage before blood results change.']],
at:'Use the clues to decide how closely to watch and how early to call for help. They do not set a fluid rate.',
slips:['Adding or multiplying odds ratios from different studies. They were not measured together.','Reading an odds ratio of 10 as “ten times more likely”. It is a comparison of odds, and the starting risk is small.','Calling a patient low risk because none of these is present.'],
take:'Clues add up at the bedside, not on a calculator.',
q:'58 years, HbA1c 11%, BMI 31, day 3, platelets already 88, AST 240. No warning signs yet. What fits best?',
options:['Low risk. No warning signs.','Several predictors together: watch closely and arrange an early review or admission.','Start a shock bolus now.'],correct:1,
why:'Age, poor diabetes control, obesity, an early platelet fall and a high AST all point the same way. They call for closer monitoring, not for a bolus in a patient who is not in shock.',
tool:['Rapid assessment','rapid']})

add({group:T,title:'APRI and leak scores: handle with care',tags:'APRI plasma leak score aspartate platelet ratio index severity scoring tool',draw:'score',pp:'25',pdf:47,cards:'pre',figs:[],
intro:'Two promising scores, and why neither should decide what you do.',
sections:[
['APRI','The aspartate aminotransferase to platelet ratio index combines liver injury and low platelets. High values are linked to severe dengue, but studies put the cut-off anywhere from 3.2 to 9.04.'],
['The plasma leak score','One point each for body mass index above 25, platelets below 100, and AST or ALT of 100 or more, on day 3 or 4. The higher the score, the fewer false alarms.'],
['What is missing','Neither has a standard form, and neither has been tested widely in different populations. WHO endorses neither. The CPG calls them adjuncts whose role is still tentative.'],
['What stays in charge','The WHO 2009 classification, the patient’s perfusion, and repeated review.']],
at:'If someone quotes a score, use it as a reason to look again. Never use a low score to send a patient home or delay care. This app does not calculate either score for a real patient, on purpose.',
slips:['Taking a cut-off from one paper as if it were a rule.','Using the leak score on day 6. It was studied on days 3 to 4.'],
take:'A score can prompt a review. It cannot replace one.',
q:'Day 4, plasma leak score 0, but cold hands and a pulse pressure of 22 mmHg. What do you do?',
options:['Reassure him. The score is 0.','Treat as shock now. The score is irrelevant.','Repeat the score in 6 hours.'],correct:1,
why:'Cold hands with a narrow pulse pressure is shock. No score outranks the bedside.',
tool:['Treat shock','shock']})

// Words that point to one illustrated lesson. Used by Cik Aedes after she has answered.
const asks=[[/\bapri\b|\bleak(age)? scores?\b/,'APRI and leak scores: handle with care'],[/\bicd\b|\bnotif\w*|\bact 342\b/,'Notify and code'],[/\bqdenga\b|\btak-?003\b|(vaccin\w*).*(ns1|ig[gm]|pcr|test|fever)|(ns1|ig[gm]|pcr|test|fever).*vaccin/,'Fever after a dengue vaccine'],[/\bpost ?-?mortem\b|\bautopsy\b|\bspecimens?\b|which tubes?\b|\bsample (tube|bottle|collection)\b/,'Tubes, transport and post-mortem samples'],[/\b(sensitivity|specificity|accura\w+)\b.*\b(ns1|ig[gm]|pcr|rdt|test|elisa)\b/,'How far to trust a test'],[/\big[gm] (positive|negative|pos|neg)|\b(rapid test|rdt)\b.*(read|interpret|mean)|(read|interpret).*(rapid test|rdt|ig[gm])/,'Reading the rapid test'],[/\bglycocalyx\b|\begl\b|\bwhy\b.*\b(leak|plasma)/,'The lining that holds plasma in'],[/\bstarling\b(?!.*frank)|\blymphatics?\b/,'Where the fluid goes'],[/\bserotypes?\b|\bdenv\b|antibody.dependent|\bsecond(ary)? (dengue|infection)\b|\bdengue again\b/,'Four serotypes, and the second infection'],[/\bwhy\b.*\bbleed/,'Why dengue bleeds'],[/\bdifferentials?\b|\bmimics?\b|\bleptospirosis\b|\bnot dengue\b/,'What else could it be?'],[/\bpredict\w*|\brisk factors?\b/,'Who is likely to get worse?'],[/\bbaseline (hct|haematocrit|hematocrit)\b|\bmedian (hct|haematocrit)/,'White cells, platelets and haematocrit'],[/\bepidemiolog\w*/,'Dengue in Malaysia']]
globalThis.lessonFor=q=>{const s=String(q).toLowerCase(),x=/frank/.test(s)?null:asks.find(([re])=>re.test(s));return x?dengueLessons.findIndex(t=>t.title===x[1]):-1}
// Reading order. The first two chapters run in the order they are best learned; the rest stay as they were.
const at=t=>dengueLessons.findIndex(x=>x.title===t)
const first=['Dengue in Malaysia','Four serotypes, and the second infection','The lining that holds plasma in','Where the fluid goes',0,'Why dengue bleeds',1,3,'What else could it be?','Reading the rapid test',2,'How far to trust a test','Fever after a dengue vaccine','Tubes, transport and post-mortem samples','Notify and code','White cells, platelets and haematocrit','Who is likely to get worse?','APRI and leak scores: handle with care'].map(x=>typeof x==='number'?x:at(x))
globalThis.lessonOrder=[...first,...dengueLessons.map((_,i)=>i).filter(i=>!first.includes(i))]
})()
