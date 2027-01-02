// One answer to "how is this patient now?", used by Home, the question header, the handover, Recovery and Need ICU? (owner's decision, 26 Dec 2026).
// It reads the pathway the doctor is in. It decides nothing, stores nothing, and goes with New patient.
const care=(()=>{
 const ever={shock:false,bleed:false}
 const kind=k=>{const x=String(k||'').replace('@','')   // a missing key means no status, not a thrown error
  return /^(cStage|c(First|Second|Third|Hct|Repeat|Initial|Monitor|Pending|Continue|Better|Colloid))$/.test(x)?'Compensated shock':/^(dStage|d(First|Second|Hct|Initial|Monitor|Pending|Continue|Better))$/.test(x)?'Decompensated shock':/^(mechanism|loss|distribution|pump|obstruction|mixed|noBase)$/.test(x)?'Persistent or recurrent shock':x==='major'?'Major bleeding':x==='occult'?'Possible significant bleeding':x==='bleeding'?'Suspected bleeding':x==='bloodReview'?'Bleeding review':''}
 // The latest pathway reached, not the first one chosen.
 function now(){
  if(current==='start')return ''
  const at=[...path,current].map(kind).filter(Boolean).at(-1)
  return at?at+(/^@[cd]Better$/.test(current)?', improving':''):answers.start?shown('start'):''
 }
 // Shock: opened and answered, or on a shock page now. Bleeding: the same, unless the review found none.
 function note(){
  const all=[...path,...(current.startsWith('@')?[current]:[])].map(kind)
  if(all.some(x=>/shock$/.test(x)))ever.shock=true
  if(all.some(x=>/^(Major|Possible)/.test(x))||path.includes('bleeding')&&current!=='@bloodReview')ever.bleed=true
 }
 const seen=()=>{note();return {...ever,bleed:ever.bleed||typeof bloodNow==='object'&&bloodNow.any()}}
 const line=()=>{const n=now(),s=seen(),first=answers.start?shown('start'):''
  return n&&(!/^(Comp|Decomp|Persist|Major|Possible|Suspected|Bleeding)/.test(n)&&(s.shock||s.bleed)?(s.shock&&s.bleed?'Shock and bleeding pathways were':s.shock?'A shock pathway was':'A bleeding pathway was')+' also used for this patient.':n!==first&&first&&!n.startsWith(first)?'Started as: '+first+'.':'')}
 // What argues against recovery. Unmarked signs do not count: only a clear "No", shock or bleeding treated here, or low urine.
 function against(no){
  const s=seen(),u=urine45()
  return [...no.map(x=>x+': marked No'),...(s.shock?['Shock pathway used for this patient']:[]),...(s.bleed?['Bleeding pathway used for this patient']:[]),...(u<.5?['Urine '+fmt(u,2)+' mL/kg/h']:[])]
 }
 return {now,note,seen,line,against}
})()
// Decoration stops while shock or bleeding is being managed: its page, or a pathway in progress. Moving pictures that teach, such as the ultrasound loops, still play.
const stillAir=(()=>{
 const shock=()=>{const v=document.body.dataset.view;return v==='journey'&&/^(shock|blood)$/.test(journey.page())||/shock|bleeding/i.test(care.now())}
 // The vessel is stopped once per shock episode, on whichever page. Play on Home still works, and it runs again after shock.
 const flip=()=>{const b=document.querySelector('#companion .flow')||document.createElement('i');journey.toggle(b);return b.classList.contains('off')}
 let mine=false
 function check(){
  const on=shock();if(on===document.body.classList.contains('stillAir'))return
  document.body.classList.toggle('stillAir',on)
  if(on){mine=flip();if(!mine)flip()} // It was already paused: leave it paused.
  else if(mine){if(flip())flip();mine=false}}
 new MutationObserver(check).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['data-view','open']})
 return {check,shock}
})()
