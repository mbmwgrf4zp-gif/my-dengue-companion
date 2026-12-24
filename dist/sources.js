// The one Back button. Its movement and the phone's back are in exit.js.
const chevron='<svg class="bkArrow" aria-hidden="true" viewBox="0 0 12 18"><path d="M10 2 3 9l7 7"/></svg>'
const redCells='<svg class="bkCells" aria-hidden="true" viewBox="0 0 96 40"><g><ellipse cx="14" cy="12" rx="8" ry="5.4"/><ellipse cx="14" cy="12" rx="3.5" ry="2"/></g><g><ellipse cx="30" cy="28" rx="8" ry="5.4"/><ellipse cx="30" cy="28" rx="3.5" ry="2"/></g><g><ellipse cx="6" cy="24" rx="6.5" ry="4.6"/><ellipse cx="6" cy="24" rx="3" ry="1.7"/></g></svg>'
// The button. Journey pages (the vessel) get red cells; every other page gets the arrow alone.
const backButton=(js,{cells=false,label='Back',name=''}={})=>'<button type="button" class="bk'+(cells?' cells':'')+(name?' '+name:'')+'" data-back onclick="'+js+'">'+(cells?redCells:'')+chevron+'<span>'+label+'</span></button>'
// Printed pages in the fourth edition. Numeric keys follow the bundled PDF.
const evidence={
19:['Algorithm 1 · p. xiv · Rec. 7, p. 45','Group B2 (warning signs without shock) includes oral and IV intake in the 48-hour allowance. The weight cap is 70 kg.'],
20:['Algorithm 2 · p. xv','In compensated shock, reassess perfusion after fluid. In the non-response branch compare HCT with baseline using the 20% change threshold.'],
21:['Algorithm 3 · p. xvi','In hypotensive shock, reassess after resuscitation. Interpret the HCT change together with the clinical response.'],
22:['Algorithm 4 · p. xvii','Persistent shock warrants haemodynamic review and POCUS for potentially overlapping causes.'],
32:['§4.2.2 · p. 10','Review warning signs as fever settles, usually on days 3–7. Assess for shock separately.'],
33:['§4.2.3 · pp. 10–11','Returning appetite and diuresis help identify recovery.'],
66:['§9.3.2 · pp. 44–46','Include oral intake when adjusting IV fluid in Group B2 (warning signs without shock).'],
70:['Table 13 · p. 48 · Rec. 16, p. 79','For BMI above 27.5, adjusted weight adds 40% of the difference between actual and ideal weight to ideal weight. The extreme BMI prompt is an app reminder.'],
71:['Table 14 · p. 49','Compare peripheral perfusion, vital signs, mental state and urine output over time.'],
74:['Figure 13 · p. 52','Choose a dynamic test suited to the patient. With passive leg raising, a rise in cardiac output or stroke volume of at least 10% suggests responsiveness.'],
75:['Rec. 8 · pp. 52–53','Assess both fluid responsiveness and tolerance. Look for pulmonary or venous congestion.'],
76:['§9.4.2 · pp. 54–55','Assess visible bleeding and possible concealed loss in the context of perfusion.'],
77:['§9.4.2 · pp. 54–55','Consider concealed bleeding when the HCT and response to resuscitation do not fit the expected pattern.'],
78:['§9.4.2(e) · p. 56 · Rec. 9, p. 57','For significant bleeding, the packed cell dose is 5–10 mL/kg. Review fibrinogen and clotting times for component support. Include transfusions in fluid intake.'],
79:['Rec. 9 · p. 57','Avoid routine prophylactic platelet transfusion. Review bleeding and procedure-specific indications.'],
ob:['§10.1 · pp. 70–73 · Rec. 11','Individualise obstetric care with the relevant clinical teams.'],
81:['§9.4.3 · p. 59','Review concurrent organ involvement and perfusion.'],
83:['Liver involvement · p. 61','Assess the severity of liver injury and associated organ dysfunction.'],
84:['Cardiac involvement · pp. 61–62','Consider myocardial involvement in persistent shock.'],
85:['HLH · pp. 62–63','HScore supports assessment. Early disease may evolve despite a low initial score.'],
neuro:['Neurological involvement · pp. 63–64','Consider neurological complications and reversible systemic causes of altered consciousness.'],
86:['Myositis · p. 64','Muscle involvement can progress to rhabdomyolysis.'],
87:['§9.5.1 · pp. 64–65 · Rec. 10, p. 69','Review respiratory support requirements and lung protection.'],
88:['§9.5.3 · pp. 66–67','Review renal function, urine output and fluid balance together.'],
89:['§9.4.1 and §9.5.4 · pp. 53–54, 67','The app groups metabolic and perfusion checks for bedside review.'],
106:['§13 · p. 84','Review clinical recovery, oral intake, urine output and laboratory trends together before discharge.'],
visco:['§9.4.2(d) · pp. 55–56','Evidence for viscoelastic testing in dengue is limited.'],
pbm:['Consensus on Patient Blood Management · intraoperative algorithm','Test patterns are adapted for review only. Use local assay limits.','MOH'],
ffp:['§3.3.1 · p. 42','General adult plasma dose of 10–20 mL/kg. Check the dengue indication separately.','MOH'],
cryo:['§3.3.2 · p. 43','Adult reference of ten units. Check the local pool size.','MOH'],
plt:['§3.2.1 · p. 37','Adult reference of four to six random donor concentrates.','MOH'],
shock:['ESICM shock and haemodynamic monitoring guidelines · 2025','Integrate serial perfusion, cardiac function and response to interventions.','ICU'],
line:['Arterial waveform review · PMC11297833','Check the signal and damping before interpreting pressure trends.','ICU'],
vent:['Respiratory mechanics · bedside interpretation','Review peak and plateau pressures with ventilator settings and patient effort.','ICU'],
echo:['Haemodynamic monitoring · PMC12519902','Interpret flow and ultrasound findings in the clinical context.','ICU'],
lung:['Lung ultrasound · PMC8411676','Interpret the distribution of B-lines with other clinical findings.','ICU'],
score:['HScore · Fardet et al. 2014 · PMID 24782338','Sum the nine weighted items. The app shows minimum and maximum totals for missing items. The 169 threshold comes from the adult study.','CALC'],
hlh:['HLH-2004 · Henter et al. 2007 · Adult TG threshold per La Rosée et al., Blood 2019, Table 1','Count fulfilled criteria out of eight. Molecular diagnosis is a separate route.','CALC'],
bp:['Pulse pressure','Systolic minus diastolic pressure in mmHg.','CALC'],
day:['Illness day','The calendar date of symptom onset counts as day one.','CALC'],
fluid:['Fluid arithmetic','Maintenance, and warning signs without shock, use a 70 kg maximum (CPG §9.3.2, Algorithm 1). Shock and custom arithmetic use the selected fluid weight without this cap. For hourly rates multiply by hours to obtain volume.','CALC'],
product:['Component volume','Each limit in mL/kg multiplied by the selected weight in kg.','CALC'],
balance:['Recorded balance','Recorded intake minus recorded output. Only entries in the app are counted.','CALC'],
delta:['Change over time','Current minus previous. Relative change uses the previous value as denominator. For shock HCT use the baseline.','CALC'],
hct:['HCT change','Relative change is 100 × (new − baseline) / baseline. The absolute difference uses percentage points.','CALC'],
urine:['Urine output','Divide measured mL by collection hours and the selected weight in kg.','CALC'],
gas:['P/F ratio','PaO₂ divided by FiO₂ expressed as a fraction.','CALC'],
lac:['Lactate change','100 × (current − previous) / previous.','CALC'],
drive:['Driving pressure','Plateau pressure minus PEEP in cmH₂O.','CALC'],
ppv:['Pulse pressure variation','100 × (maximum − minimum) / mean of the two pulse pressures.','CALC'],
flow:['Relative flow change','100 × (after − before) / before.','CALC']
}
function badge(key,adapt=false){
 const [ref,note,type='CPG']=evidence[key]
 const doc=type==='CPG'?'Malaysia · Management of Dengue in Adults, 4th ed.':type==='MOH'?(key==='pbm'?'MOH Malaysia':'National Blood Centre · Handbook on Clinical Use of Blood, 2020'):''
 return '<details class="origin '+type+'"><summary>'+type+(adapt?' · Adapted':'')+'</summary><span>'+(doc?doc+'<br>':'')+'<b>'+ref+'</b><br>'+note+'</span></details>'
}
const icuKeys=['line','shock','vent',74,'echo',74,88,'shock']
function noteKey(p,id){
 if(['b2','warning'].includes(id))return 32
 if(['balance','overload'].includes(id))return 75
 if(['neuro','neuroCheck'].includes(id))return 'neuro'
 if(['metabolic','metabolicCheck'].includes(id))return 89
 return p
}
