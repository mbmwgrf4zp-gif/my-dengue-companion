// Weight before anything else. Compulsory for a patient by the owner's decision, so a one-tap estimate is always within reach.
// "No patient, just looking" opens the app with no weight, so nobody has to invent one to read a lesson.
// Every value goes through the approved weight handlers (pregEdit44, pregWeight44, fluidWeightEdit44, measuredEdit44). Nothing is calculated here.
const gate=(()=>{
 let passed=false,edit=false,before=null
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
 // open() asks for a new patient. open(true) is every weight button in the app: same screen, numbers already in it.
 function open(change=false){
  edit=change;passed=change;before=change?kept.map(k=>[k,k in v,v[k]]):null;d().classList.toggle('edit',edit)
  d().innerHTML='<div class="gateIn"><header>'+(edit?'<button type="button" class="gateBack" onclick="gate.cancel()">‹ Cancel</button>':'<img src="icon.svg" alt="" width="26" height="30"><strong>MY Dengue Companion</strong>')+'</header><h1 tabindex="-1" autofocus>How heavy is this patient?</h1>'+
   '<label class="hang">'+bag+'<span class="hangName" data-kgname44>'+kgName44()+'</span><input data-weight44="kg" type="number" min="10" max="500" step="any" inputmode="decimal" autocomplete="off" placeholder="–" oninput="gate.type(this)"><span class="hangUse"></span></label>'+
   '<p class="guess">Not known? Tap your best estimate.</p>'+chips('kg',[45,50,60,70,80,90],'kg')+
   '<div class="tall"><label>Height (cm)<input data-weight44="height" type="number" min="80" max="250" step="any" inputmode="decimal" autocomplete="off" placeholder="–" oninput="gate.type(this)"></label>'+chips('height',[150,160,170,180],'cm')+'</div>'+
   '<div class="sexes" hidden><p>BMI is above 27.5. Adjusted weight needs this.</p><div><button type="button" data-sex="1" onclick="gate.sex(1)">Male</button><button type="button" data-sex="2" onclick="gate.sex(2)">Female</button></div></div>'+
   '<label class="measured44"><input type="checkbox" data-preg44 onchange="pregEdit44(this.checked);gate.check()"><span>Pregnant or recently delivered</span></label><div data-pregbox44 hidden><label>Which weight is this?<select data-pw44 onchange="pregWeight44(this.value);gate.check()">'+pregOptions44()+'</select></label><p class="weightNote44">Prefer booking weight. ICU suggestion, not CPG.</p></div>'+
   '<label class="measured44"><input type="checkbox" data-measured44 onchange="measuredEdit44(this.checked)"><span>Weight and height were measured<small>Until ticked, volumes are labelled Estimated.</small></span></label><div id="basis33"></div>'+(edit?'<details class="how"><summary>How the weight is chosen</summary><p class="howNow"></p><p>Above BMI 27.5, fluid and urine output use adjusted weight. Otherwise they use actual weight.</p><p>Ideal weight = 50 kg (male) or 45.5 kg (female) + 0.91 × (height in cm − 152). Adjusted = ideal + 0.4 × (actual − ideal).</p><p>Maintenance fluid, and fluid for warning signs without shock, use a maximum of 70 kg. Shock doses and urine output have no cap.</p></details>':'')+'</div>'+
   '<div class="gateEnd"><p role="status"></p><button type="button" class="go" disabled onclick="gate.pass()">Continue</button>'+(edit?'':'<button type="button" class="shockNow" onclick="gate.pass(1)">Treat shock</button><button type="button" class="look" onclick="gate.look()">No patient, just looking</button>')+'</div>'
  if(edit){for(const k of ['kg','height'])d().querySelector('[data-weight44='+k+']').value=v[k]??'';const p=!!yn('preg');d().querySelector('[data-preg44]').checked=p;d().querySelector('[data-pregbox44]').hidden=!p;d().querySelector('[data-measured44]').checked=v.measured==='1';shell33.prepare()}
  if(!d().open)d().showModal()
  if(matchMedia('(min-width:1024px)').matches)d().querySelector('[data-weight44=kg]').focus();else d().querySelector('h1').focus({preventScroll:true})
  check()
 }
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
  check();if(d().querySelector(shock?'.shockNow':'.go')?.disabled&&!shock)return
  if(edit){shell33.apply();if(+before.find(x=>x[0]==='dose')[2]!==+v.dose)v.rate=v.dur='';return finish()}
  passed=true
  const leave=()=>{d().close();d().innerHTML='';d().classList.remove('bye','drip');if(shock)journey.open('shock');else shell33.refresh()}
  if(shock||reduce.matches)return leave()
  d().classList.add('bye');setTimeout(leave,320)
 }
 function cancel(){
  if(!edit)return
  for(const [k,had,x] of before)if(had)v[k]=x;else delete v[k]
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
 d().addEventListener('close',()=>{if(!passed)setTimeout(open,0)})
 if(!(+v.kg>0))open()
 return {open,type,guess,sex,check,pass,look,cancel}
})()
