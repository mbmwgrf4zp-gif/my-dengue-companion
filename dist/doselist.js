// Doses on every Meds problem list, as on the owner's Induction Card (approved 31 Dec 2026). One tap from Meds shows every dose for that problem.
// No dose of its own: per-kg figures are directDose.sums, fixed doses and advice are doseCard.fixed and .act, pump rates come from meds.convert with the entry's own mixture.
const doseList=(()=>{
 // Problem: [heading, drug ids]. Together they hold every drug of that problem, no more and no less.
 const parts={0:[['',[0,1,2]]],1:[['Pressor',[3,5,4]],['Inotrope',[6]],['Septic shock only',[9]]],2:[['Inotrope',[6,7]],['Pressor',[4]]],3:[['',[8,10,11]]],4:[['',[12]]],5:[['',[13]]],
  6:[['Pneumonia from home',[14,15,16]],['Pneumonia from hospital',[17,18,19]],['Septic shock only',[9]]],7:[['',[20,21,22,23]]],8:[['',[24,25,26,27]]],9:[['First',[28]],['Second',[29,30]]],10:[['Induction',[31,32,33]],['Muscle relaxant',[34,35]]],11:[['High',[36]],['Low',[37]]],12:[['',[38,39,40,41,42,43,44]]],13:[['',[42,45,8,9]]]}
 // [amount, volume, dose the shown rate equals]. The rate is for reading the pump, not a target.
 const pump={3:[4,50,.1],4:[3,50,.1],6:[250,50,2.5],7:[10,50]}
 const about={3:'First choice',4:'Selected cases',5:'Adjunct, not by weight',6:'',7:'Alternative',9:'Fixed dose',14:'Preferred',15:'Alternative',16:'Add-on',17:'Late HAP or VAP, pseudomonal risk',18:'Late HAP or VAP, pseudomonal risk',19:'High resistance risk',37:'Hypoglycaemia, unsafe to drink',36:'DKA only'}
 // The line that must sit beside the number, from the same entry. r red: do not. Otherwise amber: check.
 const note={0:'Avoid if liver enzymes are deranged',1:['Avoid with GI bleeding or obstruction'],2:'Check QT, potassium and magnesium',4:'May raise lactate and glucose',5:'Considered when noradrenaline is above about 0.2',6:'Reconsider if BP falls or tachyarrhythmia worsens',7:'Can worsen shock by vasodilation',8:['No routine role in dengue'],9:['No routine dengue course'],10:'Review kidney, clotting risk and fluid load',11:['Haematology rescue only'],12:'Acute liver failure, not raised enzymes alone',13:'Review perfusion and phase first',14:'Check beta-lactam allergy',15:'Check allergy and calcium-containing IV fluids',16:'Check QT. Do not use alone for severe CAP',17:'Every 8 h: infuse over 3–4 h',18:'New confusion, myoclonus or seizures: review',19:'Check if on valproate',20:'Check the volume of each bag',21:'Fibrinogen ≥100 mg/dL, and PT or aPTT above 1.5 times normal',22:'Not bleeding: do not give it for the number alone',23:['No routine prophylaxis for a low count alone'],24:['Never IV push'],25:'Review kidney, calcium, potassium and ECG',26:'Do not mix with phosphate',27:'Check fluid tolerance first',28:'Count prehospital doses',30:'Monitor ECG and BP throughout',31:'Standard doses may be excessive in shock',32:'Consider adrenal suppression',33:['Not a shock regimen'],34:'Keep sedation and analgesia going',35:['Avoid if potassium may be high: muscle injury, denervation'],36:'Start only when potassium is above 3.5 mmol/L',37:'Recheck glucose after treatment',38:'Can cause lactic acidosis',39:'Ketoacidosis can happen with normal glucose',40:'Can hide tachycardia',42:'Recent stent: ask cardiology before stopping',43:'Do not stop dual therapy automatically',44:'No universal platelet trigger'}
 // Strength of the vial, only where a source for this drug gives it: mg in 1 mL.
 const perMl={34:10}
 const short={34:'IV',35:'IV, rapid sequence'}
 const avoid={42:['Avoid','for pain or fever'],45:['Avoid','in dengue'],8:['Avoid','as routine treatment'],9:['Avoid','as routine treatment']}
 // Asked for in bleeding, but the CPG does not support them. Its own words, printed pages 57 and 58, and no dose because it gives none (owner's yes, 31 Dec 2026).
 // [name, CPG words, page, not for routine use, other names for search]
 const unproven=[
  ['Recombinant activated factor VII','does not significantly improve the control of bleeding, transfusion requirements or mortality in dengue haemorrhagic fever',57,1,'factor 7 viia rfviia novoseven'],
  ['Tranexamic acid','has not been shown to significantly improve bleeding outcomes in dengue related bleeding and may cause adverse effects such as abdominal pain and pruritus. However, some guidelines still recommend it for menstrual bleeding',57,0,'txa cyklokapron transamin'],
  ['Prothrombin complex concentrate (PCC)','There is no retrievable evidence supporting it in dengue associated bleeding',58,0,'octaplex beriplex'],
  ['IV immunoglobulin (IVIG)','has not been shown to improve platelet count or clinical bleeding outcome',57,1,''],
  ['IL-11, anti-D immunoglobulin, eltrombopag','may increase platelet counts but have not been shown to improve clinical bleeding outcomes',57,1,'il11 interleukin ']]
 const adjuncts=(l=unproven)=>'<section class="dlNot"><h3>Not shown to help in dengue</h3>'+l.map(([n,t,p,no])=>'<div><b>'+n+'</b><p>'+t[0].toUpperCase()+t.slice(1)+'.</p>'+(no?'<p class="no">Should not be routinely used in dengue patients with bleeding.</p>':'')+'<a href="./cpg-2026.pdf#page='+(p+22)+'" target="_blank" rel="noopener">CPG p. '+p+(no||p===57&&n[0]==='T'?'–58':'')+'</a></div>').join('')+'</section>'
 let pick='',stamp='',shown=''
 const open=new Set(),n2=x=>doseCard.n2(x)
 function weigh(id){
  const own=directDose.ownWeight(id);if(own)return own
  const ws=directDose.weights();if(!ws.length)return null
  if(id===0||id===28)return ws[0]
  if(id===20){const z=prbcWeight42()||(v.btPrbc42===undefined&&Number.isFinite(quotaWeight44())?[v.fb,v.dose]:null);if(z&&+z[1]>0)return [String(z[0]),+z[1],ws[0][2]]}
  return ws.find(x=>x[0]===pick)||(ws[0][2]>0&&ws[0][2]<=27.5?ws[0]:null)}
 const need=()=>directDose.weights().length?{big:'Choose weight',how:'above',ask:1}:{big:'Set weight',how:'to see the dose',ask:1}
 const basis=(t,w)=>t+(w?' · '+fmt(w[1],1)+' kg '+weightName44(w[0]).toLowerCase():'')
 // {basis, big, how}
 function dose(id,cat){
  if(cat===13&&avoid[id])return {basis:'',act:avoid[id][0],how:avoid[id][1]}
  if(doseCard.act[id])return {basis:'',act:doseCard.act[id][0],how:doseCard.act[id][1]}
  if(id===8)return {basis:'Specialist only',big:'Choose the setting',how:'on the full page',ask:1}
  if(doseCard.none[id])return {basis:'Specialist only',big:'No dose here',how:id===10?'the CPG gives none':'needs a protocol',ask:1}
  if(id===5)return {basis:about[5],big:'0.01–0.03',how:'units/min'}
  if(pump[id]){
   const [a,b,x]=pump[id],mix=[about[id],a+' mg in '+b+' mL'].filter(Boolean).join(' · '),w=weigh(id)
   if(id===7)return {basis:mix,big:'Set kidney function',how:'on the full page',ask:1}
   if(!w)return {basis:mix,...need()}
   const r=meds.convert(id,a,b,w[1],x,false);return {basis:basis(mix,w),big:n2(r.rate)+' mL/h',how:'= '+x+' microgram'+(x>1?'s':'')+'/kg/min'}}
  if(id===0){const w=weigh(0);return !w?{basis:'50 kg or more',big:'1 g',how:'at least 4 h apart, most 4 g in 24 h'}:w[1]<50?{basis:'Under 50 kg',big:'Lower dose',how:'work out with pharmacy',ask:1}:{basis:'50 kg or more',big:'1 g',how:'at least 4 h apart, most 4 g in 24 h'}}
  if(id===1){const w=weigh(1);return {basis:'Fixed dose',big:'10 mg',how:'IV over at least 3 min, at least 6 h apart'+(w?', most '+n2(Math.min(30,.5*w[1]))+' mg in 24 h':'')}}
  if(id===24)return {basis:'Most, by pump, peripheral 40 mmol/L',big:'10 mmol/h',how:'routine rate'}
  if(id===28){const w=weigh(28);return !w?{basis:'2 mg if below 40 kg',big:'4 mg',how:'IV slowly'}:{basis:w[1]<40?'Below 40 kg':'40 kg or more',big:w[1]<40?'2 mg':'4 mg',how:'IV slowly'}}
  const f=doseCard.fixed[id];if(f)return {basis:about[id]||'Fixed dose',big:f[0],how:id===22?'check the local pool size':f[1]}
  const s=directDose.sums[id],w=weigh(id),[,a,b,u,how,cap]=s[0],rate=a+(b?'–'+b:'')+' '+u.replace('/h','')+'/kg'+(u.endsWith('/h')?'/h':''),lead=[about[id],rate].filter(Boolean).join(' · ')
  if(!w)return {basis:lead,...need()}
  const whole=directDose.whole(id),lo=cap?Math.min(cap,a*w[1]):a*w[1],hi=b*w[1],L=whole?Math.round(lo):lo,H=whole?Math.round(hi):hi
  return {basis:basis(lead,w),big:b?(whole?L+'–'+H+' '+u:n2(L)+'–'+doseCard.big(H,u)):whole?L+' '+u:doseCard.big(L,u),how:(short[id]||how||'')+(perMl[id]?' = '+fmt(L/perMl[id],1)+'–'+fmt(H/perMl[id],1)+'\u00a0mL':'')+(cap&&a*w[1]>cap?', maximum reached':''),more:id===12?s.slice(1,3).map(x=>'then '+n2(x[1]*w[1])+' mg/h '+x[4]):null}}
 function row(id,cat){
  const r=meds.rows[id],d=dose(id,cat),t=note[id],red=Array.isArray(t),on=open.has(id)
  return '<div class="dl'+(on?' open':'')+'" data-id="'+id+'"><button type="button" class="dlMain" onclick="meds.card('+id+')"><b>'+r.name.replace('/','/<wbr>')+'</b>'+(d.basis?'<span class="dlBasis">'+d.basis+'</span>':'')+'<span class="dlDose'+(d.act?' '+d.act:'')+(d.ask?' ask':'')+'"><strong>'+(d.act||d.big)+'</strong> <span>'+d.how+'</span></span>'+(d.more?d.more.map(x=>'<span class="dlMore">'+x+'</span>').join(''):'')+(t?'<span class="dlNote'+(red?' r':'')+'">'+(red?t[0]:t)+'</span>':'')+'</button>'+
   '<button type="button" class="dlTog" aria-expanded="'+on+'" aria-label="'+r.name+' in dengue" onclick="doseList.toggle('+id+')">'+(on?'Close':'In dengue ›')+'</button>'+
   (on?'<div class="dlIn">'+inDengue.html(id)+'<button type="button" class="dlFull" onclick="meds.card('+id+')">Full page: '+(pump[id]||id===5?'pump calculator, ':'')+'kidney, precautions ›</button></div>':'')+'</div>'}
 function who(ids){
  if(!ids.some(id=>directDose.sums[id]||pump[id]||[0,1,28].includes(id)))return ''
  const kg=+v.kg,m=bodyMass(kg,+v.height,+v.sex),ws=directDose.weights(),own=ids.some(i=>directDose.whole(i)),free=ids.some(i=>(directDose.sums[i]||pump[i])&&!directDose.ownWeight(i)&&i!==20)
  const pumps=ids.some(i=>pump[i]&&i!==7)
  return '<div class="dlWho"><span>'+(kg>0?'<b>'+fmt(kg,2)+' kg</b>'+(+v.height>0?', '+fmt(+v.height,1)+' cm':'')+(m.bmi?', BMI '+fmt(m.bmi,1):'')+(estimated44()?' <b class="est44">Estimated</b>':''):'No weight yet')+'</span><button type="button" onclick="meds.weight()">'+(kg>0?'Change':'Set weight')+'</button></div>'+
   (pumps?'<p class="dlHint soft">Pump rates show what one step equals. They are not targets.</p>':'')+
   (kg>0&&own&&!yn('preg')&&!directDose.ownWeight(31)?'<p class="dlHint">Add height and sex for lean and ideal weight.</p>':'')+
   (free&&ws.length&&!(ws[0][2]>0&&ws[0][2]<=27.5)?'<div class="dcKg" role="group" aria-label="Dosing weight">'+ws.map(([k,x])=>'<button type="button" aria-pressed="'+(k===pick)+'" onclick="doseList.use(\''+k+'\')">'+weightName44(k)+'<b>'+fmt(x,1)+' kg</b></button>').join('')+'</div>'+(pick?'':'<p class="dlHint">'+(ws[0][2]>27.5?'BMI is above 27.5. ':'')+'Choose the dosing weight.</p>'):'')}
 let cat=-1,ids=[]
 function draw(){
  const box=$('dlBox');if(!box)return
  const now=[v.kg,v.height,v.sex,v.preg,v.pw].join();if(now!==stamp){stamp=now;pick=''}
  const html=who(ids)+(cat>=0?parts[cat].map(([h,l])=>(h?'<h3>'+h+'</h3>':'')+l.map(i=>row(i,cat)).join('')).join(''):ids.map(i=>row(i,-1)).join(''))+(cat===7?adjuncts():'')
  if(html!==shown||!box.firstChild){shown=html;box.innerHTML=html}}
 // Runs before the list is first shown, so names never flash up without doses.
 function list(){
  const L=$('mdList');if(!L||$('dlBox'))return
  const q=($('mdSearch')?.value||'').trim().toLowerCase(),hit=q.length>2&&!L.querySelector('.dlNot')?unproven.filter(x=>(x[0]+' '+x[4]).toLowerCase().includes(q)):[]
  if(hit.length){L.insertAdjacentHTML('beforeend',adjuncts(hit));if(!L.querySelector('.medRow'))L.querySelector(':scope>p')?.remove()}
  if(v.age!==''&&v.age!=null&&+v.age<18)return
  const rows=[...L.querySelectorAll(':scope>.medRow')];if(!rows.length)return
  const title=$('medPanel').querySelector(':scope>h2'),search=$('mdSearch'),asked=search?.value.trim()
  ids=rows.map(b=>+/card\((\d+)\)/.exec(b.getAttribute('onclick'))[1])
  cat=asked||!title?-1:+Object.keys(parts).find(k=>{const l=parts[k].flatMap(x=>x[1]);return l.length===ids.length&&l.every(i=>ids.includes(i))&&(names[k]===title.textContent)})
  if(!(cat>=0))cat=-1
  if(title&&!asked&&search)search.hidden=true
  const box=document.createElement('div');box.id='dlBox';rows[0].before(box);rows.forEach(b=>b.remove());shown='';draw()}
 const names={0:'Fever & nausea',1:'Shock',2:'Cardiac',3:'HLH',4:'Liver failure',5:'Overload',6:'Infection',7:'Bleeding',8:'Electrolytes',9:'Seizures',10:'Intubation',11:'Glucose',12:'Own medicines',13:'Avoid in dengue'}
 new MutationObserver(list).observe($('medPanel'),{subtree:true,childList:true})
 $('gate').addEventListener('close',()=>setTimeout(draw))
 return {unproven,parts,note,pump,dose,draw,
  toggle(id){open.has(id)?open.delete(id):open.add(id);draw();document.querySelector('#dlBox [data-id="'+id+'"] .dlTog')?.focus({preventScroll:true})},
  use(k){pick=k;draw();document.querySelector('#dlBox .dcKg [aria-pressed=true]')?.focus({preventScroll:true})}}
})()
