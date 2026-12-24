const fs=require('fs'),assert=require('assert')
let elements={},open=false,items=[],window={scrollTo(){}},document={body:{classList:{add(){open=true},remove(){open=false}}},getElementById:el,querySelector(k){if(k==='.question')return items[0];if(k==='.question[open]')return items.find(x=>x.open);return el(k)},querySelectorAll(k){if(k==='.question')return items;return []}}
function el(k){return elements[k]??={classList:{toggle(){}},parentNode:{firstChild:{}},selectedOptions:[{text:''}],querySelectorAll(){return []},focus(){},showModal(){this.open=true},close(){this.open=false},value:"",setAttribute(){},scrollIntoView(){},innerHTML:'',querySelector:el,open:false}}
let requestAnimationFrame=f=>f(),navigator={},confirm=()=>true
eval(['sources','review','round','meds','guides','icu','bedside','questions','safety','walk','quick','blood','app'].map(k=>fs.readFileSync('dist/'+k+'.js','utf8')).join('\n;')+`
const reset=()=>{for(const key of Object.keys(v))delete v[key];pairs={};older={};former={};events.length=0;restart()}
const page=(id,st=id[0]==='b'?0:id[0]==='c'?1:id[0]==='d'?2:7)=>{for(const k of Object.keys(answers))delete answers[k];path.length=0;path.push('start');answers.start=[st];current='@'+id;reference='';bedsideHome();return el('companion').innerHTML.replace(/<[^>]+>/g,' ').replace(/\\s+/g,' ')}
const sixty=(x={})=>{reset();Object.assign(v,{kg:'60',height:'165',fb:'Actual',dose:60},x)}
const rate=/\\d mL\\/h · |\\d mL · (15|½|while)|\\d mL\\/kg(\\/h)? · /
let tests=0;const ok=(c,m)=>{assert(c,m);tests++}
const b2=['bInitial','bIncrease','bStep','bLow'],pages45=[...b2,'oral','bReview','recovering','reviewRecovery'],doses=Object.keys(plans).filter(k=>plans[k].dose)
// 1. Every combination of six findings on every B2 and recovery page, against the owner's rule written out again here.
const near=[['shock','1'],['bleed','1'],['poor','1']]
for(const id of pages45)for(let m=0;m<8;m++)for(const [s,d] of [['',''],['120','80'],['91','60'],['90','60'],['75','60'],['105','86'],['105','85'],['88','70']])for(const crt of ['','2','3','3.1','5']){
 sixty({sbp:s,dbp:d,crt});near.forEach(([k,x],i)=>{if(m>>i&1)v[k]=x})
 const signs=(s!==''&&+s<=90)+(s!==''&&s-d<20)+(crt!==''&&+crt>3),stop=m>0||signs>=2,t=page(id)
 ok(t.includes('Stop: this page does not fit')===stop,id+' '+[m,s,d,crt]);if(stop)ok(!rate.test(t),id+' dose still visible: '+t.slice(0,300))
 else{if(b2.includes(id))ok(rate.test(t),id+' dose lost '+[m,s,d,crt]);ok(t.includes('Recheck perfusion first')===(signs===1),id+' recheck '+[s,d,crt])}
}
// The audit's own case.
sixty({sbp:'75',dbp:'60',crt:'5',shock:'1',bleed:'1'});let t=page('bInitial');ok(!/180|300 mL/.test(t)&&t.includes('Major bleeding pathway')&&t.includes('Decompensated shock pathway')&&!t.includes('Compensated shock pathway '))
clear45('shock');clear45('bleed');ok(signs45().stop);clear45('bp');ok(!signs45().stop);ok(/180–300 mL\\/h/.test(page('bInitial')))
// 2. Quota. CPG Algorithm 1 table, typed out from the guideline, and the Appendix 11 worked example.
for(const [w,q] of [[30,3200],[35,3600],[40,3900],[45,4300],[50,4700],[55,5000],[60,5400],[65,5700],[70,6000],[95,6000]])ok(quota45(w)===q,w)
ok(quota45(62)===1500+42*20+3100)
const cases={bInitial:300,bIncrease:420,bStep:360,bLow:120}
for(const [id,most] of Object.entries(cases))for(const used of [0,1000,5400-most-1,5400-most,5400-most+1,5399,5400,5600]){
 sixty();clinical43.qused=String(used);t=page(id);const over=used+most>5400
 ok(t.includes('Rate hidden: 48-hour quota')===over,id+used);ok(rate.test(t.replace(/\\d+ mL of [\\d,]+ mL already[^.]*\\.[^.]*\\./,''))===!over,id+used+' '+t.match(rate)+' '+t.slice(Math.max(0,t.search(rate)-120),t.search(rate)+40));if(!over)ok(t.includes(fmt(5400-used,0)+' mL left'))
}
sixty();ok(page('bInitial').includes('Quota not checked')&&/180–300/.test(page('bInitial')))
sixty();current='@bInitial';clinicalInput43('qused','5400');invalidateClinical44();ok(page('bStep').includes('Rate hidden: 48-hour quota'),'an earlier total is a minimum');ok(page('cInitial').includes('600 mL')&&!page('cInitial').includes('quota'),'never limits shock');ok(page('dInitial').includes('1,200')||page('dInitial').includes('1200'))
sixty({table:'70',purpose:'4'});ok(ledger().q===undefined);v.table='60';ok(ledger().q===5400)
// 3. Patient facts stay; observations do not.
const facts15={age:'44',onset:'2026-12-20',preg:'1',pw:'booking',renal:'1',card:'1',other:'1',measured:'1'}
sixty({...facts15,sbp:'75',dbp:'60',shock:'1',crt:'5'});restart();for(const [k,x] of Object.entries(facts15))ok(v[k]===x,k);ok(v.kg==='60'&&v.dose===60);for(const k of ['sbp','dbp','shock','crt'])ok(v[k]===undefined,k)
sixty(facts15);answer(1);answer(0);reviewAnswers(false);revisit40(path[1]);for(const [k,x] of Object.entries(facts15))ok(v[k]===x,'reassess '+k)
sixty(facts15);fresh();for(const [k,x] of Object.entries(facts15))ok(v[k]===x,'new observation '+k)
sixty({age:'16'});for(const st of [0,1,2,7]){restart();answer(st);if(steps[current])answer(0);ok(v.age==='16')};restart();answer(2);answer(0);ok(el('companion').innerHTML.includes('Adult pathway unavailable')&&!el('companion').innerHTML.includes('1200 mL'))
// 4. Measured non-response cannot become "Likely" without a reason.
for(const [method,after,low] of [['plr',100,true],['plr',109.9,true],['plr',110,false],['eeot',104.9,true],['eeot',105,false]]){
 sixty();run6();current='@'+method;clinicalInput43('flowBefore','100');clinicalInput43('flowAfter',String(after));ok(v.flow45.low===low,method+after)
 stageAnswer40('dynamicResult',0);ok(current===(low?'dynamicResult':'tolerance'),method+after);if(low){answer(0);ok(current==='dynamicResult');ok(el('companion').innerHTML.includes('Below threshold'));v.flow45.why=flowWhy45[0];answer(0);ok(current==='tolerance');ok(flowLine45().includes('marked unreliable'))}
}
function run6(){for(const i of [6,0,2,1])answer(i)}
sixty();for(const i of [6,0])answer(i);v.flow45={text:'PLR 0% change',low:true};answer(0);ok(current==='response');answer(1);ok(current==='tolerance')
sixty();run6();current='@variation';clinicalInput43('ppv44','5');ok(v.flow45.low);clinicalInput43('svv44','14');ok(!v.flow45.low);proceedStage('cStage');ok(!v.flow45,'a new treatment stage needs a new test')
// 5. Compensated means systolic maintained. Usual low BP is remembered until it drops further.
for(const id of doses.filter(k=>k[0]==='c')){sixty({sbp:'90',dbp:'60'});t=page(id);ok(t.includes('Dose hidden: systolic BP is 90')&&!rate.test(t),id);v.usual45='90';ok(!page(id).includes('Dose hidden: systolic'),id);v.sbp='89';ok(page(id).includes('Dose hidden: systolic BP is 89'),id);v.sbp='91';delete v.usual45;ok(!page(id).includes('Dose hidden: systolic'),id)}
// 6. HCT falls a little and shock persists: one question first. The CPG branch itself is unchanged.
for(const [st,seq] of [[1,[2,1,2]],[1,[2,1,3]]])for(const [b,c,want] of [[50,44,true],[50,49,true],[50,41,true],[50,50,false],[50,55,false],['','',st&&seq[2]===2]]){
 sixty();answer(st);for(const i of seq)answer(i);if(b){writeHct44(0,String(b));writeHct44(1,String(c))}else v.hctEdited44=false;if(hctConflict44(current.slice(1)))reconcileHct44('cHct',2)
 ok(current==='@cContinue'||current==='@cPending');bedsideHome();t=el('companion').innerHTML.replace(/<[^>]+>/g,' ');ok(t.includes('One question before more fluid')===!!want,[seq,b,c]+'');if(want){ok(!/600 mL/.test(t));v.noBleed45=bleedKey45();bedsideHome();ok(/600 mL/.test(el('companion').innerHTML),'dose after answer')}
}
// 7. Pulse pressure 20 to 30 is named; 31 and invalid pressure are not.
for(const [s,d,want] of [[100,81,/narrowed/],[100,80,/20–30 is seen in compensated/],[100,70,/20–30 is seen in compensated/],[100,69,null],[70,90,/Invalid BP/]]){sixty({sbp:String(s),dbp:String(d)});const x=vitals44();ok(want?want.test(x):!/note/.test(x),s+'/'+d);if(want)ok(/class="note"/.test(x),'shown as a warning '+s+'/'+d)}
// 8. The calculator follows the same rules, and the handover never carries a held dose.
sixty({purpose:'4',mode:'0',rate:'5',dur:'1'});ok(fluid36().w===60);clinical43.qused='5100';ok(fluid36().w===60);clinical43.qused='5101';ok(Number.isNaN(fluid36().w)&&fluid36().why.includes('48-hour quota'));v.purpose='2';ok(fluid36().w===60);v.shock='1';ok(fluid36().w===60,'shock dosing is untouched');v.purpose='4';ok(fluid36().why.includes('does not apply'));v.purpose='1';ok(fluid36().why.includes('does not apply'))
;(async()=>{const out=[];navigator.clipboard={writeText:async x=>out.push(x)}
 sixty({shock:'1'});page('bInitial');await copyResult44();ok(/withheld/.test(out[0])&&!/3–5|180/.test(out[0]),out[0]);sixty({sbp:'80',dbp:'50'});page('cInitial');await copyResult44();ok(/withheld/.test(out[1])&&!/10 mL\\/kg/.test(out[1]),out[1])
 // 9. Core CPG regimens at 60 kg, unchanged when nothing conflicts.
 for(const [id,x] of [['bInitial','180–300 mL/h'],['bStep','120–180 mL/h'],['bIncrease','300–420 mL/h'],['cInitial','600 mL/h'],['cBetter','300–420 mL/h'],['dInitial','1200 mL'],['dBetter','600 mL/h']]){sixty();ok(page(id).replace(/,/g,'').includes(x),id)}
 console.log('Pathway safety: '+tests+' checks passed')})().catch(e=>{console.error(e.message);process.exit(1)})

`);
