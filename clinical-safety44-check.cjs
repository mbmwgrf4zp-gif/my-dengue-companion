const fs=require('fs'),assert=require('assert')
let elements={},open=false,items=[],window={scrollTo(){}},document={body:{classList:{add(){open=true},remove(){open=false}}},getElementById:el,querySelector(k){if(k==='.question')return items[0];if(k==='.question[open]')return items.find(x=>x.open);return el(k)},querySelectorAll(k){if(k==='.question')return items;return []}}
function el(k){return elements[k]??={classList:{toggle(){}},parentNode:{firstChild:{}},selectedOptions:[{text:''}],querySelectorAll(){return []},focus(){},showModal(){this.open=true},close(){this.open=false},value:"",setAttribute(){},scrollIntoView(){},innerHTML:'',querySelector:el,open:false}}
let requestAnimationFrame=f=>f(),navigator={},confirm=()=>true
eval(['sources','review','round','meds','guides','icu','bedside','questions','safety','walk','quick','blood','app'].map(k=>fs.readFileSync('dist/'+k+'.js','utf8')).join('\n;')+`

const reset=()=>{for(const key of Object.keys(v))delete v[key];events.length=0;restart()}
const run=seq=>{reset();for(const i of seq){if(Array.isArray(i)){i.forEach(markMechanism);submitMechanisms()}else answer(i)}}
function set(k,x){clinicalInput43(k,String(x))}
let tests=0
// HCT branch conflicts, exact boundary and change from pending, both units.
for(const unit of [0,1])for(const base of [25,40,50,55])for(const delta of [-21,-20,-19,0,19,20,21]){
 run([1,2,1,1]);Object.assign(v,{unit,base:String(base/(unit?100:1)),cur:String(base*(1+delta/100)/(unit?100:1))})
 syncHct44()
 assert(Math.abs(100*facts().d/facts().b-delta)<1e-6)
 const conflict=hctConflict44('occult')
 assert.equal(!!conflict,delta>-20)
 if(conflict){assert.equal(conflict.choice,delta>=20?0:2);assert(guardHtml44(conflict).includes('Confirm at the same treatment stage'))}
 tests++
}
run([1,2,1,1]);v.unit=1;writeHct44(0,'50');writeHct44(1,'40');assert.equal(+v.base,.5);assert.equal(+v.cur,.4);assert.equal(hctConflict44('occult'),null)
update41(1,'60');assert.equal(+v.cur,.6);assert(el('routeTreatment44').hidden);assert(el('routeGuard44').innerHTML.includes('≥20%'))
reconcileHct44('cHct',0);assert.equal(current,'@cContinue');assert.equal(+v.cur,.6)
writeHct44(1,'');assert(hctConflict44('cContinue'))
writeHct44(0,'');assert(hctConflict44('cContinue'))
run([2,2,1,3]);assert.equal(current,'@dPending');writeHct44(0,'40');writeHct44(1,'32');assert.equal(hctConflict44('dPending').choice,1)
run([4,0]);writeHct44(0,'40');writeHct44(1,'101');bedsideHome();assert(el('companion').innerHTML.includes('Packed red cells'));assert(!hctConflict44('major'))
run([1,3,1,1]);writeHct44(0,'50');writeHct44(1,'40');assert.equal(hctConflict44('cColloid').choice,0);assert.equal(hctConflict44('cColloid').id,'cRepeat')
run([1,2,1,0]);writeHct44(0,'40');writeHct44(1,'48');proceedStage('cSecond');answer(1);answer(1);assert.equal(current,'@cColloid');writeHct44(1,'44');assert(!hctConflict44('cColloid')) // newer stage, not the old >=20% answer
// Shared urine measurements, denominator changes and boundary inputs.
run([5,3,0]);set('uw',60);set('uml',30);set('uh',1);assert(urineResult43().includes('At least 0.5'));v.uw=80;v.ub='Actual';assert(urineResult43().includes('0.38'));assert(urineResult43().includes('Below 0.5'));assert.equal(facts().u,.375)
for(const [w,ml,h] of [[0,12,1],[-1,12,1],[80,12,0],[80,-1,1]]){set('uw',w);set('uml',ml);set('uh',h);assert(urineResult43().includes('Enter confirmed'));tests++}
set('uw',80);set('uml',0);set('uh',1);assert(urineResult43().includes('0 mL/kg/h'));assert(urineResult43().includes('Below'))
// Shared quota cap, correct complete ledger carry-forward, no arithmetic on incomplete history.
run([0,0,0,1]);Object.assign(v,{kg:100,height:170,sex:1,fb:'Adjusted'});v.dose=bodyMass(100,170,1).Adjusted;assert.equal(quotaWeight44(),70);assert(quotaResult43().includes('6,000')||quotaResult43().includes('6000'))
v.start=new Date(Date.now()+28800000-3600000).toISOString().slice(0,16);v.complete=1;events.push({k:0,t:now(),a:1200,label:'Oral'},{k:1,t:now(),a:800,label:'Crystalloid'})
assert.equal(quotaUsed44(),2000);assert(quotaResult43().includes('4,000 mL remaining')||quotaResult43().includes('4000 mL remaining'))
events.push({k:3,t:now(),a:250,label:'PRBC'});assert.equal(quotaUsed44(),2250);assert(quotaResult43().replace(',','').includes('3750 mL remaining')) // blood counts, CPG p. 55
set('qused',6500);assert(quotaResult43().includes('Exceeded by 500'));assert(quotaResult43().includes('DKA/HHS'))
// Never reuse irrelevant test values after an upstream edit.
clinical43={flowBefore:'100',flowAfter:'110',ppv44:'12',qused:'3000'}
reviewAnswers(true);revisit40(path[1]);assert(!('flowBefore' in clinical43));assert(!('qused' in clinical43));restore40();assert.equal(clinical43.flowBefore,'100')
// Method-specific thresholds and measurements.
for(const [method,delta,expected] of [['plr',9,false],['plr',10,true],['eeot',4,false],['eeot',5,true]]){
 clinical43={flowBefore:'100',flowAfter:String(100+delta)};assert.equal(dynamicResult43(method).includes('Meets'),expected);tests++
}
clinical43={ppv44:'12',svv44:'11.9',vti44:'16'};assert(dynamicResult43('variation').includes('PPV 12% · at/above'));assert(dynamicResult43('variation').includes('SVV 11.9% · below'))
clinical43={challengeBefore:'10',challengeAfter:'12'};assert(dynamicResult43('challenge').includes('2 percentage points'))
run([6,0,0,1,4]);assert(!el('companion').innerHTML.includes('20 mL/kg'));assert(el('companion').innerHTML.includes('Decompensated: hypotension'));untreatedStage44('dStage');assert.equal(current,'@dInitial')
// No contradictory physiologic pressure calculation; invalid extreme body dimensions.
Object.assign(v,{sbp:70,dbp:90});assert(Number.isNaN(facts().pp));assert(vitals44().includes('Invalid BP'))
for(const [a,h,s] of [[Infinity,170,1],[600,170,1],[80,1,1],[80,300,1]])assert(Number.isNaN(bodyMass(a,h,s).bmi))
console.log('P0/P1 targeted checks passed, including '+tests+' numeric boundary cases and stage/measurement/guard checks')

`);
