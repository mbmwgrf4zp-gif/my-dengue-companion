// Presentation layer only. Reads the existing session state; never writes clinical values.
const workspace=(()=>{
 const wide=matchMedia('(min-width:1024px)')
 const panes=['library','medPanel','learnV3','roundPanel','walk','lesson','sourcesApp','ask']
 const behind=()=>[document.querySelector('header'),document.querySelector('.focusBar'),$('companion'),document.querySelector('main'),$('casePane'),$('appFoot')]
 let depth=20,ready=false,skipped=''
 const item=(key,label,fn)=>'<button type="button" data-key="'+key+'" onclick="workspace.go(()=>'+fn+')">'+label+'</button>'
 const railGroups=[
  ['Calculators',[['t1','Fluid volume','tool(1)'],['t2','HCT change','tool(2)'],['t3','Urine output','tool(3)'],['t7','Blood products','tool(7)'],['t4','HLH screen','tool(4)'],['t6','ICU measures','tool(6)'],['medPanel','Medications','meds.open()']]],
  ['Assess and review',[['walk0','Guided assessment','walkOpen(0)'],['walk6','ICU assessment','walkOpen(6)'],['round0','Consultant round','roundUI.open(0)'],['round1','What am I missing?','roundUI.open(1)'],['t0','Observation record','(leaveFocus(),openTab(0,false))'],['t5','Discharge review','tool(5)']]],
  ['Reference',[['learnV3','Learn','learnV3.open()'],['round3','Disease trajectory','roundUI.open(3)'],['sourcesApp','CPG and sources',"showInfo('sourcesApp')"]]]]
 const openPanes=()=>panes.map($).filter(d=>d.open)
 const docked=()=>openPanes().filter(d=>!d.matches(':modal'))

 function init(){
  $('rail').innerHTML='<div class="railBrand"><img src="icon.svg" alt="" width="30" height="36"><strong>MY Dengue Companion</strong></div>'+
   '<button type="button" id="railResume" class="primary" hidden onclick="workspace.go(()=>shell33.resume())">Resume assessment</button>'+
   '<div class="railTop">'+item('home','Home','shell33.home()')+item('ask','Ask Cik Aedes','cik.open()')+item('library','All tools','libraryOpen()')+'</div>'+
   railGroups.map(([title,list])=>'<h2>'+title+'</h2>'+list.map(x=>item(...x)).join('')).join('')+
   '<div class="railEnd">'+'<button type="button" onclick="shell33.more()">More</button></div>'
  // On a workstation these panels sit beside the rail instead of covering the page.
  for(const id of panes){
   const d=$(id),modal=d.showModal
   d.showModal=function(){
    if(!wide.matches)modal.call(this)
    else if(!this.open){this.style.zIndex=++depth;this.show()}
    settle()
   }
  }
  document.addEventListener('close',settle,true)
  document.addEventListener('keydown',keys)
  for(const type of ['input','change','click'])document.addEventListener(type,()=>setTimeout(()=>{patient();markEstimated()},0))
  document.addEventListener('input',e=>{if(e.target.closest?.('#form')&&['kg','height'].includes(e.target.id)){v.measured='';shell33.weight()}})
  // Weight window: the same pregnancy question, with Apply held until the weight type is stated.
  const preview=previewWeight
  window.previewWeight=restore=>{
   const on=$('preg33').checked;$('pregBox33').hidden=!on;preview(restore)
   if(on&&!$('pw33').value)$('apply').disabled=true
  }
  let was=''
  $('preg33').onchange=()=>{if(was)$('kg').value='';$('pw33').value=was='';previewWeight(false)}
  $('pw33').onfocus=()=>{was=$('pw33').value}
  $('pw33').onchange=()=>{if(was&&was!==$('pw33').value){$('kg').value='';$('measured33').checked=false}was=$('pw33').value;previewWeight(false)}
  $('setup').addEventListener('focusin',e=>{if(e.target.id!=='pw33')was=$('pw33').value})
  document.addEventListener('input',e=>{if(e.target.id==='preg'&&e.target.closest('#form')){if(v.pw)v.kg=v.measured='';v.pw='';pregClear44();if($('kg'))$('kg').value=v.kg??'';shell33.weight()}})
  $('bodyInputs').addEventListener('input',e=>{if(['kg','height'].includes(e.target.id))$('measured33').checked=false})
  new MutationObserver(groupLibrary).observe($('library'),{childList:true,subtree:true})
  new MutationObserver(markMed).observe($('medPanel'),{childList:true})
  const pdf=$('sourcesApp');pdf.addEventListener('click',readPdf)
  const size=()=>{document.body.toggleAttribute('data-wide',wide.matches);settle()}
  wide.addEventListener('change',size);ready=true;size();render()
 }
 function closeAll(){
  learnV3.forget()
  for(const d of openPanes())d.id==='walk'?walkClose():d.close()
 }
 function go(fn){closeAll();fn();settle()}
 function settle(){
  const dock=docked(),on=dock.length>0
  for(const el of behind())el.inert=on
  document.body.classList.toggle('docked',on)
  const med=dock.includes($('medPanel'))
  if(med&&$('medIndex').hidden)medList()
  $('medIndex').hidden=!med||tooYoung()
  document.body.classList.toggle('medDock',!$('medIndex').hidden)
  $('medIndex').style.zIndex=$('medPanel').style.zIndex
  mark()
 }
 function mark(){
  const top=openPanes().sort((a,b)=>(+a.style.zIndex)-(+b.style.zIndex)).at(-1)
  let key=shell33.view()==='tool'?'t'+tab:['home','journey'].includes(shell33.view())?'home':''
  if(top)key=top.id==='walk'?'walk'+tab:top.id==='roundPanel'?'round'+['Consultant round','What am I missing?','','Disease trajectory'].indexOf(top.querySelector('h2')?.textContent):top.id==='lesson'?'learnV3':top.id
  for(const b of $('rail').querySelectorAll('[data-key]'))b.dataset.key===key?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')
 }
 function render(){
  if(!ready)return // The protected app draws once before start-up finishes; init() draws again.
  const v=shell33.view()
  $('railResume').hidden=current==='start'||v==='home'||v==='journey'||v==='question'||v==='review'||v==='result'&&!reference
  layout();weightStep();patient();mark();markEstimated()
 }
 // Place supporting material beside the question or treatment on wide screens. Order in the page is unchanged.
 function layout(){
  const page=$('companion').querySelector('.newScreen')
  if(!page||page.querySelector(':scope > .lead'))return
  const kids=[...page.childNodes],actions=page.querySelector(':scope > .resultActions')
  const treat=kids.find(n=>n.id==='routeTreatment44')
  const split=treat?kids.indexOf(treat)+1:kids.findIndex(n=>n.classList?.contains('cpgNote'))
  if(split>0){
   const lead=document.createElement('div'),side=document.createElement('div')
   lead.className='lead';side.className='side'
   kids.forEach((n,i)=>{if(n!==actions)(i<split?lead:side).append(n)})
   page.prepend(lead);lead.after(side)
  }
  // Give the calculated regimen its own block. The conditions above it stay above it.
  const dose=page.querySelector('[data-dose44]')
  if(dose){
   const box=document.createElement('div');box.className='dose'
   const head=dose.previousElementSibling;head.before(box);box.append(head,dose);dial(box,head.textContent)
  }
  const guard=$('routeGuard44'),hct=$('advice41')
  if(guard&&hct){
   const jump=document.createElement('button')
   jump.type='button';jump.className='guardJump';jump.textContent='Treatment is hidden until HCT is reconciled. Go to the warning'
   jump.onclick=()=>{guard.scrollIntoView({block:'center'});guard.querySelector('button')?.focus({preventScroll:true})}
   hct.after(jump)
   const sync=()=>jump.hidden=!guard.textContent
   sync();new MutationObserver(sync).observe(guard,{childList:true})
  }
 }
 // Draw the stated infusion time on a clock face. Any other wording keeps the plain block.
 function dial(box,text){
  const m=/^IV (?:crystalloid|colloid) · [^·]+ · (15–30 min|1 h)$/.exec(text.trim())
  if(!m)return
  const at=(x,r)=>{const a=(x*6-90)*Math.PI/180;return (150+r*Math.cos(a)).toFixed(1)+' '+(150+r*Math.sin(a)).toFixed(1)}
  const arc=m[1]==='1 h'?'<circle cx="150" cy="150" r="134" stroke="#ff6470" stroke-width="22"/>':'<path d="M'+at(15,134)+'A134 134 0 0 1 '+at(30,134)+'" stroke="#ff6470" stroke-width="22"/>'
  const ticks=Array.from({length:12},(_,i)=>'<path d="M'+at(i*5,143)+'L'+at(i*5,i%3?134:125)+'" stroke="#f3f6fc" stroke-width="'+(i%3?2:4)+'"/>').join('')
  // Amount and time each keep their own line, so neither can break in the middle. The words are unchanged.
  const out=box.querySelector('[data-dose44]'),split=()=>{
   const strong=out.querySelector('strong'),t=strong?.lastChild,p=t?.nodeType===3&&/^([\d.,–]+ mL(?:\/h)?)( · )(.+)$/.exec(t.data.trim())
   if(p)t.replaceWith(...[['amt',p[1]],['sep',p[2]],['dur',p[3]]].map(([c,x])=>Object.assign(document.createElement('span'),{className:c,textContent:x})))
   const amount=strong?.querySelector('.amt')
   box.classList.toggle('dial',!!amount);box.classList.toggle('range',amount?.textContent.length>8);box.classList.toggle('longRange',amount?.textContent.length>13)
  }
  split();new MutationObserver(split).observe(out,{childList:true})
  box.style.setProperty('--ring','url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" fill="none"><circle cx="150" cy="150" r="134" stroke="#26324e" stroke-width="22"/>'+arc+ticks+'</svg>')+'")')
 }
 // Shock: ask for weight before the dose, with a one-tap way past it. A skip covers this treatment page only.
 function weightStep(){
  const page=$('companion').querySelector('.newScreen'),dose=page?.querySelector('[data-dose44]')
  if(reference||reviewing||!dose||page.querySelector('.weightStep')||plans[dose.dataset.dose44]?.page===19)return
  const here=path.join()+JSON.stringify(answers)+current
  if(Number.isFinite(quotaWeight44())||skipped===here)return
  const rest=[...page.children],step=document.createElement('section'),title=page.querySelector('h1').textContent
  step.className='weightStep'
  step.innerHTML='<h1 tabindex="-1">Weight for fluid volume</h1><p>'+textSafe(title)+'. Do not delay treatment to find a weight. An estimate is accepted.</p>'+fluidWeightFields44()+'<p class="stepNeed" role="status"></p><button type="button" class="action stepShow">Show treatment</button><button type="button" class="stepSkip">Treat now, skip weight<small>Shows mL/kg without a volume</small></button>'
  for(const el of rest)el.hidden=true
  page.prepend(step)
  const show=step.querySelector('.stepShow'),need=step.querySelector('.stepNeed')
  const check=()=>{
   const m=bodyMass(+v.kg,+v.height,+v.sex),ok=Number.isFinite(quotaWeight44())
   show.disabled=!ok
   need.textContent=ok?'':yn('preg')&&!v.pw?'Choose which weight this is.':!v.kg&&!v.height?'':!Number.isFinite(m.Actual)?'Enter a weight from 10 to 500 kg.':!(m.bmi>0)?'Enter height as well. It decides whether adjusted weight is needed.':'BMI is above 27.5. Select the IBW coefficient.'
  }
  const reveal=()=>{step.remove();for(const el of rest)el.hidden=false;markEstimated();scrollTo(0,0);page.querySelector('h1').focus({preventScroll:true})}
  step.addEventListener('input',()=>setTimeout(check,0));step.addEventListener('change',()=>setTimeout(check,0))
  show.onclick=()=>{bedsideHome();scrollTo(0,0);$('companion').querySelector('h1').focus({preventScroll:true})}
  step.querySelector('.stepSkip').onclick=()=>{skipped=here;reveal()}
  check();step.querySelector('h1').focus({preventScroll:true})
 }
 // Every other output that draws on the shared weight carries the same label.
 function markEstimated(){
  if(!ready)return
  const words=[estimated44()?'Estimated':'',pregLabel44()].filter(Boolean).join(' · '),est=!!words,manual=$('mdBasis')?.value==='4'
  for(const el of document.querySelectorAll('.prbc42 output,#ffp44,#quota43,#urine43,#btBody .btNote strong,#shortResult,main article,#mdOutput')){
   const t=el.textContent.trim(),tool=el.id==='shortResult'||el.tagName==='ARTICLE',med=el.id==='mdOutput'
   const uses=tool?[1,3].includes(tab)&&/\d/.test(t):med?!!$('mdBasis')&&!manual:true
   if(est&&uses&&/\d\s*(mL|mg|micrograms|units|mmol)/.test(t)&&!/^(Enter|Confirm|Select|Check)/.test(t)||est&&tool&&uses)el.dataset.est=words==='Estimated'?'Estimated weight':words;else el.removeAttribute('data-est')
  }
 }
 const tooYoung=()=>v.age!==''&&v.age!=null&&+v.age<18
 function patient(){
  const el=$('casePane')
  if(!ready)return
  const row=(k,x)=>'<div><dt>'+k+'</dt><dd>'+x+'</dd></div>'
  const {pp,u,b,c,d}=facts(),num=k=>Number.isFinite(n(k)),read=[]
  if(num('sbp')&&num('dbp'))read.push(row('BP',fmt(n('sbp'))+'/'+fmt(n('dbp'))+' mmHg'))
  if(Number.isFinite(pp))read.push(row('Pulse pressure',fmt(pp)+' mmHg'))
  if(num('hr'))read.push(row('Heart rate',fmt(n('hr'))+' bpm'))
  if(Number.isFinite(d))read.push(row('HCT',fmt(b)+' to '+fmt(c)+'%'),row('HCT change',fmt(d/b*100)+'% relative'))
  if(Number.isFinite(u))read.push(row('Urine',fmt(u,2)+' mL/kg/h'))
  const steps_=path.filter(k=>answers[k])
  const html='<section><h2>Weight</h2>'+(+v.kg>0?'<dl>'+row(weightName44('Actual')+(estimated44()?' (estimated)':' (measured)'),fmt(+v.kg,2)+' kg')+row('Fluid',v.dose>0?textSafe(weightName44(v.fb))+' '+fmt(+v.dose,2)+' kg':'Not set')+row('Urine',v.uw>0?textSafe(weightName44(v.ub||''))+' '+fmt(+v.uw,2)+' kg':'Not set')+'</dl>':'<p>Not entered. Needed for volumes and rates.</p>')+'<button type="button" onclick="editWeight()">'+(+v.kg>0?'Edit weight':'Set weight')+'</button></section>'+
   (journey.state.at?'<section><h2>Journey</h2>'+journey.summary()+'</section>':'')+
   '<section><h2>Assessment</h2>'+(steps_.length?'<ol>'+steps_.map(k=>'<li>'+textSafe(steps[k].title)+'<b>'+textSafe(shown(k))+'</b></li>').join('')+'</ol>'+(shell33.done()&&!reviewing?'<button type="button" onclick="workspace.go(()=>reviewAnswers(true))">Edit answers</button>':''):'<p>Not started.</p>')+'</section>'+
   (read.length?'<section><h2>Entered readings</h2><dl>'+read.join('')+'</dl></section>':'')+
   '<section class="caseEnd"><button type="button" onclick="shell33.action(5)">New patient</button><p>Kept in this window only. Reloading clears everything.</p></section>'
  if(el.dataset.html!==html){el.dataset.html=html;el.innerHTML=html}
 }
 // Search results arrive as one long list; add headings that match what each entry opens.
 // Tools: only what turns a number into an answer, or a short bedside check. Name, plain-words hint, action.
 const toolbox=[
  ['Most used',[['Fluid volume','mL/kg to mL/h','tool(1)'],['HCT change','Rise or fall','tool(2)'],['Urine output','mL/kg/h','tool(3)'],['Blood products','Cells, plasma, platelets','tool(7)']]],
  ['ICU scores',[['ROX','Is HFNC failing?','roundsGuide.show(9)'],['HACOR','Is NIV failing?','roundsGuide.show(10)'],['AKI stage','KDIGO','roundsGuide.show(11)'],['Abdominal pressure','IAP and perfusion','roundsGuide.show(12)'],['DIC score','Overt DIC, ISTH','roundsGuide.show(13)'],['HLH screen','HScore','tool(4)']]],
  ['Checks',[['Pulse pressure','And illness day','tool(0)'],['Reduce or stop IV?','Leakage and overload','roundsGuide.show(1)'],['Fluid accumulation','Total in against out','roundsGuide.show(8)'],['ICU measures','Gas, ventilator, echo','tool(6)'],['Discharge','Ready to go home?','tool(5)']]]]
 // Everything that is read rather than calculated. Shown on "Bleeding or other problems".
 const ref=(...ks)=>ks.map(k=>[refs[k][0],"openReference('@"+k+"')"])
 const rounds=(...xs)=>xs.map(([t,i])=>[t,'roundsGuide.show('+i+')'])
 const shelf=()=>[
  ['Shock, fluid and HCT',[...ref('comp','decomp','shock','fluid','blood','urine'),['Fluid paradox','roundUI.open(2)']]],
  ['Lungs, heart, brain, liver',[...ref('resp'),...rounds(['Respiratory support',5]),...ref('cardiac'),...rounds(['Myocarditis',7]),...ref('neuro','liver'),...rounds(['Acute liver failure',6]),...ref('muscle','metabolic')]],
  ['Fever and infection',ref('hlh','infection')],
  ['Pregnancy and other conditions',rounds(['Pregnancy & anaesthesia',2],['Patient considerations',3],['Medication review',4])],
  ['Review the whole patient',[...rounds(['Monitoring schedule',0]),['Consultant round','roundUI.open(0)'],['What am I missing?','roundUI.open(1)'],...[['Guided assessment',0],['ICU assessment',6]].map(([t,i])=>[t,'walkOpen('+i+')']),...ref('febrile','critical','recovery')]]]
 let fold=-1
 const guides_=()=>'<h2>Read a guide</h2><div class="shelf">'+shelf().map(([t,rows],i)=>'<details name="shelf"'+(i===fold?' open':'')+' ontoggle="workspace.fold('+i+',this.open)"><summary>'+t+'</summary><div>'+rows.map(([s,fn])=>'<button type="button" onclick="'+fn+'">'+s+'</button>').join('')+'</div></details>').join('')+'</div>'
 function setFold(i,on){if(on)fold=i;else if(fold===i)fold=-1}
 function groupLibrary(){
  const box=$('matches');if(!box||box.dataset.tools)return
  box.dataset.tools='1';$('look').hidden=true;$('library').querySelector('h2').textContent='Tools'
  box.innerHTML=toolbox.map(([t,rows])=>'<h3>'+t+'</h3>'+rows.map(([s,hint,fn])=>'<button type="button" class="choice" onclick="'+fn+'">'+s+'<small>'+hint+'</small></button>').join('')).join('')
  box.insertAdjacentHTML('afterend','<nav class="footBar" aria-label="Main">'+shell33.bar('tools','closeLibrary();')+'</nav>')
 }
 function medList(){
  $('medIndex').innerHTML='<label>All medications<input type="search" id="medFind" placeholder="Drug, indication or class" autocomplete="off"></label><div id="medRows"></div>'
  $('medFind').oninput=medRows;medRows()
 }
 function medRows(){
  const q=$('medFind').value.trim(),list=(q?meds.matches(q):[...meds.rows]).sort((a,b)=>a.name.localeCompare(b.name))
  $('medRows').innerHTML=list.map(r=>'<button type="button" data-med="'+r.id+'" onclick="workspace.med('+r.id+')">'+r.name+'</button>').join('')||'<p>No match in this library.</p>'
  markMed()
 }
 function med(id){tooYoung()?meds.open():meds.card(id)}
 function markMed(){
  const name=$('drug33')?.textContent
  for(const b of $('medIndex').querySelectorAll('[data-med]'))name&&b.textContent===name?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')
 }
 // Guideline sections open beside the index when the browser can show PDFs; otherwise the link behaves as before.
 function readPdf(e){
  const a=e.target.closest('a.jumpPage,a.pdfOpen')
  if(!a||!wide.matches||!navigator.pdfViewerEnabled||e.ctrlKey||e.metaKey||e.shiftKey)return
  e.preventDefault()
  $('sourcesApp').querySelector('iframe')?.remove()
  const f=document.createElement('iframe');f.title='Management of Dengue in Adults, 4th edition';f.src=a.getAttribute('href')+(a.hash?'&navpanes=0':'')
  $('sourcesApp').classList.add('reading');$('sourcesApp').append(f)
  for(const x of $('sourcesApp').querySelectorAll('.jumpPage,.pdfOpen'))x===a?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current')
 }
 function keys(e){
  if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey)return
  const typing=e.target.closest?.('input,select,textarea')
  if(e.key==='Escape'&&!document.querySelector('dialog:modal')){
   const top=docked().sort((a,b)=>(+a.style.zIndex)-(+b.style.zIndex)).at(-1)
   if(top){e.preventDefault();top.id==='walk'?walkClose():top.close();settle()}
   return
  }
  if(e.key==='/'&&!typing&&wide.matches&&!document.querySelector('dialog:modal')){e.preventDefault();go(()=>cik.open());return}
  // Arrow keys move between answers. Enter still confirms, so a stray key cannot change the pathway.
  if(!typing&&(e.key==='ArrowDown'||e.key==='ArrowUp')&&document.body.dataset.view==='question'&&!document.querySelector('dialog[open]')){
   const list=[...$('companion').querySelectorAll('.choice')],at=list.indexOf(document.activeElement)
   if(at<0&&document.activeElement!==$('companion').querySelector('h1')&&document.activeElement!==document.body)return
   e.preventDefault();list[Math.max(0,Math.min(list.length-1,at+(e.key==='ArrowDown'?1:-1)))]?.focus()
  }
 }
 return {init,go,render,patient,med,guides:guides_,fold:setFold}
})()
