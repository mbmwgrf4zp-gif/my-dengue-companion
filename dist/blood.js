// Adult blood component reference. Only confirmed delivered volumes enter events.
const bloodProducts=['PRBC','FFP','Cryoprecipitate','Platelets']
const bloodReasons=['Significant bleeding','Suspected occult bleed','Planned procedure','Isolated low platelets','Coagulopathy only','After transfusion']
const bloodSections=['Indication','Calculator','Reassess']
function bloodButtons(key,label,items){
 return '<div class="btGroup">'+(label?'<h3>'+label+'</h3>':'')+'<div class="qtButtons" role="group" aria-label="'+(label||'Blood tools')+'">'+items.map((item,i)=>'<button type="button" aria-pressed="'+(v[key]===i)+'" onclick="bloodPick(\''+key+'\','+i+')">'+item+'</button>').join('')+'</div></div>'
}
function bloodPick(k,i){
 if(k==='btWeight'||k==='btReason')delete v.btPrbc42
 if(k==='btReason'&&i!==v[k]){
 bloodOpen={}
 for(const key of ['btFib','btClot','btState','btTrend','btProc','btPlatelet','btProduct','btWeight','btMl','btAt'])delete v[key]
 }
 if(k==='btProduct'&&v[k]!==i){delete v.btMl;delete v.btAt}
 if(k==='btFib'&&i===0)delete v.btClot
 if(k==='btProc'&&i!==0)delete v.btPlatelet
 v[k]=i
 const el=$('btBody'),scroll=window.scrollY
 el.innerHTML=bloodBody()
 update()
 window.scrollTo(0,k==='btPage'?0:scroll)
}
function bloodForm(){
 v.btPage??=0
 return '<section id="btBody">'+bloodBody()+'</section>'
}
function bloodBody(){
 const header='<div class="qtHead"><h1>Blood products</h1><button onclick="bloodClear()">Clear checks</button></div>'+bloodButtons('btPage','',bloodSections)
 if(v.age!==''&&v.age!=null&&+v.age<18)return header
 return header+[bloodIndication,bloodCalculator,bloodReassess][v.btPage]()+bloodSources()
}
function bloodClear(){
 if(!confirm('Clear Blood selections and readings? Recorded volumes stay in the fluid balance.'))return
 for(const k of Object.keys(v))if(k.startsWith('bt'))delete v[k]
 bloodOpen={}
 openTab(7)
}
function bloodSources(){
 return '<details class="btRef"><summary>ROTEM / TEG · adjunct</summary><p>For selected significant or refractory bleeding. Evidence in dengue is limited.</p>'+badge('visco')+badge('pbm',true)+'<ul><li>Prolonged CT or R time → review anticoagulant effect and clotting factor deficiency.</li><li>Low FIBTEM or functional fibrinogen clot strength → check fibrinogen contribution.</li><li>Weak overall clot with preserved fibrin contribution → review platelet count and function.</li></ul><p>Use local assay limits. These patterns are supplementary ICU guidance, not dengue transfusion triggers.</p></details><details class="btRef"><summary>Sources and scope</summary><p>Malaysian adult dengue CPG, fourth edition, §9.4.2, pp. 55–57, Recommendation 9 and Algorithms 3–4. Full text in the CPG menu.</p><p>Other adult component doses follow the Malaysian National Blood Centre Handbook on Clinical Use of Blood, §§3.2–3.3. Confirm product specifications with the blood bank. ROTEM and TEG patterns are adapted from the MOH Patient Blood Management consensus. No intraoperative thresholds are applied here.</p></details>'
}
const btShock='<button class="btLink" onclick="bloodShock()">Persistent shock · Algorithm 4 ›</button>'
function bloodShock(){
 leaveFocus();reference='';reviewing=editing=false;carry={};priorAnswers={}
 for(const key of Object.keys(answers))delete answers[key]
 path.length=0;current='start';answer(destinations.indexOf('mechanism'))
}
function bloodGuidance(){
 const r=v.btReason,f=v.btFib,c=v.btClot
 if(r===0){
 let coag=f===0?'Fibrinogen below 100 mg/dL · give cryoprecipitate.':f!==1?'Check fibrinogen, PT and aPTT.':c===1?'PT or aPTT above 1.5× normal with fibrinogen ≥100 mg/dL · consider FFP.':c===0?'These results do not meet the CPG thresholds for FFP or cryoprecipitate.':'Check PT and aPTT against the laboratory reference.'
 return '<b>Significant bleeding</b><p>Start PRBC promptly, 5–10 mL/kg. Do not wait for a marked HCT fall. Control the source and activate the local major haemorrhage pathway when indicated.</p><p>'+coag+'</p><p>Consider platelets for significant bleeding. Review clinical response and fluid tolerance.</p>'
 }
 if(r===1)return '<b>Assess for concealed loss</b><p>Look for HCT lower than expected in shock, a fall without improvement after adequate fluid, or persistent severe acidosis with organ dysfunction. Review the bleeding source and crossmatch. If bleeding is clinically significant, start PRBC promptly.</p>'
 if(r===2){
 if(v.btProc===0)return v.btPlatelet===0?'For neurosurgery or ophthalmic surgery with platelets ≤100 × 10⁹/L, platelet transfusion may be indicated. Review with the procedural team.':'Review the platelet count and procedure. The specific CPG consideration applies at ≤100 × 10⁹/L.'
 if(v.btProc===1)return 'Individualise the plan with the obstetric and anaesthetic teams. Review bleeding, maternal status and the planned procedure under CPG §10.1. Avoid routine prophylactic platelets.'
 if(v.btProc===2)return 'Consider platelet support for a high bleeding risk procedure. Confirm the procedure-specific target and product with the treating team.'
 return 'Assess procedure-specific bleeding risk. Avoid routine correction based on a laboratory value alone.'
 }
 if(r===3)return 'Without active bleeding, avoid routine prophylactic platelets. A low count alone does not predict bleeding reliably. Review any planned procedure separately.'
 if(r===4)return 'Without clinically significant bleeding, do not correct coagulation tests alone. Avoid routine prophylactic plasma.'
 return ''
}
// The red cell volume leads. The rest is one tap away, and stays open once opened or filled in.
let bloodOpen={}
function bloodFold(k,title,hint,body,used){
 return '<details class="btFold"'+(bloodOpen[k]??used?' open':'')+' ontoggle="bloodOpen.'+k+'=this.open"><summary><span>'+title+'<small>'+hint+'</small></span></summary>'+body+'</details>'
}
function bloodIndication(){
 const r=v.btReason
 let html=bloodButtons('btReason','Clinical context',bloodReasons)
 if(r==null)return html
 if(r===5)return html+'<button class="btLink" onclick="bloodPick(\'btPage\',2)">Compare pre- and post-transfusion findings ›</button>'
 if(r===2)html+=bloodButtons('btProc','Procedure',['Neurosurgery / ophthalmic','Obstetric','Other high risk','Other / unsure'])+(v.btProc===0?bloodButtons('btPlatelet','Platelets · ×10⁹/L',['≤100','>100','Unknown']):'')

 html+='<div class="btNote">'+bloodGuidance()+badge(v.btReason===0?78:v.btReason===1?77:v.btReason===2&&v.btProc===1?'ob':79,v.btReason===2)+'</div>'
 if(r===0)html+=prbcPanel42()+bloodFold('coag','FFP, cryoprecipitate and platelets','Fibrinogen, PT and aPTT',component43(),['fibTyped','fib','pt','aptt'].some(k=>v[k]!=null&&v[k]!==''))
 if(r<2){
 let flow=bloodButtons('btState','Circulation',['Stable','Unstable','Persistent shock'])+bloodButtons('btTrend','HCT trend',['Rising','Stable','Falling','Unknown'])
 if(v.btState===1||v.btState===2)flow+='<p>Review haemodynamics and ongoing loss now. '+(v.btTrend===2?'Falling HCT with instability raises concern for significant blood loss.':'A stable or rising HCT does not exclude blood loss.')+'</p>'+btShock
 html+=r===0?bloodFold('flow','Circulation and HCT trend','Unstable, or HCT falling?',flow,v.btState!=null||v.btTrend!=null):flow
 if(r===1)html+='<button class="btLink" onclick="bloodPick(\'btReason\',0)">Bleeding is clinically significant ›</button>'
 }
 if(r===2)html+='<p>Platelet adult reference if indicated: 4–6 random donor concentrates or equivalent adult therapeutic dose. Confirm product and procedural target with the treating team.</p>'+badge('plt')
 return html+'<p class="btSmall">CPG · Recommendation 9 · Self-limiting epistaxis or oropharyngeal bleeding alone does not warrant platelet transfusion.</p>'
}
function bloodWeights(){
 const m=bodyMass(+v.kg,+v.height,+v.sex)
 return ['Actual','Ideal','Adjusted'].filter(k=>m.Actual&&Number.isFinite(m[k])&&m[k]>0).map(k=>[k,m[k]])
}
function bloodDose(){
 const p=v.btProduct
 if(p==null)return ''
 if(p===2)return '<b>Cryoprecipitate · general adult reference</b>'+badge('cryo')+'<p>10 individual units, commonly two pools of five. Confirm pool size and reassess fibrinogen and bleeding.</p>'
 if(p===3)return '<b>Platelets · general adult reference</b>'+badge('plt')+'<p>Typically 4–6 random donor platelet concentrates. For apheresis or pooled products, confirm the adult therapeutic dose with the blood bank. Recheck bleeding and platelet response.</p>'
 const w=p===0?prbcWeight42():bloodWeights()[v.btWeight]
 const low=p===0?5:10,high=p===0?10:20
 return '<b>'+(p===0?'PRBC · dengue CPG, significant bleeding':'FFP · general adult reference')+'</b>'+badge(p===0?78:'ffp')+'<p>'+low+'–'+high+' mL/kg</p>'+(w?badge('product')+'<strong>'+(p===0?prbcVolume42(w[1]):fmt(w[1]*low,0)+'–'+fmt(w[1]*high,0)+' mL')+'</strong><p>'+w[0]+' · '+fmt(w[1],2)+' kg</p>':'<p>Confirm a transfusion weight to calculate volume.</p>')+'<p>Check tolerance and the local transfusion protocol. No fixed volume per bag.</p>'
}
function bloodCalculator(){
 const p=v.btProduct,weights=bloodWeights()
 let html=bloodButtons('btProduct','Component',bloodProducts)
 if(p!=null){
 html+='<p class="btSmall">Dose reference only · '+(bloodReasons[v.btReason]||'Indication not assessed')+'</p>'
 if([0,3,4].includes(v.btReason))html+='<details class="btRef" '+(v.btReason!==0||p===1||p===2?'open':'')+'><summary>Current indication</summary>'+bloodGuidance()+badge(v.btReason===0?78:v.btReason===1?77:v.btReason===2&&v.btProc===1?'ob':79,v.btReason===2)+'</details>'
 if(p===0)html+=prbcPanel42()
 if(p===1)html+=(weights.length?bloodButtons('btWeight','Confirm transfusion weight',weights.map(([k,x])=>k+' · '+fmt(x,2)+' kg')):'')+'<button class="btLink" onclick="editWeight()">'+(weights.length?'Edit':'Set')+' weight ›</button><small>Confirm the basis locally, especially in obesity. The fluid weight and its 70 kg cap are not automatically applied.</small>'
 html+=(p===0?'':'<div class="btNote">'+bloodDose()+'</div>')+'<h3>Record '+bloodProducts[p]+' given</h3>'+fields('btMl:Actual volume (mL)')+'<label>Time given (MYT)<input id="btAt" type="datetime-local" value="'+textSafe(v.btAt||now())+'"></label><button class="btLink" onclick="bloodLog()">Record volume given</button><small id="btStatus" role="status">Enter delivered mL once. It counts towards the 48-hour quota.</small>'
 }
 return html+bloodTotals()
}
function bloodTotals(){
 const entries=events.filter(e=>e.k===3)
 return '<div class="btTotal"><b>Blood products · '+fmt(entries.reduce((s,e)=>s+e.a,0),1)+' mL</b><p>Blood only, not the whole fluid balance.</p>'+entries.map(e=>'<div>'+textSafe(e.t.replace('T',' '))+' · '+e.label+' · '+fmt(e.a,1)+' mL <button onclick="bloodRemove('+events.indexOf(e)+')">Remove</button></div>').join('')+'</div>'
}
function bloodRemove(i){
 if(events[i]?.k===3&&confirm('Remove this entry?')){events.splice(i,1);bloodPick('btPage',v.btPage)}
}
function bloodLog(){
 const a=Number($('btMl').value),t=$('btAt').value,label=bloodProducts[v.btProduct]
 if(!label||!(a>0)||!Number.isFinite(a)||!t||t>now()||!$('btAt').validity.valid){$('btStatus').textContent='Check volume and time given.';return}
 if(events.some(e=>e.k===3&&e.t===t&&e.a===a)&&!confirm('A matching blood volume and time already exist. Record a separate transfusion?'))return
 events.push({k:3,t,a,label});delete v.btMl;delete v.btAt
 for(const key of ['btPost','btPerf','btLoss','btOver'])delete v[key]
 v.btRed=v.btProduct===0?0:1
 bloodPick('btPage',1);$('btStatus').textContent=label+' · '+a+' mL recorded.'
}
function bloodReassess(){
 return bloodButtons('btRed','Reassessing PRBC?',['Yes','Other component','Uncertain'])+'<h3>HCT before and after · %</h3>'+fields('btPre:Before (%);btPost:After (%)')+'<div id="btDelta" aria-live="polite"></div>'+badge("hct")+bloodButtons('btPerf','Perfusion',['Improved','Unchanged','Worse','Shock persists'])+bloodButtons('btLoss','Ongoing bleeding',['Yes','No','Uncertain'])+bloodButtons('btOver','Rising oxygen needs or congestion',['Yes','No','Uncertain'])+'<div id="btResponse" class="btNote"></div>'+btShock+bloodTotals()
}
function bloodUpdate(){
 if(!$('btResponse'))return
 const a=n('btPre'),b=n('btPost'),ok=a>0&&a<=100&&b>0&&b<=100
 $('btDelta').textContent=ok?fmt(a,2)+'% → '+fmt(b,2)+'% · '+fmt(b-a,2)+' points · '+fmt((b-a)*100/a,1)+'% relative':v.btPre||v.btPost?'Enter both HCT values in % (0–100, excluding zero).':''
 const lines=[]
 if(v.btPerf===3||v.btPerf===2)lines.push('Reassess shock mechanisms with POCUS and haemodynamics now. Check for concealed loss.')
 if(v.btOver===0)lines.push('Assess oxygenation, pulmonary congestion, fluid balance and possible transfusion reaction immediately. Follow the local reaction protocol if suspected.')
 if(v.btLoss===0)lines.push('Review source control, blood loss and haemodynamic support.')
 if(v.btRed===0&&(v.btLoss===0||ok&&b<=a))lines.push('Review PRBC response. Consider repeating PRBC for continued blood loss or an inadequate HCT response in clinical context.')
 if(v.btRed===1)lines.push('Review haemostasis and the relevant platelet count, fibrinogen or coagulation tests.')
 if(v.btPerf===1)lines.push('Review persistent hypoperfusion, ongoing leakage and bleeding.')
 lines.push('Interpret HCT with perfusion, fluid exposure and ongoing losses. Recheck relevant coagulation tests after component therapy.')
 $('btResponse').innerHTML=badge(78,true)+lines.map(s=>'<p>'+s+'</p>').join('')
}

function prbcVolume42(kg){
 return fmt(kg*5,0)+'–'+fmt(kg*10,0)+' mL'
}
function prbcResult42(value,basis='Entered'){
 const raw=String(value??'').trim().replace(',','.')
 if(!raw)return 'Enter transfusion weight for volume in mL'
 if(!/^\d+(?:\.\d+)?$/.test(raw)||!(+raw>0)||!Number.isFinite(+raw*10)||+raw<10||+raw>500)return 'Check weight in kg'
 return 'PRBC · '+prbcVolume42(+raw)+'<small>'+basis+' · '+fmt(+raw,2)+' kg</small>'
}
function prbcWeight42(){
 if(v.btPrbc42===undefined)return bloodWeights()[v.btWeight]
 const {basis,kg}=v.btPrbc42
 return prbcResult42(kg).startsWith('PRBC ·')?[basis,+kg.replace(',','.')]:null
}
function prbcEdit42(el,index){
 const box=el.closest('.prbc42'),field=box.querySelector('input'),selected=bloodWeights()[index]
 if(selected)field.value=fmt(selected[1],2).replaceAll(',','')
 v.btPrbc42={kg:selected?String(selected[1]):field.value,basis:selected?selected[0]:'Entered'}
 for(const panel of document.querySelectorAll('.prbc42')){
 if(panel!==box)panel.querySelector('input').value=field.value
 panel.querySelector('output').innerHTML=prbcResult42(v.btPrbc42.kg,v.btPrbc42.basis)
 panel.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)))
 }
 const ffp=document.getElementById('ffp44');if(ffp)ffp.textContent=ffpVolume44()
}
function prbcPanel42(){
 if(v.age!==''&&v.age!=null&&+v.age<18)return ''
 // Until another weight is chosen, the fluid weight is used and named (owner decision, 0.9.3). The CPG gives mL/kg without naming a weight.
 const weights=bloodWeights(),chosen=prbcWeight42(),w=chosen||(v.btPrbc42===undefined&&Number.isFinite(quotaWeight44())?[v.fb,v.dose]:null)
 const buttons=weights.map(([label,kg],i)=>'<button type="button" aria-pressed="'+(label===w?.[0])+'" onclick="prbcEdit42(this,'+i+')">'+label+' · '+fmt(kg,2)+' kg</button>').join('')
 return '<section class="prbc42"><h2>Packed red cells</h2><p>For clinically significant bleeding · 5–10 mL/kg</p><output aria-live="polite">'+prbcResult42(w?.[1],w?.[0])+'</output><label>Transfusion weight (kg)<input type="text" inputmode="decimal" autocomplete="off" value="'+(w?fmt(w[1],2).replaceAll(',',''):'')+'" oninput="prbcEdit42(this)"></label><div>'+buttons+'</div><small>'+(!chosen&&w?'Uses the fluid weight. Change it if another basis is intended. ':'')+'Calculated range only. Check the labelled bag volume. Count only blood given in the fluid balance.</small>'+badge(78)+'</section>'
}
