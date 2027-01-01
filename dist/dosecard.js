// The Meds pages work out the dose for this patient, with a picture of how it is given (owner's request, 30 Dec 2026).
// No dose of its own: every per-kg figure is directDose.sums, and every fixed figure is in the Meds entry with the same id. ux/dosecard-check.cjs holds both to that.
const doseCard=(()=>{
 const pics={0:'temp',1:'pill',2:'pill',3:'gauge',4:'gauge',5:'gauge',6:'heart',7:'heart',8:'cell',9:'gauge',10:'cell',11:'cell',12:'liver',13:'drop',14:'bug',15:'bug',16:'bug',17:'bug',18:'bug',19:'bug',20:'blood',21:'bleed',22:'bleed',23:'bleed',24:'salt',25:'salt',26:'salt',27:'salt',28:'brain',29:'brain',30:'brain',31:'needle',32:'needle',33:'needle',34:'needle',35:'needle',36:'sugar',37:'sugar',38:'sugar',39:'sugar',40:'heart',41:'kidney',42:'stop',43:'pill',44:'bleed',45:'stop'}
 // Doses of common pressor steps, only to read the pump. None is a target.
 const steps={3:[.05,.1,.2,.3,.5,1],4:[.04,.1,.2,.3,.5,1],5:[.01,.02,.03],6:[2.5,5,7.5,10,15,20],7:[.375,.5,.75]}
 // The mixtures an ICU actually hangs, from a local ICU dilution protocol the owner supplied (1 Jan 2027).
 // The calculator is gone, so the card states the rate for each standard mixture instead.
 const mixes={3:[[4,50,'4 mg/50 mL'],[8,50,'8 mg/50 mL']],4:[[3,50,'3 mg/50 mL'],[6,50,'6 mg/50 mL']],5:[[20,50,'20 units/50 mL']],6:[[250,50,'250 mg/50 mL'],[500,50,'500 mg/50 mL']],7:[[10,50,'10 mg/50 mL']]}
 // [dose, how it is given, hours between doses, days]
 const fixed={2:['4 mg','once, slow IV'],9:['50 mg','IV every 6 h, or 200 mg/day by infusion',[6]],13:['20–40 mg','IV once, over 1–2 min'],14:['1.2 g','IV every 8 h for 5–7 days',[8]],15:['2 g','IV every 24 h for 5–7 days',[24]],16:['500 mg','IV or oral, daily for 3 days',[24]],17:['4.5 g','IV every 6–8 h for 7 days',[8,6]],18:['2 g','IV every 8 h for 7 days',[8]],19:['1 g','IV every 8 h for 7 days',[8]],22:['10 units','individual units'],23:['4–6 units','random donor concentrates'],25:['1–5 g','IV by severity (4–20 mmol)'],26:['90–180 mg','elemental calcium IV over 10–20 min, with ECG'],27:['20 mmol','phosphate in 500 mL glucose 5% over 12 h'],37:['200 mL','of glucose 10% IV over 10–15 min']}
 const act={38:['Withhold','during the acute illness'],39:['Withhold','and check ketones'],40:['Review','withhold if hypotensive'],41:['Review','consider withholding'],42:['Avoid','for pain or fever'],43:['Review','with cardiology'],44:['Review','agent, last dose, bleeding'],45:['Avoid','in dengue']}
 const none={10:'No dose here on purpose. The CPG does not give one, and it depends on the product. Haematology sets it.',11:'No dose here on purpose. It needs a haematology protocol and an oncology pharmacist.'}
 // Whole sentences from the entry that must sit beside the number.
 const keep={28:'Account for prehospital doses.',30:'Slower if cardiovascular risk.',31:'Standard doses may be excessive in shock.',33:'Not a shock regimen.',34:'Confirm dose basis in obesity.',36:'If potassium is low, replace first and defer until above 3.5 mmol/L.'}
 const careful=new Set([3,4,5,6,7,9,24,25,26,27,28,30,31,32,33,34,35,36])
 const n2=x=>fmt(x,x<10?2:x<100?1:0),big=(x,u)=>u==='mg'&&x>=1000?fmt(x/1000,2)+' g':n2(x)+' '+u
 const idx={Actual:1,Ideal:2,Adjusted:3}
 let id=-1,was='',autoFor=''
 const kidney=()=>+$('mdKidney')?.value||0
 // One weight per drug, chosen by the app: directDose.weightFor (owner's decision, 31 Dec 2026).
 // A pump card's own calculator may still be set by hand. The card then follows it, until the patient changes.
 function weigh(){
  const w=directDose.weightFor(id),b=$('mdBasis');if(!w)return {kg:0}
  if(b&&idx[w.name]){const key=id+'|'+[v.kg,v.height,v.sex,v.preg,v.pw],mine=String(idx[w.name]);if(autoFor!==key&&(b.value==='0'||b.value===b.dataset.auto)){autoFor=key;b.value=b.dataset.auto=mine;meds.calc()}
   if(b.value==='4'){const c=+$('mdCustom')?.value;return {name:'Manual',kg:c>0?c:0,note:''}}
   if(b.value!==mine){const m=bodyMass(+v.kg,+v.height,+v.sex),k=Object.keys(idx).find(k=>idx[k]===+b.value);if(k&&m[k]>0)return {name:k,kg:m[k],note:''}}}
  // Red cells share one weight with their own calculator: the fluid weight, or another chosen there.
  if(id===20){const c=prbcWeight42()||(v.btPrbc42===undefined&&Number.isFinite(quotaWeight44())?[v.fb,v.dose]:null);if(c&&+c[1]>0)return {name:Object.keys(idx).find(k=>String(c[0]).startsWith(k))||'Manual',kg:+c[1],note:''}}
  return w}
 const who=w=>'<div class="dcFor"><span>'+(directDose.missing(id)?'Weighs <b>'+fmt(+v.kg,1)+' kg</b>. The dosing weight needs height and sex.':w.kg?'For <b>'+fmt(w.kg,directDose.whole(id)?1:2)+' kg</b>, '+(w.name==='Manual'?'your own dosing weight':directDose.label(w))+(estimated44()?' <b class="est44">Estimated</b>':''):'Exact dose needs a weight.')+'</span><button type="button" onclick="meds.weight()">'+(+v.kg>0?'Change':'Set weight')+'</button></div>'+(w.note&&!directDose.missing(id)?'<p class="dcNote">'+w.note+'</p>':'')
 const main=(t,how,sub='')=>'<div class="dcMain"><strong>'+t+'</strong><span>'+how+'</span>'+(sub?'<small>'+sub+'</small>':'')+'</div>'
 // ---- Pictures. Each one carries the timing, the amount or the decision. ----
 const day=hs=>'<div class="dcDay" role="img" aria-label="'+hs.map(h=>'Every '+h+' hours: '+24/h+(h===24?' dose':' doses')+' in 24 hours').join('. ')+'">'+hs.map(h=>'<div><i>'+Array.from({length:24/h},(_,k)=>'<u style="left:'+(k*h/24*100).toFixed(2)+'%"></u>').join('')+'</i><span>'+(24/h)+(h===24?' dose':' doses')+'</span></div>').join('')+'<p><span>0 h</span><span>12 h</span><span>24 h</span></p></div>'
 const range=()=>''
 const bags=(n,extra=0)=>'<div class="dcBags" aria-hidden="true">'+Array.from({length:n+extra},(_,i)=>'<svg viewBox="0 0 24 34"'+(i>=n?' class="maybe"':'')+'><path d="M3 5h18v18q0 5-5 5H8q-5 0-5-5zM12 1v4M12 28v5"/></svg>').join('')+'</div>'
 // Acetylcysteine: three steps, each slower than the last. Heights show the order, not the scale.
 const course=(kg)=>{const s=directDose.sums[12],f=k=>s[k][1]*kg;return '<ol class="dcCourse"><li style="--h:100%"><i></i><b>'+big(f(0),'mg')+'</b><span>over 15–60 min</span></li><li style="--h:52%"><i></i><b>'+n2(f(1))+' mg/h</b><span>for 4 h, '+big(f(1)*4,'mg')+' in all</span></li><li style="--h:28%"><i></i><b>'+n2(f(2))+' mg/h</b><span>after that</span></li></ol><p class="dcOr"><b>Or a different regimen:</b> '+big(f(3),'mg')+' a day by continuous infusion, up to 5 days. Do not use both.</p>'}
 const strength=(a,b)=>id===5?n2(a/b)+' units/mL':1000*a/b>=1000?n2(a/b)+' mg/mL':n2(1000*a/b)+' micrograms/mL'
 function ladder(w){
  const kg=id===5?1:w.kg
  if(!kg)return ''
  const u=id===5?'units/min':'micrograms/kg/min'
  const cols=mixes[id].map(([a,b,label])=>({a,b,label,r:steps[id].map(x=>meds.convert(id,a,b,kg,x,false))}))
   .filter(c=>c.r.some(r=>r&&!r.outside))
  if(!cols.length)return '<p class="dcNote">No rate for this weight. Check the weight and the mixture.</p>'
  const cell=r=>r&&!r.outside?'<b>'+n2(r.rate)+'</b>':'<span class="dcOut">—</span>'
  return '<table class="dcPump"><caption>Pump rate, mL/h<small>by dose in '+u+'</small></caption><thead><tr><th scope="col">Dose</th>'+
   cols.map(c=>'<th scope="col">'+c.label+'<small>'+strength(c.a,c.b)+'</small></th>').join('')+'</tr></thead><tbody>'+
   steps[id].map((x,i)=>'<tr><th scope="row">'+x+'</th>'+cols.map(c=>'<td>'+cell(c.r[i])+'</td>').join('')+'</tr>').join('')+
   '</tbody></table><p class="dcFrom">Mixtures in local ICU practice, not in the dengue CPG. Check your own preparation.</p>'
 }
 function body(w){
  const s=directDose.sums[id],kg=w.kg
  // Lean or ideal weight, with no height or sex: ask, do not work it out on actual weight (audit, 1 Jan 2027).
  if(directDose.missing(id))return '<p class="dcNote"><b>Height and sex needed.</b> This drug is dosed on '+directDose.own[id].toLowerCase()+' weight. Tap Change above to add them.</p>'
  if(steps[id])return ladder(w)
  if(act[id]){const [k,t]=act[id];return '<div class="dcAct '+k+'"><b>'+k+'</b><span>'+t+'</span></div>'}
  if(none[id])return '<p class="dcNote">'+none[id]+'</p>'
  if(id===0)return !kg?'':kg<50?'<p class="dcNote"><b>Under 50 kg.</b> The 1 g dose in this reference is for 50 kg or more. Work out a lower dose with pharmacy.</p>':main('1 g','at least 4 h apart','No more than 4 g in 24 h, all products counted')+'<div class="dcJar" role="img" aria-label="Four 1 gram doses reach the 4 gram limit"><i>1 g</i><i>1 g</i><i>1 g</i><i>1 g</i><span>limit</span></div>'
  if(id===1)return main('10 mg','IV over at least 3 min, at least 6 h apart',kg?'Most in 24 h for this patient: <b>'+n2(Math.min(30,.5*kg))+' mg</b>':'')
  if(id===24)return '<div class="dcTwo"><div><b>10 mmol/h</b><span>most, routine rate</span></div><div><b>40 mmol/L</b><span>most, peripheral line</span></div></div><p class="dcNote">Never IV push. The amount depends on the potassium, not the weight.</p>'
  if(id===28)return !kg?'':main(kg<40?'2 mg':'4 mg','IV slowly',kg<40?'Lower dose: below 40 kg':'')
  if(fixed[id]){const [d,how,hs]=fixed[id];return main(d,how,id===27?'Runs at about '+fmt(500/12,0)+' mL/h':id===37?'Gives 20 g of glucose':id===26?'About 10–20 mL of calcium gluconate 10%':'')+(hs?day(hs):id===22?bags(10):id===23?bags(4,2):'')}
  if(!s||!kg)return ''
  if(id===12)return course(kg)
  // Intubation doses are whole milligrams, as drawn up.
  if(directDose.whole(id))return s.map(([,a,b,u,how])=>{const lo=Math.round(a*kg),hi=Math.round(b*kg);return b?main(lo+'–'+hi+' '+u,how)+range(lo,hi,u):main(lo+' '+u,how)}).join('')
  return s.map(([t,a,b,u,how,cap])=>{const lo=cap?Math.min(cap,a*kg):a*kg;return b?main(n2(a*kg)+'–'+big(b*kg,u),how||'total')+range(a*kg,b*kg,u):main(big(lo,u),how,(cap&&a*kg>cap?'Maximum reached. ':'')+(id===30?'Takes at least '+Math.ceil(lo/50-1e-9)+' min':''))}).join('')}
 function draw(){
  const d=$('medPanel'),text=d.querySelector('.medDose'),name=d.open&&$('drug33')?.textContent,row=name&&meds.rows.find(r=>r.name===name)
  if(!row){id=-1;was='';return}
  if(row.id!==id){id=row.id;autoFor=''}
  const h3=d.querySelector(':scope>h3');if(h3&&pics[id]&&!h3.querySelector('svg'))h3.insertAdjacentHTML('beforeend',tiles.pic(pics[id]))
  if(!text||id===8||v.age!==''&&v.age!=null&&+v.age<18){$('doseNow')?.remove();return}
  const weighs=!!directDose.sums[id]&&!!id||[0,1,28].includes(id)||steps[id]&&id!==5,w=weighs?weigh():{kg:1},organ=!!$('mdOrgan')?.textContent
  const inner=(weighs?who(w):'')+(careful.has(id)?'<p class="dcCare"><b>Check first.</b> '+row.watch+'</p>':'')+body(w)+(keep[id]&&w.kg?'<p class="dcKeep">'+keep[id]+'</p>':'')+(drugData.renal[id]?'<p class="dcCare"><b>With working kidneys.</b> If the kidneys are failing, the dose changes: see <i>If the kidneys are failing</i> below.</p>':'')
  let e=$('doseNow')
  if(!e){e=document.createElement('section');e.id='doseNow';e.className='doseNow';e.setAttribute('aria-label','Dose for this patient');text.before(e);was=''}
  text.classList.add('asText')
  if(was!==inner){was=inner;e.innerHTML=inner}}
 let due=0;const soon=()=>{if(!due)due=requestAnimationFrame(()=>{due=0;draw()})}
 // Drawn before the page is first shown, so nothing jumps and Back returns to the same place.
 new MutationObserver(draw).observe($('medPanel'),{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['open']})
 $('medPanel').addEventListener('click',soon);$('medPanel').addEventListener('input',soon);$('medPanel').addEventListener('change',soon);$('gate').addEventListener('close',soon)
 return {draw,big,n2,keep,steps,fixed,act,none,mixes}
})()
