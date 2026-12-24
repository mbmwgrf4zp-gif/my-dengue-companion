// v15 safety checks. One rule set for every pathway: does the pathway still fit the findings that were entered?
// Cut-offs are owner decisions of 24 Dec 2026, recorded in V15-SAFETY.md and V0.9.3-SAFETY.md. The regimens themselves are unchanged.
const b2Pages45=['bInitial','bIncrease','bStep','bLow','oral','bReview'],recoveryPages45=['recovering','reviewRecovery','recovery','possibleRecovery']
const num45=x=>x===''||x==null||!Number.isFinite(+x)?NaN:+x
const usualBp45=()=>num45(v.usual45)>0&&num45(v.sbp)>=num45(v.usual45)
const lowBp45=()=>num45(v.sbp)>=0&&num45(v.sbp)<=90&&!usualBp45()
function pulsePressure45(){
 const {pp}=facts();if(Number.isFinite(pp))return pp
 const a=pairs.pp||[],x=num45(a[1]??a[0]);return x>=0?x:NaN
}
function urine45(){
 const {u}=facts();if(Number.isFinite(u))return u
 const a=pairs.urine||[],x=num45(a[1]??a[0]);return x>=0?x:NaN
}
// CPG Table 1 and Algorithm 2 ask for these signs to be read together. Strong signs: low systolic BP, pulse pressure <20, slow refill.
// Supporting signs: pulse pressure 20–30, heart rate >100, urine <0.5. Stop for two strong, one strong with one supporting, or all three supporting.
function signs45(){
 const pp=pulsePressure45(),crt=num45(v.crt),hr=num45(v.hr),u=urine45(),hard=[],severe=[],strong=[],support=[]
 if(yn('shock'))hard.push(['shock','Shock recorded']);if(yn('bleed'))hard.push(['bleed','Major bleeding recorded']);if(yn('poor'))hard.push(['poor','Poor peripheral perfusion recorded'])
 if(yn('dist'))severe.push(['dist','Respiratory distress recorded']);if(yn('organ'))severe.push(['organ','Severe organ involvement recorded']);if(yn('mental'))severe.push(['mental','Altered consciousness recorded'])
 if(lowBp45())strong.push(['bp','Systolic BP '+fmt(num45(v.sbp))+' mmHg'])
 if(pp<20)strong.push(['pp','Pulse pressure '+fmt(pp)+' mmHg']);else if(pp<=30)support.push(['pp','Pulse pressure '+fmt(pp)+' mmHg'])
 if(crt>3)strong.push(['crt','Capillary refill '+fmt(crt)+' s'])
 if(hr>100)support.push(['hr','Heart rate '+fmt(hr)+'/min']);if(u<.5)support.push(['urine','Urine '+fmt(u,2)+' mL/kg/h'])
 const combined=strong.length>1||strong.length===1&&support.length>0||support.length===3
 return {all:[...hard,...severe,...strong,...support],stop:hard.length>0||severe.length>0||combined,bleed:!!yn('bleed'),shock:!!yn('shock')||!!yn('poor')||combined,severe:severe.map(x=>x[0]),soft:[...strong,...support],recheck:!combined&&(strong.length===1||support.length===2)}
}
const btn45=(label,fn,cls='')=>'<button type="button"'+(cls?' class="'+cls+'"':'')+' onclick="'+fn+'">'+label+'</button>'
function pathways45(bleed=true,shock=true,severe=[]){
 const low=lowBp45(),known=Number.isFinite(num45(v.sbp))
 return (bleed?btn45('Major bleeding pathway',"go45('bleed')",'action'):'')+(shock?(low||!known?btn45('Decompensated shock pathway',"go45('d')",'action'):'')+(!low?btn45('Compensated shock pathway',"go45('c')",'action'):''):'')+(severe.includes('dist')?btn45('Respiratory distress',"go45('resp')",'action'):'')+(severe.includes('mental')?btn45('Altered consciousness',"go45('neuro')",'action'):'')+(severe.includes('organ')?btn45('Organ dysfunction',"go45('organ')",'action'):'')
}
// Whole page: B2 and recovery advice do not fit a patient with these findings.
function pageStop45(k){return [...b2Pages45,...recoveryPages45].includes(k)&&signs45().stop}
function stopCard45(k){
 const s=signs45(),what=b2Pages45.includes(k)?'This fluid plan is for warning signs without shock or severe dengue':'Routine recovery advice does not fit severe dengue'
 return '<div class="alert safe45"><strong>Stop: this page does not fit the findings</strong><p>'+what+'. Entered now:</p><ul>'+s.all.map(([id,t])=>'<li><span>'+t+'</span>'+btn45('Old or wrong',"clear45('"+id+"')")+'</li>').join('')+'</ul><p>Recheck the patient now. Fluid advice is hidden until this is settled.</p>'+pathways45(s.bleed,s.shock,s.severe)+'</div>'
}
function recheckNote45(k){
 const s=signs45()
 if(s.stop||!s.recheck||![...b2Pages45,...recoveryPages45].includes(k))return ''
 return '<div class="note safe45"><b>Recheck perfusion first.</b> '+s.soft.map(x=>x[1]).join(', ')+'. This does not confirm shock on its own. If perfusion is reduced, leave this pathway.</div>'
}
function clear45(id){
 if(id==='bp')v.sbp=v.dbp=v.usual45=''
 else if(id==='pp'){v.sbp=v.dbp='';delete pairs.pp}
 else if(id==='crt'||id==='hr')v[id]=''
 else if(id==='urine'){v.ml=v.hours='';delete pairs.urine}
 else v[id]='2'
 redraw45()
}
function redraw45(){
 if(typeof shell33!=='undefined'&&shell33.view()==='journey')return journey.show()
 bedsideHome()
}
function go45(to){
 reference=''
 const id={bleed:'bleeding',c:'cStage',d:'dStage',resp:'organ',neuro:'organ',organ:'organ'}[to]
 if(current==='start'&&typeof shell33!=='undefined')shell33.start({bleed:4,c:1,d:2,resp:5,neuro:5,organ:5}[to])
 else {if(typeof shell33!=='undefined'&&shell33.view()==='journey')shell33.resume();proceedStage(id)}
 if(to==='bleed')answer(0)
 if(to==='resp')answer(8)
 if(to==='neuro')answer(1)
}
// The one 48-hour quota used everywhere: the CPG Algorithm 1 table row at or below the fluid weight, so it can be checked on paper.
const rows45={30:3200,35:3600,40:3900,45:4300,50:4700,55:5000,60:5400,65:5700,70:6000}
const row45=w=>w>=30?Math.floor(Math.min(w,70)/5)*5:NaN
const quota45=w=>rows45[row45(w)]??NaN
// The one intake record used everywhere: the last total entered, plus any delivered volume recorded since. It is a minimum.
function recorded45(){
 const from=Date.parse(v.start)
 return events.filter(e=>e.k<6&&!(Date.parse(e.t)<from)).reduce((s,e)=>s+e.a,0)
}
function intake45(){
 const typed=num43(clinical43.qused),was=num45(v.intake45),logged=recorded45(),since=Math.max(0,logged-(num45(v.intakeAt45)||0))
 const known=[typed>=0?typed:NaN,was>=0?was+since:NaN,logged>0?logged:NaN].filter(Number.isFinite)
 const fresh=typed>=0&&!(typed<was)||yn('complete')===true&&logged>0
 return known.length?{used:Math.max(...known),old:!fresh}:{used:NaN,old:false}
}
// A total is kept when the field is left or the stage moves on, never on each digit.
function keepIntake45(){
 const typed=num43(clinical43.qused),was=num45(v.intake45);if(!(typed>=0)||typed===was)return // The same total again must not swallow volumes recorded since.
 if(typed<was){v.intakeAsk45=typed;return}
 v.intake45=typed;v.intakeAt45=recorded45();delete v.intakeAsk45
}
// Redrawing the page also ends the edit in the browser's eyes. That is not the doctor leaving the field.
let redrawing45=false
function leaveIntake45(){if(redrawing45)return;keepIntake45();live45()}
function settleIntake45(useNew){
 if(useNew){v.intake45=v.intakeAsk45;v.intakeAt45=recorded45()}
 delete v.intakeAsk45;clinical43.qused=useNew?String(v.intake45):'';bedsideHome()
}
const fell45=()=>num45(v.intakeAsk45)>=0
function fellCard45(){
 return '<div class="hold45"><strong>Total intake has gone down</strong><p>'+fmt(v.intake45,0)+' mL was entered before, now '+fmt(v.intakeAsk45,0)+' mL. A total since the critical phase began cannot fall. Which is right?</p>'+btn45(fmt(v.intake45,0)+' mL is right','settleIntake45(false)','action')+btn45(fmt(v.intakeAsk45,0)+' mL is right, the earlier entry was wrong','settleIntake45(true)')+'</div>'
}
// Hours since the critical phase began: the time entered, or the least the doctor estimated on the Critical page.
function hoursIn45(){
 const a=(Date.parse(now())-Date.parse(v.start))/36e5,o=typeof journey!=='undefined'?journey.state.onset:null,b=o&&Number.isFinite(o.lo)?o.lo+(Date.now()-o.when)/36e5:NaN
 return Number.isFinite(a)?a:b
}
const late45=()=>hoursIn45()>=48&&v.leak45!==path.join()
function lateCard45(){
 return '<div class="hold45"><strong>Rate hidden: '+fmt(Math.floor(hoursIn45()),0)+' hours since the critical phase began</strong><p>Plasma leakage usually resolves within 48 hours. Is it really continuing? Check perfusion, HCT trend, effusions and oxygen needs.</p>'+btn45('Leakage has ended or is ending',"if(current==='start')shell33.start(7);else proceedStage('recover')",'action')+btn45('Still leaking on reassessment',"v.leak45=path.join();bedsideHome()")+btn45('The start time is wrong',"wrongStart45()")+'</div>'
}
function wrongStart45(){v.start='';if(typeof journey!=='undefined')journey.state.onset=null;redraw45()}
function quotaState45(plan){
 const w=quotaWeight44(),q=quota45(w),{used,old}=intake45()
 if(plan?.page!==19||!plan.dose||!(w>0))return null
 const hours=plan.dose[2]==='1–2 h'?2:1,add=plan.dose[1]*w*hours
 return {q,row:row45(w),used,old,add,known:Number.isFinite(used),over:Number.isFinite(used)&&used+add>q}
}
function quotaCard45(s){
 return '<div class="hold45"><strong>Rate hidden: 48-hour quota</strong><p>'+fmt(s.used,0)+' mL of '+fmt(s.q,0)+' mL already received'+(s.old?' at the last entry':'')+'. This rate could add '+fmt(s.add,0)+' mL'+(s.used>=s.q?'':' and pass the quota')+'.</p><p>Reassess now. If stable, reduce or stop IV fluid. The quota is a maximum for critical phase without shock and does not apply in shock. If more fluid still seems needed, get senior review.</p>'+
  btn45('Shock: compensated',"go45('c')")+btn45('Shock: decompensated',"go45('d')")+btn45('Bleeding suspected',"proceedStage('bleeding')")+btn45('DKA or HHS',"openReference('@metabolic')")+'</div>'
}
function quotaLine45(plan){
 const s=quotaState45(plan);if(!s)return ''
 if(!s.row)return '<p class="quota45"><b class="est44">No CPG quota below 30 kg</b> Individualise with senior review.</p>'
 const late=hoursIn45()>=48?'<p class="quota45"><b class="est44">Past 48 hours</b> Get senior review if IV fluid is still needed.</p>':''
 return '<p class="quota45">'+(s.known&&!s.old?'Quota '+fmt(s.q,0)+' mL. '+fmt(s.q-s.used,0)+' mL left before this infusion.':'<b class="est44">Quota not checked</b> '+(s.old?'Last total entered: '+fmt(s.used,0)+' mL. Update it below.':'Enter total oral and IV intake below.')+' Limit '+fmt(s.q,0)+' mL in 48 h.')+' CPG row: '+s.row+' kg'+(s.row===70?' or above':'')+'.</p>'+late
}
// Compensated shock means systolic pressure is maintained.
function pressureHold45(k){return k[0]==='c'&&!!plans[k]?.dose&&lowBp45()}
function pressureCard45(){
 return '<div class="hold45"><strong>Dose hidden: systolic BP is '+fmt(num45(v.sbp))+' mmHg</strong><p>Compensated shock needs a maintained systolic pressure. Recheck the BP now.</p>'+btn45('Switch to decompensated shock',"go45('d')",'action')+btn45('This is the usual BP',"v.usual45=v.sbp;bedsideHome()")+btn45('Reading is old or wrong',"clear45('bp')")+'</div>'
}
// Major bleeding recorded on a shock pathway: blood leads, crystalloid is only a bridge.
const majorBleed45=()=>yn('bleed')===false?false:!!yn('bleed')||which('bleeding',0)
const bridge45=k=>/^[cd]/.test(k)&&!!plans[k]?.dose&&majorBleed45()
const bloodHold45=k=>bridge45(k)&&['cPending','cContinue','cColloid','dPending','dContinue'].includes(k)&&v.blood45!=='1'
function redCells45(){
 const ok=Number.isFinite(quotaWeight44())
 return ok?'<p class="prbc45"><strong>'+prbcVolume42(v.dose)+'</strong> packed red cells, 5–10 mL/kg<br>'+weightName44(v.fb)+' '+fmt(v.dose,2)+' kg, the fluid weight'+(estimated44()?' · <b class="est44">Estimated</b>':'')+(pregLabel44()?' · <b class="est44">'+pregLabel44()+'</b>':'')+'</p>':'<p class="prbc45"><strong>Packed red cells 5–10 mL/kg</strong><br>Add weight and height for a volume.</p>'
}
function bloodCard45(k){
 if(!bridge45(k))return ''
 if(v.blood45==='1')return '<div class="note safe45"><b>Major bleeding: blood has started.</b> Recheck perfusion and HCT after transfusion. Control the source and check coagulation and fibrinogen.'+btn45('Blood has not started',"v.blood45='';bedsideHome()")+'</div>'
 return '<div class="alert safe45"><strong>Major bleeding: give blood first</strong>'+redCells45()+'<p>Activate the major haemorrhage pathway and control the source. Do not wait for HCT to fall. Crystalloid is only a bridge while blood is coming.</p>'+btn45('Blood has started',"v.blood45='1';bedsideHome()",'action')+btn45('Major bleeding pathway',"go45('bleed')")+btn45('No major bleeding: correct this',"noBleeding45()")+'</div>'
}
function noBleeding45(){v.bleed='2';v.blood45='';bedsideHome()}
// Shock persists and HCT has fallen, but by less than 20%. Algorithms 2 and 3 are kept; bleeding is asked first.
const bleedKey45=()=>path.join()+'|'+(pairs.hct||[]).slice(0,2).join('/')
function bleedAsk45(k){
 if(!['cContinue','cPending','dPending','dContinue','cColloid'].includes(k)||hctConflict44(k))return false
 const [a,b]=(pairs.hct||[]).map(num45),both=a>0&&b>0,d=both?100*(b-a)/a:NaN,branch=['cHct','dHct'].find(id=>answers[id])
 // Bleeding was already asked before colloid. Ask again only if a lower HCT has arrived since.
 if(k==='cColloid')return both&&d<0&&!(b>=num45(v.hctSeen45))&&v.noBleed45!==bleedKey45()
 const fell=both?d<0:choose(branch)===2
 return fell&&v.noBleed45!==bleedKey45()
}
function bleedCard45(){
 const [a,b]=(pairs.hct||[]).map(num45),both=a>0&&b>0
 return '<div class="hold45"><strong>One question before more fluid</strong><p>'+(both?'HCT has fallen '+fmt(100*(a-b)/a,0)+'% and shock persists.':'Shock persists without a rise in HCT.')+' A small fall does not exclude bleeding. Any bleeding, or bleeding suspected?</p>'+btn45('Yes or not sure',"v.noBleed45='';current='@occult';bedsideHome()",'action')+btn45('No bleeding found',"v.noBleed45=bleedKey45();bedsideHome()")+'</div>'
}
// Everything that can hold a dose, in order of urgency. Used on screen and in the copied handover.
function hold45(k){
 const plan=plans[k];if(!plan?.dose)return ''
 if(pageStop45(k))return 'stop'
 if(pressureHold45(k))return 'pressure'
 if(bloodHold45(k))return 'blood'
 if(bleedAsk45(k))return 'bleed'
 if(plan.page!==19)return ''
 if(late45())return 'late'
 if(fell45())return 'fell'
 return quotaState45(plan)?.over?'quota':''
}
const holdWords45={stop:'withheld: findings do not fit this pathway',pressure:'withheld: systolic BP 90 mmHg or below on the compensated pathway',blood:'withheld: major bleeding, start blood first',bleed:'withheld: assess bleeding first',late:'withheld: more than 48 hours since the critical phase began',fell:'withheld: total intake needs checking',quota:'withheld: would pass the 48-hour quota'}
function holdHtml45(k){
 const h=hold45(k)
 return h==='stop'?'<div class="hold45"><strong>Rate hidden</strong><p>See the warning above.</p></div>':h==='pressure'?pressureCard45():h==='blood'?'<div class="hold45"><strong>Next fluid hidden</strong><p>Start blood first. This dose appears once blood has started.</p></div>':h==='late'?lateCard45():h==='fell'?fellCard45():h==='bleed'?bleedCard45():h==='quota'?quotaCard45(quotaState45(plans[k])):''
}
let drawn45=''
// Typing a total, an HCT or a weight can start or end a hold. Rebuild only then, and return to the same field.
function live45(){
 if(reference||typeof document==='undefined'||!plans[current.slice(1)]?.dose||$('gate')?.open)return
 if(hold45(current.slice(1))===drawn45){for(const out of document.querySelectorAll('[data-dose44]'))if(plans[out.dataset.dose44])out.innerHTML=fluidDoseDisplay44(plans[out.dataset.dose44]);return}
 const at=document.activeElement,caret=(()=>{try{return at.selectionStart}catch{return null}})(),box=$('companion'),key=at?.dataset?.input44?'[data-input44="'+at.dataset.input44+'"]':at?.dataset?.weight44?'[data-weight44="'+at.dataset.weight44+'"]':'',i=[...box.querySelectorAll('.panel41 input')].indexOf(at),y=typeof scrollY==='number'?scrollY:0
 redrawing45=true
 try{bedsideHome()}finally{redrawing45=false}
 const el=key?box.querySelector(key):box.querySelectorAll('.panel41 input')[i]
 if(el){for(let p=el.parentElement;p&&p!==box;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;scrollTo(0,y);el.focus({preventScroll:true})
  // Keep the cursor where it was: a digit typed in the wrong place would change a fluid total. Number fields keep only the value.
  try{el.setSelectionRange(caret??el.value.length,caret??el.value.length)}catch{const t=el.value;el.type='text';el.setSelectionRange(t.length,t.length);el.type='number'}
 }
}
// A measured test result travels with the assessment until fluid is given or readings are archived.
function noteFlow45(k){
 if(['plr','eeot','fluidReview','mixed'].includes(k)){
  const a=num43(clinical43.flowBefore),b=num43(clinical43.flowAfter),cut=k==='eeot'?5:10
  if(!(a>0&&b>=0)){delete v.flow45;return}
  const pct=Number((100*(b-a)/a).toFixed(9));v.flow45={text:(k==='eeot'?'EEOT ':'PLR ')+fmt(pct,1)+'% change in flow, threshold '+cut+'%',low:pct<cut}
 }else if(k==='variation'){
  const t=[['PPV','ppv44',12],['SVV','svv44',12],['LVOT VTI variation','vti44',16]].map(([s,id,c])=>[s,num43(clinical43[id]),c]).filter(x=>x[1]>=0&&x[1]<=100)
  if(!t.length){delete v.flow45;return}
  v.flow45={text:t.map(([s,x,c])=>s+' '+fmt(x,1)+'%, threshold '+c+'%').join('; '),low:t.every(([,x,c])=>x<c)}
 }
}
const flowClash45=(id,i)=>['response','dynamicResult'].includes(id)&&i===0&&!!v.flow45?.low&&!v.flow45.why
const flowWhy45=['Poor signal or changed method','Pain, movement or raised abdominal pressure','Another test condition was not met']
function flowPanel45(id){
 if(!['response','dynamicResult'].includes(id)||!v.flow45)return ''
 const f=v.flow45
 return '<div class="'+(f.low&&!f.why?'alert':'note')+' safe45"><strong>Measured: '+f.text+'</strong><p>'+(!f.low?'Meets the response threshold. Need and tolerance are separate questions.':f.why?'Marked unreliable: '+f.why+'. Repeat the test if you can.':'Below threshold: not fluid responsive. “Likely” is locked unless the test was unreliable.')+'</p>'+(f.low&&!f.why?'<p>Unreliable because:</p>'+flowWhy45.map((s,i)=>btn45(s,'v.flow45.why=flowWhy45['+i+'];bedsideHome()')).join(''):'')+'</div>'
}
const flowLine45=()=>v.flow45?'Measured fluid response: '+v.flow45.text+(v.flow45.why?' (marked unreliable: '+v.flow45.why+')':''):''
// What belongs to the patient, not to the moment. Only New patient clears these.
const patient45=['age','onset','kg','height','sex','fb','ub','uw','dose','measured','preg','pw','renal','card','other','start','usual45','intake45','intakeAt45']
