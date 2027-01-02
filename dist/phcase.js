// The public health case file, owner-approved 1 Jan 2027. One fictional outbreak in a fictional taman, told in ten cards.
// Same shape as casedata.js, with two additions: viz names a teaching picture drawn by phViz, and src lists sources outside the dengue CPG.
// src: [label, the document's own words]. These are KKM public health documents, not the clinical CPG, and they print under their own heading.
// crit: a first-attempt miss here means the file is not closed, however well the rest went.
Object.assign(caseFiles,{
jentik:{title:'From one ICU bed to a whole taman',who:'Encik Hafiz, 41',sc:[

 {w:'ICU, 2 a.m., day 6 of illness',s:'Encik Hafiz is intubated with severe dengue and shock. He lives in Taman Seri Menanti, a fictional neighbourhood in Selangor. While you write the ICU plan, the staff nurse looks through the file. “Doctor, nobody has notified him. He came in through the emergency department on day 4.”',k:'form',q:'Put the notification right',f:[
  ['Who notifies','The medical practitioner who made the diagnosis',['The district health office','The hospital record office']],
  ['To whom','The nearest health office',['The Institute for Medical Research','The state laboratory']],
  ['By when','Within 24 hours of diagnosis',['Within 3 days','Once the PCR result is back']],
  ['Wait for laboratory confirmation?','No. A suspected case is notified',['Yes, always','Only for severe cases']],
  ['ICD-11 code today','1D22, severe dengue',['1D21, dengue with warning signs','1D20, dengue without warning signs']]],
  why:'Act 342 puts dengue in the First Schedule and makes notification the doctor’s own duty, not the clerk’s. It is a suspected case that is notified, so it never waits for serology. Two days have already been lost, and those are the two days the vector team needed.',
  crit:true,p:[[16,'mandates medical practitioners to notify suspected dengue to the nearest'],[16,'within 24 hours of diagnosis being made'],[16,null]],after:'tab-4'},

 {w:'Pejabat Kesihatan Daerah, 9 a.m.',s:'The notification reaches the district health office. The public health physician opens a case investigation and rings you for the details you recorded.',k:'many',q:'Which of these does the investigation need from you?',
  yes:['The date his symptoms started','His home address, verified','Where he works, and anywhere else he spent time while febrile','Whether anyone at home or work has had fever'],
  no:[['The serotype of any past infection','He would not know it, and it is not asked for at notification.'],['His blood group','That belongs to the transfusion request, not the case investigation.']],
  why:'The onset date, not the notification date, is what places him on the epidemic curve. The address decides which locality is investigated, and the other places he visited matter because the address is where he lives, not necessarily where he was bitten. He is the index case: the first case found in this investigation, which is not the same as the first person infected.',
  p:[[16,'Case-based surveillance utilises an integrated online database to'],[16,'track initial dengue notification and subsequent field investigations.']],
  src:[['KKM iDengue, outbreak definitions','the index case']]},

 {w:'Taman Seri Menanti, 11 a.m.',s:'The district team walks the taman. Four more people with fever turn up that week. All figures in this case are fictional.',k:'form',q:'Classify how each one was found',f:[
  ['The team knocks on doors and finds a neighbour with fever on day 3','Active case detection',['Passive case detection','Neither']],
  ['A resident goes to the klinik kesihatan herself and is notified there','Passive case detection',['Active case detection','Neither']],
  ['The team asks at every house in the radius about fever in the last two weeks','Active case detection',['Passive case detection','Neither']],
  ['A private GP two streets away notifies a case she saw yesterday','Passive case detection',['Active case detection','Neither']]],
  why:'Active means the health team goes looking. Passive means the patient comes to a service and a clinician recognises and notifies. Both are needed: passive detection is what starts the investigation, active detection is what finds the cases that would never have attended. Neither means testing every well resident in the taman.',
  src:[['KKM iDengue, outbreak definitions',''],['WHO technical handbook for dengue surveillance','']],viz:'find'},

 {w:'The district map, 2 p.m.',s:'Encik Hafiz was notified on day 0 of the investigation. A second resident, whose home is 120 metres away, is notified on day 4.',viz:'ring',k:'form',q:'Classify the locality',f:[
  ['Does this meet the outbreak definition?','Yes',['No, they are too far apart','No, four days is too long']],
  ['How many cases, within what radius','Two or more, within 200 metres',['Five or more, within 200 metres','Two or more, within 400 metres']],
  ['Within how long of the index notification','14 days',['7 days','30 days']],
  ['The outbreak starts on','The notification date of the second case',['The day the index case fell ill','The day the team first visited']],
  ['Before the second case, was control work due?','Yes. A single case already triggers it',['No. It waits for an outbreak','Only if the index survey is positive']]],
  why:'One hundred and twenty metres is inside 200, and four days is inside 14, so the locality becomes an outbreak. Note which clock starts it: the notification date of the second case, not anybody’s onset date. The last line is the one that costs lives. A single notified case already obliges breeding-site elimination and spraying inside 200 metres, so waiting for a second case is waiting too long.',
  src:[['KKM iDengue, outbreak definitions','two or more dengue cases within a 200-metre radius of the index case, within 14 days'],['KKM National Dengue Prevention and Control Strategic Plan 2022–2026','Lokaliti Satu Kes']]},

 {w:'Aedes premises inspection, day 5',s:'The vector team finishes the inspection. Fictional survey figures: 100 residential houses inspected, 8 positive. 160 premises inspected in all, 12 positive. 240 water-holding containers inspected across all premises, 18 positive. Within the inspected houses, 14 containers were positive. Twenty-two Aedes pupae were found in the houses.',viz:'count',k:'form',q:'Work out the five indices',f:[
  ['Aedes or House Index','8%',['12%','7.5%']],
  ['Breteau Index','14 per 100 houses',['18 per 100 houses','7.5%']],
  ['Container Index','7.5%',['5.8%','14%']],
  ['Premises Index','7.5%',['8%','12%']],
  ['House Pupae Index','22 per 100 houses',['22%','9.2%']]],
  why:'Watch the denominators, because they are not the same. The Aedes Index and the Premises Index divide by what was inspected, houses and premises in turn. The Container Index divides by the water-holding containers inspected. The Breteau Index is the odd one: positive containers divided by houses, so it is a count per 100 houses and not a percentage, and it can exceed 100. The House Pupae Index is a count per 100 houses too. Calling any of these “percent” when it is a rate per 100 houses is the commonest mistake.',
  src:[['KKM Denggi PAKAT','Positive containers for Aedes breeding ÷ houses inspected × 100']]},

 {w:'Reading the survey, day 5',s:'The team puts the results beside the targets in the Denggi PAKAT guidance: Aedes Index below 1%, Breteau Index below 5, Container Index below 10%, Premises Index below 1%.',k:'many',q:'Which statements are true of this survey?',
  yes:['The Aedes Index is well above its target','The Breteau Index is almost three times its target','The Container Index is the only one inside its target','A house can hold several positive containers, so a high Breteau Index can sit beside a passable Container Index'],
  no:[['The Container Index being inside target means the taman is safe','One favourable index does not clear a locality. Three of the four are failing.'],['These indices measure the number of infected adult mosquitoes','They are larval and pupal surveys of premises and containers. They do not count adults, and they do not count infection.']],
  why:'Eight per cent of houses and seven and a half per cent of premises are breeding Aedes, against targets of one per cent. The Container Index passes only because its denominator is all 240 water-holding containers across every premises, while the Breteau Index counts the 14 positive ones against 100 houses. This is why the indices are read together. Sticky ovitraps and ovitrap surveillance add what larval surveys miss, and none of them tells you how sick any one patient will become.',
  src:[['KKM Denggi PAKAT','AI/HI (Aedes/House Index): below 1%'],['KKM Health Technology Assessment, integrated vector management for Aedes control','']]},

 {w:'Planning control work, day 6',s:'The outbreak is not coming under control. Two more cases are notified in the second week, and a construction site at the edge of the taman is holding water.',viz:'ring',k:'form',q:'Which radius applies to which activity?',f:[
  ['Breeding-site elimination, single-case locality','200 metres',['400 metres','The whole taman']],
  ['Space spraying, single-case locality','200 metres',['400 metres','50 metres']],
  ['Breeding-site elimination, uncontrolled outbreak or hotspot','400 metres',['200 metres','1 kilometre']],
  ['Space spraying, uncontrolled outbreak or hotspot','400 metres',['200 metres','100 metres']],
  ['Going from 200 to 400 metres multiplies the area by','4',['2','8']]],
  why:'Two hundred metres is not arbitrary: it is the flight range of the Aedes mosquito. The strategic plan sets breeding-site elimination and spraying at 200 metres for a single-case locality and for a controlled outbreak, and widens both to 400 metres once an outbreak is uncontrolled or has become a hotspot. Doubling the radius quadruples the area, which is why the wider ring needs the local authority and not just the district team. The definition radius and the intervention radius are separate ideas that happen to share a number.',
  src:[['KKM National Dengue Prevention and Control Strategic Plan 2022–2026','PTP dengan radius 400m, dilengkapkan 100% setiap 7 hari'],['KKM National Dengue Prevention and Control Strategic Plan 2022–2026','Jarak terbang nyamuk Aedes adalah 200 meter']]},

 {w:'Residents’ meeting, day 8',s:'The hall is full. “Just fog us every week, doctor. That is all we want.”',k:'many',q:'What belongs in the control package?',
  yes:['Inspecting premises for Aedes','Eliminating the breeding sites found','Source reduction and clearing the construction site with the local authority','Larviciding where containers cannot be removed','Targeted space spraying by the authorised vector team','Community education and gotong-royong','Active and passive case detection, kept going'],
  no:[['Weekly fogging on its own','Fogging kills flying adults for a few hours. It does not touch eggs, larvae or pupae in water, so the next generation emerges on schedule.'],['Telling residents which insecticide to buy and at what strength','Application of insecticide is the authorised vector team’s work, not a clinician’s or a resident’s.']],
  why:'Fogging is one tool inside integrated control, and alone it is the most popular and least effective choice. The community side runs under KomBeD, Komuniti Bebas Denggi, which is how KKM now frames the behaviour-change work that COMBI describes as a method. Keep coverage separate from positivity: if 80 of 100 eligible premises get the planned activity, coverage is 80 per cent, which says nothing about how many were breeding Aedes.',
  src:[['KKM National Dengue Prevention and Control Strategic Plan 2022–2026','Penghapusan Tempat Pembiakan'],['KKM Denggi PAKAT','']],p:[[81,'elimination of breeding sites, environmental management, larviciding and personal protective measures']]},

 {w:'Outbreak review, day 30',s:'The district plots every case by the date its symptoms started, and marks how each was found. Active case detection began on day 5.',viz:'curve',k:'one',q:'Active case detection began on day 5, and 13 of the 23 cases were found by the team rather than at a clinic. What can this curve establish about transmission?',
  a:['Nothing on its own. More cases found may mean more looking, more illness, or both',
   ['That transmission peaked in the first week, where the bars are tallest','The tallest bars are cases detected. The curve cannot separate looking harder from more illness.'],
   ['That control failed, since cases kept coming after the team arrived','People infected before the control work still fall ill after it.'],
   ['That the spraying caused the later fall','A falling curve after an intervention does not prove the intervention caused the fall.']],
  why:'Read who found each case before reading the shape. Active detection lifts the bars by finding people who would never have attended, so a rise in detected cases may reflect more intensive surveillance, more transmission, or both, and the count alone cannot tell them apart. Two more traps sit in this curve: people infected before the control work still fall ill afterwards, so a few days of continuing cases do not mean failure, and a falling curve afterwards does not prove the intervention caused the fall. Switch the view to notification date and the tallest week moves from days 0 to 6 across to days 7 to 13, on the same 23 patients, because reporting delay is not illness.',
  src:[['WHO technical handbook for dengue surveillance, outbreak prediction and response','']]},

 {w:'Hospital and district review, day 36',s:'Encik Hafiz is extubated and on the ward. Nine residents of the taman have been admitted, three with severe dengue, two to ICU. One has died. The outbreak began on day 4 and passed 30 days yesterday.',k:'many',q:'What follows from this meeting?',
  yes:['The locality now meets the hotspot definition, so control widens to 400 metres','Virus detection in mosquitoes is due, because a death has been reported in this locality','Ward and ICU bed planning for the rest of the outbreak','Telling the blood bank, while keeping to the transfusion indications','The death goes to mortality review, and a sample for serotype surveillance'],
  no:[['A case fatality rate of one in two, from the two ICU admissions','ICU admissions are the wrong denominator. A community case fatality rate uses notified cases in the locality over a defined period.'],['Prophylactic platelets for admitted patients, as the ward is busy','Workload is not an indication. Nothing about an outbreak changes when platelets are given.']],
  why:'A localised epidemic running beyond 30 days is a hotspot, and the 30 days run from the notification of the second qualifying case rather than from the index case, which moves breeding-site elimination and spraying out to 400 metres every seven days until it ends. Every locality reporting a dengue death needs VDiM, Virus Detection in Mosquito: adults are caught and tested, and a positive result brings further control work. Keep the four denominators apart. Community incidence is cases over population. Community case fatality is deaths over notified cases. ICU mortality is deaths over ICU admissions. The district is measured on the Dengue Outbreak Control Index, the share of outbreak localities controlled within two weeks, with a target of 95 per cent.',
  src:[['KKM iDengue, outbreak definitions','A localized epidemic lasting more than 30 days'],['KKM National Dengue Prevention and Control Strategic Plan 2022–2026','% lokaliti wabak dikawal dalam tempoh 2 minggu (DOCI)'],['KKM National Dengue Prevention and Control Strategic Plan 2022–2026','% VDiM dibuat bagi kes mati']],
  p:[[16,'Sentinel-based dengue virus serotype surveillance in Malaysia']]}],

 dbf:{
  out:'Encik Hafiz went home on day 38, weak but well. The taman’s outbreak was declared over six weeks after his notification. Nine of his neighbours were admitted and one died.',
  turn:'The two days between his arrival in the emergency department and his notification. Nothing the ICU did was wrong, and none of it reached the taman.',
  first:'His own case. A single notified case already obliges breeding-site elimination and spraying within 200 metres, and that work had not started.',
  early:'Day 4, at the emergency department. Notification there would have put the vector team in the taman before the second case was notified.',
  line:[['Day 0','Index case notified, two days late'],['Day 4','Second case notified 120 m away. The locality becomes an outbreak'],['Day 5','Active case detection and the premises inspection begin'],['Day 6','Three of four vector indices above target. Control work widens'],['Day 14','Two further cases notified. The outbreak is not controlled'],['Day 35','More than 30 days since the outbreak began on day 4, so the locality is a hotspot and the radius goes to 400 m'],['Day 36','The treating doctor reports a death, so VDiM is due']],
  read:'Treating one patient well matters. Stopping the next one from reaching your ICU needs the notification on the day you suspect it, surveillance in the taman, and control work that does not wait for a second case. A dengue death carries its own duty: the treating doctor notifies it to the district health office or the State Health Director as soon as possible, and the District Health Officer or Epidemiology Officer investigates it. That duty is printed in the 3rd edition of the CPG and in hospital policy, not in the 4th.'}}
})
