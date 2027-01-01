// When a drug is named, Cik Aedes shows the approved Meds text at once, worked out for this patient's weight.
// Owner's decision, 26 Dec 2026. She writes no dose of her own: the words come from Meds, and each sum is a figure in those words × the weight shown.
const directDose=(()=>{
 // [what, low, high, unit, how, most in one dose]. Every figure is in the Meds entry with the same id, and the test checks that it is.
 const sums={
  12:[['First',150,0,'mg','IV over 15–60 min'],['Then',12.5,0,'mg/h','for 4 h'],['Then',6.25,0,'mg/h','continuing'],['Other regimen, not both',100,0,'mg/day','infusion, up to 5 days']],
  29:[['Loading dose',60,0,'mg','IV over 15 min',4500]],30:[['Loading dose',20,0,'mg','IV, no faster than 50 mg/min',2000]],
  31:[['Induction',1,2,'mg','IV']],32:[['Induction',.1,.3,'mg','IV once']],33:[['Induction',1,1.5,'mg','IV, titrated']],34:[['Dose',.6,1.2,'mg','IV after induction']],
  35:[['Dose',1,0,'mg','IV for rapid sequence, after induction']],36:[['Infusion',.1,0,'units/h','IV, DKA protocol only']],20:[['Volume',5,10,'mL','']],21:[['Volume',10,20,'mL','']]}
 // Easy to harm with: the precaution is read before the dose.
 const careful=new Set([3,4,5,6,7,8,9,10,11,24,25,26,27,28,30,31,32,33,34,35,36])
 // Meds shows these only after the setting is chosen there. That guard stays.
 const guarded={8:'The dose is shown in Meds once an HLH specialist has agreed treatment.'}
 const rowOf=r=>{for(const [t] of r.to||[]){const m=/^Open (.+) in Meds$/.exec(t);if(m)return meds.rows.find(x=>x.name===m[1])}return null}
 const words=s=>' '+s.toLowerCase().replace(/[^a-z0-9]+/g,' ')+' '
 // Only when the user named the drug. A page that merely links to one does not show its dose.
 function named(r){
  const m=rowOf(r);if(!m)return null
  if(r.intent==='drug')return m
  if(m.id>=20&&m.id<=23)return null
  const q=words(r.q),keys=[...m.name.split(/[\/ ]+/),...m.alias.split(' ')].map(x=>words(x).trim()).filter(x=>x.length>2&&!/^(acute|liver|shock|hepatitis|iv|soluble|existing)$/.test(x))
  return keys.some(k=>q.includes(' '+k+' ')||k.length>5&&q.includes(' '+k.slice(0,5)))?m:null
 }
 const size=x=>fmt(x,x<10?2:x<100?1:0),amount=(x,u)=>size(x)+' '+u+(u==='mg'&&x>=1000?' ('+fmt(x/1000,2)+' g)':'')
 // The app picks the weight, never the user (owner's decision, 31 Dec 2026). Each drug has one, whatever the patient's size.
 // Lean (Janmahasatian), ideal and adjusted are never above actual. Adjusted only above BMI 27.5, the same rule as fluid in the CPG.
 const own={1:'Actual',3:'Adjusted',4:'Adjusted',6:'Adjusted',7:'Adjusted',12:'Actual',20:'Adjusted',21:'Adjusted',28:'Actual',0:'Actual',29:'Actual',30:'Actual',31:'Lean',32:'Lean',33:'Lean',34:'Ideal',35:'Actual',36:'Actual'}
 const most={12:110}
 // {name, kg, note}. No height or sex: actual weight, and the note says what to add. Pregnancy: the booking or current weight already chosen.
 function weightFor(id){
  let k=own[id];const w=+v.kg,h=+v.height,m=bodyMass(w,h,+v.sex);if(!k||yn('preg')&&!v.pw||!(m.Actual>0))return null
  if(k==='Adjusted'&&m.bmi>0&&m.bmi<=27.5)k='Actual'
  if(yn('preg')&&(k==='Lean'||k==='Ideal'))k='Actual'
  if(k==='Actual')return {name:k,kg:most[id]?Math.min(w,most[id]):w,note:most[id]&&w>most[id]?'Counted up to '+most[id]+' kg.':''}
  const miss=[!(m.bmi>0)&&'height',!(+v.sex===1||+v.sex===2)&&'sex'].filter(Boolean)
  if(k==='Adjusted'&&miss[0]==='height'||miss.length)return {name:'Actual',kg:w,note:'On actual weight. Add '+miss.join(' and ')+' for '+k.toLowerCase()+' weight.',miss:1}
  return {name:k,kg:Math.min(w,k==='Lean'?(+v.sex===1?9270*w/(6680+216*m.bmi):9270*w/(8780+244*m.bmi)):m[k]),note:''}
 }
 // Lean and ideal weight need height and sex. Missing them, the app asks rather than using actual weight.
 const needsBody=id=>['Lean','Ideal'].includes(own[id])
 const missing=id=>{const w=weightFor(id);return !!(w&&w.miss&&needsBody(id))}
 const whole=id=>id>=31&&id<=35
 const label=w=>weightName44(w.name).toLowerCase()+' weight'
 function worked(m){
  const list=sums[m.id];if(!list)return ''
  const w=weightFor(m.id);if(!w||missing(m.id))return '<button type="button" class="ddSet" onclick="cik.weigh()">'+(w?'Add height and sex to work it out':'Set weight to work it out')+'</button>'
  return '<div class="ddFor">For '+fmt(w.kg,whole(m.id)?1:2)+' kg, '+label(w)+(estimated44()?' <b class="est44">Estimated</b>':'')+'</div>'+(w.note?'<p class="ddFrom">'+w.note+'</p>':'')+
   '<dl>'+list.map(([t,a,b,u,how,cap])=>{const raw=a*w.kg,lo=cap?Math.min(cap,raw):raw,hi=b*w.kg;return '<div><dt>'+t+'</dt><dd><strong>'+(whole(m.id)?(b?Math.round(lo)+'–':'')+Math.round(b?hi:lo)+' '+u:b?size(lo)+'–'+amount(hi,u):amount(lo,u))+'</strong> '+how+(cap&&raw>cap?' <em>maximum reached</em>':'')+'</dd></div>'}).join('')+'</dl>'
 }
 function html(r){
  if(r.kind||r.ask||r.choices)return ''
  const m=named(r);if(!m)return ''
  if(v.age!==''&&v.age!=null&&+v.age<18)return ''
  const care='<p class="ddCare"><b>'+(careful.has(m.id)?'Check first.':'Watch.')+'</b> '+m.watch+'</p>'
  if(guarded[m.id])return '<div class="dd">'+care+'<p>'+guarded[m.id]+'</p></div>'
  return '<div class="dd">'+(careful.has(m.id)?care:'')+(r.intent==='drug'?'':'<p class="ddWhy">'+m.why+'</p>')+worked(m)+'<p class="ddText">'+m.dose+'</p>'+(careful.has(m.id)?'':care)+
   '<p class="ddFrom">Adult dose text from Meds. '+(m.pages?'CPG p. '+m.pages.replace(',',', ')+(m.refs.length?', with other sources in Meds. ':'. '):'Not from the dengue CPG. ')+'Not adjusted for kidney or liver.</p></div>'
 }
 return {html,sums,own,weightFor,whole,label,named,missing,needsBody}
})()
// Her button, at the top right of every page. On a workstation she is already in the sidebar.
const aedesHead=(()=>{
 const bars='#top33,.focusBar,#library>.row,.rgNav,.medNav,.walkBar,.lessonBar:first-child,.learnHead,.sheetTitle'
 function place(){
  for(const bar of document.querySelectorAll(bars)){
   if(bar.id==='top33'&&document.body.dataset.view==='home'||bar.closest('#ask,#gate,#newHere')){bar.querySelector(':scope>.aeHead')?.remove();continue}
   if(bar.querySelector(':scope>.aeHead'))continue
   bar.querySelector(':scope>i:empty:last-child')?.remove()
   const b=document.createElement('button');b.type='button';b.className='aeHead';b.setAttribute('aria-label','Ask Cik Aedes');b.innerHTML='<span>'+cik.bug('smug').replace(/viewBox="[^"]*"/,'viewBox="14 6 212 240"')+'</span>';b.onclick=()=>cik.open();bar.append(b)
  }
 }
 let due=0;const soon=()=>{if(!due)due=requestAnimationFrame(()=>{due=0;place()})}
 new MutationObserver(soon).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['data-view','open']});place()
 return {place}
})()
