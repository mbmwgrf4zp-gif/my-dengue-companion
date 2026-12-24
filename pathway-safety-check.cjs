const fs=require('fs'),assert=require('assert')
let elements={},open=false,items=[],window={scrollTo(){}},document={body:{classList:{add(){open=true},remove(){open=false}}},getElementById:el,querySelector(k){if(k==='.question')return items[0];if(k==='.question[open]')return items.find(x=>x.open);return el(k)},querySelectorAll(k){if(k==='.question')return items;return []}}
function el(k){return elements[k]??={classList:{toggle(){}},parentNode:{firstChild:{}},selectedOptions:[{text:''}],querySelectorAll(){return []},focus(){},showModal(){this.open=true},close(){this.open=false},value:"",setAttribute(){},scrollIntoView(){},innerHTML:'',querySelector:el,open:false}}
let requestAnimationFrame=f=>f(),navigator={},confirm=()=>true
eval(['sources','review','round','meds','guides','icu','bedside','questions','safety','walk','quick','blood','app'].map(k=>fs.readFileSync('dist/'+k+'.js','utf8')).join('\n;')+`
const reset=()=>{clinical43={};for(const key of Object.keys(v))delete v[key];pairs={};older={};former={};events.length=0;restart()}
const page=(id,st=id[0]==='b'?0:id[0]==='c'?1:id[0]==='d'?2:7)=>{for(const k of Object.keys(answers))delete answers[k];path.length=0;path.push('start');answers.start=[st];current='@'+id;reference='';bedsideHome();return el('companion').innerHTML.replace(/<[^>]+>/g,' ').replace(/Urine [\\d.]+ mL\\/kg\\/h/g,'Urine reading').replace(/\\s+/g,' ')}
const sixty=(x={})=>{reset();Object.assign(v,{kg:'60',height:'165',fb:'Actual',dose:60},x)}
const rate=/\\d mL\\/h · |\\d mL · (15|½|while)|\\d mL\\/kg(\\/h)? · /
let tests=0;const ok=(c,m)=>{assert(c,m);tests++}
const b2=['bInitial','bIncrease','bStep','bLow'],pages45=[...b2,'oral','bReview','recovering','reviewRecovery'],doses=Object.keys(plans).filter(k=>plans[k].dose)
// 1. Every combination of findings on every B2 and recovery page, against the owner's rule of 0.9.3 written out again here.
const near=[['shock','1'],['bleed','1'],['poor','1'],['dist','1'],['organ','1'],['mental','1']]
for(const id of pages45)for(const m of [-1,0,1,2,3,4,5])for(const [s,d] of [['',''],['120','80'],['120','89'],['91','60'],['91','61'],['90','50'],['90','60'],['75','60'],['105','86'],['105','85'],['105','75'],['105','74']])for(const crt of ['','3','3.1'])for(const hr of ['','100','101'])for(const ml of ['','30','29']){
 if(m>=0&&(crt||hr||ml))continue
 sixty({sbp:s,dbp:d,crt,hr,uw:60,ub:'Actual',ml,hours:ml?'1':''});if(m>=0)v[near[m][0]]='1'
 const pp=s===''?NaN:s-d,strong=(s!==''&&+s<=90)+(pp<20)+(crt!==''&&+crt>3),support=(pp>=20&&pp<=30)+(hr!==''&&+hr>100)+(ml!==''&&ml/60<.5)
 const stop=m>=0||strong>=2||strong===1&&support>=1||support===3,t=page(id),tag=id+' '+[m,s,d,crt,hr,ml]
 ok(t.includes('Stop: this page does not fit')===stop,tag);if(stop)ok(!rate.test(t),tag+' dose still visible')
 else{if(b2.includes(id))ok(rate.test(t),tag+' dose lost');ok(t.includes('Recheck perfusion first')===(strong===1||support===2),tag+' recheck')}
}
// The audit's own case.
sixty({sbp:'75',dbp:'60',crt:'5',shock:'1',bleed:'1'});let t=page('bInitial');ok(!/180|300 mL/.test(t)&&t.includes('Major bleeding pathway')&&t.includes('Decompensated shock pathway')&&!t.includes('Compensated shock pathway '))
clear45('shock');clear45('bleed');ok(signs45().stop);clear45('bp');ok(!signs45().stop);ok(/180–300 mL\\/h/.test(page('bInitial')))
// 2. Quota. CPG Algorithm 1 table, typed out from the guideline, and the Appendix 11 worked example.
for(const [w,q] of [[30,3200],[35,3600],[40,3900],[45,4300],[50,4700],[55,5000],[60,5400],[65,5700],[70,6000],[95,6000]])ok(quota45(w)===q,w)
for(const [w,q] of [[62,5400],[64.9,5400],[69,5700],[30.1,3200]])ok(quota45(w)===q,w);ok(Number.isNaN(quota45(29.9)));sixty({kg:'29',dose:29});ok(page('bInitial').includes('No CPG quota below 30 kg'))
const cases={bInitial:300,bIncrease:420,bStep:360,bLow:120}
for(const [id,most] of Object.entries(cases))for(const used of [0,1000,5400-most-1,5400-most,5400-most+1,5399,5400,5600]){
 sixty();clinical43.qused=String(used);t=page(id);const over=used+most>5400
 ok(t.includes('Rate hidden: 48-hour quota')===over,id+used);ok(rate.test(t.replace(/\\d+ mL of [\\d,]+ mL already[^.]*\\.[^.]*\\./,''))===!over,id+used+' '+t.match(rate)+' '+t.slice(Math.max(0,t.search(rate)-120),t.search(rate)+40));if(!over)ok(t.includes(fmt(5400-used,0)+' mL left'))
}
sixty();ok(page('bInitial').includes('Quota not checked')&&/180–300/.test(page('bInitial')))
sixty();current='@bInitial';clinicalInput43('qused','5400');invalidateClinical44();ok(page('bStep').includes('Rate hidden: 48-hour quota'),'an earlier total is a minimum');ok(page('cInitial').includes('600 mL')&&!page('cInitial').includes('quota'),'never limits shock');ok(page('dInitial').includes('1,200')||page('dInitial').includes('1200'))
sixty({table:'70',purpose:'4'});ok(ledger().q===5400,'an old table choice cannot change the quota')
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
 // 10. The second audit, 0.9.1, case by case.
 const text=()=>el('companion').innerHTML.replace(/<[^>]+>/g,' ').replace(/\\s+/g,' ')
 // Quota bypass: the calculator must see the same total after the stage changes, in every order.
 for(const id of ['bFirst','bSecond','bHigh','bStage']){sixty({purpose:'4',mode:'0',rate:'5',dur:'1'});page('bInitial');clinicalInput43('qused','5600');keepIntake45();ok(Number.isNaN(fluid36().w));proceedStage(id);ok(clinical43.qused===undefined&&Number.isNaN(fluid36().w),'calculator after '+id);ok(fluid36().why.includes('5600')||fluid36().why.includes('5,600'));restart();v.purpose='4';v.rate='5';v.dur='1';ok(Number.isNaN(fluid36().w),'after another assessment')}
 sixty();page('bInitial');clinicalInput43('qused','5600');restart();ok(intake45().used===5600,'typed, field not left, then another assessment')
 // Volumes recorded later add to the total; blood counts (CPG p. 55); urine does not.
 sixty();page('bInitial');clinicalInput43('qused','5000');keepIntake45();ok(intake45().used===5000);events.push({k:1,t:now(),a:200,label:'x'},{k:3,t:now(),a:150,label:'x'},{k:6,t:now(),a:900,label:'x'});ok(intake45().used===5350);proceedStage('bFirst');ok(intake45().used===5350);ok(page('bStep').includes('Rate hidden: 48-hour quota'))
 // A falling total is questioned, and either answer settles it.
 for(const yes of [true,false]){sixty();page('bInitial');clinicalInput43('qused','5600');proceedStage('bFirst');answer(0);clinicalInput43('qused','100');ok(hold45('bStep')!=='','held while typing');leaveIntake45();ok(page('bStep').includes('Total intake has gone down'));ok(Number.isNaN((v.purpose='4',v.rate='2',v.dur='1',fluid36().w)));settleIntake45(yes);ok(intake45().used===(yes?100:5600));ok(rate.test(page('bStep'))===yes)}
 // One quota at 62 kg, on the page, in the panel, in the calculator and in the ledger.
 reset();Object.assign(v,{kg:'62',height:'170',fb:'Actual',dose:62,purpose:'4',mode:'0',rate:'5',dur:'1'});clinical43.qused='5110';ok(quotaState45(plans.bInitial).q===5400&&quotaResult43().replace(',','').includes('5400')&&ledger().q===5400&&ledger().diff===290);ok(page('bInitial').includes('Rate hidden: 48-hour quota'));ok(Number.isNaN(fluid36().w));clinical43.qused='5090';ok(rate.test(page('bInitial'))&&page('bInitial').includes('310 mL left')&&quotaResult43().includes('310 mL remaining')&&fluid36().w===62)
 // Major bleeding on every shock page: blood leads, and the next bolus or colloid waits for it.
 for(const id of doses.filter(k=>/^[cd]/.test(k))){const s=id[0]==='c'?'110':'75';sixty({sbp:s,dbp:s==='110'?'70':'50',bleed:'1'});const x=page(id),later=['cPending','cContinue','cColloid','dPending','dContinue'].includes(id);ok(x.includes('give blood first')&&/300–600 mL/.test(x)&&(later||x.indexOf('give blood first')<x.search(rate)),id);ok(x.includes('300–600 mL'),id);ok(rate.test(x)===!later,id+' next fluid');v.blood45='1';const y=page(id);ok(y.includes('blood has started')&&rate.test(y),id);v.blood45='';v.bleed='2';ok(!page(id).includes('give blood first'),id);reset();ok(page(id).includes('give blood first')===false)}
 sixty({sbp:'75',dbp:'60',bleed:'1',purpose:'2',mode:'1',rate:'20',dur:'30'});ok(fluid36().w===60&&fluid36().label.includes('blood first'));page('dInitial');await copyResult44();ok(/MAJOR BLEEDING[^\\n]*300–600 mL/.test(out.at(-1)));page('dPending');await copyResult44();ok(/withheld: major bleeding/.test(out.at(-1)))
 sixty({sbp:'75',dbp:'50'});answer(4);answer(0);proceedStage('dStage');answer(0);ok(text().includes('give blood first'),'major bleeding answered in the pathway counts too')
 // Compensated shock hidden in normal numbers.
 sixty({sbp:'105',dbp:'80',hr:'120',crt:'4',uw:60,ub:'Actual',ml:'15',hours:'1'});ok(page('bInitial').includes('Stop: this page')&&text().includes('Compensated shock pathway')&&!text().includes('Decompensated shock pathway'));sixty({hr:'130'});ok(!signs45().stop&&!page('bInitial').includes('Recheck perfusion first'),'fever alone does not stop it')
 // Severe dengue on recovery.
 for(const [k,b] of [['dist','Respiratory distress'],['organ','Organ dysfunction'],['mental','Altered consciousness']]){sixty({[k]:'1'});const x=page('recovering');ok(x.includes('Stop: this page')&&x.includes(b)&&!x.includes('Before discharge'),k)}
 sixty({dist:'1'});page('recovering');go45('resp');ok(answers.organ?.[0]===8);sixty({mental:'1'});page('recovering');go45('neuro');ok(answers.organ?.[0]===1);sixty({organ:'1'});page('recovering');go45('organ');ok(current==='organ')
 // More than 48 hours.
 const ago=h=>new Date(Date.now()+288e5-h*36e5).toISOString().slice(0,16)
 for(const [h,held] of [[47,false],[49,true],[80,true]]){sixty({start:ago(h),purpose:'4',mode:'0',rate:'1',dur:'1'});ok(page('bStep').includes('hours since the critical phase began')===held,h);ok(Number.isNaN(fluid36().w)===held,h);ok(!page('dInitial').includes('hours since')&&rate.test(text()),'shock is not limited');page('bStep');if(held){v.leak45=path.join();ok(rate.test(page('bStep'))&&text().includes('Past 48 hours'));wrongStart45();ok(!page('bStep').includes('Past 48'))}}
 // HCT falls again before colloid.
 sixty({base:'50',cur:'48',unit:'0'});syncHct44();answer(1);answer(3);answer(1);answer(1);ok(current==='@cColloid'&&rate.test(text()),'already asked at 48');writeHct44(1,'44');bedsideHome();ok(text().includes('One question before more fluid')&&!rate.test(text()),'lower HCT asks again');v.noBleed45=bleedKey45();bedsideHome();ok(rate.test(text()));writeHct44(1,'49');v.noBleed45='';bedsideHome();ok(rate.test(text()),'a rise does not ask')
 // Adults only, in the calculators as well.
 sixty({age:'16'});ok(page('dInitial').includes('Adult pathway unavailable')&&!rate.test(text()))
 // 9. Core CPG regimens at 60 kg, unchanged when nothing conflicts.
 for(const [id,x] of [['bInitial','180–300 mL/h'],['bStep','120–180 mL/h'],['bIncrease','300–420 mL/h'],['cInitial','600 mL/h'],['cBetter','300–420 mL/h'],['dInitial','1200 mL'],['dBetter','600 mL/h']]){sixty();ok(page(id).replace(/,/g,'').includes(x),id)}
 console.log('Pathway safety: '+tests+' checks passed')})().catch(e=>{console.error(e.stack.split('\\n').slice(0,8).join(' | '));process.exit(1)})

`);
