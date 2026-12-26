// ICU assessment: quick entry, or step by step. Presentation only.
// Every value is written through the approved form field and its own input event. Every number shown comes from the approved functions.
const icuQuick=(()=>{
 // One page per section: what is always open, then groups that open when needed. A field not listed here is still shown, in the open part.
 const plan=[
  [['Arterial line and CVP','cvp wave zero rhythm'],['Vasopressors','press na'],['Haematocrit','unit base cur']],
  [['Earlier lactate','prior interval'],['Oxygen delivery','hb sat scv ven']],
  [],
  [['FloTrac values','co ci sv svi svr svri']],
  [['IVC','ivcmax ivcmin']],[],[],[]]
 let mode='',last=null,carried='',autoTime=v.time,edit={}
 const icu=()=>tab===6,ago={febrile:1,critical:2,recovery:3}
 const say=(el,x)=>{if(el&&el.value!==String(x)){el.value=String(x);el.dispatchEvent(new Event('input',{bubbles:true}))}}
 // The phase chosen on Home, and the present time, are filled in unless the user has set them here.
 function carry(){
  const p=ago[journey.state.at]
  if(p&&(!+v.phase||String(v.phase)===carried)){say($('phase'),p);carried=String(p)}
  if(v.time===v.when||v.time===autoTime){const t=now();say($('time'),t);autoTime=t}
 }
 const phase=()=>$('phase').selectedOptions[0].text
 const open_=walkOpen;walkOpen=function(t,g=-1){mode=t===6&&g>=0?'guided':'';last=null;edit={};open_(t,g)}
 const back=walkBack;walkBack=function(){if(icu()&&walkGroup===-1&&mode){mode='';walkDraw();return}back()}
 const draw=walkDraw;walkDraw=function(){
  if(!icu()){last=walkGroup;return draw()}
  const entering=last!==walkGroup;last=walkGroup
  if(walkGroup===-1&&!mode){carry();return ask()}
  if(mode==='quick'&&walkGroup>=0)return page()
  // Step by step starts at the first question that still needs an answer. Back still reaches the time and the phase.
  if(walkGroup===0&&walkIndex===0&&entering){carry();walkIndex=carried&&String(v.phase)===carried?2:1}
  draw()
  const body=$('walk').querySelector('.walkBody')
  if(walkGroup===0&&walkIndex>1)body.querySelector('p').insertAdjacentHTML('afterend','<p class="iqHeld"><span>'+textSafe(+v.phase?phase()+' phase':'Phase uncertain')+', '+when()+'</span><button type="button" onclick="walkIndex=1;walkDraw()">Change</button></p>')
  if(walkGroup>=0)body.querySelector('.walkActions').insertAdjacentHTML('afterend','<button type="button" class="iqSwap" onclick="icuQuick.use(\'quick\')">Show this section on one page</button>')
 }
 const when=()=>{const t=String(v.time||'');return !t?'time not set':(t.slice(0,10)===now().slice(0,10)?'today ':t.slice(8,10)+'/'+t.slice(5,7)+' ')+t.slice(11,16)}
 const frame=html=>{$('walk').innerHTML='<div class=walkBar>'+backButton('walkBack()')+'<span>ICU assessment</span><i></i></div><div class="walkBody iq">'+html+'</div>';$('walk').scrollTop=0;const h=$('walk').querySelector('h1');h.tabIndex=-1;h.focus({preventScroll:true})}
 function ask(){frame('<h1>How do you want to enter?</h1><p>Both use the same patient data. You can switch at any time.</p><div class="walkChoices iqTwo"><button type="button" onclick="icuQuick.use(\'quick\')"><span>Quick entry<small>Each section on one page</small></span></button><button type="button" onclick="icuQuick.use(\'guided\')"><span>Step by step<small>One question at a time, with the reasons</small></span></button></div>')}
 function use(m){mode=m;if(walkGroup>=0&&m==='guided')walkIndex=0,last=null;walkDraw()}
 const label=k=>textSafe(names[k]),yesNo=el=>el.tagName==='SELECT'&&[...el.options].map(o=>o.text).join('|')==='Unknown|Yes|No'
 const before=k=>former[k]!=null&&$(k).value===''&&(!['base','cur'].includes(k)||+(v.unit||0)===+former.unit)
 function box(k){
  const el=$(k)
  if(yesNo(el))return '<div class="iqYes" role="group" aria-label="'+label(k)+'"><span>'+label(k)+'</span><div>'+[[1,'Yes'],[2,'No']].map(([i,t])=>'<button type="button" data-yes="'+k+'" data-v="'+i+'" onclick="icuQuick.yes(\''+k+'\','+i+')">'+t+'</button>').join('')+'</div></div>'
  return '<div class="iqBox"><label><span>'+label(k)+'</span><i data-slot="'+k+'"></i></label>'+(before(k)?'<button type="button" class="iqOld" onclick="icuQuick.old(\''+k+'\')">Use previous · '+textSafe(former[k])+'</button>':'')+'</div>'
 }
 function page(){
  const i=walkGroup,sections=getSections(),keys=walkFields(),groups=plan[i].map(([t,s])=>[t,s.split(' ').filter(k=>keys.includes(k))])
  if(i===0)carry()
  const tucked=groups.flatMap(g=>g[1]),main=keys.filter(k=>!tucked.includes(k)&&k!=='time'&&k!=='phase'),nums=main.filter(k=>!yesNo($(k))),marks=main.filter(k=>yesNo($(k)))
  const held=(k,text)=>'<div class="iqHeld">'+(edit[k]?box(k):'<span>'+text+'</span><button type="button" onclick="icuQuick.change(\''+k+'\')">Change<span class="srOnly"> '+(k==='time'?'time':'phase')+'</span></button>')+'</div>'
  frame('<h1>'+sections[i][0]+'</h1>'+
   (i===0?held('time','Time: '+when())+held('phase',+v.phase?textSafe(phase())+' phase'+(String(v.phase)===carried?', chosen earlier':''):'Phase uncertain'):'')+
   (keys.includes('ml')?'<button type="button" class="iqWeight" onclick="editWeight()">'+(v.uw?textSafe(v.ub)+' '+v.uw+' kg · Edit':'Choose urine weight')+'</button>':'')+
   '<div class="iqGrid">'+nums.map(box).join('')+(i===0?'<div class="iqBox"><span>Pulse pressure (mmHg)</span><output id="iqPP"></output></div>':'')+'</div>'+
   (marks.length?'<div class="iqMarks">'+marks.map(box).join('')+'</div>':'')+
   groups.map(([t,ks])=>'<details class="iqMore"'+(ks.some(k=>k!=='unit'&&$(k).value!==''&&(!$(k).options||+$(k).value>0))?' open':'')+'><summary>'+t+'</summary><div class="iqGrid">'+ks.map(box).join('')+'</div></details>').join('')+
   '<div id="iqFound" aria-live="polite"></div>'+
   '<p>Leave unavailable values blank.</p><div class="walkActions"><button type="button" class="primary" onclick="icuQuick.next(-2)">Review findings</button>'+(i<sections.length-1?'<button type="button" onclick="icuQuick.next('+(i+1)+')">Next: '+sections[i+1][0]+'</button>':'')+'</div>'+
   '<button type="button" class="iqSwap" onclick="icuQuick.use(\'guided\')">Do this section step by step</button>'+
   '<details><summary>Why check this?</summary><p>'+sections[i][2]+'</p>'+badge(icuKeys[i],true)+guides.link(i)+'</details>')
  for(const slot of $('walk').querySelectorAll('[data-slot]')){
   const k=slot.dataset.slot,src=$(k),el=src.cloneNode(true);el.id='iq_'+k;el.value=src.value;el.hidden=false;el.dataset.k=k
   if(el.tagName==='INPUT')el.enterKeyHint='next'
   el.oninput=()=>{say(src,el.value);if(k==='time')autoTime='';if(k==='phase')carried='';sync(el)}
   el.onkeydown=e=>{if(e.key!=='Enter')return;e.preventDefault();const all=[...$('walk').querySelectorAll('.iq input')].filter(x=>x.checkVisibility()),n=all[all.indexOf(el)+1];n?n.focus():el.blur()}
   slot.replaceWith(el)
  }
  sync()
 }
 // Changing the HCT unit converts both samples, so every box is read back from the form after each change.
 function sync(active){
  for(const el of $('walk').querySelectorAll('[data-k]'))if(el!==active&&el.value!==$(el.dataset.k).value)el.value=$(el.dataset.k).value
  for(const b of $('walk').querySelectorAll('[data-yes]'))b.setAttribute('aria-pressed',$(b.dataset.yes).value===b.dataset.v)
  if($('iqPP')){const p=facts().pp;$('iqPP').textContent=Number.isFinite(p)?fmt(p):'–'}
  const found=walkAlerts()+$('out'+walkGroup).innerHTML,box=$('iqFound');if(box&&box.dataset.html!==found){box.dataset.html=found;box.innerHTML=found}
 }
 function yes(k,i){say($(k),$(k).value===String(i)?0:i);sync()}
 function old(k){say($(k),former[k]);page()}
 function change(k){edit[k]=true;page();$('iq_'+k).focus()}
 function next(g){for(const el of $('walk').querySelectorAll('[data-k]'))if(!el.checkValidity()){const d=el.closest('details');if(d)d.open=true;el.reportValidity();return}walkGroup=g;walkIndex=0;walkDraw()}
 return {use,yes,old,change,next,mode:()=>mode}
})()
