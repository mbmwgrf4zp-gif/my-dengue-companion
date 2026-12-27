// What to do when urine is below 0.5 mL/kg/h. Shown under the approved result. It reads values and calculates nothing.
// Owner's decisions, 26 Dec 2026: perfusion first; no bolus for low urine alone; a loop diuretic only with good perfusion and wet lungs, with no dose.
const lowUrine=(()=>{
 let open=null,last='',known=''
 const go=(label,fn,main)=>'<button type="button"'+(main?' class="uoMain"':'')+' onclick="'+fn+'">'+label+'</button>'
 const list=a=>'<ol>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ol>'
 // Findings the user has already entered that point to poor perfusion.
 function seen(){
  const f=facts(),out=[]
  if(n('crt')>3)out.push('refill '+fmt(n('crt'))+' s')
  if(f.pp<20)out.push('pulse pressure '+fmt(f.pp)+' mmHg')
  if(lowBp45())out.push('systolic BP '+fmt(n('sbp'))+' mmHg')
  if(yn('shock'))out.push('suspected shock')
  return out
 }
 const branch=(k,cls,title,signs,body)=>'<details class="uoWay '+cls+'" data-k="'+k+'" name="uoWay"'+(open===k?' open':'')+' ontoggle="lowUrine.set(\''+k+'\',this.open)"><summary><span>'+title+'<small>'+signs+'</small></span></summary><div>'+body+'</div></details>'
 function html(u,h){
  const s=seen(),long=h>=4
  // A new finding of poor perfusion opens that branch, whatever was open before. After that the user's choice stands.
  if(open===null||s.length&&s.join()!==known)open=s.length?'poor':''
  known=s.join()
  return '<h2>Urine is low. How is the patient?</h2>'+(long?'<p class="uoWarn"><b>Low over '+fmt(h)+' hours: a warning sign.</b> Hospital care, even if the BP is normal.</p>':'')+
   branch('poor','red','Poor perfusion','Refill over 3 s, cool skin, weak pulse or narrow pulse pressure',(s.length?'<p><b>You entered:</b> '+s.join(', ')+'.</p>':'')+'<p><b>Treat as shock now.</b> Do not wait for the catheter check. Look for bleeding.</p>'+go('Treat shock',"journey.open('shock')",1)+go('Suspected bleeding','shell33.start(4)'))+
   branch('wet','yel','Perfusion good, lungs wet','Rising oxygen need, B-lines or pulmonary oedema','<p><b>No bolus. Reduce or stop IV fluid. Call your senior.</b></p><p>With your senior, consider a loop diuretic only while perfusion and BP are good. Never for low urine alone.</p><p>Overload not settling, high potassium or severe acidosis: ask about kidney support early.</p>'+go('Reduce or stop IV?','roundsGuide.show(1)',1)+go('Kidney review and dialysis triggers',"openReference('@urine')"))+
   branch('dry','blu','Perfusion good, lungs clear','Neither of the above','<p><b>No bolus for low urine alone.</b></p>'+list(['Check the catheter, the collection and the time. No catheter and hard to measure: consider one.','Send creatinine, potassium and a blood gas.','Stop drugs that harm the kidney. Adjust doses cleared by the kidney.','Critical phase without shock: compare total intake with the 48-hour quota.','<b>Recheck perfusion and urine in 1 hour.</b> Still low: call your senior.'])+go('48-hour quota','quota.open()')+go('Kidney review',"openReference('@urine')"))+
   '<p class="uoSmall">Kidney failure or dialysis: involve the nephrologist early.</p><p class="uoSmall">ICU bedside suggestion. The CPG gives no step-by-step for low urine.</p>'+badge('lowUrine',true)
 }
 evidence.lowUrine=['pp. 10, 31, 43, 44, 66, 67, 74 and 75','Minimum urine output 0.5 mL/kg/h (p. 31). Reduced or absent urine for 4–6 hours is a warning sign (p. 10). Low urine was the commonest reason for excess fluid in the study quoted on p. 43. Kidney injury: optimise volume, strictly avoid overload, check electrolytes, avoid nephrotoxins (p. 66). Loop diuretics are considered in overloaded, haemodynamically stable patients, in the heart failure section (p. 74).']
 function paint(){
  const at=$('shortResult'),here=shortMode&&at&&(tab===3||tab===6&&shortIndex===7);let box=$('uoCard')
  const u=here?facts().u:NaN
  if(!Number.isFinite(u)){box?.remove();open=null;last='';return}
  const low=u<.5;if(!low)open=null
  // What is open on the page now is the truth, even if its event has not arrived yet.
  else if(box?.classList.contains('low')&&open!==null)open=[...box.querySelectorAll('.uoWay')].find(e=>e.open)?.dataset.k||''
  const want=low?html(u,n('hours')):patientHas.has(4)?'':'<p class="uoSmall">Diabetic or high sugar? Urine can look falsely good. Check glucose and perfusion.</p>'+badge('sugarUrine')
  if(!want){box?.remove();last='';return}
  if(!box){box=document.createElement('section');box.id='uoCard';at.after(box);last=''}
  box.className=low?'low':''
  if(want!==last){last=want;box.innerHTML=want}
 }
 evidence.sugarUrine=['p. 75','High glucose drives osmotic diuresis, which worsens hypovolaemia and gives a false impression of good urine output.']
 const set=(k,on)=>{if(on)open=k;else if(open===k)open='';last=''}
 const draw=shortDraw;shortDraw=function(...a){draw(...a);paint()}
 return {set,paint}
})()
