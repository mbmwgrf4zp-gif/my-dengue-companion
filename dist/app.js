const $=id=>document.getElementById(id),v={},historyRows=[],events=[],names={},tabs=['Assessment','Fluids','HCT change','Urine output','HLH screen','Review'],titles=['Adult dengue assessment','Fluid calculator','Haematocrit change','Urine output','HLH screening','Case review'],descriptions=['Check perfusion and warning signs, then record a timed observation.','Choose the weight and regimen yourself. Planned volumes are separate from delivered fluids.','Compare the current sample with a known baseline.','Use a measured volume and a confirmed collection interval.','Enter available results. Missing investigations remain unknown.','Review recorded observations and check recovery before handover.']
let tab=0
const options='Unknown|Yes|No',now=()=>new Date(Date.now()+28800000).toISOString().slice(0,16)
function fields(str){return '<div class=fields>'+str.split(';').map(s=>{let [k,label,t]=s.split(':');names[k]=label;let val=v[k]??'';return '<label>'+label+(t?.includes('|')?'<select id='+k+'>'+t.split('|').map((x,i)=>'<option value="'+i+'" '+(+val===i?'selected':'')+'>'+x+'</option>').join('')+'</select>':'<input autocomplete=off id='+k+' type='+(t||'number step=any min=0 inputmode=decimal')+' value="'+textSafe(val)+'">')+'</label>'}).join('')+'</div>'}
const yes=str=>str.split(';').map(x=>x+':'+options).join(';'),box=(title,body)=>'<section><h2>'+title+'</h2>'+body+'</section>',more=(title,body)=>'<details><summary>'+title+'</summary>'+body+'</details>',button=(label,action)=>'<button class=primary onclick="'+action+'">'+label+'</button>',weight='kg:Actual weight (kg)',bp='sbp:Systolic (mmHg);dbp:Diastolic (mmHg);hr:Heart rate (bpm);crt:Capillary refill (s)',urine='ml:Urine (mL);hours:Elapsed hours',hct='base:Baseline HCT;cur:Current HCT;unit:HCT unit:%|L/L',cbc='hb:Hb (g/dL);wbc:WBC (×10⁹/L);plt:Platelets (×10⁹/L);anc:ANC (×10⁹/L)',danger=yes('shock:Suspected shock;dist:Respiratory distress;bleed:Major bleeding;organ:Severe organ involvement;mental:Altered consciousness;poor:Poor peripheral perfusion'),warn=yes('pain:Abdominal pain or tenderness;worse:Worse as fever settles;rest:Lethargy or restlessness;leak:Fluid accumulation;post:Postural hypotension;low:Low or absent urine for 4–6 h;blood:Any bleeding;trend:Rising HCT and rapid platelet fall'),risk=yes('preg:Pregnancy or postpartum;renal:Renal disease or dialysis;card:Cardiac disease;other:Other clinical risk;social:Difficulty returning for care;oral:Unable to tolerate fluids'),dc=yes('well:Clinically improving;stable:Stable circulation;eat:Appetite and intake restored;void:Urine adequate for discharge;dry:No active bleeding;breath:No respiratory distress;rise:Platelets recovering;off:Stable HCT off IV fluids;resolve:Organ dysfunction resolving')
v.time=now();v.when=now()
tabs.push('ICU volume');titles.push('ICU volume assessment');descriptions.push('Review perfusion, dynamic response and fluid tolerance together. Enter monitor readings manually.')
const hlValues={
 temp:['Peak temperature','°C',2,1],hb:['Haemoglobin','g/dL',2,1],wbc:['WBC','×10⁹/L',3,2],plt:['Platelets','×10⁹/L',4,0],
 fer:['Ferritin','µg/L',6,0],tg:['Triglycerides','mmol/L',2,2],fib:['Fibrinogen','g/L',2,2],ast:['AST','U/L',5,0],
 anc:['ANC','×10⁹/L',3,2],cd:['Soluble CD25','U/mL',6,0]
}
const hlChoices={immune:'Immunosuppression',hep:'Hepatomegaly',spl:'Splenomegaly',mar:'Marrow haemophagocytosis',fever:'Persistent or recurrent fever',fast:'Fasting triglyceride sample',otherT:'Other tissue haemophagocytosis',nk:'Low or absent NK activity'}
let hlTab=0,hlKey='',hlEditingKey=''
const hlLabels=['HScore','HLH-2004']
// Each interval carries the compatible category indices for the other system.
// No approximate or synthetic result is written to the clinical inputs.
const hlBands={
 temp:[['<38.4','38.4–39.4','>39.4'],['≤38.5','>38.5'],[[0],[0,1],[1]],[0,33,49]],
 hb:[['≤9.2','>9.2'],['<9','≥9'],[[0,1],[1]],[true,false]],
 wbc:[['≤5','>5'],[],[],[true,false]],
 plt:[['≤110','>110'],['<100','≥100'],[[0,1],[1]],[true,false]],
 fer:[['<2,000','2,000–6,000','>6,000'],['<500','≥500'],[[0,1],[1],[1]],[0,35,50]],
 tg:[['<1.5','1.5–4','>4'],['<3','≥3'],[[0],[0,1],[1]],[0,44,64]],
 fib:[['≤2.5','>2.5'],['≤1.5','>1.5'],[[0,1],[1]],[30,0]],
 ast:[['<30','≥30'],[],[],[0,19]],
 anc:[[],['<1','≥1'],[],[]],cd:[[],['<2,400','≥2,400'],[],[]]
}
function hlBand(k){return Number.isFinite(n(k))?null:v['band_'+k]}
function hlOptions(k,t){
 const band=hlBand(k)
 if(!band)return []
 const [from,j]=band
 if(t===from)return [j]
 if(band[2]!=null)return [band[2]]
 const map=hlBands[k][2]
 return t?map[j]:map.flatMap((a,i)=>a.includes(j)?[i]:[])
}
function hlCheck(k,test,t=1){
 if(Number.isFinite(n(k)))return test(n(k))
 const opts=hlOptions(k,t)
 if(opts.length!==1)return null
 return t?opts[0]===Number(['temp','fer','tg','cd'].includes(k)):hlBands[k][3][opts[0]]
}
function hlRow(k){
 const data=hlValues[k],name=data?data[0]:hlChoices[k],title=name+(data?' <small>'+data[1]+'</small>':'')
 names[k]=name
 const band=data&&hlBand(k),exact=data&&Number.isFinite(n(k)),binary=!data&&yn(k)!=null
 const bandLabel=band&&band[2]!=null?hlBands[k][hlTab][band[0]===hlTab?band[1]:band[2]]:band?hlBands[k][band[0]][band[1]]:''
 const value=exact?textSafe(v[k]):band?bandLabel:binary?yn(k)?'Yes':'No':''
 const needs=band&&hlOptions(k,hlTab).length>1
 const toggle="hlEdit('"+k+"')",open="hlOpen('"+k+"')"
 const wrap=body=>'<div id="hl-'+k+'" class="hlEntry">'+body+'</div>'
 const trend=exact&&v['prev_'+k]!=null?'<small>Previous '+textSafe(v['prev_'+k])+' → </small>':''
 if(value&&hlEditingKey!==k&&!needs)return wrap('<button class="hlCompact" onclick="'+toggle+'"><span>'+title+'</span><b>'+trend+value+' ›</b></button>')
 const labels=data?hlBands[k][hlTab]:['Yes','No','Unknown']
 const selected=data?band&&hlOptions(k,hlTab).length===1?hlOptions(k,hlTab)[0]:-1:binary?+v[k]-1:2
 const hint=needs?'<p class="hlHint">'+hlLabels[band[0]]+' · '+value+' spans this cut-off. Enter the exact value or refine the range.</p>':''
 const exactButton=data?'<button class="hlExact" onclick="'+open+'">'+(exact?value+' · Edit':'Exact value')+'</button>':''
 const choices=labels.map((s,i)=>'<button aria-pressed="'+(selected===i)+'" onclick="hlChoose(\''+k+'\','+i+')">'+s+'</button>').join('')
 return wrap('<div class="hlHead"><span>'+title+'</span>'+exactButton+'</div>'+hint+'<div class=hlSegments role=group aria-label="'+name+'">'+choices+'</div>'+(value?'<div class=hlExtras>'+(data?'<button onclick="hlChoose(\''+k+'\',-1)">Clear</button>':'')+'<button onclick="hlEdit(\'\')">Close</button></div>':''))
}
function hlFields(){
 const rows=s=>s.split(' ').map(hlRow).join('')
 return hlTab?'<section class=hlGroup><h2>Clinical findings</h2>'+rows('temp spl mar otherT')+'</section><section class=hlGroup><h2>Blood results</h2>'+rows('hb plt anc fer fast tg fib nk cd')+'</section>':'<section class=hlGroup><h2>Clinical findings</h2>'+rows('temp immune hep spl mar')+'</section><section class=hlGroup><h2>Blood results</h2>'+rows('hb wbc plt fer tg fib ast')+'</section>'
}
function hlInline39(){
 return document.querySelector('#companion #hlInline39')?.id==='hlInline39'
}
function hlRefresh39(){
 if(hlInline39())$('hlNote39').innerHTML=hlSummary($('hlResult39'))
 else update()
}
function hlForm(inline=false){
 hlEditingKey=''
 return '<div id=hlFields>'+hlFields()+'</div><section class=hlGroup>'+more('Additional history',hlRow('fever'))+'</section><div id=hlDetails></div>'+(inline?'':guides.top(4))
}
function hlRender(k){
 const old=k?$('hl-'+k):null,y=old?.getBoundingClientRect?.().top
 $('hlFields').innerHTML=hlFields()
 if($('hl-fever'))$('hl-fever').outerHTML=hlRow('fever')
 hlRefresh39()
 if(y!=null&&$('hl-'+k)&&y>=125)window.scrollBy(0,$('hl-'+k).getBoundingClientRect().top-y)
}
function hlSwitch(i){
 hlTab=i;hlEditingKey=''
 const inline=hlInline39()
 $(inline?'hlForm39':'form').innerHTML=hlForm(inline);hlRefresh39()
 $(inline?'hlResult39':'result').scrollIntoView({block:'start'})
}
function hlEdit(k){
 const row=k||hlEditingKey
 hlEditingKey=k;hlRender(row)
}
function hlChoose(k,i){
 if(hlValues[k]){
 if(Number.isFinite(n(k))&&i>=0&&!confirm('Replace the shared exact value with a range? Other tools will no longer have this measurement.'))return
 if(i<0&&Number.isFinite(n(k))&&!confirm('Clear this measurement from all tools?'))return
 const prior=hlBand(k),other=hlOptions(k,1-hlTab)
 const compatible=i>=0&&prior&&hlOptions(k,hlTab).includes(i)
 if(i>=0&&prior&&prior[0]!==hlTab&&!compatible&&!confirm('This changes the previous range. Replace it for both scores?'))return
 delete v[k];delete v['band_'+k];delete v['prev_'+k]
 if(i>=0)v['band_'+k]=compatible&&other.length===1?[hlTab,i,other[0]]:[hlTab,i]
 }else v[k]=String((i+1)%3)
 hlEditingKey='';hlRender(k)
}
function hlOpen(k){
 hlKey=k
 const [name,unit]=hlValues[k]
 $('hlName').textContent=name+' · '+unit
 $('hlInput').value=Number.isFinite(n(k))?v[k]:''
 const prev=v['prev_'+k]
 $('hlPrev').textContent=prev!=null?'Previous entry · '+prev+' '+unit:''
 $('hlExactDialog').showModal();$('hlInput').focus();$('hlInput').select();hlValidate()
}
function hlValidate(){
 const x=$('hlInput').value.trim().replace(',','.')
 $('hlDone').disabled=!/^(?:\d+\.?\d*|\.\d+)$/.test(x)||!Number.isFinite(+x)
 return x
}
function hlSave(){
 const x=hlValidate()
 if($('hlDone').disabled)return
 if(Number.isFinite(n(hlKey))&&n(hlKey)!==+x)v['prev_'+hlKey]=String(n(hlKey))
 delete v['band_'+hlKey];v[hlKey]=x
 $('hlExactDialog').close();hlEditingKey='';hlRender(hlKey)
}
function hlSummary(target=$('result')){
 const {lo,hi,met,unknown,parts,criteria}=score()
 const count=parts.filter(x=>!x.includes('–')).length
 const labels=['Fever','Splenomegaly','Cytopenias','Fasting TG ≥3.0 mmol/L or fibrinogen ≤1.5 g/L','Haemophagocytosis','NK activity','Ferritin','Soluble CD25']
 target.innerHTML='<div class=hlScore><button aria-pressed="'+(hlTab===0)+'" onclick="hlSwitch(0)">HScore<b>'+(count===0&&lo===0&&hi===337?'–':lo===hi?lo:lo+'–'+hi)+'</b><small>'+count+'/9 scored'+(lo!==hi&&(count||lo||hi!==337)?' · range':'')+'</small></button><button aria-pressed="'+(hlTab===1)+'" onclick="hlSwitch(1)">HLH-2004<b>'+met+' / 8</b><small>'+unknown+' unknown</small></button></div>'+badge(hlTab?'hlh':'score')+badge(85)+(hlTab?'<p>Fasting TG ≥3.0 mmol/L · La Rosée et al., Blood 2019, Table 1.</p>':'')
 const message=(lo>=169?'Meets':hi>=169?'May reach':'Below')+' the general adult HScore threshold of 169. '+(met>=5?'At least five HLH-2004 criteria met. ':'')+'Dengue and sepsis can overlap. A low score cannot exclude HLH. '+(yn('fever')||lo>=169||met>=5?'Seek urgent senior and haematology review.':'Escalate ongoing suspicion promptly.')
 const urgent=yn('fever')||lo>=169||met>=5
 const details=$('hlDetails'),expanded=details.querySelector('details')?.open
 details.innerHTML='<section class=hlGroup><details '+(expanded?'open':'')+'><summary>Score breakdown</summary><p>Unknown findings give a possible range.</p>'+parts.map(x=>'<div class=hlRow>'+x.replace('  ','<b>')+'</b></div>').join('')+'<h3>HLH-2004 · 5 of 8 or molecular diagnosis</h3>'+criteria.map((x,i)=>'<div class=hlRow>'+labels[i]+'<b>'+(x==null?'Unknown':x?'Met':'Absent')+'</b></div>').join('')+'</details>'+(urgent?'':'<p>'+message+'</p>')+'</section>'
 return urgent?'<div class=note>'+message+'</div>':''
}
tabs.push('Blood');titles.push('Blood products');descriptions.push('Adult dengue · Transfusion support')
function openTab(i,quick=true,index=0){
if(hlInline39())$('hlInline39').remove()
document.querySelector('main').classList.toggle('bloodMode',i===7)
$('scene').setAttribute('style','--photo:url('+['aedes','drip','blood','drip','blood','team','team','blood'][i]+'.webp)');document.body.classList.remove("home");tab=i;document.querySelector("main").classList.toggle("hlMode",i===4);$("dock").classList.toggle("hlHidden",i===4);document.querySelector('nav').innerHTML=[0,6,1,7,2,3,4,5].map(j=>'<button class="'+(i===j?'on':'')+'" onclick="openTab('+j+')">'+tabs[j]+'</button>').join('');document.querySelector('.on').scrollIntoView({block:'nearest',inline:'nearest'});document.querySelector('main h1').textContent=titles[i];$('intro').textContent=descriptions[i]
$('form').innerHTML=(i===4||i===7?'':guides.top(i))+[
()=>box('Case details',fields('onset:Fever onset:date;time:Observation (MYT):datetime-local;phase:Clinical phase:Uncertain|Febrile|Critical|Recovery;age:Age (years)'))+box('Circulation & perfusion',fields(bp+';'+urine)+more('Emergency findings',fields(danger)))+box('Warning signs & risk factors',fields('vom:Vomits in 24 h;liver:Liver enlargement (cm);'+warn)+more('Comorbidities & oral intake',fields(risk)))+box('Laboratory results',fields(hct+';plt:Platelets (×10⁹/L);ast:AST (U/L);alt:ALT (U/L)'))+button('Record observation','record()')+' <span id=status></span>',
()=>box('Selected regimen',fields('purpose:Fluid context:Select context|Febrile maintenance|Shock resuscitation|Custom arithmetic|B2 critical phase without shock;mode:Calculation:Infusion|Finite bolus;rate:Amount (mL/kg/h);dur:Duration (hours)')+'<div id=reg></div>'+more('CPG initial references','<p>Febrile maintenance: oral + IV Holliday–Segar requirement (70 kg cap); IV crystalloid only if oral intake is inadequate or dehydrated. B2 with poor oral tolerance in critical phase, 3–5 mL/kg/h crystalloid. Review at one hour. Text allows 1–2 hours. Algorithm 2 compensated shock, 10 mL/kg/h for one hour. Algorithm 3 decompensated shock, 20 mL/kg over 15–30 minutes. Persistent shock requires urgent haemodynamic review and POCUS if available. Check bleeding, leakage, sepsis, myocardial dysfunction and obstruction. No automatic repeats.</p>'))+box('B2 · 48-hour intake',fields('start:Critical phase start (MYT):datetime-local;table:Confirmed table kg;complete:Oral and IV history complete?:Unknown|Yes|No')+'<p>Confirm the B2 pathway and weight independently. The 70 kg cap applies only to this table.</p>'+fields('when:Event time (MYT):datetime-local;kind:Measured event:Oral|IV crystalloid|Colloid|Blood|Drug carrier|Other intake|Urine|Other loss;amount:Volume (mL)')+'<div class=row>'+button('Add delivered volume','addEventRow()')+'</div><div id=ledger></div>'),
()=>box('HCT samples',fields(hct)+'<p>Use the same unit for both samples. Relative change = (current − baseline) / baseline × 100.</p>'),
()=>box('Collection interval',fields(urine)+'<p>Confirm the header denominator is appropriate. Interpret with perfusion, renal function and collection reliability.</p>'),
hlForm,
()=>box('Observation timeline','<pre id=summary></pre>'+button('Copy handover','copyText()')+' <span id=status></span>')+box('Discharge review',fields('af:Afebrile hours;'+dc)+'<p>Review 24–48 hours afebrile, urine output 0.5–1.5 mL/kg/h and the full clinical picture. Confirm written advice and follow-up. Check notification within 24 hours of diagnosis.</p>'+more('Home advice · Nasihat di rumah','Drink regularly as advised. Avoid aspirin and ibuprofen for dengue symptoms. Return immediately for bleeding, severe abdominal pain, repeated vomiting, drowsiness, breathlessness or reduced urine. Attend scheduled review.<br><br>Minum mengikut nasihat doktor. Elakkan aspirin dan ibuprofen untuk gejala denggi. Segera ke hospital jika berlaku pendarahan, sakit perut teruk, muntah berulang, mengantuk, sesak nafas atau kurang kencing. Hadir untuk pemeriksaan susulan.'))
,icuForm,bloodForm][i]();shortStart(i,quick,index);update();if(typeof shell33!=='undefined')shell33.render("tool");window.scrollTo(0,0)}
const n=k=>v[k]==null||v[k]===''||+v[k]<0?NaN:+v[k],yn=k=>n(k)===1?true:n(k)===2?false:null,check=(k,f)=>isFinite(n(k))?f(n(k)):null,range=a=>[a.filter(x=>x===true).length,a.filter(x=>x!==false).length],at=(a,b)=>{let [x,y]=range(a);return x>=b?true:y<b?false:null},fmt=(x,d=1)=>Number.isFinite(x)?String(+x.toFixed(d)):'–'
function score(){
let parts=[],lo=0,hi=0
function add(label,a,b=a){parts.push(label+'  '+a+(a===b?'':'–'+b));lo+=a;hi+=b}
function item(label,k,max,f){
 if(Number.isFinite(n(k)))return add(label,f(n(k)))
 const possible=hlOptions(k,0).map(i=>hlBands[k][3][i])
 if(possible.length)return add(label,Math.min(...possible),Math.max(...possible))
 add(label,0,max)
}
function binary(label,k,max){yn(k)==null?add(label,0,max):add(label,yn(k)?max:0)}
binary('Immunosuppression','immune',18);item('Temperature','temp',49,x=>x<38.4?0:x<=39.4?33:49)
add('Organ enlargement',...range([yn('hep'),yn('spl')]).map(x=>[0,23,38][x]))
add('Cytopenias',...range([hlCheck('hb',x=>x<=9.2,0),hlCheck('wbc',x=>x<=5,0),hlCheck('plt',x=>x<=110,0)]).map(x=>[0,0,24,34][x]))
item('Ferritin','fer',50,x=>x<2000?0:x<=6000?35:50);item('Triglycerides','tg',64,x=>x<1.5?0:x<=4?44:64);item('Fibrinogen','fib',30,x=>x<=2.5?30:0);item('AST','ast',19,x=>x>=30?19:0);binary('Marrow','mar',35)
let criteria=[hlCheck('temp',x=>x>38.5),yn('spl'),at([hlCheck('hb',x=>x<9),hlCheck('plt',x=>x<100),hlCheck('anc',x=>x<1)],2),at([yn('fast')?hlCheck('tg',x=>x>=3):null,hlCheck('fib',x=>x<=1.5)],1),at([yn('mar'),yn('otherT')],1),yn('nk'),hlCheck('fer',x=>x>=500),hlCheck('cd',x=>x>=2400)]
let [met,max]=range(criteria);return {lo,hi,parts,met,unknown:max-met,criteria}}
function hctIssue(){
 const vals=['base','cur'].filter(k=>v[k]!=null&&v[k]!=='').map(n)
 return vals.some(x=>!Number.isFinite(x)||(n('unit')===1?x<=0||x>1:x<=1||x>100))
}
function fluid36(){
 const context=n('purpose'),raw=n('dose'),cap=context===1||context===4,w=cap?Math.min(70,raw):raw
 const m=bodyMass(+v.kg,+v.height,+v.sex),validBasis=m.bmi>0&&v.fb===(m.bmi>27.5?'Adjusted':'Actual')&&raw===m[v.fb]
 const why=![1,2,3,4].includes(context)?'Select a fluid context.':cap&&n('mode')===1?'B2 and maintenance use hourly rates. Select infusion or change context.':!(w>0&&Number.isFinite(raw))?'Select fluid weight.':context!==3&&!validBasis?'Confirm CPG fluid weight basis.':''
 const label=why||(['','Febrile maintenance','Shock resuscitation','Custom arithmetic','B2 critical phase without shock'][context]+' · '+(cap&&raw>70?'70 kg cap ('+v.fb+' '+fmt(raw,2)+' kg)':v.fb+' '+fmt(w,2)+' kg')+(context===3?' · uncapped':''))
 return {w:why?NaN:w,label,why}
}
function discharge36(){
 let issues=[]
 const {u}=facts()
 if(n('sbp')<=90)issues.push('SBP '+n('sbp')+' mmHg')
 if(n('sbp')<=n('dbp'))issues.push('invalid BP')
 if(u<0.5||u>1.5)issues.push('urine '+fmt(u,2)+' mL/kg/h outside 0.5–1.5')
 if(Number.isFinite(n('ml'))&&!Number.isFinite(u))issues.push('incomplete urine collection or weight')
 if(hctIssue())issues.push('HCT units')
 return issues
}
function facts(){
let pp=n('sbp')>n('dbp')&&n('dbp')>0&&Number.isFinite(n('sbp'))?n('sbp')-n('dbp'):NaN,u=v.uw>0&&n('hours')>0?n('ml')/n('hours')/v.uw:NaN,m=n('unit')===1?100:1,b=n('base')*m,c=n('cur')*m,d=!hctIssue()&&b>0&&b<=100&&c>0&&c<=100?c-b:NaN,day=1+(Date.parse(v.time?.slice(0,10))-Date.parse(v.onset))/86400000
let red=['shock','dist','bleed','organ','mental','poor'].filter(yn),amber=['pain','worse','rest','leak','post','low','blood','trend','preg','renal','card','other','social','oral'].filter(yn)
if(n('sbp')<=90)amber.push('SBP ≤90 mmHg · app prompt · confirm BP and review baseline, perfusion and vasoactive support');if(pp<20)red.push('Pulse pressure below 20 mmHg');if(n('crt')>3)red.push('Prolonged refill');if(n('ast')>=1000||n('alt')>=1000)red.push('Severe transaminase elevation')
if(u<0.5)amber.push('Low urine output');if(n('vom')>3)amber.push('Persistent vomiting');if(n('liver')>2)amber.push('Liver enlargement');if(n('age')>=60)amber.push('Older adult')
return {pp,u,d,c,b,day,red,amber}}
function ledger(){
let a=0,o=0,total=0,other=false,elapsed=(Date.parse(now())-Date.parse(v.start))/36e5
for(let e of events){if(e.k>=6)o+=e.a;else a+=e.a;if(e.t>=v.start&&Date.parse(e.t)-Date.parse(v.start)<1728e5){if(e.k<2)total+=e.a;else if(e.k<6)other=true}}
let w=Math.min(n('table'),70),q=({30:3200,35:3600,40:3900,45:4300,50:4700,55:5000,60:5400,65:5700,70:6000})[w]
return {a,o,total,other,elapsed,q,diff:yn('complete')&&!other&&elapsed>=0&&elapsed<48?q-total:NaN}}
function update(){
if(typeof shell33!=="undefined")shell33.weight()
drawDock()
let {pp,u,d,c,b,day,red,amber}=facts(),ms='',notes='',extra='',msg=(x,cl='note')=>notes+='<div class='+cl+'>'+x+'</div>',metric=(x,y,z='')=>ms+='<div class=metric><small>'+x+'</small><b>'+y+'</b><span>'+z+'</span></div>'
if([0,2].includes(tab)&&hctIssue())msg('Check HCT units. Use 40 and 48 for %, or 0.40 and 0.48 for L/L. Re-enter both samples.')
if(red.length)msg('Findings · '+red.map(x=>names[x]||x).join(', '),'alert')
if(amber.length)msg('Review · '+amber.map(x=>names[x]||x).join(', '))
let invalid=[...$('form').querySelectorAll('input')].filter(x=>!x.validity.valid)
if(invalid.length)msg('Correct invalid entries before interpreting results.','alert')
if(v.age!==''&&v.age!=null&&+v.age<18){shortDraw(true);if(tab===4)$('hlDetails').innerHTML='';$('result').innerHTML='';$('flags').innerHTML='<div class=alert>Adult pathway unavailable. Use paediatric guidance.</div>'+notes;return}
if(tab===7){$('result').innerHTML='';$('flags').innerHTML=notes;bloodUpdate();return}
if(tab===0){metric('Illness day',day>0?fmt(day):'–',$('phase').selectedOptions[0].text);metric('Pulse pressure',fmt(pp),'mmHg');metric('Urine output',fmt(u,2),'mL/kg/h');metric('HCT change',fmt(d/b*100),'% relative');if(day<=0||v.time>now())msg('Check observation and onset dates.');if(n('sbp')<=n('dbp'))msg('Systolic pressure must exceed diastolic.');if(!red.length)msg('Check emergency findings, warning signs and risk factors. Unknown findings cannot establish stability.','tip')}
if(tab===1){
let {w,label,why}=fluid36(),bol=n('mode')===1,r=n('rate'),t=n('dur'),a=n('kg'),h=n('height'),ideal=n('sex')>0?(n('sex')===1?50:45.5)+.91*(h-152):NaN
$('rate').parentNode.firstChild.nodeValue=bol?'Bolus (mL/kg)':'Rate (mL/kg/h)';$('dur').parentNode.firstChild.nodeValue=bol?'Duration (min)':'Duration (hours)'
$('reg').textContent=label
let vol=w>0&&r>0&&t>0?w*r*(bol?1:t):NaN
metric('Planned volume',fmt(vol,0),'mL');metric(bol?'Equivalent rate':'Infusion rate',fmt(vol/(bol?t/60:t),0),'mL/h'+(bol?' for '+fmt(t)+' min only':''))
let {q,total,diff,a:input,o,elapsed,other}=ledger()
if(n('purpose')===4){metric('B2 reference',fmt(q),'mL / 48 h');metric('Difference',fmt(diff),'mL · no catch-up rate')}
if(n('purpose')===1&&w>0){const maintenance=Math.min(w,10)*100+Math.min(Math.max(w-10,0),10)*50+Math.max(w-20,0)*20;metric('Maintenance reference',fmt(maintenance,0),'mL/day · total oral + IV');msg('Holliday–Segar reference only. Reduce or stop IV fluid when oral intake is adequate; account for losses and comorbidity.','tip')}
$('ledger').innerHTML='Measured balance, all entries: '+fmt(input-o)+' mL<br>Window oral + IV crystalloid: '+(elapsed>=0?fmt(total):'–')+' mL'+events.map((e,i)=>'<div class=entry>'+e.t.replace('T',' ')+' · '+e.label+' '+e.a+' mL <button onclick="events.splice('+i+',1);update()">Remove</button></div>').join('')
if(n('purpose')===4){if(elapsed>=48)msg('48-hour window ended. Reassess.');else if(!shortMode&&!isFinite(diff))msg(other?'Other intake needs manual reconciliation.':'Difference requires a confirmed table row, active window and complete intake history.')}
if(n('purpose')===4&&n('table')>=30&&!q)msg('Adjacent rows: '+Math.floor(n('table')/5)*5+' and '+Math.ceil(n('table')/5)*5+' kg. No interpolation.')
if(n('purpose')===4&&diff<0)msg('Intake exceeds B2 reference. Recheck intake, perfusion and congestion; reduce unnecessary fluids if stable.','alert')
}
if(tab===2){metric('Absolute change',fmt(d),'percentage points');metric('Relative change',fmt(d/b*100),'%');msg('Interpret with perfusion and fluids. Falling HCT with instability needs urgent bleeding assessment. A rise alone cannot determine fluid therapy.','tip')}
if(tab===3){msg(v.uw?'Using '+v.ub+' '+fmt(v.uw,2)+' kg.':'Select the urine denominator in the floating header.','tip');metric('Urine output',fmt(u,2),'mL/kg/h');metric('Hourly volume',fmt(n('hours')>0?n('ml')/n('hours'):NaN),'mL/h');if(!isFinite(u))msg('Enter weight and hours above zero. A measured zero volume is valid.')}
if(tab===4){$('flags').innerHTML=notes+hlSummary();return}
if(tab===6)renderICU(metric,msg)
if(tab===5){let issues=discharge36();if(issues.length)msg('Reconcile current entries · '+issues.join(', ')+'. Update measurements or start a reassessment.');let count=dc.split(';').filter(x=>yn(x.split(':')[0])).length;metric('Observations',historyRows.length);metric('Recovery checks',issues.length?'Review entries':count+' / 9');msg(!issues.length&&!invalid.length&&count===9&&!red.length&&!amber.length&&n('af')>=24?'Checklist complete. Clinician decision required.':'Discharge review incomplete.');$('summary').textContent=historyRows.join('\n\n')||'No recorded observations.'}
$('result').innerHTML=invalid.length?'':'<article><h2>'+['Current findings','Fluid summary','HCT trend','Collection summary','Screening results','Review status','ICU findings'][tab]+'</h2><div class=metrics>'+ms+'</div>'+[badge('bp')+badge(71,true),badge('fluid')+badge(19),badge('hct'),badge('urine'),'',badge(106,true),''][tab]+'</article>';$('flags').innerHTML=notes+extra;shortDraw(invalid.length>0)}
function addEventRow(){if(!(n('amount')>=0)||!v.when||v.when>now())return alert('Check volume and event time.');if(n('kind')===3&&events.some(e=>e.k===3&&e.t===v.when&&e.a===n('amount'))&&!confirm('Matching blood volume already recorded. Add a separate transfusion?'))return;events.push({t:v.when,k:n('kind')||0,label:$('kind').selectedOptions[0].text,a:n('amount')});v.amount=$('amount').value='';update()}
function record(){let {pp,u,d,b,day,red,amber}=facts();if(hctIssue())return alert('Check HCT units before recording.');if(!v.time||v.time>now()||day<=0||n('age')<18||n('sbp')<=n('dbp')||$('form').querySelector('input:invalid')||historyRows.some(x=>x.startsWith(v.time)))return alert('Check age, values and time. Use a distinct time per observation.')
historyRows.push(v.time+' MYT · Day '+fmt(day)+' · '+$('phase').selectedOptions[0].text+'\nBP '+fmt(n('sbp'))+'/'+fmt(n('dbp'))+' mmHg · PP '+fmt(pp)+' · HR '+fmt(n('hr'))+' · HCT '+fmt(facts().c)+'% ('+fmt(d/b*100)+'% relative) · Platelets '+fmt(n('plt'))+' ×10⁹/L · Urine '+fmt(u,2)+' mL/kg/h (weight '+fmt(v.uw,2)+' kg)\n'+(red.length?'Urgent review. ':'')+[...red,...amber].map(x=>names[x]||x).join(', '));historyRows.sort();$('status').innerHTML='Recorded. <button onclick="fresh()">Add reassessment</button>'}
function fresh(){for(let k of Object.keys(v))if(!['age','onset','kg','height','sex','dose','uw','fb','ub','base','unit','start','table'].includes(k))delete v[k];v.time=v.when=now();syncHct44();invalidateClinical44();openTab(tab===6?6:0)}
async function copyText(){try{await navigator.clipboard.writeText($('summary').textContent);$('status').textContent='Copied'}catch{$('status').textContent='Select the text to copy manually.'}}
$('form').oninput=e=>{let k=e.target.id;v[k]=e.target.value;delete v['band_'+k];delete v['prev_'+k];if(k==='kg'||k==='height'||k==='sex'){v.dose=v.table='';if($('dose'))$('dose').value=$('table').value=''}if(k==='method'||k==='test'){for(const id of ['before','after','valid']){v[id]=id==='valid'?'0':'';if($(id))$(id).value=v[id]}}if(k==='purpose'){v.mode=$('mode').value='0'}if(k==='mode'||k==='purpose'){v.rate=v.dur=$('rate').value=$('dur').value=''}if(k==='unit'){const old=+v.unit===1?0:1;for(const id of ['base','cur']){const x=percent44(v[id]);const ok=Number.isFinite(x)&&(old===1?x>0&&x<=1:x>1&&x<=100);v[id]=ok?String(Number((x*(+v.unit===1?.01:100)).toFixed(9))):'';$(id).value=v[id]}syncHct44()}else if(k==='base'||k==='cur')syncHct44();update()}
function bodyMass(a,h,s){
const ok=Number.isFinite(a)&&a>=10&&a<=500,ht=Number.isFinite(h)&&h>=80&&h<=250
let bmi=ok&&ht?a*10000/(h*h):NaN,ideal=[1,2].includes(s)&&ht?(s==1?50:45.5)+.91*(h-152):NaN
return {bmi,Actual:ok?a:NaN,Ideal:ideal>0?ideal:NaN,Adjusted:ideal>0&&ok?ideal+.4*(a-ideal):NaN}}
function drawDock(){
let {bmi}=bodyMass(+v.kg,+v.height,+v.sex)
$('dock').classList.toggle('high',bmi>=50)
$('dock').innerHTML='<span>'+(v.kg?'Actual '+fmt(+v.kg,2)+' kg · BMI '+fmt(bmi)+(bmi>=50?' · Review':'')+'<small>Fluid '+(v.dose?v.fb+' '+fmt(v.dose,2)+' kg':'unset')+' · Urine '+(v.uw?v.ub+' '+fmt(v.uw,2)+' kg':'unset')+'</small>':'Weight selection<small>Actual, ideal and adjusted weights</small>')+'</span><b>'+(v.kg?'Edit':'Set weight')+' ▾</b>'
}
function editWeight(){
if(typeof shell33!=="undefined")shell33.prepare()
$('bodyInputs').innerHTML=fields(weight+';height:Height (cm);sex:Formula coefficient:Select|Male|Female')
$('bodyInputs').oninput=()=>previewWeight(false)
previewWeight(true);$('setup').showModal()}
function draft(){return bodyMass(+$('kg').value,+$('height').value,+$('sex').value)}
function previewWeight(restore){
let m=draft(),b=m.bmi,ob=b>27.5
$('preview').textContent='BMI '+fmt(b)+' · Ideal '+fmt(m.Ideal,2)+' kg · Adjusted '+fmt(m.Adjusted,2)+' kg'
$('caution').innerHTML='<div class=note>'+badge(70,true)+(b>=50?'BMI ≥50 · Additional review. No separate extreme BMI multiplier. ':'')+(ob?'Table 13 and Recommendation 16 · Use adjusted weight for maintenance and obese dengue shock. Reassess perfusion and overload frequently.':!b?'Enter height to assess obesity before fluid calculations.':'Confirm each weight for its intended use.')+'</div>'
for(let [id,key] of [['fluidBasis','fb'],['urineBasis','ub']]){
let el=$(id);el.innerHTML='<option value="">Not selected</option>'+['Actual','Ideal','Adjusted'].filter(x=>m.Actual&&m[x]&&(id==='urineBasis'||b&&(ob?x==='Adjusted':x==='Actual'))).map(x=>'<option value="'+x+'">'+x+' · '+fmt(m[x],2)+' kg</option>').join('')
if(restore&&v[key])el.value=v[key]
}
weightChoices()
$('apply').disabled=!m.Actual||!isFinite(m.Actual)||!!$('bodyInputs').querySelector('input:invalid')||($('height').value!==''&&+ $('height').value===0)}
$('apply').onclick=()=>{
let m=draft(),fb=$('fluidBasis').value,ub=$('urineBasis').value
for(let k of ['kg','height','sex'])v[k]=$(k).value
delete v.btWeight
delete v.btPrbc42
if(typeof shell33!=='undefined')shell33.apply()
Object.assign(v,{fb,ub,dose:m[fb],uw:m[ub],table:'',rate:'',dur:''})
$('setup').close();$('bodyInputs').innerHTML='';if(document.body.classList.contains('home')&&!$('walk').open){drawDock();return typeof shell33==='undefined'?bedsideHome():shell33.refresh()}openTab(tab,shortMode,shortIndex);if($('walk').open){document.body.classList.add('home');walkDraw()}}
bedsideHome()
