// Colour that means something on the pages you read (owner's decision, 31 Dec 2026).
// g do this, a careful: a limit or a condition, r avoid, b information. Only emphasis: no word or number is added, changed or moved.
// Pages where numbers are typed stay plain, because an empty box has no meaning yet. ux/tint-check.cjs holds this list to the pages.
const tint=(()=>{
 // Title: [colour, picture, words to stand out (|x gives another colour)]
 const cards={
  // Lines and tubes
  'Fast fluid':['g','bag','14G or 16G'],'Vasopressor':['a','gauge','under 2 hours','Watch closely'],
  'Central line':['g','body','with ultrasound','Avoid subclavian:|r'],'Arterial line':['b','pp','continuous BP','PPV'],
  'Platelets or FFP first?':['a','blood','Not routine','under 20 × 10⁹/L','above 2','30–60 minutes'],
  'Gastric tube':['g','','Through the mouth, not the nose.'],'Urinary catheter (CBD)':['b','jug','Consider early','0.5–1 mL/kg/h','discuss with your senior first|a'],
  // Initial investigations
  'Any suspected dengue, now':['g','kit','FBC','BFMP','Dengue rapid test','Glucose'],
  'Looks severe: add':['a','lac','Blood gas and lactate','LFT and AST','Renal profile','PT and aPTT','GXM','ECG','Troponin and CK'],
  'Could it be something else?':['b','bug','Blood culture','Leptospirosis test','Influenza or Covid-19 test','does not rule out a second infection|a'],
  'Chest X-ray':['a','lung','Not routine.'],
  // Pregnancy and anaesthesia
  'Timing and mode':['g','','defer elective delivery','Prefer vaginal delivery.'],'Dengue or HELLP?':['b','','can occur in both'],
  'Platelets and anaesthetic plan':['a','blood','>30','>50','Avoid routine prophylactic transfusion|r','does not establish an epidural threshold'],
  'Prepare for haemorrhage':['g','bleed','Crossmatch early','24–48 h postpartum'],
  // Respiratory support
  'Why is oxygen demand rising?':['b','lung','effusion, pulmonary oedema, ARDS and cardiac dysfunction'],
  'HFNC / NIV':['a','mask','protected airway and stable circulation','Avoid NIV|r','precludes HFNC|r'],
  'Review for intubation':['a','needle','immediate review irrespective of score'],'Invasive ventilation':['g','vent','4–8 mL/kg predicted body weight','below 30 cmH₂O'],
  // Acute liver failure and myocarditis
  'Trend liver function':['g','liver','AST/ALT with INR, glucose, lactate, renal function and mental state','Avoid hepatotoxic drugs.|r'],'MELD 15 or more':['a','','high risk of acute liver failure'],
  'N-acetylcysteine':['b','','May be considered','uncertain|a'],'Transplant centre discussion':['a','phone','INR ≥1.5','any hepatic encephalopathy','Discuss early'],
  'When shock persists':['a','heart','Consider cardiac involvement'],'Assess myocardial injury':['g','ecg','ECG, serial troponin, rhythm and echo','promptly with cardiology|a'],
  // High-risk patients. The picture is the one on the button that opened the card.
  'Beta-blocker':['a','','does not rule out shock','Discuss holding it with your senior'],'Thalassaemia':['a','','Do not rely on HCT|r','early packed red cells|g'],
  'Obesity':['b','','BMI above 27.5'],'Older adult':['a','','may be absent'],'Hypertension':['a','','usual values','relative hypotension'],
  'Diabetes':['g','','glucose, ketones, pH and osmolality'],'Cirrhosis':['a','','GI bleeding, hepatic decompensation and fluid tolerance','cumulative paracetamol exposure'],
  'CKD / ESKD':['a','','patient’s baseline','excretory capacity','Discuss renal support early'],'Heart failure':['a','','Tailor volume','only with overload and haemodynamic stability'],
  'Pregnancy':['g','','Admit confirmed cases.','obstetrics, anaesthesia, critical care and neonatal support'],
  // Medicines
  'Is this indicated?':['b',''],'Precautions and reassessment':['a','']}
 const tone={bad:'r',watch:'a',ok:'g',good:'g'}
 function stand(box,[words,k='']){
  const w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT)
  while(w.nextNode()){const t=w.currentNode,i=t.data.indexOf(words);if(i<0||t.parentElement.closest('mark,button,details,h2,h3,.origin'))continue
   const hit=t.splitText(i);hit.splitText(words.length);const m=document.createElement('mark');if(k)m.className='tk-'+k;hit.replaceWith(m);m.append(hit);return true}
  return false}
 function paint(box){
  const head=box.querySelector('h2,h3,h4,:scope>b'),name=head?.textContent.trim(),c=cards[name];if(!c)return
  box.classList.add('tint','tint-'+c[0]);c.slice(2).forEach(x=>stand(box,x.split('|')))
  const pick=box.closest('.rg')&&[...box.closest('.rg').querySelectorAll('.rgPicks button')].find(b=>b.textContent.trim().startsWith(name))?.querySelector('svg')?.outerHTML
  const pic=c[1]?tiles.pic(c[1]):pick||'';if(pic&&!head.querySelector('svg'))head.insertAdjacentHTML('beforeend',pic)}
 // The monitoring schedule is a list of times, so only the time stands out.
 function times(box){const p=box.querySelector('p'),t=p?.firstChild;if(t?.nodeType===3){const n=t.data.indexOf(' · ');stand(p,[n>0?t.data.slice(0,n):t.data])}}
 const homes=box=>box.classList.add('tint','tint-'+(tone[box.querySelector('[data-vd]')?.dataset.vd]||'b'))
 function run(){
  for(const e of document.querySelectorAll('.bpCards>section:not([data-tint]),.rgCard:not([data-tint]),.rgLine:not([data-tint]),.wdMeds>section:not([data-tint]),#medPanel>.medOpen:not([data-tint])')){e.dataset.tint='1';e.closest('#rgTimes')?times(e):e.parentElement.matches('.wdMeds')?homes(e):paint(e)}
  const d=$('doseNow'),act=d?.querySelector('.dcAct');if(d){const k=act?act.matches('.Review')?'a':'r':'b';if(!d.classList.contains('tint-'+k))d.className='doseNow tint tint-'+k}}
 run();new MutationObserver(run).observe(document.body,{subtree:true,childList:true})
 return {cards,run}
})()
