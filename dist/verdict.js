// Says what a result means and what to do next, for the blood gas, ventilator and flow pages, HCT change, urine and the HLH screen (owner's decisions, 26 Dec 2026).
// It reads the approved calculations and changes none of them. Cut-offs that are not in the CPG say so.
const verdict=(()=>{
 Object.assign(evidence,{
  vLactate:['p. 54','A lactate below 2 mmol/L generally suggests adequate perfusion. A high lactate is not always shock, and chasing a normal lactate in a patient without shock can lead to too much fluid. The page also lists other causes when acidosis persists. Red from 2 mmol/L is the app owner’s choice.'],
  vPF:['Berlin definition, JAMA 2012. Not in the dengue CPG','P/F 201–300 mild, 101–200 moderate, 100 or less severe, with PEEP or CPAP of at least 5 cmH₂O. ARDS also needs bilateral changes on imaging. The CPG uses P/F only inside the HACOR score (p. 117).','ICU'],
  vDrive:['Plateau: CPG p. 65. Driving pressure: Amato, NEJM 2015, not in the CPG','The CPG asks for a plateau below 30 cmH₂O and a tidal volume of about 4–8 mL/kg predicted weight. A driving pressure above 15 cmH₂O was linked to higher mortality in ARDS.','ICU'],
  vFlow:['Thresholds, p. 52','Passive leg raise: a rise in flow of 10% or more. End-expiratory occlusion: 5% or more. The CPG gives no cut-off for a fluid challenge.'],
  vEcho:['Fluid tolerance, pp. 52–53','Signs of congestion suggest that more fluid may harm, even in a patient who would respond to it.'],
  vPerf:['Table 14, p. 49 · Algorithms 2–3, pp. xv–xvi','Capillary refill of 3 seconds or less is one sign of effective resuscitation. Read all signs together.'],
  vHct:['Algorithms 2–3, pp. xv–xvi','A change of 20% or more from baseline is the step used in the shock pathways.'],
  vUrine:['p. 31','Minimum urine output 0.5 mL/kg/h.'],
  vScore:['CPG p. 63. Percentages: Fardet, Arthritis Rheumatol 2014. Dengue: Infection 2023;51:433','The CPG says the HScore estimates the probability of HLH, and that a low score at one point does not exclude it. The percentages come from adults who mostly did not have dengue. In 80 patients with severe dengue, the average score was 166 without HLH and 219 with HLH.','ICU'],
  v2004:['CPG p. 63','Not meeting enough criteria at one point does not exclude HLH.']})
 const go=(label,js)=>'<button type="button" onclick="'+js+'">'+label+'</button>'
 const links={shock:go('Treat shock',"journey.open('shock')"),acid:go('Acidosis not clearing?',"openReference('@metabolic')"),bleed:go('Suspected bleeding','shell33.start(4)'),fluid:go('Further fluid?','shell33.start(6)'),breath:go('Respiratory support','roundsGuide.show(5)'),wet:go('Fluid accumulation','roundsGuide.show(8)'),heart:go('Myocarditis','roundsGuide.show(7)'),flow:go('Enter the flow result','openTab(6,true,4)'),how:go('How to do a leg raise','guides.show(5)'),scan:go('Ultrasound','pocus.open()')}
 const out=(level,say,next,ways=[],src='',num='')=>({level,say,next,ways,src,num}),li=a=>'<ul>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>'
 let seen=''
 const pf=()=>{
  const x=icuCalc().pf;if(!(x>0))return null
  if(n('o2')<25)return out('watch','Check the PaO₂ first','This is very low for an arterial sample in mmHg. Is it in kPa, or a venous sample?')
  if(x>300)return out('good','Good. Above the ARDS range','If the patient still looks breathless, look for acidosis, an effusion or tiring.<p class="vdSrc">Berlin cut-offs. Not in the dengue CPG.</p>',[],'vPF')
  const why='<b>Look for:</b> pleural effusion, fluid overload, pneumonia. Confirm with ultrasound or X-ray.',berlin='<p class="vdSrc">Berlin cut-offs. Not in the dengue CPG.</p>'
  return x>200?out('watch','Low. Mild range',why+' Recheck the gas after any change.'+berlin,['breath','wet'],'vPF'):out('bad',x>100?'Low. Moderate range':'Very low. Severe range','<b>Call ICU now.</b> '+why+berlin,['breath','wet'],'vPF')
 }
 const lactate=()=>{
  const x=n('lac'),p=n('prior');if(!(x>0))return null
  if(x>30)return out('watch','Check the unit first','This looks like mg/dL. Enter mmol/L.')
  if(x<2)return out('good',p>0&&x>p?'Normal, but rising':'Normal','Suggests adequate perfusion. A prolonged CRT or low urine still means shock, whatever the lactate.',[],'vLactate')
  const trend=!(p>0)?'High':x>p?'High and rising':x<p?'High, but falling':'High, not falling'
  return out('bad',trend,'<b>Check perfusion now:</b> CRT, pulse pressure, mental state, urine.'+li(['<b>Poor:</b> treat shock.','<b>Fluid given, still high:</b> look for bleeding and consider blood transfusion. A high HCT can hide it.','<b>Good:</b> no fluid for the lactate alone. Think liver or kidney injury, sepsis, heart, ketoacidosis, salbutamol, metformin or SGLT2 inhibitor.']),['shock','bleed','acid'],'vLactate')
 }
 const drive=()=>{
  const {dp}=icuCalc(),pl=n('plat'),bad=n('peak')<pl||pl<=n('peep')
  if(!(pl>0)||bad)return null
  const care='<b>Check:</b> tidal volume 4–8 mL/kg predicted weight, PEEP, secretions, effusion, tight abdomen. Call ICU.',amato='<p class="vdSrc">Plateau limit: CPG. Driving pressure limit: ICU study, not in the CPG.</p>'
  if(pl>=30)return out('bad','Plateau too high. Keep it below 30',care,['breath'],'vDrive')
  if(!Number.isFinite(dp))return n('peep')>=0?out('info','Plateau is below 30','For driving pressure, choose Passive controlled and a valid plateau hold.',[],'vDrive'):null
  return dp>15?out('watch','Driving pressure high. Aim for 15 or less',care+amato,['breath'],'vDrive'):out('good','Within limits','Plateau below 30 and driving pressure 15 or less. Keep checking as leakage changes.'+amato,[],'vDrive')
 }
 // The patient is checked first, in ppvcheck.js. With a problem, or before the check, no number is read.
 const ppv=()=>{
  const k=ppvCheck.state();if(!k)return null
  if(k==='no'){const x=ppvCheck.instead();return out('watch','PPV and SVV cannot be trusted here',x.next,x.ways,'vPPV',x.why)}
  const c=icuCalc(),m=n('ppv')>=0?n('ppv'):c.ppv,s=n('svv'),a=[m,s].filter(x=>x>=0&&x<=100);if(!a.length)return null
  const hi=a.filter(x=>x>=12).length
  return hi&&hi<a.length?out('watch','PPV and SVV disagree','Check the arterial trace, then test with a passive leg raise.',['flow','how'],'vPPV'):hi?out('info','Likely to respond to fluid','<b>That is not a reason to give fluid.</b> Give it only if perfusion is poor and the lungs can take it.',['fluid'],'vPPV'):out('watch','Fluid is unlikely to help','If perfusion is poor, check the heart, vessel tone, bleeding and obstruction.',['fluid','heart'],'vPPV')
 }
 const flow=()=>{
  const x=icuCalc().change,t=n('test');if(!Number.isFinite(x))return null
  if(t===2)return out('info','No CPG cut-off for a fluid challenge','Did perfusion improve? CRT, pulse pressure, urine. If not, reassess before repeating it.',['fluid'],'vFlow')
  return x>=(t===3?5:10)?out('info','Responds to fluid','<b>That is not a reason to give fluid.</b> Give it only if perfusion is poor and the lungs can take it.',['fluid'],'vFlow'):out('watch','Fluid is unlikely to help','If perfusion is poor, check the heart, vessel tone, bleeding and obstruction.',['fluid','heart'],'vFlow')
 }
 const echo=()=>{
  const wet=[yn('lines')&&'B-lines',yn('vein')&&'venous congestion',yn('rv')&&'RV dysfunction'].filter(Boolean),weak=n('lv')===3
  if(n('eff')===3)return out('bad','Possible tamponade. Get expert help now','Urgent expert assessment for pericardiocentesis. Do not wait for more tests if the patient is in shock.',['shock'],'vEcho')
  if(wet.length)return out('watch',(weak?'Cardiac dysfunction and poor':'Poor')+' fluid tolerance',wet.join(', ').replace(/^./,x=>x.toUpperCase())+'. <b>More fluid may harm.</b> Reduce it if perfusion is good. If perfusion is poor, call ICU before the next bolus.',weak?['wet','heart']:['wet'],'vEcho')
  if(weak)return out('watch','Cardiac dysfunction. No blind boluses','Small, checked steps only. Discuss inotropes with ICU.',['heart'],'vEcho')
  return yn('lines')===false&&yn('vein')===false&&yn('rv')===false&&[1,2].includes(n('lv'))?out('good','No signs of poor fluid tolerance entered','Fluid still needs a reason: poor perfusion.',['fluid'],'vEcho'):null
 }
 const perf=()=>{
  const pp=facts().pp,t=n('crt'),s=n('sbp'),low=lowBp45(),bad=[low&&'systolic BP '+fmt(s),pp<20&&'pulse pressure '+fmt(pp),t>3&&'CRT '+fmt(t)+' s'].filter(Boolean)
  if(bad.length)return out('bad','Poor perfusion. Treat as shock',bad.join(', ').replace(/^./,x=>x.toUpperCase())+'. Look at the patient and repeat the BP. Do not wait for the lactate.',['shock','bleed'],'vPerf')
  if(pp<=30)return out('watch','Borderline. Could be compensated shock','Pulse pressure '+fmt(pp)+' mmHg. BP can look normal in early shock. Check CRT, skin, pulse and urine.',['shock'],'vPerf')
  if(pp>30&&t>=0&&v.crt!=='')return out('good','Entered findings suggest adequate perfusion','Repeat it. In the critical phase, check perfusion every 2–4 hours.',[],'vPerf')
  return pp>30?out('info','BP looks fine. Add capillary refill','A normal BP alone does not exclude shock.',[],'vPerf'):null
 }
 const hct=()=>{
  const {d,b}=facts(),x=100*d/b;if(!Number.isFinite(x))return null
  const thal=patientHas.has(8),lean='<b>This does not rule out a leak.</b> Use perfusion, pulse pressure and ultrasound.'
  if(x>=20)return out('watch','Big rise. Think plasma leakage','<b>Check perfusion now.</b> A rise alone does not decide fluid.',['shock'],'vHct')
  if(x<=-20)return out('bad','Big fall. Look for bleeding now','<b>Shock or unwell:</b> suspect significant bleeding. Crossmatch and start packed cells promptly. Do not wait for HCT to fall further. <b>Well, after fluid or in recovery:</b> it may be dilution.'+(thal?' <b>Thalassaemia:</b> haemolysis can also do this.':''),['bleed','shock'],'vHct')
  return x<0?out('info','Small fall, under 20%',(thal?lean+' ':'')+'<b>Still in shock after fluid?</b> Consider blood transfusion now. A small fall does not exclude bleeding.',['bleed'],'vHct'):out('info',x?'Small rise, under 20%':'No change',thal?lean:'Read it with perfusion and the fluid already given.',[],'vHct')
 }
 const urine=()=>{
  const u=facts().u;if(!Number.isFinite(u))return null
  if(tab===6&&yn('block'))return out('watch','Cannot be trusted. Fix the collection','Check the catheter and the collection, then measure again.')
  return u<.5?out('bad','Low','',[],''):yn('diur')?out('info','Above the minimum, after a diuretic','A diuretic can hide poor perfusion.',[],'vUrine'):patientHas.has(4)?out('info','Above the minimum, but sugar can drive it','',[],'vUrine'):out('good','Above the minimum','',[],'vUrine')
 }
 const icu=[pf,lactate,drive,ppv,flow,echo,perf,urine]
 // The number the answer is about, for pages that had it only inside a line of small print.
 const number=()=>{
  const c=icuCalc()
  if(shortIndex===2)return [Number.isFinite(c.dp)&&'Driving pressure '+fmt(c.dp),'plateau '+fmt(n('plat'))].filter(Boolean).join(', ').replace(/^./,x=>x.toUpperCase())+' cmH₂O'
  if(shortIndex===3)return [n('ppv')>=0?'PPV '+fmt(n('ppv'))+'%':c.ppv>=0&&'PPV '+fmt(c.ppv)+'%',n('svv')>=0&&'SVV '+fmt(n('svv'))+'%'].filter(Boolean).join(', ')
  return ''
 }
 const now=()=>!shortMode?null:tab===6?icu[shortIndex]?.():tab===2?hctIssue()?null:hct():tab===3?urine():null
 function paint(){
  const at=$('shortResult'),card=$('shortCard');if(!at||!card)return
  const pv=tab===6&&shortMode&&shortIndex===3,r=at.innerHTML?now():null;let box=$('vdNext')
  if(r)card.dataset.vd=r.level;else delete card.dataset.vd
  if(!r){if(pv)at.innerHTML='';box?.remove();seen='';return}
  const m=at.querySelector('.metrics'),p='<p class="vdSay">'+r.say+'</p>'
  if(m)m.insertAdjacentHTML('beforeend',p)
  else if(pv&&ppvCheck.state()==='no')at.innerHTML='<div class="vdBand">'+p+'<small>'+r.num+'</small></div>'
  else{
   // Pages without a number card: the answer first, then the approved line of values as it was.
   if(tab===6&&[2,3,5].includes(shortIndex)){const old=at.innerHTML,x=number();at.innerHTML='<div class="vdBand">'+(x?'<small>'+x+'</small>':'')+p+'</div><details class="vdAll"><summary>All values and limits</summary>'+old+'</details>'}
   else{const old=at.innerHTML;at.innerHTML='<div class="vdBand"><small>'+old+'</small>'+p+'</div>'}
  }
  if(tab===6&&shortIndex===1){const t=at.querySelector('.tip');if(t){const d=document.createElement('details');d.className='vdAll';d.innerHTML='<summary>All values</summary>';t.before(d);d.append(t)}}
  const html=(r.next?'<div>'+r.next+'</div>':'')+(r.ways.length?'<div class="vdGo">'+r.ways.map(k=>links[k]).join('')+'</div>':'')+(r.src?badge(r.src,evidence[r.src][2]==='ICU'?true:undefined):'')
  if(!html){box?.remove();seen='';return}
  if(!box){box=document.createElement('section');box.id='vdNext';box.setAttribute('aria-live','polite');seen=''}
  const under=at.nextElementSibling?.matches('.resScale')?at.nextElementSibling:at;if(box.previousElementSibling!==under)under.after(box) // the result scale stays under the number
  // The approved line of values and limits comes after what to do. It is moved, not changed.
  const all=at.querySelector('.vdAll'),was=box.querySelector(':scope>.vdAll')
  if(html!==seen){seen=html;box.innerHTML=html}else was?.remove()
  if(all){all.open=!!was?.open;box.append(all)}
 }
 const draw=shortDraw;shortDraw=function(...a){draw(...a);paint()}

 // HScore: the probability table of the original paper, in steps of ten. Between two steps both are shown; nothing is interpolated.
 const table={90:1,100:1,110:3,120:5,130:9,140:16,150:25,160:40,170:54,180:70,190:80,200:88,210:93,220:96,230:98,240:99,250:99}
 const ends=s=>s<90?[0,1]:s>250?[99,100]:[table[Math.floor(s/10)*10],table[Math.ceil(s/10)*10]]
 const pct=(a,b)=>a===0&&b===1?'under 1%':a===99&&b===100?'over 99%':a===b?'about '+a+'%':'about '+a+' to '+b+'%'
 function hlh(){
  const {lo,hi,met,unknown,parts}=score(),fever=yn('fever')
  const call='<b>Call haematology and ICU now.</b> Look for sepsis, which looks the same. Treatment is a haematology decision.'
  if(hlTab===1){
   if(!met&&unknown===8)return null
   if(met>=5)return out('bad','Criteria met: '+met+' of 8',call,[],'v2004')
   return met+unknown>=5?out('watch','Not met yet. '+unknown+' still unknown','Fill the missing results. It could still reach 5.',[],'v2004'):out('info','Not met now','Repeat if fever persists or returns, or the blood counts keep falling.',[],'v2004')
  }
  const known=parts.filter(x=>!x.includes('–')).length;if(!known||known<3&&lo===0)return null
  const a=ends(lo),b=ends(hi),care='<p class="vdCare"><b>In dengue, read it with care.</b> Severe dengue without HLH averaged 166 in one study.</p>'
  if(lo!==hi&&lo<169)return out(hi>=169?'watch':'info','Not complete. '+(hi>=169?'Could still reach 169':'Cannot reach 169'),'Now anywhere from '+(a[0]?a[0]+'%':'under 1%')+' to '+(b[1]===100?'over 99%':b[1]+'%')+'. Still missing: '+parts.filter(x=>x.includes('–')).map(x=>x.split('  ')[0].toLowerCase().replace('ast','AST')).join(', ')+'.'+care,[],'vScore')
  if(lo>=169)return out('bad','HLH likely'+(lo===hi?': '+pct(a[0],a[1]):''),call+care,[],'vScore')
  return lo>130?out('watch','HLH possible: '+pct(a[0],a[1]),'<b>Discuss with haematology.</b> Repeat the score as results change.'+care,[],'vScore'):out('info','HLH unlikely: '+pct(a[0],a[1]),(fever?'<b>But fever persists or came back: call haematology.</b> ':'Do not treat as HLH on this score. ')+'Repeat it if fever persists or returns, or the blood counts keep falling.'+care,[],'vScore')
 }
 const sum=hlSummary;hlSummary=function(target=$('result')){
  const rest=sum(target),r=hlh();if(!r)return rest
  target.querySelector('.hlScore').insertAdjacentHTML('afterend','<p class="vdHl" data-vd="'+r.level+'">'+r.say+'</p>')
  return '<div class="vdNext">'+r.next+badge(r.src,evidence[r.src][2]==='ICU'?true:undefined)+'</div>'+rest
 }
 return {now,hlh}
})()
