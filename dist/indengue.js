// What dengue and critical illness change for each drug (owner's request, 31 Dec 2026).
// Each line: [heading, kind of evidence, text, source]. The kind is always shown, so data from other patients is never read as dengue data.
// Source: a CPG printed page, 'meds' for the drug's own approved entry, or a key in from. No line gives a dose to prescribe. ux/doselist-check.cjs holds all 46 to this.
const inDengue=(()=>{
 const pmc=n=>'https://pmc.ncbi.nlm.nih.gov/articles/PMC'+n+'/'
 const from={
  para:['Vasikasin · Lancet Glob Health 2019','https://doi.org/10.1016/S2214-109X(19)30032-4'],
  onda:['Blake · ondansetron in liver impairment',pmc(1381558)],
  ino:['Inotropes and vasopressors · half-lives','https://karger.com/view-large/15736606'],
  vaso:['LITFL · vasoactive agents','https://litfl.com/inotropes-vasopressors-and-other-vasoactive-agents/'],
  icm:['Vasopressors in shock · Intensive Care Med 2018','https://dx.doi.org/10.1007/s00134-018-5242-5'],
  ster:['Cochrane · steroids in dengue 2014','https://doi.org/10.1002/14651858.CD003488.pub3'],
  pred:['Tam · prednisolone in early dengue 2012','https://pubmed.ncbi.nlm.nih.gov/22865871/'],
  nacw:['Acetylcysteine 200 mg/mL injection · SmPC','https://www.medicines.org.uk/emc/product/3447/smpc'],
  nac:['NAC in dengue liver injury · OFID 2026','https://academic.oup.com/ofid/article/13/7/ofag421/8726523'],
  loop:['Loop diuretics · review',pmc(4520883)],loopicu:['Loop diuretics in ICU · review',pmc(12185637)],alb:['Furosemide and albumin binding',pmc(9787406)],
  abx:['Antibiotics in critical illness · review',pmc(5606477)],
  cef:['Ceftriaxone in sepsis',pmc(3243010)],cefb:['Ceftriaxone binding in ICU',pmc(4574837)],
  pime:['Cefepime · Clin Pharmacokinet 2022',pmc(9345683)],pimeq:['Cefepime neurotoxicity · meta-analysis 2025','https://pubmed.ncbi.nlm.nih.gov/40523836/'],
  msd:['Merck Manual · blood products','https://www.merckmanuals.com/professional/hematology/transfusion-medicine/blood-products'],
  cryo:['Cryoprecipitate · review',pmc(4627369)],
  plt:['Lye · platelets in adult dengue 2017','https://pubmed.ncbi.nlm.nih.gov/28283286/'],pltr:['Platelet increment in dengue · trial','https://doi.org/10.1159/000354837'],
  aed:['Antiseizure drugs in ICU · Crit Care 2018','https://doi.org/10.1186/s13054-018-2066-1'],
  shock:['Anaesthetic drugs in haemorrhagic shock','https://scite.ai/authors/ezekiel-d-egan-MlLLZX'],prop:['Shock values · Anesthesiology 2004','https://asa2.silverchair.com/anesthesiology/article-split/101/3/567/9144/Shock-Values'],
  roc:['DailyMed · rocuronium label','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=818f7cc6-2c3f-1788-e053-2991aa0a4c6a'],rocd:['Drugs.com · rocuronium monograph','https://www.drugs.com/mmx/rocuronium-bromide.html'],
  ins:['Hyperkalaemia treatment · onset and duration','https://pmc.ncbi.nlm.nih.gov/articles/PMC4239780/table/Tab2'],
  met:['Metformin in kidney disease · review',pmc(8357762)],sgl:['SGLT2 inhibitor effects lasting longer',pmc(8577244)],
  biso:['Bisoprolol · product data','https://www.rxreasoner.com/substances/perindopril+bisoprolol/pharmacology'],
  asp:['StatPearls · perioperative anticoagulation','https://www.ncbi.nlm.nih.gov/books/NBK557590/'],nsaid:['StatPearls · platelet function after NSAIDs','https://www.statpearls.com/point-of-care/26985'],
  clop:['Antiplatelet agents · review',pmc(5891708)],doac:['Oral anticoagulants · review',pmc(3653565)],warf:['Dartmouth · drug half-lives','https://geiselmed.dartmouth.edu/radiology/anticoag/']}
 const leak='Leaking vessels spread this group of drugs into a larger volume, so blood levels fall.'
 const notes={
  0:[['Liver','Dengue trial','Standard doses raised AST and ALT more than placebo in adults with dengue.','para'],['Check','CPG','Stop or avoid it if liver enzymes are deranged.',34]],
  1:[['Kidney and liver','Meds entry','Lower daily limit when CrCl is 60 or less, or with severe liver impairment.','meds'],['Bleeding','Meds entry','Avoid if there is GI bleeding.','meds']],
  2:[['Liver','Liver patients','Half-life was 21 h with severe liver impairment, against 3.6 h in healthy people.','onda'],['Check','Meds entry','QT, potassium and magnesium before giving.','meds']],
  3:[['Wears off','Drug data','Half-life is about 2 min. BP can fall within minutes if the line stops.','ino'],['Rising dose','Meds entry','Look again for bleeding, leakage and a weak heart.','meds'],['Calcium','CPG, ICU data','Low calcium weakens the response to vasopressors.',67]],
  4:[['Wears off','Drug data','Half-life is under 5 min.','ino'],['Lactate','Meds entry','It can raise lactate and glucose. Assess flow as well as BP.','meds'],['Heart','CPG','May help when the heart is weak or output is low.',66]],
  5:[['Wears off','Drug data','Half-life is 10–20 min, longer than noradrenaline.','vaso'],['How it helps','ICU review','Tightens vessels by a different route from noradrenaline.','icm'],['When','CPG','Consider when noradrenaline is above about 0.2 microgram/kg/min and vessels are too relaxed.',66]],
  6:[['Wears off','Drug data','Half-life is about 2 min.','ino'],['Heart','CPG','May help with myocardial dysfunction or reduced cardiac output.',66]],
  7:[['Lasts','Drug data','Half-life is about 2.5 h. A fall in BP will not pass in minutes.','ino'],['Kidney','Drug data','Lasts longer in kidney failure.','ino'],['Beta-blocker','CPG','May be considered in patients on long-term beta-blockers.',66]],
  8:[['Dengue','Dengue trials','Steroid trials in dengue are few, low quality and inconclusive.','ster'],['Shock','Dengue trial','Early prednisolone did not reduce shock. The patients were aged 5–20, and the trial was not built to prove this.','pred']],
  9:[['Dengue shock','Dengue trials','The evidence for steroids in dengue shock is inconclusive.','ster'],['Check','Meds entry','Infection, glucose and sodium while it runs.','meds']],
  10:[['Platelets','CPG','It has not been shown to raise the platelet count or improve bleeding in dengue.',57],['Fluid and kidney','Meds entry','Count its volume. Review kidney and clotting risk first.','meds']],
  11:[['Marrow','Meds entry','Review marrow suppression before every dose.','meds'],['Also','Meds entry','Review infection, liver and kidneys before every dose.','meds']],
  12:[['Weight','Product labels','Counted up to 110 kg, the ceiling those labels use for paracetamol overdose. The CPG gives no ceiling.','nacw'],['Evidence','Dengue studies','No randomised trial in liver failure caused by infection. Two cohorts showed no clear survival benefit.','nac'],['Fluid','CPG','A low volume of diluent can be considered to avoid overload.',61],['Reaction','CPG','Anaphylactoid reactions happen in a very small percentage.',61]],
  13:[['Low albumin','Drug data','95–99% is carried on albumin.','alb'],['Adding albumin','ICU review','Studies are too weak to recommend giving albumin with it.','loopicu'],['Kidney','Drug data','Half-life is 1–1.5 h, and longer in advanced kidney disease.','loop'],['Phase','Meds entry','Review perfusion and phase before giving.','meds']],
  14:[['Leak','ICU, group data',leak,'abx'],['Kidney','ICU, group data','Acute kidney injury slows clearance of penicillins and similar drugs.','abx'],['Liver','Meds entry','Ask about jaundice with this drug before.','meds']],
  15:[['Leak','Sepsis data','It spreads into a larger volume, more so when sepsis is worse.','cef'],['Dose','Sepsis data','The study found no need to raise the dose for this.','cef'],['Kidney','ICU data','Less is bound to protein in ICU. Clearance of the free drug follows the kidney.','cefb']],
  16:[['Heart','Meds entry','Check QT, and correct what prolongs it.','meds'],['Liver','Meds entry','Review for liver injury.','meds']],
  17:[['Leak','ICU, group data',leak,'abx'],['Longer infusion','ICU review','Keeps the level up for longer.','abx'],['Kidney','ICU, group data','Acute kidney injury slows clearance.','abx'],['Salt','Meds entry','Count the sodium it brings.','meds']],
  18:[['Kidney','Drug data','85% leaves unchanged in urine. Half-life is 2–2.3 h when the kidneys work.','pime'],['Brain','Pooled studies','Kidney impairment is the main risk for confusion or seizures from it.','pimeq'],['Low albumin','Drug data','Only about 20% is bound to protein.','pime']],
  19:[['Leak','ICU, group data',leak,'abx'],['Kidney','ICU, group data','Acute kidney injury slows clearance.','abx'],['Valproate','Meds entry','Check if the patient takes it.','meds']],
  20:[['Expect','Average adult','One unit raises Hb by about 1 g/dL and HCT by about 3%.','msd'],['HCT','Meds entry','Read HCT and perfusion together.','meds']],
  21:[['Holds','Product data','All clotting factors, but no platelets.','msd'],['Lab result alone','CPG','Do not correct a lab result alone when there is no significant bleeding.',56],['Volume','Meds entry','Recheck clotting and look for congestion.','meds']],
  22:[['Holds','Product data','Concentrated fibrinogen, with factor VIII, factor XIII and von Willebrand factor.','cryo'],['Lab result alone','CPG','Do not correct a lab result alone when there is no significant bleeding.',56]],
  23:[['Prevention','Dengue trial','Bleeding in 21% with platelets and 26% without, not a significant difference. Malaysia and Singapore, platelets 20 or less.','plt'],['Response','Dengue trial','Almost half showed no response to a high dose.','pltr']],
  24:[['Fluid','Arithmetic','At 40 mmol/L, every 20 mmol brings 500 mL of fluid.','meds'],['Kidney','Meds entry','Check urine and kidney function before each replacement.','meds'],['Insulin','Drug data','Insulin moves potassium into cells and lowers it further.','ins']],
  25:[['Kidney','Meds entry','Review renal clearance first.','meds'],['With','Meds entry','Check calcium, potassium and ECG with it.','meds'],['Dengue','CPG','Monitor magnesium routinely in hospital.',67]],
  26:[['Pressor','CPG, ICU data','Low calcium weakens the heart and vessel response to vasopressors.',67],['Dengue','CPG','Low calcium was associated with more severe dengue.',67],['Check','Meds entry','Use ionised calcium.','meds']],
  27:[['Fluid','Meds entry','This example brings 500 mL over 12 h.','meds'],['Dengue','CPG','Low phosphate was associated with more severe dengue.',67],['Kidney','Meds entry','Review kidney function, sodium load and calcium.','meds']],
  28:[['Lasts','Drug data','Half-life is 12–18 h.','aed'],['Low albumin','Drug data','About 91% is bound to protein.','aed']],
  29:[['Kidney','Drug data','About 66% leaves through the kidney. Adjust later doses.','aed'],['Low albumin','Drug data','Less than 10% is bound to protein.','aed']],
  30:[['Low albumin','ICU review','About 90% is bound. With low albumin the total level can look low while the free level is enough or high.','aed'],['Check','ICU review','Use a free level if you can.','aed'],['Overshoot','ICU review','Its breakdown saturates. A small extra dose can raise the level a lot.','aed']],
  31:[['Shock','Bleeding shock','For most induction drugs, the same dose gives a higher level in shock.','shock'],['After fluid','Bleeding shock','This mostly reverses after resuscitation.','shock']],
  32:[['Shock','Bleeding shock','Levels change little in shock, unlike other induction drugs.','shock']],
  33:[['Shock','Animal study','Pigs in bleeding shock needed only 10–20% of the usual dose.','prop'],['After fluid','Animal study','About half the usual dose, even after good resuscitation.','prop']],
  34:[['Starts','Drug data','About 1 min after 1.2 mg/kg, and 1.8 min after 0.6 mg/kg.','rocd'],['Liver','Cirrhosis','0.6 mg/kg lasted 60 min, against 42 min with a normal liver.','roc'],['Kidney','Drug label','Average duration is not longer, but it varies from 22 to 90 min.','roc'],['Sedation','Meds entry','Keep sedation and analgesia going while the block lasts.','meds']],
  35:[['Also avoid','Meds entry','If susceptible to malignant hyperthermia.','meds']],
  36:[['Potassium','Drug data','A bolus starts moving potassium into cells in 15–30 min and can last 6–8 h.','ins'],['Fluid','CPG','DKA or HHS sets the fluid. With leakage alone, use clinical assessment.',76]],
  37:[['Fluid','Arithmetic','200 mL gives 20 g of glucose. Count it in the balance.','meds'],['Recheck','Meds entry','Glucose can fall again. Review insulin exposure.','meds']],
  38:[['Kidney','Drug data','Half-life rises from 3 h to 4.5–13 h in chronic kidney failure.','met'],['Lactate','CPG','It may cause lactic acidosis with dehydration or liver dysfunction.',76]],
  39:[['Lasts','Case reports','Effects can continue after the drug should have cleared.','sgl'],['Ketones','Meds entry','Ketoacidosis can happen with normal glucose.','meds']],
  40:[['Heart rate','CPG','It can hide tachycardia. A normal rate does not rule out shock.',76],['Lasts','Drug data','Bisoprolol: half-life 10–12 h, about 17 h in heart failure.','biso']],
  41:[['Kidney','CPG','They increase the risk of kidney injury and hypovolaemia.',76],['Check','Meds entry','BP, potassium, creatinine and hydration before restarting.','meds']],
  42:[['Lasts','Drug data','The effect stays for the life of the platelet, 8–9 days.','asp'],['Dengue','CPG, one cohort','Continuing long-term antiplatelets was not linked to more transfusion or DHF.',32]],
  43:[['Lasts','Drug data','The effect stays for the life of the platelet, about 7–9 days.','clop'],['Dengue','CPG, one cohort','Continuing long-term antiplatelets was not linked to more transfusion or DHF.',32]],
  44:[['Kidney','Drug data','Rivaroxaban: 66% through the kidney, half-life 9–13 h. Apixaban: about 25%, 8–15 h.','doac'],['Warfarin','Drug data','Half-life is about 40 h.','warf'],['Monitor','CPG','Watch closely. May need hospital referral.',32]],
  45:[['Lasts','Drug data','Ibuprofen and diclofenac: platelet function is normal after about 24 h. Others can take 3 days.','nsaid'],['Dengue','CPG','NSAIDs should not be used in dengue.',34]]}
 // quiet: the drug page carries one Sources line for the whole page, so the note list gives none (owner, 1 Jan 2027).
 function html(id,keep,quiet){
  const list=notes[id].filter(keep||(()=>true)),seen=[]
  for(const [,,,s] of list)if(!seen.includes(s))seen.push(s)
  const link=s=>typeof s==='number'?'<a href="./cpg-2026.pdf#page='+(s+22)+'" target="_blank" rel="noopener">CPG p. '+s+'</a>':s==='meds'?'':'<a href="'+from[s][1]+'" target="_blank" rel="noopener">'+from[s][0]+'</a>'
  return '<dl class="idList">'+list.map(([h,k,t])=>'<div><dt>'+h+'</dt><dd>'+t.trim()+' <small>'+k+'</small></dd></div>').join('')+'</dl>'+(!quiet&&seen.some(s=>s!=='meds')?'<div class="idFrom"><span>Sources</span>'+seen.map(link).join('')+'</div>':'')}
 return {notes,from,html}
})()
