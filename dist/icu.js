const rounds=[]
const getSections=()=>[
['Perfusion & arterial line','time:Assessment (MYT):datetime-local;phase:Clinical phase:Uncertain|Febrile|Critical|Recovery;'+bp+';map:Measured MAP (mmHg);cvp:CVP (mmHg);wave:Arterial waveform:Unchecked|Adequate|Overdamped|Underdamped|Artefact;zero:Level and zero checked:Unknown|Yes|No;rhythm:Rhythm:Unknown|Regular|Irregular;press:Vasoactive support:Unknown|None|Stable|Increasing|Decreasing;na:Noradrenaline (µg/kg/min);skin:Peripheries:Unknown|Warm|Cool|Mottled;'+yes('shock:Suspected shock;bleed:Major bleeding;mental:Altered consciousness')+';'+hct,'Check line position, transducer level, zero and fast-flush response. Damping can distort pulse pressure and waveform-derived indices.'],
['ABG & oxygen delivery','ph:Arterial pH;co2:PaCO₂ (mmHg);o2:PaO₂ (mmHg);fio:FiO₂ (%);bic:HCO₃ (mmol/L);be:Base excess (mmol/L);lac:Lactate (mmol/L);prior:Previous lactate (mmol/L);interval:Time between samples (h);hb:Hb (g/dL);sat:SaO₂ (%);scv:ScvO₂ (%);ven:Central venous PCO₂ (mmHg)','Use contemporaneous gases and FiO₂. Lactate can also rise with adrenergic stimulation or impaired hepatic clearance.'],
['Ventilation & mechanics','vent:Ventilation:Unknown|Passive controlled|Assisted or triggering|Spontaneous;vt:Exhaled VT (mL);pbw:Confirmed predicted weight (kg);rr:Respiratory rate (/min);peak:Ppeak (cmH₂O);plat:Pplat (cmH₂O);peep:Total PEEP (cmH₂O);hold:Valid passive plateau hold:Unknown|Yes|No;'+yes('dist:Respiratory distress;oxy:Increasing oxygen requirement'),'Use predicted weight for VT. In constant-flow volume control, a widening peak–plateau gap suggests higher resistance. Review tube, secretions and bronchospasm. A rise in plateau pressure needs lung and chest wall assessment.'],
['PPV, SVV & FloTrac','ppv:Monitor PPV (%);pmax:Maximum pulse pressure (mmHg);pmin:Minimum pulse pressure (mmHg);svv:FloTrac SVV (%);co:CO (L/min);ci:CI (L/min/m²);sv:SV (mL);svi:SVI (mL/m²);svr:SVR (dyn·s·cm⁻⁵);svri:SVRI (dyn·s·cm⁻⁵·m²);'+yes('stiff:Reduced compliance;abd:Raised abdominal pressure;open:Open chest;ratio:High RR relative to HR;small:Low tidal volume;vaso:Rapid vascular tone change'),'Use respiratory extrema from the same valid arterial tracing. Record monitor values manually. Check FloTrac trends against echo and perfusion when vascular tone changes.'],
['Echo & fluid tolerance','lv:LV systolic function:Unknown|Hyperdynamic|Preserved|Reduced;rv:RV dysfunction:Unknown|Yes|No;dil:RV dilatation:Unknown|Yes|No;vti:LVOT VTI (cm);ivcmax:IVC maximum (mm);ivcmin:IVC minimum (mm);eff:Pericardium:Unknown|No effusion|Effusion|Possible tamponade;'+yes('lines:Diffuse bilateral B-lines;pleura:Pleural effusion;asc:Ascites;vein:Venous congestion;edema:Pulmonary oedema suspected'),'Pleural effusions and ascites can reflect dengue plasma leakage despite intravascular depletion. Avoid decisions based on IVC size, CVP or a single lung finding.'],
['Dynamic response','test:Manoeuvre:Select|Passive leg raise|Fluid challenge|End-expiratory occlusion;method:Paired measure:Select|LVOT VTI (cm)|CO (L/min)|SV (mL);before:Baseline;after:Post-manoeuvre;valid:Comparable measurements:Unknown|Yes|No;given:Challenge delivered (mL);mins:Challenge duration (min)','Compare the same signal under comparable conditions. Review test-specific thresholds. A positive flow response alone does not establish a need for fluid. Log delivered volumes separately under Fluids.'],
['Urine & measured balance',urine+';creat:Creatinine (µmol/L);'+yes('rrt:Renal replacement therapy;diur:Recent diuretic;block:Collection unreliable or obstructed'),'Measured balance includes all entries in Fluids. Enter urine there once for balance. The timed urine sample here only calculates output.'],
['Clinical synthesis','need:Hypoperfusion:Uncertain|Present|Absent;resp:Fluid responsiveness:Indeterminate|Likely|Unlikely;tol:Fluid tolerance:Uncertain|Limited|Preserved;cause:Leading concern:Undetermined|Plasma leakage|Bleeding|Myocardial dysfunction|Vasoplegia or sepsis|Obstruction|Mixed shock;action:Since last assessment:Unspecified|Observation|Fluid given|Blood given|Vasoactive change|Ventilation change|Renal support|Other','These are clinician assessments. Review new instability, possible bleeding, myocardial dysfunction and mixed shock before further fluids.']
]
function icuForm(){return getSections().map(([title,str,help],i)=>'<details class=icu '+(!i?'open':'')+'><summary>'+title+'</summary>'+guides.link(i)+(i===4?guides.link(12):'')+fields(str).replace('id=be type=number step=any min=0 inputmode=decimal','id=be type=number step=any inputmode=text')+'<p>'+help+'</p>'+badge(icuKeys[i],true)+'<div id=out'+i+'></div></details>').join('')+'<div class=row>'+button('Record ICU review','saveICU()')+'<button onclick="if(confirm(\'Clear current observations for reassessment? Recorded reviews will remain.\'))fresh()">Reassess</button></div><div id=icuStatus></div>'+box('ICU timeline','<div id=timeline></div>')}
function icuCalc(){
let f=facts(),l=ledger(),pos=k=>n(k)>0?n(k):NaN
let pf=n('fio')>=21&&n('fio')<=100?100*pos('o2')/n('fio'):NaN,delta=n('interval')>0?100*(n('lac')-pos('prior'))/pos('prior'):NaN
let vt=pos('vt')/pos('pbw'),dp=n('vent')===1&&yn('hold')&&n('plat')>n('peep')&&!(n('peak')<n('plat'))?n('plat')-n('peep'):NaN
let ppv=n('pmax')>=pos('pmin')?200*(n('pmax')-n('pmin'))/(n('pmax')+n('pmin')):NaN
let change=yn('valid')&&n('method')>0&&n('test')>0?100*(pos('after')-pos('before'))/pos('before'):NaN
let limits=[]
if(n('wave')!==1||!yn('zero'))limits.push('arterial signal unverified or abnormal')
if(n('vent')!==1)limits.push('passive ventilation unconfirmed')
if(n('rhythm')!==1)limits.push('regular rhythm unconfirmed')
for(let k of ['small','stiff','rv','abd','open','ratio'])if(yn(k)!==false)limits.push(names[k]+(yn(k)?'':' unknown'))
if(vt<8&&!yn('small'))limits.push('VT below 8 mL/kg predicted weight')
if(!isFinite(vt))limits.push('VT per predicted weight unavailable')
let risks=['oxy','lines','vein','edema','rv','dil','dist'].filter(yn).map(k=>names[k])
if(n('tol')===1)risks.push('limited tolerance')
return {f,l,pf,delta,vt,dp,ppv,change,limits,risks}}
function renderICU(metric,msg){
let {f,l,pf,delta,vt,dp,ppv,change,limits,risks}=icuCalc()
let log=(i,s)=>$('out'+i).innerHTML='<div class=tip>'+s+'</div>'
metric('MAP',fmt(n('map')),'mmHg · measured');metric('Lactate',fmt(n('lac'),2),'mmol/L');metric('Flow change',fmt(change),'% · paired test');metric('Urine',fmt(f.u,2),'mL/kg/h');metric('P/F ratio',fmt(pf,0),'mmHg');metric('Balance',events.length?fmt(l.a-l.o):'–','mL · recorded entries')
if(n('eff')===3||yn('edema')||n('need')===1||n('press')===3)msg('Urgent haemodynamic review. Check mechanism of shock and respiratory status.','alert')
if(risks.length)msg('Review fluid tolerance · '+risks.join(', ')+(change>0?'. Flow increased but fluid intolerance remains possible.':''))
if(n('wave')>1||yn('vaso')||[3,4].includes(n('press')))msg('Check arterial signal and vascular tone before relying on pulse contour trends.')
if(n('block')===1||yn('rrt')||yn('diur'))msg('Interpret urine with collection quality, renal support and diuretic exposure.')
if(n('sbp')<=n('dbp')||n('pmin')>n('pmax')||n('ivcmin')>n('ivcmax')||n('peak')<n('plat')||n('plat')<=n('peep')||n('fio')<21||n('fio')>100||n('sat')>100||n('scv')>100||n('ph')>14||v.time>now())msg('Check pressures, oxygen units, pH or observation time before recording.','alert')
let validity=limits.length?'PPV / SVV interpretation limited':'PPV / SVV conditions reviewed'
msg(validity+'. '+(limits.length?'See waveform checks in PPV, SVV & FloTrac.':'Corroborate with a dynamic flow test.'),limits.length?'note':'tip')
log(0,'Pulse pressure '+fmt(f.pp)+' mmHg · HCT change '+fmt(100*f.d/f.b)+'%')
log(1,'P/F '+fmt(pf,0)+' mmHg · Lactate change '+fmt(delta)+'% · Central venous − arterial CO₂ '+fmt(n('ven')-n('co2'))+' mmHg')
log(2,'VT '+fmt(vt)+' mL/kg PBW · Driving pressure '+fmt(dp)+' cmH₂O · Static compliance '+fmt(n('vt')/dp)+' mL/cmH₂O · Peak − plateau '+fmt(isFinite(dp)?n('peak')-n('plat'):NaN)+' cmH₂O')
log(3,'Calculated PPV '+fmt(ppv)+'% · Monitor PPV '+fmt(n('ppv'))+'% · SVV '+fmt(n('svv'))+'%<br>'+validity+'<br>'+limits.join(' · '))
log(4,risks.length?'Review tolerance · '+risks.join(', '):'Fluid tolerance needs clinical confirmation.')
log(5,'Paired change '+fmt(change)+'% · (post − baseline) / baseline × 100')
log(6,'Urine '+fmt(f.u,2)+' mL/kg/h · '+(v.uw?v.ub+' '+fmt(v.uw,2)+' kg':'Select denominator above')+' · Recorded intake '+fmt(l.a)+' mL · Output '+fmt(l.o)+' mL')
log(7,'Reconcile perfusion, dynamic flow and tolerance. No automatic bolus.')
$('timeline').innerHTML=rounds.length?rounds.map(x=>'<details><summary>'+x.split('\n')[0]+'</summary><pre>'+x.split('\n').slice(1).join('\n')+'</pre></details>').join(''):'No ICU reviews recorded.'
}
function saveICU(){
if(!v.time||n('age')<18||$('form').querySelector('input:invalid')||$('flags').textContent.includes('Check pressures')||rounds.some(x=>x.startsWith(v.time)))return alert('Check age, values and time. Each ICU review requires a distinct time.')
let lines=[...$('form').querySelectorAll('input,select')].filter(x=>x.id!=='time'&&x.value!==''&&(x.tagName!=='SELECT'||+x.value>0)).map(x=>names[x.id]+' '+(x.tagName==='SELECT'?x.selectedOptions[0].text:x.value))
if(!lines.length)return alert('Enter observations first.')
let {f,change,limits,risks,l,pf,dp,delta,vt,ppv}=icuCalc()
let entry=v.time+' MYT · ICU · MAP '+fmt(n('map'))+' · Lactate '+fmt(n('lac'),2)+' · UO '+fmt(f.u,2)+' mL/kg/h\n'+lines.join(' · ')+'\nHCT unit '+(n('unit')===1?'L/L':'%')+' · Urine denominator '+fmt(v.uw,2)+ ' kg · P/F '+fmt(pf,0)+' mmHg · Lactate change '+fmt(delta)+'% · Driving pressure '+fmt(dp)+' cmH₂O · Static compliance '+fmt(n('vt')/dp)+' mL/cmH₂O · VT '+fmt(vt)+' mL/kg PBW · Calculated PPV '+fmt(ppv)+'% · Paired flow change '+fmt(change)+'% · Recorded balance '+(events.length?fmt(l.a-l.o):'unknown')+' mL\n'+$('flags').innerText+(limits.length?'\nPPV/SVV limitations: '+limits.join(', '):'')
rounds.push(entry);rounds.sort().reverse();historyRows.push(entry);historyRows.sort();update();$('icuStatus').textContent='Recorded in Review. Select Reassess for a fresh set of observations.'
}
