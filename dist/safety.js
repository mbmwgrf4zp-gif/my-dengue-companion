// v15 safety checks. One rule set for every pathway: does the pathway still fit the findings that were entered?
// Cut-offs are owner decisions of 24 Dec 2026, recorded in V15-SAFETY.md. The regimens themselves are unchanged.
const b2Pages45=['bInitial','bIncrease','bStep','bLow','oral','bReview'],recoveryPages45=['recovering','reviewRecovery','recovery','possibleRecovery']
const num45=x=>x===''||x==null||!Number.isFinite(+x)?NaN:+x
const usualBp45=()=>num45(v.usual45)>0&&num45(v.sbp)>=num45(v.usual45)
const lowBp45=()=>num45(v.sbp)>=0&&num45(v.sbp)<=90&&!usualBp45()
function pulsePressure45(){
 const {pp}=facts();if(Number.isFinite(pp))return pp
 const a=pairs.pp||[],x=num45(a[1]??a[0]);return x>=0?x:NaN
}
// Shock, major bleeding or poor perfusion recorded, or any two of three signs, stops. One sign alone asks for a recheck.
function signs45(){
 const pp=pulsePressure45(),crt=num45(v.crt),hard=[],soft=[]
 if(yn('shock'))hard.push(['shock','Shock recorded']);if(yn('bleed'))hard.push(['bleed','Major bleeding recorded']);if(yn('poor'))hard.push(['poor','Poor peripheral perfusion recorded'])
 if(lowBp45())soft.push(['bp','Systolic BP '+fmt(num45(v.sbp))+' mmHg'])
 if(pp<20)soft.push(['pp','Pulse pressure '+fmt(pp)+' mmHg'])
 if(crt>3)soft.push(['crt','Capillary refill '+fmt(crt)+' s'])
 return {all:[...hard,...soft],stop:hard.length>0||soft.length>1,bleed:!!yn('bleed'),shock:!!yn('shock')||!!yn('poor')||soft.length>1,soft}
}
const btn45=(label,fn,cls='')=>'<button type="button"'+(cls?' class="'+cls+'"':'')+' onclick="'+fn+'">'+label+'</button>'
function pathways45(bleed=true,shock=true){
 const low=lowBp45(),known=Number.isFinite(num45(v.sbp))
 return (bleed?btn45('Major bleeding pathway',"go45('bleed')",'action'):'')+(shock?(low||!known?btn45('Decompensated shock pathway',"go45('d')",'action'):'')+(!low?btn45('Compensated shock pathway',"go45('c')",'action'):''):'')
}
// Whole page: B2 and recovery advice do not fit a patient with these findings.
function pageStop45(k){return [...b2Pages45,...recoveryPages45].includes(k)&&signs45().stop}
function stopCard45(k){
 const s=signs45(),what=b2Pages45.includes(k)?'This fluid plan is for warning signs without shock':'Recovery needs stable perfusion and no bleeding'
 return '<div class="alert safe45"><strong>Stop: this page does not fit the findings</strong><p>'+what+'. Entered now:</p><ul>'+s.all.map(([id,t])=>'<li><span>'+t+'</span>'+btn45('Old or wrong',"clear45('"+id+"')")+'</li>').join('')+'</ul><p>Recheck the patient now. Fluid advice is hidden until this is settled.</p>'+pathways45(s.bleed,s.shock)+'</div>'
}
function recheckNote45(k){
 const s=signs45()
 if(s.stop||!s.soft.length||![...b2Pages45,...recoveryPages45].includes(k))return ''
 return '<div class="note safe45"><b>Recheck perfusion first.</b> '+s.soft.map(x=>x[1]).join(', ')+'. One sign alone does not confirm shock. If perfusion is reduced, leave this pathway.</div>'
}
function clear45(id){
 if(id==='bp')v.sbp=v.dbp=v.usual45=''
 else if(id==='pp'){v.sbp=v.dbp='';delete pairs.pp}
 else if(id==='crt')v.crt=''
 else v[id]='2'
 redraw45()
}
function redraw45(){
 if(typeof shell33!=='undefined'&&shell33.view()==='journey')return journey.show()
 bedsideHome()
}
function go45(to){
 reference=''
 const id={bleed:'bleeding',c:'cStage',d:'dStage'}[to]
 if(current==='start'&&typeof shell33!=='undefined')shell33.start({bleed:4,c:1,d:2}[to])
 else {if(typeof shell33!=='undefined'&&shell33.view()==='journey')shell33.resume();proceedStage(id)}
 if(to==='bleed')answer(0)
}
// 48-hour quota: CPG Algorithm 1 table row where one exists, otherwise the Appendix 11 formula it is built from.
const rows45={30:3200,35:3600,40:3900,45:4300,50:4700,55:5000,60:5400,65:5700,70:6000}
function quota45(w){
 if(!(w>0))return NaN
 const x=Math.min(w,70);if(rows45[x])return rows45[x]
 return Math.min(x,10)*100+Math.min(Math.max(x-10,0),10)*50+Math.max(x-20,0)*20+50*x
}
// A total entered at an earlier stage is a minimum: the patient cannot have received less since.
function intake45(){
 const now=quotaUsed44();if(Number.isFinite(now)&&now>=0)return {used:now,old:false}
 const was=num45(v.intake45);return was>=0?{used:was,old:true}:{used:NaN,old:false}
}
function quotaState45(plan){
 const w=quotaWeight44(),q=quota45(w),{used,old}=intake45()
 if(plan?.page!==19||!plan.dose||!Number.isFinite(q))return null
 const hours=plan.dose[2]==='1–2 h'?2:1,add=plan.dose[1]*w*hours
 return {q,used,old,add,known:Number.isFinite(used),over:Number.isFinite(used)&&used+add>q}
}
function quotaCard45(s){
 return '<div class="hold45"><strong>Rate hidden: 48-hour quota</strong><p>'+fmt(s.used,0)+' mL of '+fmt(s.q,0)+' mL already received'+(s.old?' at the last entry':'')+'. This rate could add '+fmt(s.add,0)+' mL'+(s.used>=s.q?'':' and pass the quota')+'.</p><p>Reassess now. If stable, reduce or stop IV fluid. The quota is a maximum for critical phase without shock and does not apply in shock. If more fluid still seems needed, get senior review.</p>'+
  btn45('Shock: compensated',"go45('c')")+btn45('Shock: decompensated',"go45('d')")+btn45('Bleeding suspected',"proceedStage('bleeding')")+btn45('DKA or HHS',"openReference('@metabolic')")+'</div>'
}
function quotaLine45(plan){
 const s=quotaState45(plan);if(!s)return ''
 return '<p class="quota45">'+(s.known&&!s.old?'Quota '+fmt(s.q,0)+' mL. '+fmt(s.q-s.used,0)+' mL left before this infusion.':'<b class="est44">Quota not checked</b> '+(s.old?'Last total entered: '+fmt(s.used,0)+' mL. Update it below.':'Enter total oral and IV intake below.')+' Limit '+fmt(s.q,0)+' mL in 48 h.')+'</p>'
}
// Compensated shock means systolic pressure is maintained.
function pressureHold45(k){return k[0]==='c'&&!!plans[k]?.dose&&lowBp45()}
function pressureCard45(){
 return '<div class="hold45"><strong>Dose hidden: systolic BP is '+fmt(num45(v.sbp))+' mmHg</strong><p>Compensated shock needs a maintained systolic pressure. Recheck the BP now.</p>'+btn45('Switch to decompensated shock',"go45('d')",'action')+btn45('This is the usual BP',"v.usual45=v.sbp;bedsideHome()")+btn45('Reading is old or wrong',"clear45('bp')")+'</div>'
}
// Shock persists and HCT has fallen, but by less than 20%. Algorithms 2 and 3 are kept; bleeding is asked first.
const bleedKey45=()=>path.join()+'|'+(pairs.hct||[]).slice(0,2).join('/')
function bleedAsk45(k){
 if(!['cContinue','cPending','dPending','dContinue'].includes(k)||hctConflict44(k))return false
 const [a,b]=(pairs.hct||[]).map(num45),both=a>0&&b>0,d=both?100*(b-a)/a:NaN,branch=['cHct','dHct'].find(id=>answers[id])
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
 if(bleedAsk45(k))return 'bleed'
 return quotaState45(plan)?.over?'quota':''
}
const holdWords45={stop:'withheld: findings do not fit this pathway',pressure:'withheld: systolic BP 90 mmHg or below on the compensated pathway',bleed:'withheld: assess bleeding first',quota:'withheld: would pass the 48-hour quota'}
function holdHtml45(k){
 const h=hold45(k)
 return h==='stop'?'<div class="hold45"><strong>Rate hidden</strong><p>See the warning above.</p></div>':h==='pressure'?pressureCard45():h==='bleed'?bleedCard45():h==='quota'?quotaCard45(quotaState45(plans[k])):''
}
let drawn45=''
// Typing a total, an HCT or a weight can start or end a hold. Rebuild only then, and return to the same field.
function live45(){
 if(reference||typeof document==='undefined'||!plans[current.slice(1)]?.dose||$('gate')?.open)return
 if(hold45(current.slice(1))===drawn45){for(const out of document.querySelectorAll('[data-dose44]'))if(plans[out.dataset.dose44])out.innerHTML=fluidDoseDisplay44(plans[out.dataset.dose44]);return}
 const at=document.activeElement,caret=(()=>{try{return at.selectionStart}catch{return null}})(),box=$('companion'),key=at?.dataset?.input44?'[data-input44="'+at.dataset.input44+'"]':at?.dataset?.weight44?'[data-weight44="'+at.dataset.weight44+'"]':'',i=[...box.querySelectorAll('.panel41 input')].indexOf(at),y=typeof scrollY==='number'?scrollY:0
 bedsideHome()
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
const patient45=['age','onset','kg','height','sex','fb','ub','uw','dose','measured','preg','pw','renal','card','other','start','usual45','intake45']
