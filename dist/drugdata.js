// What a doctor needs on a drug page besides the dose: what may share the line, interactions, PK, PD and the physical properties (owner's request, 31 Dec 2026).
// Every line is from the drug's own label or a named study. Nothing is carried over from another drug. Where no study was found, the row says so.
// ux/drugpage-check.cjs holds every line to a source and keeps the dose out of this file.
const drugData=(()=>{
 const from={
  nor:['Norepinephrine bitartrate · DailyMed label','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=39cda6c6-3857-4028-80cf-aef135f8c7e6'],
  adr:['Adrenalin · FDA label','https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/204640Orig1s022lbl.pdf'],
  vas:['Vasopressin injection · label','https://drugcentral.org/label/0ab267f4-9ec9-44fd-8521-f975074667d9/view'],
  vasp:['Vasostrict · FDA label','https://www.accessdata.fda.gov/drugsatfda_docs/label/2014/204485s000lbl.pdf'],
  vst:['Vasopressin stability in saline · study','https://pmc.ncbi.nlm.nih.gov/articles/PMC9986564/'],
  dob:['Dobutamine injection · label','https://drugcentral.org/label/9794e9d0-c8b7-4d18-8cd1-15cc4f2a9a55/view'],
  dobd:['Dobutamine in 5% dextrose · FDA label','https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/020201Orig1s047lbl.pdf'],
  mil:['Milrinone lactate injection · label','https://labeling.pfizer.com/ShowLabeling.aspx?id=7388'],
  ysite:['Y-site compatibility in a cardiac ICU · study','https://pmc.ncbi.nlm.nih.gov/articles/PMC6631097/']}
 // no: do not mix. yes: may share. ask: no data found.
 const facts={
  3:{line:{no:[['Alkalis, including sodium bicarbonate. Also iron salts and oxidising agents','nor'],['Blood or plasma. Give them in a separate line','nor']],
    yes:[['Glucose 5%, or saline with glucose 5% added. Glucose protects it from oxidation, so saline alone is not recommended','nor'],['Furosemide. Compatible for 4 h at 16 and 100 micrograms/mL in one ICU study','ysite']],
    ask:[['Other infusions. No study found for this app','']]},
   inter:[['MAO inhibitor','Severe, prolonged hypertension. Linezolid counts','nor'],['Tricyclic','Severe, prolonged hypertension with amitriptyline, imipramine and the rest','nor'],['Volatile agent','Ventricular tachycardia or fibrillation with isoflurane, sevoflurane, desflurane. Watch the rhythm','nor'],['Insulin','It lowers insulin sensitivity and raises glucose. Expect to adjust','nor']],
   pk:[['Starts','Steady level in 5 min','nor'],['Stops','The pressor effect ends 1–2 min after the infusion stops','nor'],['Half-life','About 2.4 min','nor'],['Spreads','Volume of distribution 8.8 L. 25% bound to protein','nor'],['Cleared','3.1 L/min, by COMT and MAO in the liver and other tissues, to inactive metabolites','nor'],['Crosses','The placenta, but not into the brain','nor']],
   pd:[['Acts on','Alpha and beta-1 receptors','nor'],['Heart rate','The rise in pressure can slow the heart by reflex, with a larger stroke volume','nor'],['Tissue','Gangrene has followed long or high-dose infusions, and vascular disease adds to the risk','nor'],['Leaks out','Infiltrate with phentolamine 5–10 mg in 10–15 mL saline through a fine needle, best within 12 h','nor'],['Stopping','Taper it. An abrupt stop can drop the pressure','nor']],
   chem:[['pH','3.0 to 4.5','nor'],['Contains','Sodium metabisulfite, up to 0.2 mg a vial. It can set off an allergic reaction','nor'],['Look','Discard it if pink, darker than slightly yellow, or if anything has settled','nor'],['Keep','The diluted bag lasts 24 h at room temperature, away from light','nor']]},
  4:{line:{no:[['Blood or plasma. Give them in a separate line','adr']],
    yes:[['Glucose 5%, or glucose with saline. Saline alone is not recommended','adr'],['Furosemide. Compatible for 4 h at 16 and 100 micrograms/mL in one ICU study, though the pH drifted with the weaker furosemide','ysite']],
    ask:[['Other infusions. No study found for this app','']]},
   inter:[['Weakened by','Alpha blockers, nitrates, diuretics, antihypertensives, ergot alkaloids, phenothiazines','adr'],['Strengthened by','Beta blockers, tricyclics, MAO inhibitors, COMT inhibitors, clonidine, doxapram, oxytocin, levothyroxine','adr'],['Rhythm','Beta blockers, halothane and other halogenated agents, antihistamines, thyroid hormone, diuretics, digoxin, quinidine all add to the arrhythmia risk','adr'],['Potassium','Falls further with potassium-losing diuretics, corticosteroids and theophylline','adr']],
   pk:[['Starts','Pressure rises in under 5 min. Steady level in 10–15 min','adr'],['Stops','The effect fades within 15 min','adr'],['Half-life','Under 5 min','adr'],['Cleared','By MAO and COMT to inactive VMA. Liver 32%, kidney 25%, muscle 20%, gut 12%','adr'],['Weight','Heavier patients clear it faster, reaching a lower level','adr']],
   pd:[['Acts on','Alpha and beta receptors, without selecting','adr'],['Low rate','Beta-2 widens vessels, so resistance and the diastolic pressure can fall','adr'],['High rate','Alpha-1 takes over and the diastolic pressure rises','adr'],['Glucose and lactate','Both rise: more glycogen breakdown, less uptake, less insulin released','adr'],['Kidney','It narrows renal vessels, so urine can fall','adr'],['Leaks out','Infiltrate with phentolamine 5–10 mg in 10–15 mL saline. Blanching along the vein can appear without a leak','adr']],
   chem:[['pH','2.2 to 5.0','adr'],['Contains','Sodium metabisulfite 0.457 mg/mL. The multi-dose vial also holds chlorobutanol','adr'],['Look','Air and light turn it pink, then brown. Do not use it coloured or cloudy','adr'],['Keep','Diluted: 4 h at room temperature, or 24 h in a fridge','adr']]},
  5:{line:{yes:[['Saline 0.9% or glucose 5%, diluted to 0.1 or 1 unit/mL','vas'],['Furosemide. Compatible for 4 h at 1 unit/mL in one ICU study','ysite'],['Saline holds it: no precipitate at 0.4 and 1 unit/mL in a stability study','vst']],
    no:[],ask:[['Other infusions. No study found for this app','']]},
   inter:[['Catecholamine','The pressor effects add up','vasp'],['Indomethacin','More than doubles how long its effect on resistance and output lasts','vas'],['Ganglionic blocker','A larger rise in mean pressure','vas'],['SIADH drugs','A larger pressor response. Drugs causing diabetes insipidus give a smaller one','vasp']],
   pk:[['Starts','Peak pressor effect within 15 min. Steady level after 30 min','vas'],['Stops','The effect fades within 20 min','vas'],['Half-life','10 min or less at shock infusion rates','vas'],['Spreads','Volume of distribution 140 mL/kg. It does not bind to protein','vas'],['Cleared','Cut up by serine protease, carboxypeptidase and disulfide oxido-reductase','vas'],['Pregnancy','The placenta makes vasopressinase, so clearance climbs through pregnancy and returns to normal about 2 weeks after delivery','vas']],
   pd:[['Acts on','V1a receptors on vessel muscle, a route that does not need catecholamines','vas'],['Keeps working','No tachyphylaxis or tolerance has been reported','vas']],
   chem:[['pH','3.4 to 3.6','vas'],['Contains','Chlorobutanol 0.5% in the multi-dose vial. Do not use it in chlorobutanol allergy','vas'],['Strength','20 units/mL in the vial, so it is always diluted','vas']]},
  6:{line:{no:[['Sodium bicarbonate 5% or any strongly alkaline solution','dob'],['Any other drug in the same bag, and do not run it with an alkaline infusion','dob'],['A diluent holding both sodium bisulfite and ethanol','dob'],['Blood, through a set carrying a glucose solution','dobd']],
    yes:[['Glucose 5%, saline 0.9%, glucose with saline, or Ringer’s lactate, diluted to at least 50 mL','dob']],
    ask:[['Other infusions. No study found for this app','']]},
   inter:[['Beta blocker','Can cancel its effect','dob'],['Volatile agent','Cyclopropane and halothane raise the risk of arrhythmia and hypertension','dob'],['MAO inhibitor, tricyclic','The same risk','dob'],['Digoxin','Give it first in atrial fibrillation with a fast ventricular rate','dob']],
   pk:[['Starts','1–2 min, with the full effect of a rate up to 10 min later','dob'],['Half-life','2 min','dob'],['Cleared','Methylation of the catechol ring and conjugation','dobd']],
   pd:[['Acts on','Beta-1 receptors, directly','dob'],['Potassium','Can fall a little, rarely to a low level. Check it','dob'],['Pressure','A patient with hypertension can have an exaggerated pressure rise','dobd']],
   chem:[['pH','2.5 to 5.5, usually about 3.3','dob'],['Contains','Sodium metabisulfite, which can set off an allergic reaction','dob'],['Look','A pink colour is slight oxidation and deepens with time, without losing strength','dobd'],['Keep','Use the diluted bag within 24 h. It is oxygen sensitive','dob']]},
  7:{line:{no:[['Furosemide. It goes milky at once where the two meet, so never through the same line','mil'],['A three-drug mix with furosemide clouded immediately in an ICU study','ysite']],
    yes:[['Saline 0.9%, saline 0.45% or glucose 5%, diluted to 200 micrograms/mL','mil']],
    ask:[['Other infusions. No study found for this app','']]},
   inter:[['Reported safe','Digoxin, lidocaine, quinidine, hydralazine, prazosin, nitrates, diuretics, captopril, heparin, warfarin, diazepam, insulin and potassium. The label calls this limited experience','mil'],['Potassium','Correct a low potassium before or during the infusion','mil']],
   pk:[['Half-life','2.3 h after a bolus, 2.4 h on an infusion. A fall in pressure will not pass in minutes','mil'],['Spreads','Volume of distribution 0.38–0.45 L/kg. About 70% bound to protein','mil'],['Cleared','0.13–0.14 L/kg/h, mostly unchanged by the kidney','mil'],['Kidney','The label slows the rate as clearance falls: 0.43 at CrCl 50, down to 0.2 micrograms/kg/min at CrCl 5','mil']],
   pd:[['Acts on','Phosphodiesterase-3. It strengthens the heart and widens vessels','mil'],['Works in','5–15 min','mil'],['Numbers','At 0.5 micrograms/kg/min: cardiac index up 38%, wedge pressure down 23%, resistance down 21%','mil'],['Pressure','Mean pressure fell up to 5% at the lower rates and 17% at 0.75 micrograms/kg/min','mil'],['Rhythm','Ventricular arrhythmia in 12.1%, hypotension in 2.9%, low potassium in 0.6%','mil']],
   chem:[['pH','3.2 to 4.0','mil'],['Contains','Dextrose 47 mg/mL in the vial, as the lactate salt','mil'],['Strength','1 mg/mL in the vial, diluted to 200 micrograms/mL','mil']]}}
 return {facts,from}
})()
