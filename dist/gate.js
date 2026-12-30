// Weight before anything else. Compulsory for a patient by the owner's decision, so a one-tap estimate is always within reach.
// "No patient, just looking" opens the app with no weight, so nobody has to invent one to read a lesson.
// Every value goes through the approved weight handlers (pregEdit44, pregWeight44, fluidWeightEdit44, measuredEdit44). Nothing is calculated here.
const gate=(()=>{
 let passed=false,edit=false,before=null,hadBefore='',more=false
 // Everything the weight handlers may touch, so Cancel can put it back exactly.
 const kept=['kg','height','sex','measured','preg','pw','fb','dose','ub','uw','table','rate','dur','btWeight','btPrbc42']
 const d=()=>$('gate'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const chips=(key,list,unit)=>'<div class="chips" role="group" aria-label="Estimate '+(key==='kg'?'weight':'height')+'">'+list.map(x=>'<button type="button" data-'+key+'="'+x+'" onclick="gate.guess(\''+key+'\','+x+')">'+x+'<span> '+unit+'</span></button>').join('')+'</div>'
 // Decoration only: the level follows the number typed, it is not a fluid volume.
 const bag='<svg class="bag" viewBox="0 0 240 262" aria-hidden="true"><defs><clipPath id="bagIn"><path d="M46 30H194Q210 30 210 48V176Q210 214 172 214H68Q30 214 30 176V48Q30 30 46 30Z"/></clipPath></defs>'+
  '<path d="M96 30V14Q96 6 104 6H136Q144 6 144 14V30" fill="none" stroke="#7f90b5" stroke-width="5"/><path d="M46 30H194Q210 30 210 48V176Q210 214 172 214H68Q30 214 30 176V48Q30 30 46 30Z" fill="#0b101c"/>'+
  '<g clip-path="url(#bagIn)"><g class="level"><path class="wave" d="M-60 8Q-30 -4 0 8T60 8T120 8T180 8T240 8T300 8T360 8V260H-60Z" fill="#2a6496"/><path class="wave slow" d="M-60 14Q-30 24 0 14T60 14T120 14T180 14T240 14T300 14T360 14V260H-60Z" fill="#23567f"/></g></g>'+
  '<path d="M46 30H194Q210 30 210 48V176Q210 214 172 214H68Q30 214 30 176V48Q30 30 46 30Z" fill="none" stroke="#92cbff" stroke-width="4"/><path d="M44 86V150" stroke="#fff" stroke-opacity=".35" stroke-width="6" stroke-linecap="round"/>'+
  '<path d="M108 214V226H132V214M120 226V236" stroke="#92cbff" stroke-width="4" fill="none"/><path class="drop" d="M120 238Q113 247 113 251A7 7 0 0 0 127 251Q127 247 120 238Z" fill="#92cbff"/></svg>'
 // The last weight, height, sex, pregnancy setting, whether they were measured, and the conditions tapped, kept in this browser for 24 hours from when the weight was entered. Nothing else.
 // Owner's decision, 25 Dec 2026; conditions added 30 Dec 2026. It is offered with its age and never used until someone says it is the same patient.
 const KEY='dengue-patient',DAY=864e5,held=['kg','height','sex','measured','preg','pw']
 const forget=()=>{try{localStorage.removeItem(KEY)}catch{}}
 function recall(){
  let x;try{x=JSON.parse(localStorage.getItem(KEY)||'null')}catch{forget();return null}
  if(!x)return null
  const t=k=>typeof x[k]==='string',age=Date.now()-x.at,kg=+x.kg,cm=+x.height,preg=x.preg==='1'
  if(x.v!==1||!Number.isFinite(x.at)||age<-6e4||age>=DAY||!held.every(t)||!(kg>=10&&kg<=500&&cm>=80&&cm<=250)||!['','1','2'].includes(x.sex)||!['','1'].includes(x.preg)||!['','1'].includes(x.measured)||!(preg?['booking','current']:['']).includes(x.pw)){forget();return null}
  if(typeof x.has!=='string'||!/^(\d[01](,\d[01])*)?$/.test(x.has))x.has=''
  return x
 }
 // An unchanged weight keeps its first time, so looking at it never makes it seem newer.
 function remember(){
  const now={v:1,kg:String(+v.kg),height:String(+v.height),sex:String(v.sex||''),measured:v.measured==='1'?'1':'',preg:yn('preg')?'1':'',pw:yn('preg')?String(v.pw||''):'',has:patientHas.save()},was=recall()
  now.at=was&&held.every(k=>was[k]===now[k])?was.at:Date.now();try{localStorage.setItem(KEY,JSON.stringify(now))}catch{}
 }
 // A condition tapped elsewhere in the app is kept only beside the weight of the patient in use, and never makes that weight seem newer.
 function keepHas(){const x=recall();if(!x||!passed||!(+v.kg>0)||x.kg!==String(+v.kg)||x.height!==String(+v.height))return;x.has=patientHas.save();try{localStorage.setItem(KEY,JSON.stringify(x))}catch{}}
 const ago=at=>{const m=Math.max(0,Math.floor((Date.now()-at)/6e4)),h=Math.floor(m/60),d=new Date(at),clock=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'),n=(x,w)=>x+' '+w+(x===1?'':'s')+' ago';return m<1?'just now':m<60?n(m,'minute'):n(h,'hour')+', '+(d.toDateString()===new Date().toDateString()?'today':'yesterday')+' at '+clock}
 // First screen when a weight is still held.
 function same(){
  const x=recall();if(!x)return open()
  edit=passed=false;d().classList.remove('edit','drip');const which=x.preg?x.pw==='booking'?'Booking weight':'Current pregnancy weight':'Actual weight'
  d().innerHTML='<div class="gateIn"><header><img src="icon.svg" alt="" width="26" height="30"><strong>MY Dengue Companion</strong></header><h1 tabindex="-1" autofocus>Same patient?</h1><div class="hang held">'+bag+'<span class="hangName">'+which+'</span><b>'+fmt(+x.kg)+'<small> kg</small></b></div>'+
   '<p class="heldFacts"><strong>'+fmt(+x.height)+' cm'+(x.sex?x.sex==='1'?', male':', female':'')+', '+(x.measured?'measured':'estimated')+'</strong>'+(known()&&patientHas.list(x.has)?'<br>'+patientHas.list(x.has):'')+'<br>Entered '+ago(x.at)+'</p></div>'+
   '<div class="gateEnd two"><p>Check the numbers against your patient.</p><button type="button" class="newOne" onclick="gate.fresh()">New patient</button><button type="button" class="go" onclick="gate.carry()">Same patient</button><button type="button" class="shockNow" onclick="gate.pass(1)">Treat shock</button><button type="button" class="look" onclick="gate.look()">No patient, just looking</button></div>'
  d().style.setProperty('--fill',Math.max(.08,Math.min(.94,(+x.kg-20)/100)));if(!d().open)d().showModal();d().querySelector('h1').focus({preventScroll:true})
 }
 function fresh(){forget();open()}
 // Goes back through the same handlers and the same checks as typing it. If anything does not fit, the weight screen stays open.
 function carry(){
  const x=recall();if(!x)return open()
  open();const g=d(),set=(k,n)=>{const el=g.querySelector('[data-weight44='+k+']');el.value=n;fluidWeightEdit44(el)}
  if(x.preg){g.querySelector('[data-preg44]').checked=true;pregEdit44(true);g.querySelector('[data-pw44]').value=x.pw;pregWeight44(x.pw)}
  set('kg',x.kg);set('height',x.height);if(x.sex)fluidWeightEdit44({dataset:{weight44:'sex'},value:x.sex});if(x.measured){g.querySelector('[data-measured44]').checked=true;measuredEdit44(true)}
  patientHas.load(x.has);check();pass()
 }
 // open() asks for a new patient. open(true) is every weight button in the app: same screen, numbers already in it.
 function open(change=false){
  edit=change;passed=change;before=change?kept.map(k=>[k,k in v,v[k]]):null;hadBefore=change?patientHas.save():'';d().classList.toggle('edit',edit)
  d().innerHTML='<div class="gateIn"><header>'+(edit?''+backButton('gate.cancel()',{label:'Cancel',name:'gateBack'}):'<img src="icon.svg" alt="" width="26" height="30"><strong>MY Dengue Companion</strong>')+'</header><h1 tabindex="-1" autofocus>How heavy is this patient?</h1>'+
   '<label class="hang">'+bag+'<span class="hangName" data-kgname44>'+kgName44()+'</span><input data-weight44="kg" type="number" min="10" max="500" step="any" inputmode="decimal" autocomplete="off" placeholder="–" oninput="gate.type(this)"><span class="hangUse"></span></label>'+
   '<p class="guess">Not known? Tap your best estimate.</p>'+chips('kg',[45,50,60,70,80,90],'kg')+
   '<div class="tall"><label>Height (cm)<input data-weight44="height" type="number" min="80" max="250" step="any" inputmode="decimal" autocomplete="off" placeholder="–" oninput="gate.type(this)"></label>'+chips('height',[150,160,170,180],'cm')+'</div>'+
   '<div class="sexes" hidden><p>BMI is above 27.5. Adjusted weight needs this.</p><div><button type="button" data-sex="1" onclick="gate.sex(1)">Male</button><button type="button" data-sex="2" onclick="gate.sex(2)">Female</button></div></div>'+
   '<label class="measured44"><input type="checkbox" data-preg44 onchange="pregEdit44(this.checked);gate.check()"><span>Pregnant or recently delivered</span></label><div data-pregbox44 hidden><label>Which weight is this?<select data-pw44 onchange="pregWeight44(this.value);gate.check()">'+pregOptions44()+'</select></label><p class="weightNote44">Use the booking or pre-pregnancy weight. CPG Appendix 9, p. 111.</p></div>'+
   '<div class="gateHas" role="group" aria-label="Does the patient have any of these?"></div>'+
   '<label class="measured44"><input type="checkbox" data-measured44 onchange="measuredEdit44(this.checked)"><span>Weight and height were measured<small>Until ticked, volumes are labelled Estimated.</small></span></label><div id="basis33"></div>'+(edit?'<details class="how"><summary>How the weight is chosen</summary><p class="howNow"></p><p>Above BMI 27.5, fluid and urine output use adjusted weight. Otherwise they use actual weight.</p><p>Ideal weight = 50 kg (male) or 45.5 kg (female) + 0.91 × (height in cm − 152). Adjusted = ideal + 0.4 × (actual − ideal).</p><p>Maintenance fluid, and fluid for warning signs without shock, use a maximum of 70 kg. Shock doses and urine output have no cap.</p></details>':'')+'</div>'+
   '<div class="gateEnd"><p role="status"></p><button type="button" class="go" disabled onclick="gate.pass()">Continue</button>'+(edit?'':'<button type="button" class="shockNow" onclick="gate.pass(1)">Treat shock</button><button type="button" class="look" onclick="gate.look()">No patient, just looking</button>')+'</div>'
  if(edit){for(const k of ['kg','height'])d().querySelector('[data-weight44='+k+']').value=v[k]??'';const p=!!yn('preg');d().querySelector('[data-preg44]').checked=p;d().querySelector('[data-pregbox44]').hidden=!p;d().querySelector('[data-measured44]').checked=v.measured==='1';shell33.prepare()}
  more=false;conditions()
  if(!d().open)d().showModal()
  if(matchMedia('(min-width:1024px)').matches)d().querySelector('[data-weight44=kg]').focus();else d().querySelector('h1').focus({preventScroll:true})
  check()
 }
 // High-risk conditions, asked here because every patient passes here (owner's decision, 30 Dec 2026). Never compulsory: blank means not known, and shock never waits for it.
 const common=[4,5,2,1,8,6],rest=[3,7,9]
 function conditions(){
  const box=d().querySelector('.gateHas');if(!box||!known())return
  const all=more||rest.some(k=>patientHas.state(k))
  box.innerHTML='<p>Any of these? <span>Blank: not known.</span>'+(all?'':'<button type="button" class="moreHas" onclick="gate.moreHas()">More</button>')+'</p><div>'+[...common,...(all?rest:[])].map(k=>{const t=patientHas.state(k);return '<button type="button" data-has="'+k+'" aria-pressed="'+(t==='yes')+'" onclick="gate.has('+k+')">'+(t==='no'?'No '+patientHas.name(k).toLowerCase():patientHas.name(k))+'</button>'}).join('')+'</div>'}
 // This screen opens before the last scripts have loaded. patienthas.js calls ready() so the conditions can be named.
 const known=()=>typeof patientHas==='object'
 function ready(){if(!d().open)return;if(d().querySelector('.heldFacts'))same();else conditions()}
 function has(k){patientHas.flip(k);conditions();d().querySelector('[data-has="'+k+'"]').focus({preventScroll:true})}
 function moreHas(){more=true;conditions();d().querySelector('[data-has="'+rest[0]+'"]').focus({preventScroll:true})}
 function type(el){fluidWeightEdit44(el);check()}
 function guess(key,x){const el=d().querySelector('[data-weight44='+key+']');el.value=x;fluidWeightEdit44(el);check()}
 function sex(x){fluidWeightEdit44({dataset:{weight44:'sex'},value:String(x)});check()}
 function check(){
  const g=d(),m=bodyMass(+v.kg,+v.height,+v.sex),kg=m.Actual,ok=Number.isFinite(kg),big=m.bmi>27.5,preg=!!yn('preg')&&!v.pw,tallBad=!!v.height&&!(m.bmi>0)&&ok
  g.style.setProperty('--fill',ok?Math.max(.08,Math.min(.94,(kg-20)/100)):0);g.classList.toggle('drip',ok)
  for(const b of g.querySelectorAll('.chips button'))b.setAttribute('aria-pressed',b.dataset.kg?+b.dataset.kg===+v.kg:+b.dataset.height===+v.height)
  g.querySelector('.sexes').hidden=!big;for(const b of g.querySelectorAll('[data-sex]'))b.setAttribute('aria-pressed',b.dataset.sex===String(v.sex||''))
  const odd=ok&&(kg<35||kg>150),safe=ok&&!preg&&!tallBad&&(!big||[1,2].includes(+v.sex)),ready=safe&&!!v.height
  g.querySelector('.gateEnd p').textContent=preg?'Choose which weight this is.':!v.kg?'Enter a weight or tap an estimate. Shock can start without one.':!ok?'Enter a weight from 10 to 500 kg.':tallBad?'Check the height. Use centimetres, 80 to 250.':big&&!safe?'Choose male or female.':odd?fmt(kg)+' kg is unusual for an adult. Check it before you continue.':!v.height?'Add a height, or tap an estimate.':''
  const go=g.querySelector('.go');go.textContent=odd&&ready?'Yes, '+fmt(kg)+' kg is right':edit?'Done':'Continue'
  go.disabled=!ready
  // Shock never waits for a number. The dose page shows mL/kg, and a volume only from a valid weight and height.
  g.querySelector('.hangUse').textContent=!(v.dose>0)?'':v.fb==='Adjusted'?'Fluid uses '+fmt(+v.dose,2)+' kg adjusted':'Fluid uses this weight'
  if(edit)g.querySelector('.howNow').textContent=m.bmi>0?'BMI '+fmt(m.bmi)+(m.Ideal>0?'. Ideal '+fmt(m.Ideal,2)+' kg. Adjusted '+fmt(m.Adjusted,2)+' kg':'')+(m.bmi>=50?'. BMI 50 or more: confirm the weight independently.':'.'):'Add a height to work out BMI.'
 }
 function pass(shock){
  if(d().querySelector('.hang input'))check();if(d().querySelector(shock?'.shockNow':'.go')?.disabled&&!shock)return
  if(d().querySelector('.hang input')&&!d().querySelector('.go').disabled)remember()
  if(edit){shell33.apply();if(+before.find(x=>x[0]==='dose')[2]!==+v.dose)v.rate=v.dur='';return finish()}
  passed=true
  const leave=()=>{d().close();d().innerHTML='';d().classList.remove('bye','drip');if(shock)journey.open('shock');else shell33.refresh()}
  if(shock||reduce.matches)return leave()
  d().classList.add('bye');setTimeout(leave,320)
 }
 function cancel(){
  if(!edit)return
  for(const [k,had,x] of before)if(had)v[k]=x;else delete v[k]
  patientHas.load(hadBefore)
  finish()
 }
 // Back to exactly where the button was pressed, redrawn with the new weight.
 function finish(){
  const walking=$('walk').open
  edit=false;before=null;d().close();d().innerHTML='';d().classList.remove('drip','edit')
  if(document.body.classList.contains('home')&&!walking)return shell33.refresh()
  openTab(tab,shortMode,shortIndex);if(walking){document.body.classList.add('home');walkDraw()}
 }
 // Leaves nothing behind: a half-typed weight must not follow the reader into a dose.
 function look(){
  Object.assign(v,{kg:'',height:'',sex:'',measured:'',preg:'',pw:''});pregClear44();shell33.weight()
  passed=true;d().close();d().innerHTML='';d().classList.remove('drip');shell33.refresh()
 }
 // Escape and the phone's back button must not slip past it.
 d().addEventListener('cancel',e=>{e.preventDefault();cancel()});d().addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();cancel()}if(e.key==='Enter'&&e.target.matches('input[type=number]')){e.preventDefault();pass()}})
 d().addEventListener('close',()=>{if(!passed)setTimeout(same,0)})
 if(!(+v.kg>0))same()
 return {ready,keepHas,has,moreHas,forget,fresh,carry,open,type,guess,sex,check,pass,look,cancel}
})()
