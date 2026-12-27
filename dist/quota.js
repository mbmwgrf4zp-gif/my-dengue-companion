// What was worth keeping from the old "Full view" pages, on the short ones (owner's decision, 25 Dec 2026).
// Every number comes from the approved functions (quota45, intake45, hoursIn45, quotaResult43). Nothing is calculated here but what is left.
const quota=(()=>{
 const live=()=>shortMode&&tab===1&&n('purpose')===4&&$('shortCard')?.dataset.ask==='amount'
 function build(){
  const box=document.createElement('section');box.id='quotaBox';box.hidden=true
  box.innerHTML='<h2>48-hour intake and quota</h2><p>Critical phase with warning signs, no shock.</p><div id="quotaFields"></div><div id="quotaTiles" aria-live="polite"></div><div id="quotaFell"></div><p id="quotaText"></p>'
  $('shortInfo').after(box)
  const start=$('start').closest('label');start.firstChild.nodeValue='When did the critical phase begin?';$('quotaFields').append(start)
  const total=document.createElement('label');total.innerHTML='Total oral + IV since then (mL), with blood<input id="quotaTotal" type="text" inputmode="decimal" autocomplete="off">'
  const el=total.querySelector('input');el.value=sharedInput44('qused',Number.isFinite(quotaUsed44())?quotaUsed44():'')
  el.addEventListener('input',e=>{e.stopPropagation();clinicalInput43('qused',el.value);update()})
  el.addEventListener('change',()=>{keepIntake45();update()})
  $('quotaFields').append(total);$('quotaBox').insertAdjacentHTML('beforeend',badge(19))
 }
 const tile=(t,x,u)=>'<div><small>'+t+'</small><b>'+x+'</b><span>'+u+'</span></div>'
 function paint(){
  const box=$('quotaBox');if(!box)return
  box.hidden=!live();if(box.hidden)return
  const q=quota45(quotaWeight44()),{used,old}=intake45(),h=hoursIn45(),left=q-used,time=48-h
  $('quotaTiles').innerHTML=tile('Quota',fmt(q,0),'mL in 48 h')+tile(left<0?'Over by':'Left',Number.isFinite(left)?(old&&left>=0?'≤ ':'')+fmt(Math.abs(left),0):'–','mL')+tile('Time left',Number.isFinite(time)?fmt(Math.max(0,Math.floor(time)),0):'–','hours')
  $('quotaTiles').classList.toggle('over',left<0||time<=0)
  $('quotaText').textContent=(time<=0?'Past 48 hours. Get senior review if IV fluid is still needed. ':'')+quotaResult43().replace(' remaining Not',' remaining. Not')
  const fell=$('quotaFell');fell.innerHTML=fell45()?fellCard45().replaceAll('settleIntake45(','quota.settle('):''
 }
 // Same three steps as settleIntake45, but the reader stays on this page.
 function settle(useNew){
  if(useNew){v.intake45=v.intakeAsk45;v.intakeAt45=recorded45()}
  delete v.intakeAsk45;clinical43.qused=useNew?String(v.intake45):'';$('quotaTotal').value=useNew?String(v.intake45):'';update()
 }
 function open(){if(n('purpose')!==4){v.purpose='4';v.mode='0';v.rate=v.dur=''}tool(1)}
 // Approved text that only the old pages showed, moved as it is.
 function bring(){
  const find=(s,re)=>[...$('form').querySelectorAll(s)].find(e=>re.test(e.textContent)&&!e.closest('#shortCard')),last=e=>{if(e)$('shortCard').append(e)}
  if(tab===1){build();{const d=find('details',/^CPG initial references/);if(d)d.querySelector('summary').textContent='CPG starting rates';last(d)}}
  if(tab===2){const p=find('section>p',/Relative change =/);if(p)p.textContent=p.textContent.replace('Use the same unit for both samples. ','');last(p)}
  if(tab===3)last(find('section>p',/Confirm the header denominator/))
  if(tab===5&&shortIndex===0){last(find('section>p',/24–48 hours afebrile/));last(find('details',/^Home advice/))}
  if(tab===5&&shortIndex===1&&!historyRows.length)$('shortFields').insertAdjacentHTML('afterbegin','<p class="noHand">Nothing saved yet. Finish a guided assessment and tap Save to handover.</p><button class="primary" type="button" onclick="walkOpen(0)">Guided assessment</button>')
 }
 // A dose held back by the quota, the 48 hours or a total that fell is a warning, never small print.
 function held(){
  const s=$('shortInfo');if(!s||!shortMode||tab!==1)return
  const why=fluid36().why,x=/^(Would pass|More than 48|Total intake|Signs of shock)/.test(why);s.classList.toggle('held',x)
  if(x)s.textContent=why.replace('Settle this on the assessment page first.','Settle this below.')
 }
 // Febrile maintenance: CPG Tables 11–12 (4, 2, 1 mL/kg/h for the first 10 kg, the next 10 kg and the rest, up to 70 kg). The rate is worked out, never typed.
 const upkeep=w=>Math.min(w,10)*4+Math.min(Math.max(w-10,0),10)*2+Math.max(Math.min(w,70)-20,0)
 function maint(){
  if(!shortMode||tab!==1||!$('shortCard'))return
  const on=n('purpose')===1&&$('shortCard').dataset.ask==='amount';$('shortCard').classList.toggle('upkeep',on)
  let box=$('maintBox');if(!on){box?.remove();return}
  if(!box){box=document.createElement('section');box.id='maintBox';$('shortFields').after(box)}
  if(n('mode')===1)v.mode='0' // Maintenance is always a rate.
  const f=fluid36(),rate=f.w>0?upkeep(f.w):NaN
  box.innerHTML='<h2>Total fluid needed, oral and IV together</h2>'+(Number.isFinite(rate)?'<div class="maintRate"><b>'+fmt(rate,0)+'</b> mL/h<small>'+fmt(rate*24,0)+' mL a day'+(estimated44()?', estimated weight':'')+'</small></div>':'')+'<p>Encourage drinking. Give IV only if the patient cannot drink enough or is dehydrated, and cut it back as drinking improves.</p>'+badge('maint')
 }
 evidence.maint=['Tables 11–12 · p. 41 · Recommendation 6','Holliday–Segar formula, weight limit 70 kg. Total of oral and IV fluid in the febrile phase.']
  // ABG and ventilator, Fluid responsive?: each tab shows the note, source and warning that belong to it. The words are the app's own.
 function own(){
  const note=$('shortInfo')?.firstChild;if(!shortMode||tab!==6||note?.nodeType!==3||shortIndex>1)return
  const at=note.data.indexOf(' Lactate can also rise');if(at<0)return
  note.data=shortIndex?note.data.slice(at+1):note.data.slice(0,at)
  if(!shortIndex)[...$('shortInfo').children].slice(1).forEach(e=>e.remove())
 }
 const ppv=()=>{if(shortMode&&tab===6)for(const e of $('flags').children)if(/^PPV \/ SVV/.test(e.textContent.trim()))e.hidden=shortIndex!==3}
 const start=shortStart;shortStart=function(...a){start(...a);if(shortMode&&$('shortCard')){bring();own()}}
 const draw=shortDraw;shortDraw=function(...a){draw(...a);paint();held();maint();ppv()}
 // Treatment page: the total goes in directly above the dose it decides, so the change is always in view.
 function dock(page){
  const out=$('quota43'),panel=out?.closest('.panel41'),treat=page.querySelector('#routeTreatment44')
  if(!panel||!treat||panel.classList.contains('docked45')||!page.querySelector('[data-dose44]'))return
  const p=panel.querySelector('p'),more=document.createElement('details'),line=document.createElement('p')
  panel.classList.add('docked45');line.className='quotaNow';line.setAttribute('aria-live','polite');out.removeAttribute('aria-live')
  more.innerHTML='<summary>Not for shock. What counts?</summary>';more.append(p,out,...panel.querySelectorAll('.source,.badge,details.src'))
  panel.append(line,more)
  const rest=[...panel.children].filter(e=>!['H2','LABEL'].includes(e.tagName)&&e!==line&&e!==more);more.append(...rest)
  const show=()=>{
   const q=quota45(quotaWeight44()),{used,old}=intake45(),left=q-used
   line.classList.toggle('over',left<0)
   line.innerHTML=!Number.isFinite(q)?textSafe(out.textContent):!Number.isFinite(used)?'<b>Limit '+fmt(q,0)+' mL</b> in 48 h':'<b>'+(old?'At least ':'')+fmt(used,0)+' of '+fmt(q,0)+' mL</b><span>'+(left<0?'Over by '+fmt(-left,0)+' mL':(old?'At most ':'')+fmt(left,0)+' mL left')+'</span>'+(estimated44()?'<span class="est44">Estimated weight</span>':'')
   if(left<0)more.open=true
  }
  show();new MutationObserver(show).observe(out,{childList:true,characterData:true,subtree:true})
  treat.before(panel)
 }
 return {open,settle,paint,dock}
})()
// Saves a guided review to the handover text, through the app's own record functions and checks.
const handover=(()=>{
 function save(){
  const note=$('walkSave').querySelector('p'),say=t=>{note.textContent=t},before=historyRows.length
  if(!v.time||historyRows.some(x=>x.startsWith(v.time))){v.time=now();if($('time'))$('time').value=v.time}
  if(historyRows.some(x=>x.startsWith(v.time)))return say('Already saved this minute. Wait a minute to save again.')
  if(tab===0&&!(facts().day>0))return say('Add the fever onset date first, under Timing, phase and age.')
  if(tab===6)saveICU();else record()
  if(historyRows.length>before)$('walkSave').innerHTML='<p role="status"><b>Saved to handover.</b> It clears when the app closes, so copy it now.</p><button class="primary" onclick="handover.show()">Open handover</button>'
 }
 function show(){$('walk').close();$('walk').innerHTML='';openTab(5,true,1)}
 return {save,show}
})()
