// The Meds pages work out the dose for this patient, with a picture of how it is given (owner's request, 30 Dec 2026).
// No dose of its own: every per-kg figure is directDose.sums, and every fixed figure is in the Meds entry with the same id. ux/dosecard-check.cjs holds both to that.
const doseCard=(()=>{
 const pics={0:'temp',1:'pill',2:'pill',3:'gauge',4:'gauge',5:'gauge',6:'heart',7:'heart',8:'cell',9:'gauge',10:'cell',11:'cell',12:'liver',13:'drop',14:'bug',15:'bug',16:'bug',17:'bug',18:'bug',19:'bug',20:'blood',21:'bleed',22:'bleed',23:'bleed',24:'salt',25:'salt',26:'salt',27:'salt',28:'brain',29:'brain',30:'brain',31:'needle',32:'needle',33:'needle',34:'needle',35:'needle',36:'sugar',37:'sugar',38:'sugar',39:'sugar',40:'heart',41:'kidney',42:'stop',43:'pill',44:'bleed',45:'stop'}
 // Doses of common pressor steps, only to read the pump. None is a target.
 const steps={3:[.05,.1,.2,.3,.5,1],4:[.04,.1,.2,.3,.5,1],5:[.01,.02,.03],6:[2.5,5,7.5,10,15,20],7:[.375,.5,.75]}
 // [dose, how it is given, hours between doses, days]
 const fixed={2:['4 mg','once, slow IV'],9:['50 mg','IV every 6 h, or 200 mg/day by infusion',[6]],13:['20–40 mg','IV once, over 1–2 min'],14:['1.2 g','IV every 8 h for 5–7 days',[8]],15:['2 g','IV every 24 h for 5–7 days',[24]],16:['500 mg','IV or oral, daily for 3 days',[24]],17:['4.5 g','IV every 6–8 h for 7 days',[8,6]],18:['2 g','IV every 8 h for 7 days',[8]],19:['1 g','IV every 8 h for 7 days',[8]],22:['10 units','individual units'],23:['4–6 units','random donor concentrates'],25:['1–5 g','IV by severity (4–20 mmol)'],26:['90–180 mg','elemental calcium IV over 10–20 min, with ECG'],27:['20 mmol','phosphate in 500 mL glucose 5% over 12 h'],37:['200 mL','of glucose 10% IV over 10–15 min']}
 const act={38:['Withhold','during the acute illness'],39:['Withhold','and check ketones'],40:['Review','withhold if hypotensive'],41:['Review','consider withholding'],42:['Avoid','for pain or fever'],43:['Review','with cardiology'],44:['Review','agent, last dose, bleeding'],45:['Avoid','in dengue']}
 const none={10:'No dose here on purpose. The CPG does not give one, and it depends on the product. Haematology sets it.',11:'No dose here on purpose. It needs a haematology protocol and an oncology pharmacist.'}
 // Whole sentences from the entry that must sit beside the number.
 const keep={28:'Account for prehospital doses.',30:'Slower if cardiovascular risk.',31:'Standard doses may be excessive in shock.',33:'Not a shock regimen.',34:'Confirm dose basis in obesity.',36:'If potassium is low, replace first and defer until above 3.5 mmol/L.'}
 const careful=new Set([3,4,5,6,7,9,24,25,26,27,28,30,31,32,33,34,35,36])
 const n2=x=>fmt(x,x<10?2:x<100?1:0),big=(x,u)=>u==='mg'&&x>=1000?fmt(x/1000,2)+' g':n2(x)+' '+u
 const idx={Actual:1,Ideal:2,Adjusted:3}
 let id=-1,pick='',was='',autoFor=''
 const kidney=()=>+$('mdKidney')?.value||0
 // The same rule as Cik Aedes: actual weight up to BMI 27.5, and above that the doctor chooses.
 function weigh(){
  const ws=directDose.weights(),b=$('mdBasis')
  if(!ws.length)return {ws}
  const mine=directDose.ownWeight(id);if(mine)return {ws:[mine],on:mine[0],kg:mine[1],bmi:mine[2],auto:true}
  // Lorazepam (40 kg) and paracetamol (50 kg) only need the actual weight for their cut-off (owner's decision, 30 Dec 2026).
  const bmi=ws[0][2],auto=id===0||id===28||bmi>0&&bmi<=27.5
  if(b){const key=id+'|'+[v.kg,v.height,v.sex,v.preg,v.pw];if(auto&&b.value==='0'&&autoFor!==key){autoFor=key;b.value='1';meds.calc()}}
  // Red cells keep one weight with their own calculator: the fluid weight until another is chosen (owner's decision, 0.9.3).
  if(id===20){const c=prbcWeight42(),z=c||(v.btPrbc42===undefined&&Number.isFinite(quotaWeight44())?[v.fb,v.dose]:null);if(z&&+z[1]>0){const k=Object.keys(idx).find(k=>String(z[0]).startsWith(k));return {ws,on:k||'Manual',kg:+z[1],bmi,auto:auto&&k==='Actual'}}return {ws,on:auto?'Actual':'',kg:auto?ws[0][1]:0,bmi,auto}}
  if(b?.value==='4'){const c=+$('mdCustom')?.value;return {ws,on:'Manual',kg:c>0?c:0,bmi}}
  const on=b?Object.keys(idx).find(k=>idx[k]===+b.value)||'':pick||(auto?'Actual':''),w=ws.find(x=>x[0]===on)
  return {ws,on,kg:w?w[1]:0,bmi,auto}}
 const who=w=>'<div class="dcFor"><span>'+(w.kg?'For <b>'+fmt(w.kg,directDose.whole(id)?1:2)+' kg</b>, '+(w.on==='Manual'?'your own dosing weight':weightName44(w.on).toLowerCase()+(w.on==='Lean'?' weight':''))+(estimated44()?' <b class="est44">Estimated</b>':''):!w.ws.length?'Exact dose needs a weight.':w.bmi>27.5?'BMI is above 27.5. Choose the dosing weight.':'Choose the dosing weight.')+'</span><button type="button" onclick="meds.weight()">'+(w.ws.length?'Change':'Set weight')+'</button></div>'+
  (w.ws.length>1&&!w.auto||w.ws.length&&!w.auto&&!w.kg?'<div class="dcKg" role="group" aria-label="Dosing weight">'+w.ws.map(([k,x])=>'<button type="button" aria-pressed="'+(k===w.on)+'" onclick="doseCard.use(\''+k+'\')">'+weightName44(k)+'<b>'+fmt(x,1)+' kg</b></button>').join('')+'</div>':'')
 const main=(t,how,sub='')=>'<div class="dcMain"><strong>'+t+'</strong><span>'+how+'</span>'+(sub?'<small>'+sub+'</small>':'')+'</div>'
 // ---- Pictures. Each one carries the timing, the amount or the decision. ----
 const day=hs=>'<div class="dcDay" role="img" aria-label="'+hs.map(h=>'Every '+h+' hours: '+24/h+(h===24?' dose':' doses')+' in 24 hours').join('. ')+'">'+hs.map(h=>'<div><i>'+Array.from({length:24/h},(_,k)=>'<u style="left:'+(k*h/24*100).toFixed(2)+'%"></u>').join('')+'</i><span>'+(24/h)+(h===24?' dose':' doses')+'</span></div>').join('')+'<p><span>0 h</span><span>12 h</span><span>24 h</span></p></div>'
 const range=(a,b,u)=>'<div class="dcRange" aria-hidden="true"><i></i><p><span>low '+big(a,u)+'</span><span>high '+big(b,u)+'</span></p></div>'
 const bags=(n,extra=0)=>'<div class="dcBags" aria-hidden="true">'+Array.from({length:n+extra},(_,i)=>'<svg viewBox="0 0 24 34"'+(i>=n?' class="maybe"':'')+'><path d="M3 5h18v18q0 5-5 5H8q-5 0-5-5zM12 1v4M12 28v5"/></svg>').join('')+'</div>'
 // Acetylcysteine: three steps, each slower than the last. Heights show the order, not the scale.
 const course=(kg)=>{const s=directDose.sums[12],f=k=>s[k][1]*kg;return '<ol class="dcCourse"><li style="--h:100%"><i></i><b>'+big(f(0),'mg')+'</b><span>over 15–60 min</span></li><li style="--h:52%"><i></i><b>'+n2(f(1))+' mg/h</b><span>for 4 h, '+big(f(1)*4,'mg')+' in all</span></li><li style="--h:28%"><i></i><b>'+n2(f(2))+' mg/h</b><span>after that</span></li></ol><p class="dcOr"><b>Or a different regimen:</b> '+big(f(3),'mg')+' a day by continuous infusion, up to 5 days. Do not use both.</p>'}
 function ladder(w){
  const a=+$('mdAmount')?.value,b=+$('mdVol')?.value,kg=id===5?1:w.kg,c=(id===5?1:1000)*a/b
  if(!kg)return ''
  if(id===7&&kidney()!==1)return '<p class="dcNote">Pump rates show once kidney function is set to “Stable, preserved” below.</p>'
  const list=steps[id].map(x=>[x,meds.convert(id,a,b,kg,x,false)]).filter(([,r])=>r&&!r.outside&&!(id===3&&c>160&&r.rate>19))
  if(!list.length)return '<p class="dcNote">Check the mixture below. Its strength is outside the supported range.</p>'
  const top=Math.max(...list.map(x=>x[1].rate)),u=id===5?'units/min':'micrograms/kg/min'
  return '<table class="dcPump"><caption>Pump rate for '+fmt(a,2)+(id===5?' units':' mg')+' in '+fmt(b,1)+' mL</caption><thead><tr><th scope="col">'+u+'</th><th scope="col">mL/h</th></tr></thead><tbody>'+list.map(([x,r])=>'<tr><th scope="row">'+x+'</th><td><i style="width:'+(r.rate/top*100).toFixed(1)+'%"></i><b>'+n2(r.rate)+'</b></td></tr>').join('')+'</tbody></table><p class="dcNote">For reading the pump. These steps are not targets. Change the mixture below if yours is different.</p>'}
 function body(w){
  const s=directDose.sums[id],kg=w.kg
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
  if(row.id!==id){id=row.id;pick='';autoFor=''}
  const h3=d.querySelector(':scope>h3');if(h3&&pics[id]&&!h3.querySelector('svg'))h3.insertAdjacentHTML('beforeend',tiles.pic(pics[id]))
  if(!text||id===8||v.age!==''&&v.age!=null&&+v.age<18){$('doseNow')?.remove();return}
  const weighs=!!directDose.sums[id]&&!!id||[0,1,28].includes(id)||steps[id]&&id!==5,w=weighs?weigh():{ws:[1],kg:1},organ=!!$('mdOrgan')?.textContent
  const inner=(weighs?who(w):'')+(careful.has(id)?'<p class="dcCare"><b>Check first.</b> '+row.watch+'</p>':'')+body(w)+(keep[id]&&w.kg?'<p class="dcKeep">'+keep[id]+'</p>':'')+(organ&&!act[id]&&!none[id]?'<p class="dcCare"><b>Not adjusted</b> for kidney or liver. See the note above.</p>':'')
  let e=$('doseNow')
  if(!e){e=document.createElement('section');e.id='doseNow';e.className='doseNow';e.setAttribute('aria-label','Dose for this patient');text.before(e);was=''}
  text.classList.add('asText')
  if(was!==inner){was=inner;e.innerHTML=inner}}
 let due=0;const soon=()=>{if(!due)due=requestAnimationFrame(()=>{due=0;draw()})}
 // Drawn before the page is first shown, so nothing jumps and Back returns to the same place.
 new MutationObserver(draw).observe($('medPanel'),{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['open']})
 $('medPanel').addEventListener('click',soon);$('medPanel').addEventListener('input',soon);$('medPanel').addEventListener('change',soon);$('gate').addEventListener('close',soon)
 return {draw,big,n2,keep,steps,fixed,act,none,use(k){const b=$('mdBasis');if(b){b.value=String(idx[k]);meds.calc()}else{const c=id===20&&[...document.querySelectorAll('.prbc42 button')].find(x=>x.textContent.startsWith(k));if(c)c.click();else pick=k}draw();document.querySelector('.dcKg [aria-pressed=true]')?.focus({preventScroll:true})}}
})()
