// Illustrated lessons, stage 4: recovery, prevention, vaccines and forms. Loaded after lessons3.js.
;(()=>{
const R='Recovery and prevention',F='Forms and charts'
const add=x=>dengueLessons.push({guides:[],art:'v3-learn.webp',figs:[],...x})

Object.assign(dengueLessons[18],{group:R,figs:[],draw:'going',cards:'hom',at:'Turn the IV fluid off first, then watch. A patient who holds his haematocrit, eats and passes urine without IV fluid has shown you that he can go home.',slips:['“Platelets 100, go home.”','“Platelets 60, stay,” in a well patient whose count is rising. The CPG says the trend matters more than the number.','Sending him home on the day the IV fluid stops, without a haematocrit after it.','Forgetting to say which tablets restart, and when.'],tool:['Discharge checks','dischcheck']})

add({group:R,title:'The words the patient takes home',tags:'discharge advice counselling home care warning signs bahasa malaysia nasihat tanda amaran leaflet',draw:'words',pp:'84, 105–106',pdf:127,cards:'opd',figs:['app-5b','app-5c'],
intro:'The CPG’s warning signs in English and Bahasa Malaysia, with one question to check that each was understood.',
sections:[['When to give it','To every Group A patient at every visit, and to every patient on discharge. Spoken and written.'],
['What to do','200 mL of fluid every hour while awake. Paracetamol if needed: the lowest dose that works, never above 4 g a day, and not if the liver enzymes are deranged. Rest. Check temperature and warning signs. Come every day. Look for mosquito breeding at home, and use repellent.'],
['What to avoid','Steroids, aspirin, ibuprofen, diclofenac and other NSAIDs, unless the doctor has decided about them. Traditional or herbal remedies. Injections into the muscle. Massage, cupping or gua sha.'],
['After a hospital stay','Drink enough, restart old medicines as told, no hard exercise until fully recovered, and go for the follow-up blood test if one is needed.']],
at:'Say that the fever going away is the time to watch, not the time to relax. This is the sentence most families have never heard.',
slips:['Handing over the leaflet in silence.','Asking “Do you understand?” Everybody says yes. Ask “What would make you come back tonight?”','Giving the advice only to the patient, when somebody else will be watching him.'],
take:'Not “do you understand?” but “tell me what you will do”.',
q:'A patient on day 4 says: “My fever is gone, so I can go back to work tomorrow.” What do you say first?',
options:['Yes, if you feel well.','This is the time to be careful. Rest, watch for these signs, and come tomorrow for review.','Only avoid sport.'],correct:1,why:'The CPG’s leaflet opens with this: as the fever starts to subside, be cautious, because the condition may become dangerous.',tool:['Warning signs without shock','warn']})

add({group:R,title:'Papaya leaf: what the evidence shows',tags:'papaya leaf carica extract daun betik complementary herbal traditional remedy supplement',draw:'papaya',pp:'80',pdf:102,cards:'pap',
intro:'Choose an outcome and see whether the leaf changed it.',
sections:[['The CPG’s position','There is a lack of evidence to support papaya leaf extract in dengue.'],
['What moved','In two meta-analyses platelets rose a little and the hospital stay was about two days shorter.'],
['What did not','No consistent benefit for bleeding, severity or death. The studies were mixed in quality and safety was not well reported.'],
['Why a better platelet count is not enough','Platelets do not predict who will bleed or go into shock. A shorter stay may only mean that doctors send people home on the platelet count.']],
at:'Ask without judging: “Many people take papaya leaf. Have you?” You want to know the dose, what else was in it, and whether he drank less water because of it.',
slips:['“It works, my platelets went up.” Platelets also rise by themselves in recovery.','Mocking the family. They will stop telling you what they give.','Discharging early because the count jumped.'],
take:'It may move the number. It has not been shown to help the patient.',
q:'The family asks if papaya leaf juice will stop him from getting severe dengue. Best answer?',
options:['Yes, it raises platelets.','It may raise the platelet count a little, but it has not been shown to prevent severe dengue, bleeding or death.','It is poison.'],correct:1,why:'This is what the meta-analyses quoted by the CPG found. The home advice sheet also tells patients not to take traditional or herbal remedies.'})

add({group:R,title:'Qdenga: who, when, and against what',tags:'TAK-003 Qdenga vaccine vaccination two dose contraindication efficacy adults comorbidity pregnancy immunosuppressed',draw:'sero',pp:'81–83',pdf:103,cards:'vac',
intro:'Four serotypes, two kinds of patient, and what the vaccine showed in each.',
sections:[['Who','Approved in Malaysia from age 4. The CPG says vaccination may be considered in all adults, above all those with other illnesses, unless contraindicated. No blood test for past dengue is needed first.'],
['When','Two doses, three months apart. One dose gives early protection that falls after about 90 days, so the second dose matters.'],
['How well','Above 80% against DENV-2 and about 40% against DENV-1. About 99% of these data are from children and teenagers. The protection of adults is inferred from their antibody response. In a real-life study, two doses gave 61.7% protection against dengue with symptoms.'],
['What to be honest about','People who never had dengue were not shown to be protected against DENV-3 and DENV-4. WHO says a possible risk of severe dengue with these two cannot be ruled out in them.'],
['Who should not have it','The CPG says “unless contraindicated” without a list. The European product information lists: allergy to it or to a previous dose; immune deficiency, including chemotherapy or high-dose steroids in the 4 weeks before; HIV with symptoms or poor immune function; pregnancy; and breastfeeding. Avoid pregnancy for one month after a dose. Check the Malaysian product leaflet before you vaccinate.']],
at:'Before you offer it, ask four things: pregnant, breastfeeding or planning a baby? Immune problem or steroids? Allergy? Fever today? Then book the second date before the patient leaves.',
slips:['One dose and no plan for the second.','“You are vaccinated, so this fever is not dengue.”','Leaving out the DENV-3 and DENV-4 limits because they are hard to explain.','Vaccinating a pregnant woman. It is a live vaccine.'],
take:'Two doses, honest limits, and mosquitoes still matter.',
q:'A 52-year-old with diabetes asks about the vaccine. He does not think he ever had dengue. What fits the CPG?',
options:['Test for old dengue first. If negative, refuse.','Offer it, and explain that protection against DENV-3 and DENV-4 is not shown in people who never had dengue.','Tell him that vaccines are only for children.'],correct:1,why:'Adults with other illnesses are the group the CPG names. No test is needed first, but he should be told the limits before he decides.'})

add({group:R,title:'Three vaccines, one lesson learned',tags:'Dengvaxia CYD-TDV Butantan-DV TV003 seronegative seropositive vaccine history',draw:'vacs',pp:'81–83',pdf:103,cards:'vac',
intro:'Why dengue vaccines are judged on what they do in people who never had dengue.',
sections:[['The problem','There are four serotypes. A vaccine that gives weak antibodies to some of them could act like a first infection, and make the next one worse.'],
['Dengvaxia','It protected people who had dengue before. In those who had not, later analysis found more severe dengue. WHO then limited it to people with proven past infection.'],
['Qdenga','No test needed first. The one available in Malaysia under the CPG.'],
['Butantan-DV','One dose. Good early results, but no DENV-3 or DENV-4 cases occurred in the trial, so nobody can say how it does against them. Licensed in Brazil in 2025.']],
at:'When a patient says “I heard the dengue vaccine is dangerous”, he is usually talking about Dengvaxia. Say so, and explain what was learned.',
slips:['Applying the Dengvaxia blood-test rule to Qdenga.','Quoting one efficacy number for “the dengue vaccine”.'],
take:'Ask which vaccine, which serotype and whether the person had dengue before.',
q:'A mother says, “They said you must test the blood before a dengue vaccine.” Which vaccine was that?',
options:['Qdenga','Dengvaxia','Butantan-DV'],correct:1,why:'WHO limited Dengvaxia to people with confirmed past dengue. Qdenga does not need a test first.'})

add({group:R,title:'Breaking the chain',tags:'prevention vector control aedes breeding larvicide wolbachia repellent fogging community ward',draw:'chain',pp:'81, 105',pdf:103,cards:'vac',
intro:'Person, mosquito, next person. See which link each measure cuts.',
sections:[['Mosquito control comes first','Remove breeding places, manage the environment, kill larvae, and protect people from bites. The CPG calls this the cornerstone.'],
['Wolbachia','Mosquitoes that carry this bacterium have shown extra benefit when released.'],
['Vaccine','An additional measure. It does not replace the others.'],
['The patient can infect mosquitoes','While he has fever, virus is in his blood. Repellent and a net protect his family and the ward. The reason comes from the virus timing on p. 19; the CPG’s home advice includes repellent, and the net is general practice.'],
['Your part','Notify within 24 hours. The report is what sends a team to his address.']],
at:'Ask who else at home has fever. Then ask what holds water: plant pots, the fridge tray, the roof gutter. These examples are general advice.',
slips:['Fogging as the whole answer. It does not remove the water where they breed.','Treating the patient and forgetting the family.'],
take:'No water, no larvae, no bite, no next patient.',
q:'Your patient has day 2 dengue and is going home. Which advice protects his family tonight?',
options:['Nothing. Dengue does not pass from person to person.','Repellent for him as well, and empty any standing water at home.','Papaya leaf for everybody.'],correct:1,why:'He is infectious to mosquitoes while febrile. A mosquito that bites him can carry the virus to the next person after some days.'})

add({group:F,title:'A clerking sheet that works',tags:'clerking sheet form primary care inpatient appendix 4 9 documentation handover referral record',draw:'gaps',pp:'101–103, 110–112',pdf:123,cards:'opd',figs:['app-4','app-4b','app-4c','app-9','app-9b','app-9c'],
intro:'A filled sheet that looks complete. Find the entries that will fail the next doctor.',
sections:[['Two sheets','Appendix 4 is for the clinic, with columns for five visits. Appendix 9 is for the ward.'],
['When to test in the clinic','Appendix 4: fever with two of aches, rash, strong abdominal pain, repeated vomiting, lethargy or confusion, or bleeding.'],
['Four entries that carry the case','Date fever began, date and time it settled, baseline blood count, and weight used. Everything else is read against these.'],
['Weight in pregnancy','Appendix 9 says to use the weight before pregnancy or at booking when calculating.'],
['It ends with a plan','Fluid type, rate and amount. Time of the next blood test and review. When to call the doctor, in numbers. Which old medicines go on. Then notification, signature and time.']],
at:'Fill the sheet as if you will be off sick tomorrow. Someone who has never met the patient must be able to go on from it.',
slips:['“Warning signs: nil,” copied from yesterday.','Ticking a box without the number: CRT, urine, pulse pressure.','IV fluid written without the time to review it.','The first page complete, the plan page empty.'],
take:'Dates, numbers, times. Not “OK”.',
q:'You take over at 8 p.m. The sheet says: “Day 5, HCT 44%, stable.” Which missing entry do you need first?',
options:['His occupation.','His baseline haematocrit, and when the fever settled.','His allergy to seafood.'],correct:1,why:'44% may be normal or a 20% rise. Without the baseline and the hour the fever settled you cannot tell whether he is leaking.',tool:['Rapid assessment','rapid']})

add({group:F,title:'The monitoring chart: when to call',tags:'monitoring chart appendix 10 inform doctor escalation trigger pulse pressure MAP shock index respiratory rate nursing',draw:'call',pp:'113',pdf:135,cards:'mon',figs:['app-10','tab-9'],
intro:'Seven sets of observations. Call the doctor, or go on charting?',
sections:[['The limits printed on the chart','Tell the doctor when breathing is above 24, pulse pressure below 30, MAP below 65, pulse below 50 or above 120, pulse higher than systolic pressure, or SpO₂ 95% or less. The red words under CCTVR count too: pale or mottled, CRT above 3 seconds, cold, weak or absent pulse.'],
['Limits differ a little','The ward clerking sheet says breathing above 25 and SpO₂ below 95%. When they differ, use the one that calls earlier. The sheet also lists two that the chart does not: urine below 0.5 mL/kg/h, and any new complaint or warning sign (p. 112).'],
['Set your own as well','Appendix 9 has blanks for blood pressure and heart rate. Fill them for this patient, above all if he is hypertensive or on a beta-blocker.'],
['The quota is on the chart','The 48-hour ceiling by weight is printed at the side. It is for the critical phase without shock.']],
at:'Tell the nurse which number worries you most tonight, and give the phone number that will be answered.',
slips:['Pulse and systolic pressure written in two places, and nobody compares them.','Breathing rate “20” in every column.','A trigger was met, and the entry says “to observe”.'],
take:'A trigger is a phone call, not a note.',
q:'Pulse 114, BP 106/72, breathing 20, SpO₂ 98%. Which trigger is met?',
options:['None.','Pulse is higher than systolic pressure: call.','SpO₂.'],correct:1,why:'114 is above 106, a shock index of 1.08. No single number looks frightening, which is why the chart asks you to compare the two.',tool:['Rapid assessment','rapid']})

const at=t=>dengueLessons.findIndex(x=>x.title===t)
const mine=dengueLessons.map((_,i)=>i).filter(i=>i>62),ward=[...mine.filter(i=>dengueLessons[i].group===F)],rest=mine.filter(i=>!ward.includes(i))
lessonOrder=[...lessonOrder.filter(i=>i<=62&&i!==18),18,...rest,...ward]
const asks=[[/\bpapaya\b|\bbetik\b|\bcarica\b/,'Papaya leaf: what the evidence shows'],[/\bdengvaxia\b|\bcyd\b|\bbutantan\b/,'Three vaccines, one lesson learned'],[/\bvaccin\w*|\bqdenga\b|\btak-?003\b/,'Qdenga: who, when, and against what'],[/\bprevent\w* (dengue|spread|bites?)|\bwolbachia\b|\blarv\w*|\bbreeding\b|\brepellent\b|\bfogging\b/,'Breaking the chain'],[/\bdischarge advice\b|\badvice (sheet|leaflet)|\bleaflet\b|\bnasihat\b/,'The words the patient takes home'],[/\bclerking\b/,'A clerking sheet that works'],[/\bmonitoring chart\b|when to (call|inform)/,'The monitoring chart: when to call']]
// Fever or a test after the vaccine still goes to its own lesson.
const before=lessonFor
globalThis.lessonFor=q=>{const s=String(q).toLowerCase();if(/fever|ns1|\big[gm]\b|pcr|test/.test(s)&&/vaccin|qdenga|tak-?003/.test(s))return before(q);const x=asks.find(([re])=>re.test(s));return x?at(x[1]):before(q)}
})()
