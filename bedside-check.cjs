const fs=require('fs'),assert=require('assert')
let elements={},open=false,items=[],window={scrollTo(){}},document={body:{classList:{add(){open=true},remove(){open=false}}},getElementById:el,querySelector(k){if(k==='.question')return items[0];if(k==='.question[open]')return items.find(x=>x.open);return el(k)},querySelectorAll(k){if(k==='.question')return items;return []}}
function el(k){return elements[k]??={classList:{toggle(){}},parentNode:{firstChild:{}},selectedOptions:[{text:''}],querySelectorAll(){return []},focus(){},showModal(){this.open=true},close(){this.open=false},value:"",setAttribute(){},scrollIntoView(){},innerHTML:'',querySelector:el,open:false}}
let requestAnimationFrame=f=>f(),navigator={},confirm=()=>true
eval(['sources','review','round','meds','guides','icu','bedside','questions','safety','walk','quick','blood','app'].map(k=>fs.readFileSync('dist/'+k+'.js','utf8')).join('\n;')+`
assert(open)
for(const key of ['comp','decomp','shock','fluid','blood','urine','resp','hlh','recovery','cardiac','neuro','liver','muscle','infection','metabolic','critical','febrile']){
 assert(referenceAction37(key).length>70,key)
 openReference('@'+key)
 assert(el('companion').innerHTML.includes(referenceAction37(key)),key)
 backQ()
}
const counts={},seen=new Set(),ends=new Set()
function run(seq){
 restart()
 for(const i of seq){
  if(Array.isArray(i)){i.forEach(markMechanism);submitMechanisms()}
  else answer(i)
 }
}
for(const seq of [[0,1],[1,0],[2,0],[3,[4]],[4,0],[5,4,1],[6,1],[7,1],[8,2]]){
 run(seq);const last=current,first=path[1],saved=JSON.stringify(answers)
 assert(last.startsWith('@'),last)
 reviewAnswers(false);assert(!reviewPanel().includes('Continue'));revisit40(first);assert.equal(current,first)
 backQ();assert.equal(current,last);assert.equal(JSON.stringify(answers),saved);backQ()
 reviewAnswers(true);revisit40(first);assert.equal(current,first);backQ();backQ()
}
for(const seq of [[1,0],[2,0],[1,3,1,1],[6,0,2,0,0,0,0],[0,0,0,1]]){
 run(seq);const id=plans[current.slice(1)].next
 for(let i=0;i<steps[id].choices.length;i++){
  run(seq);proceedStage(id);answer(i);const expected=JSON.stringify([current,path,answers])
  run(seq);stageAnswer40(id,i);assert.equal(JSON.stringify([current,path,answers]),expected)
 }
}
for(const k of Object.keys(detail)){assert(guided40(k).includes('walkOpen('));assert(!guided40(k).includes('Clinical synthesis'),k)}
run([0,0,1,1,2,[0],1])
assert.equal(current,'@mixed')
let html41=el('companion').innerHTML
for(const t of ['ascites41.webp','effusion41.webp','Pre-fluid HCT','Current HCT'])assert(html41.includes(t),t)
assert(!html41.includes('Medications · Major bleeding'))
assert(!html41.includes(toolBtn(7)))
assert.equal(hct41('40','48')[0],'+20% relative · +8 percentage points')
assert.equal(hct41('50','40')[0],'-20% relative · -10 percentage points')
assert(hct41('45','44')[1].includes('bleeding'))
assert.equal(hct41('40,0','40')[0],'0% relative · 0 percentage points')
for(const bad of ['.4','0','101','-1','infinity'])assert.equal(hct41(bad,40)[0],'Use HCT in %')
run([3,[0],2]);assert(el('companion').innerHTML.includes('prbc42'))
run([3,[0],0]);assert(!el('companion').innerHTML.includes('ascites41.webp'))
for(const seq of [[4,0],[4,1,2,2],[1,2,1,1],[2,2,1,1],[3,[0],0],[3,[0],2],[8,2]]){
 run(seq);const page42=el('companion').innerHTML
 assert(page42.includes('prbc42'),current)
 assert(!page42.includes(toolBtn(7)),current)
}
assert(prbcResult42('60').includes('300–600 mL'))
assert(prbcResult42('61,61').includes('308–616 mL'))
assert(prbcResult42('200').includes('1,000–2,000 mL')||prbcResult42('200').includes('1000–2000 mL'))
for(const x of ['','0','-3','1e2','NaN','a'])assert(!prbcResult42(x).includes('PRBC ·'))
run([3,[0],1]);assert(!el('companion').innerHTML.includes('prbc42'))
for(let reason=1;reason<4;reason++)for(let trend=0;trend<4;trend++)for(let perfusion=0;perfusion<4;perfusion++){
 run([4,reason,trend,perfusion])
 const next42=current
 const targets42=steps.hidden.choices.map((_,i)=>{answers.hidden=[i];return pickNext('hidden')})
 assert.equal(next42,new Set(targets42).size===1?targets42[0]:'hidden')
}
function enumerate(id,seq){
 assert.equal(current,id)
 if(id!=='start'){assert(el('companion').innerHTML.includes('cpgNote'),id);assert(!el('companion').innerHTML.includes('#page='),id)}
 assert(!el('companion').innerHTML.includes('undefined'),id)
 if(id.startsWith('@')){
  const k=id.slice(1)
  assert(plans[k]||refs[k],id)
  ends.add(k)
  const suggestion=bedsideAction(k)
  assert(suggestion&&suggestion.every(x=>typeof x==='string'&&x.length>25),id)
  assert(el('companion').innerHTML.includes('recheck37'),id)
  if(plans[k]?.next)assert(steps[plans[k].next])
  counts[seq[0]]=(counts[seq[0]]||0)+1
  return
 }
 seen.add(id)
 assert(!path.includes(id), 'Question cycle at '+id);assert(seq.length<22)
 if(id!=='start')assert(detail[id].page>0)
 let choices=steps[id].choices.map((_,i)=>i)
 if(id==='mechanism')choices=Array.from({length:15},(_,i)=>[0,1,2,3].filter(j=>(i+1)&(1<<j))).concat([[4]])
 for(const i of choices){
 const next=seq.concat([i]);run(next);enumerate(current,next)
 }
}
run([1,3,1,1]);assert.equal(current,'@cColloid')
const saved38={...v}
Object.assign(v,{kg:115.805,height:130,sex:2,dose:bodyMass(115.805,130,2).Adjusted,fb:'Adjusted'})
for(const [key,p] of Object.entries(plans))if(p.dose){
 const expected=key==='cColloid'?'IV colloid':['dPending','dContinue'].includes(key)?'IV crystalloid OR IV colloid (one only)':'IV crystalloid'
 assert.equal(regimen(p).split(expected).length,3,key)
}
assert(regimen(plans.cColloid).replaceAll(',','').includes('IV colloid<br>616.1–1232.2 mL/h · 1 h'))
assert(!regimen({...plans.cColloid,fluid:''}).includes('mL'))
pairs.hct=['50','40'];bedsideHome()
assert(!el('companion').innerHTML.includes('616.1'))
assert(el('companion').innerHTML.includes('Assess bleeding'))
pairs.hct=['50','41'];bedsideHome()
assert(el('companion').innerHTML.includes('One question before more fluid')&&!el('companion').innerHTML.includes('616.1'))
v.noBleed45=bleedKey45();bedsideHome()
assert(el('companion').innerHTML.includes('616.1'))
pairs={}
Object.assign(v,saved38)
for(const [choice,dest] of [[0,'@occult'],[2,'@occult'],[3,'dStage'],[4,'@uncertain']]){
 run([1,3,1,choice]);assert.equal(current,dest)
}
for(let j=0;j<4;j++){run([5,4,j]);assert.equal(current,'@hlh');assert(el('companion').innerHTML.includes('hlInline39'));assert(!el('companion').innerHTML.includes(toolBtn(4)))}

for(const seq of [[1,2,2],[1,3,2],[1,4,2],[2,2,2],[2,3,2]]){
 run(seq);assert.equal(current,'mechanism',JSON.stringify(seq));assert(el('companion').innerHTML.includes('Do not automatically repeat a bolus'))
}
run([4,2,0,0,3]);assert.equal(current,'@bloodReview');assert(!el('companion').innerHTML.includes('prbc42'));assert(el('companion').innerHTML.includes('No significant bleeding has been established'))
run([4,0]);assert(el('companion').innerHTML.includes('Blood components · significant bleeding only'))
Object.assign(v,{fib:'0.9',pt:'2',aptt:'2'});assert(componentResult43().includes('cryoprecipitate'))
Object.assign(v,{fib:'1',pt:'1.5',aptt:'1.5'});assert(componentResult43().includes('No cryoprecipitate or FFP criterion'))
Object.assign(v,{fib:'1.01',pt:'1.51',aptt:'1'});assert(componentResult43().includes('consider FFP'))
Object.assign(v,{uw:'60',ml:'29',hours:'1'});assert(urineResult43().includes('Below 0.5'))
Object.assign(v,{uw:'60',ml:'30',hours:'1'});assert(urineResult43().includes('At least 0.5'))
Object.assign(v,{uw:'60',ml:'0',hours:'0'});assert(urineResult43().includes('Enter confirmed'))
clinical43={flowBefore:'50',flowAfter:'55'};assert(dynamicResult43().includes('Meets PLR'))
clinical43={flowBefore:'3',flowAfter:'3.3'};assert(dynamicResult43().includes('Meets PLR'))
clinical43={flowBefore:'50',flowAfter:'54.9'};assert(dynamicResult43().includes('Below PLR'))
Object.assign(v,{kg:100,height:170,sex:1,fb:'Adjusted',dose:bodyMass(100,170,1).Adjusted,table:'80'});clinical43={qused:'3500'};assert(quotaResult43().includes('2,500 mL remaining')||quotaResult43().includes('2500 mL remaining'))
delete v.dose;clinical43={qused:'1000'};assert(quotaResult43().includes('Set weight and height'))
run([5,3,0]);assert(el('companion').innerHTML.includes('Urine output · bedside calculator'));assert(el('companion').innerHTML.includes('Urgent kidney replacement triggers'))
run([5,2,2]);assert(el('companion').innerHTML.includes('INR ≥1.5'));assert(el('companion').innerHTML.includes('Do not give NAC routinely'))
run([5,4,1]);assert(el('companion').innerHTML.includes('specialist-directed only'))
run([3,[1],1]);assert(el('companion').innerHTML.includes('hlInline39'));assert(el('companion').innerHTML.includes('Noradrenaline is the preferred'))
run([6,0,0,1,4]);assert(el('companion').innerHTML.includes('If not yet resuscitated'));assert(el('companion').innerHTML.includes('Hartmann'))
run([6,0,0,0,4]);assert(!el('companion').innerHTML.includes('If not yet resuscitated'))
console.log('Concrete-result & deterioration checks passed')

run([]);enumerate('start',[])
console.log(ends.size,[...ends].join(" "),counts,Object.values(counts).reduce((a,b)=>a+b,0))
assert.deepEqual(Object.keys(steps).filter(k=>!seen.has(k)),['dynamicResult'])
run([6,0,2,0,0,0,0]);assert.equal(current,'@variation')
proceedStage('dynamicResult');answer(0);answer(1);answer(4);assert.equal(current,'@fluidReview')
reviewAnswers(true);applyReview(['dynamicResult']);assert.equal(current,'dynamicResult')
run([3,[0,2,3],1,1,0]);assert(el('companion').innerHTML.includes('pericardiocentesis'))
reviewAnswers(true);applyReview([]);assert(answers.mechanism.length===3)
run([2,2,1,2,[4]]);assert.equal(current,'@mixed')
run([1,2,1,2]);assert.equal(current,'@cContinue')
run([2,2,1,1]);assert.equal(current,'@occult')
pairs.hct=['40','48'];bedsideHome();assert(el('companion').innerHTML.includes('Check inputs'))
run([2,0]);Object.assign(v,{height:180,kg:80,dose:80,fb:'Actual'});bedsideHome()
assert(regimen(plans.dInitial).replace(',','').includes('1600'))
assert(regimen(plans.bInitial).includes('210'))
assert(!regimen(plans.bInitial).includes('240'))
proceedStage('dFirst');answer(1);answer(3);proceedStage('dHct');answer(0);assert.equal(current,'@dContinue')
v.age=16;bedsideHome();assert(!el('companion').innerHTML.includes('mL/kg'))
restart()
for(let i=0;i<21;i++){guides.show(i);assert(el("lesson").innerHTML.includes((i+1)+" / 21"));if(i>=13)assert.equal((el("lesson").innerHTML.match(/class="rise"/g)||[]).length,4)}
for(let i=0;i<8;i++)openTab(i)
for(const t of [0,6]){openTab(t);walkSections().forEach((s,i)=>{walkGroup=i;for(const k of walkFields())assert(el("form").innerHTML.includes("id="+k+">")||el("form").innerHTML.includes("id="+k+" "),k)})}
openTab(7)
assert(bloodForm().includes('Indication'))
Object.assign(v,{btReason:0,btFib:0,btClot:1,btProduct:0,kg:60,height:165,sex:2,btWeight:0})
assert(bloodGuidance().includes('give cryoprecipitate'))
assert(!bloodGuidance().includes('consider FFP'))
assert(bloodDose().includes('300–600 mL'))
assert.equal(ledger().a,0)
v.btFib=1;assert(bloodGuidance().includes('consider FFP'))
v.btClot=0;assert(!bloodGuidance().includes('consider FFP'))
v.btFib=2;assert(!bloodGuidance().includes('consider FFP'))
for(let r of [3,4]){v.btReason=r;assert(bloodGuidance().includes('prophylactic'))}
v.btReason=2;v.btProc=0;v.btPlatelet=0;assert(bloodGuidance().includes('≤100'))
v.btProduct=1;assert(bloodDose().includes('600–1200 mL'))
v.start=now();v.table=60;v.complete=1
el("btMl").value="257";el("btAt").value=now();el("btAt").validity={valid:true}
bloodLog();assert.equal(ledger().a,257);assert.equal(ledger().total,0);assert(isNaN(ledger().diff))
assert(bloodTotals().includes('257 mL'));bloodRemove(0);assert.equal(ledger().a,0)
v.btPre=40;v.btPost=44;bloodUpdate();assert(el("btDelta").textContent.includes('10% relative'))
v.btPost=38;v.btRed=1;bloodUpdate();assert(!el('btResponse').innerHTML.includes('repeating PRBC'))
v.btRed=0;bloodUpdate();assert(el('btResponse').innerHTML.includes('repeating PRBC'))
v.btPre=0;bloodUpdate();assert(!el("btDelta").textContent.includes('relative'))
v.age=17;assert(!bloodForm().includes('Clinical context'));delete v.age
bloodShock();assert.equal(current,'mechanism')
console.log("Blood checks passed")
restart()
console.log(Object.keys(steps).length,Object.keys(refs).length)
`)
