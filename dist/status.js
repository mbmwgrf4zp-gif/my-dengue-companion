// One answer to "how is this patient now?", used by Home, the question header, the handover, Recovery and Need ICU? (owner's decision, 26 Dec 2026).
// It reads the pathway the doctor is in. It decides nothing, stores nothing, and goes with New patient.
const care=(()=>{
 const ever={shock:false,bleed:false}
 const kind=k=>{const x=k.replace('@','')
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
 const seen=()=>{note();return {...ever}}
 const line=()=>{const n=now(),s=seen(),first=answers.start?shown('start'):''
  return n&&(!/^(Comp|Decomp|Persist|Major|Possible|Suspected|Bleeding)/.test(n)&&(s.shock||s.bleed)?(s.shock&&s.bleed?'Shock and bleeding pathways were':s.shock?'A shock pathway was':'A bleeding pathway was')+' also used for this patient.':n!==first&&first&&!n.startsWith(first)?'Started as: '+first+'.':'')}
 // What argues against recovery. Unmarked signs do not count: only a clear "No", shock or bleeding treated here, or low urine.
 function against(no){
  const s=seen(),u=urine45()
  return [...no.map(x=>x+': marked No'),...(s.shock?['Shock pathway used for this patient']:[]),...(s.bleed?['Bleeding pathway used for this patient']:[]),...(u<.5?['Urine '+fmt(u,2)+' mL/kg/h']:[])]
 }
 return {now,note,seen,line,against}
})()
