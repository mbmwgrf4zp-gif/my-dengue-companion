// Four things from the CPG that were only in Learn: when to call the doctor, first blood tests, home medicines, acidosis that will not clear
// (owner's choice, 27 Dec 2026). Shown inside pages the app already has. Nothing is stored.
Object.assign(evidence,{
 vCall:['Appendix 10, p. 113','The dengue monitoring chart. Inform the doctor: pulse pressure below 30, MAP below 65, pulse below 50 or above 120, pulse above systolic, respiratory rate above 24 (the doctor does a blood gas), SpO₂ 95% or less. Refill above 3 s, cold hands or feet, pale or mottled skin and a weak or absent pulse are printed in red.'],
 vCallTri:['Appendix 7, p. 108','Systematic triage. Unstable vital signs include BP below 90/60, pulse above 100 and respiratory rate above 20. The call page uses systolic below 90 from here, because the chart has no systolic figure.'],
 vFirst:['§9.2.2, p. 36 · Appendix 7, p. 108','Immediately in suspected dengue: FBC, dengue rapid test and glucose. In suspected severe dengue: blood gas and lactate, LFT and AST, renal profile, PT and aPTT, GXM and ECG, with troponin and CK if myocarditis or rhabdomyolysis is suspected. At triage, AST if available, ketone and ECG.'],
 vHome:['§9.1.2, pp. 32–34 · Recommendation 3','NSAIDs, steroids, antiplatelets, anticoagulants, statins, metformin, SGLT2 inhibitors and paracetamol.'],
 vHomeSp:['§10.2, p. 74 · §10.5–10.6, pp. 76–77','Heart failure: temporarily stop antiplatelets or anticoagulants if platelets are below 100 or bleeding occurs, or for a few days in the critical phase. In hospital, stop oral diabetes medicines and prefer insulin. Consider withholding BP medicines, then restart gradually in recovery.'],
 vAcid:['§9.4.1, pp. 53–54','Causes to consider when metabolic acidosis persists or worsens despite adequate fluid. Bicarbonate is not routine. It may be considered at arterial pH 7.20 or below with moderate to severe AKI.'],
 vAcidCa:['§9.5.3–9.5.4, p. 67','Severe low ionised calcium, below 0.8 mmol/L, is linked to higher mortality in critical illness and reduces the response to vasopressors. Refractory acidosis with pH below 7.20 despite resuscitation is an urgent indication for kidney replacement.'],
 vSteroid:['Specialist judgement, not in the dengue CPG','Stopping long-term steroids suddenly can cause adrenal crisis.','ICU']})
const ward=(()=>{
 // ---- When to call the doctor ----
 const rows=[['sbp','Systolic',40,260],['dbp','Diastolic',15,250],['hr','Pulse',15,260],['rr','Breathing rate',3,80],['o2','SpO₂',40,100],['crt','Refill (seconds)',0,20]]
 const looks=[['cold','Cold hands or feet'],['pale','Pale or mottled'],['weak','Weak or absent pulse']]
 let x={},on=new Set()
 const val=k=>x[k]===undefined||x[k]===''?null:+x[k]
 // Pure: numbers in, words out. bad = a call number or a red mark; watch = unstable at triage but not a call number on the chart.
 function read(a=Object.fromEntries(rows.map(([k])=>[k,val(k)])),seen=[...on]){
  const wrong=rows.filter(([k,,lo,hi])=>a[k]!=null&&!(a[k]>=lo&&a[k]<=hi)).map(r=>r[0]);if(a.sbp!=null&&a.dbp!=null&&a.dbp>=a.sbp&&!wrong.length)wrong.push('dbp')
  const g=k=>wrong.includes(k)?null:a[k],s=g('sbp'),d=g('dbp'),h=g('hr'),r=g('rr'),o=g('o2'),c=g('crt'),pp=s!=null&&d!=null?s-d:null,map=pp!=null?(s+2*d)/3:null
  const n=v=>fmt(v,Math.abs(v-65)<1?1:0),bad=[],hot=new Set(),hit=(t,...k)=>{bad.push(t);k.forEach(y=>hot.add(y))}
  if(s!=null&&s<90)hit('Systolic '+s+'.','sbp')
  if(pp!=null&&pp<30)hit('Pulse pressure '+fmt(pp,0)+'.','sbp','dbp')
  if(map!=null&&map<65)hit('MAP '+n(map)+'.','sbp','dbp')
  if(h!=null&&s!=null&&h>s)hit('Pulse '+h+' is higher than systolic '+s+'.','hr','sbp')
  if(h!=null&&(h<50||h>120))hit('Pulse '+h+'.','hr')
  const air=[];if(r!=null&&r>24){hit('Breathing rate '+r+'.','rr');air.push('rr')}if(o!=null&&o<=95){hit('SpO₂ '+o+'%.','o2');air.push('o2')}
  if(c!=null&&c>3)hit('Refill '+c+' s.','crt')
  for(const [k,t] of looks)if(seen.includes(k))bad.push(t+'.')
  const circ=hot.has('sbp')||hot.has('dbp')||h!=null&&h>120||hot.has('crt')||seen.length>0,slow=h!=null&&h<50
  const near=[];if(!bad.length){if(h!=null&&h>100)near.push('Pulse '+h+'.');if(r!=null&&r>20)near.push('Breathing rate '+r+'.')}
  return {bad,near,hot:[...hot],wrong,pp,map,mapText:map==null?'':n(map),missing:rows.filter(([k])=>g(k)==null).map(q=>q[1]),any:rows.some(([k])=>a[k]!=null)||seen.length>0,circ,air:air.length>0,slow}}
 function top(){
  const r=read();if(!r.any)return ''
  const check=r.wrong.length?' Check: '+r.wrong.map(k=>rows.find(q=>q[0]===k)[1].toLowerCase().replace('spo₂','SpO₂')).join(', ')+'.':''
  const go=(...k)=>'<div class="usGo">'+k.filter(Boolean).map(([t,fn])=>ui.act(fn,t)).join('')+'</div>',shut="steadyBar.leave();"
  if(r.bad.length)return '<div class="usAnswer" data-vd="bad"><b>Call the doctor now</b><span>'+r.bad.join(' ')+check+'</span>'+(r.air?'<span>Doctor: do a blood gas.</span>':'')+go(r.circ&&['Treat shock',shut+"journey.open('shock')"],r.air&&['Respiratory support',shut+'roundsGuide.show(5)'],r.slow&&['Slow pulse','bedPages.open(&quot;signs&quot;,&quot;slow&quot;)'])+'</div>'
  if(r.near.length)return '<div class="usAnswer" data-vd="watch"><b>Look again now</b><span>'+r.near.join(' ')+' Not a call number on the chart, but unstable at triage. Check refill, hands and pulse pressure.'+check+'</span>'+go(['Warning signs',shut+'openTab(0,true,3)'])+'</div>'
  if(r.wrong.length)return '<div class="usAnswer" data-vd="watch"><b>Check the number</b><span>'+check.trim()+'</span></div>'
  const part=r.missing.length
  return '<div class="usAnswer" data-vd="info"><b>No call number crossed'+(part?' so far':'')+'</b><span>'+(part?'Still to enter: '+r.missing.join(', ').replace('Refill (seconds)','refill').replace(/^./,c=>c)+'. ':'')+'Still call if the patient is cold, drowsy or bleeding, or if you are worried.</span></div>'}
 const hint={sbp:()=>'Call: under 90',dbp:r=>r.pp==null?'Call: pulse pressure under 30, MAP under 65':'Pulse pressure '+fmt(r.pp,0)+' · MAP '+r.mapText,hr:()=>'Call: under 50, over 120, or above systolic',rr:()=>'Call: over 24',o2:()=>'Call: 95% or less',crt:()=>'Red on the chart: over 3'}
 const warns=()=>{if(typeof patientHas==='undefined')return '';const m=new Map(['bp','pulse'].flatMap(k=>patientHas.hits(k)).map(h=>[h[0],[h[1],h[2]]]));return m.size?ui.caution([...m.values()])+badge('vHasBp'):''}
 const call=()=>{const r=read();return warns()+'<div class="wdRows">'+rows.map(([k,t,lo,hi])=>'<label class="wdRow'+(r.hot.includes(k)||r.wrong.includes(k)?' hot':'')+'" data-wd="'+k+'"><span><b>'+t+'</b><small>'+hint[k](r)+'</small></span><input id="wd_'+k+'" type="number" inputmode="'+(k==='crt'?'decimal':'numeric')+'" min="'+lo+'" max="'+hi+'" value="'+(x[k]??'')+'" oninput="ward.type(\''+k+'\',this.value)"><i aria-hidden="true">!</i></label>').join('')+'</div>'+
  '<h2>Look and touch</h2><div class="bpRow three" role="group" aria-label="Look and touch">'+looks.map(([k,t])=>'<button type="button" data-bp="look'+k+'" aria-pressed="'+on.has(k)+'" onclick="ward.look(\''+k+'\')">'+t+'</button>').join('')+'</div>'+
  (read().any?'<button type="button" class="usClear" onclick="ward.clear()">Clear all</button>':'')+badge('vCall')+badge('vCallTri')}
 // Typing keeps the box in focus: only the answer, the hint and the marks change.
 function type(k,s){x[k]=s;const r=read(),d=$('bpPanel');d.querySelector('.usTop').innerHTML=top()
  for(const [q] of rows){const e=d.querySelector('[data-wd="'+q+'"]');e.classList.toggle('hot',r.hot.includes(q)||r.wrong.includes(q));e.querySelector('small').textContent=hint[q](r)}}
 function open(){if(typeof v!=='undefined')for(const k of ['sbp','dbp','hr','crt'])if(x[k]===undefined&&v[k])x[k]=v[k];bedPages.open('call')}
 // ---- First blood tests ----
 const tests=()=>'<div class="bpCards"><section><h2>Any suspected dengue, now</h2><ul><li><b>FBC</b></li><li><b>Dengue rapid test</b> (NS1, IgM, IgG)</li><li><b>Glucose</b></li></ul><p>At triage, if available: AST, ketone and ECG.</p></section>'+
  '<section><h2>Looks severe: add</h2><ul><li><b>Blood gas and lactate</b></li><li><b>LFT and AST</b></li><li><b>Renal profile</b></li><li><b>PT and aPTT</b></li><li><b>GXM</b></li><li><b>ECG</b></li><li><b>Troponin and CK</b> if you suspect the heart or muscle breakdown</li></ul></section>'+
  '<section><h2>Chest X-ray</h2><p>Not routine. Do it for breathing difficulty.</p></section></div><div class="bpWays"><div class="usGo">'+ui.act("steadyBar.leave();journey.open('shock')",'Treat shock')+ui.act('steadyBar.leave();roundsGuide.show(0)','When to repeat')+'</div></div>'+badge('vFirst')
 // ---- Home medicines: [name, verdict, tone, words] ----
 const homes=[
  ['Painkillers (NSAIDs)','Avoid','bad','Do not use for dengue. On them long term: decide for each patient.'],
  ['Paracetamol','Lowest dose','watch','Shortest time, never above 4 g a day. Avoid or stop if liver enzymes are deranged.'],
  ['Aspirin and other antiplatelets','Decide','watch','Weigh clotting against bleeding. <b>Recent stent:</b> call cardiology, neurology or vascular surgery first. <b>Heart failure:</b> stop for now if platelets are under 100 × 10⁹/L or there is bleeding. A stop for a few days in the critical phase is also an option.'],
  ['Blood thinners (anticoagulants)','Decide','watch','Watch closely. In clinic, may need hospital referral. Heart failure: same rule as antiplatelets.'],
  ['Antihypertensives (BP medicines)','Consider holding','watch','Most of all in the critical phase. Restart slowly in recovery, once stable. Beta-blockers hide a fast pulse. ACE inhibitors, ARBs and diuretics raise the risk of kidney injury and low volume.'],
  ['Metformin','Stop in hospital','bad','Can raise lactate with dehydration or a bad liver. At home, may carry on if kidneys are normal and the patient is stable and not dehydrated.'],
  ['SGLT2 inhibitors','Stop while ill','bad','Risk of ketoacidosis with a normal glucose. Restart in recovery.'],
  ['Other diabetes tablets','Stop in hospital','bad','Low glucose risk when not eating. Consider insulin.'],
  ['Steroids','Decide','watch','Do not start for dengue. Already on them: decide for each patient.</p><p>Not in the dengue CPG: stopping long-term steroids suddenly can cause adrenal crisis. Discuss with your senior first.'],
  ['Statins','Carry on','ok','If there is no contraindication.']]
 const home=()=>'<p>Home medicines: carry on or stop?</p><div class="wdMeds">'+homes.map(([n,w,c,t])=>'<section><h3>'+n+'</h3><span data-vd="'+c+'">'+w+'</span><p>'+t+'</p></section>').join('')+'</div>'+badge('vHome')+badge('vHomeSp')+badge('vSteroid')
 // ---- Acidosis that will not clear ----
 const cause=(t,s,fn)=>'<li><b>'+t+'</b>'+(s?' '+s:'')+(fn?ui.act(fn,'Open','wdOpen',' aria-label="Open '+t+'"'):'')+'</li>'
 const acid=()=>'<div class="wdAcid"><h3>Not clearing after enough fluid? Look for</h3><ul>'+
  cause('Hidden bleeding','HCT can hide it.',"reference='';shell33.start(4)")+cause('Liver injury','getting worse.',"openReference(&quot;@liver&quot;)")+cause('Kidney failure','getting worse.','roundsGuide.show(11)')+cause('Sepsis','',"openReference(&quot;@infection&quot;)")+cause('Weak heart','',"openReference(&quot;@cardiac&quot;)")+
  cause('Medicines:','beta-2 agonists, metformin, SGLT2 inhibitors.','roundsGuide.show(4)')+cause('Too much saline','(high chloride).')+cause('Ketoacidosis,','also with a normal glucose. Check ketones.')+'</ul>'+
  '<h3>High lactate, no shock</h3><p>Do not give fluid just to bring lactate down. Read it with refill and urine.</p><h3>Bicarbonate</h3><p><b>Not routine.</b> May be considered if arterial pH is 7.20 or below <b>and</b> AKI is moderate to severe. First check volume, sodium, calcium and overload risk.</p><h3>pH below 7.20 despite resuscitation</h3><p>An urgent reason for kidney replacement. Call ICU and nephrology.</p><h3>Ionised calcium below 0.8 mmol/L</h3><p>Linked to more deaths, and vasopressors work less well. Correct it by your ICU protocol.</p>'+badge('vAcid')+badge('vAcidCa')+'</div>'
 return {read,top,call,type,open,tests,home,acid,homes,look(k){on.has(k)?on.delete(k):on.add(k);bedPages.redraw('look'+k)},clear(){x={};on.clear();bedPages.redraw()}}
})()
