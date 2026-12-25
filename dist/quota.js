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
 const start=shortStart;shortStart=function(...a){start(...a);if(shortMode&&$('shortCard'))bring()}
 const draw=shortDraw;shortDraw=function(...a){draw(...a);paint();held()}
 return {open,settle,paint}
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
