const fs=require('fs'),assert=require('assert')
let elements={},open=false,items=[],window={scrollTo(){}},document={body:{classList:{add(){open=true},remove(){open=false}}},getElementById:el,querySelector(k){if(k==='.question')return items[0];if(k==='.question[open]')return items.find(x=>x.open);return el(k)},querySelectorAll(k){if(k==='.question')return items;return []}}
function el(k){return elements[k]??={classList:{toggle(){}},parentNode:{firstChild:{}},selectedOptions:[{text:''}],querySelectorAll(){return []},focus(){},showModal(){this.open=true},close(){this.open=false},value:"",setAttribute(){},scrollIntoView(){},innerHTML:'',querySelector:el,open:false}}
let requestAnimationFrame=f=>f(),navigator={},confirm=()=>true
eval(['sources','review','round','meds','guides','icu','bedside','questions','safety','walk','quick','blood','app'].map(k=>fs.readFileSync('dist/'+k+'.js','utf8')).join('\n;')+`
function reset35(x){for(let k in v)delete v[k];Object.assign(v,x)}
let cases=0;
for(let sex of [1,2])for(let kg of [35,55,70,80,110,175,250,350])for(let h of [150,160,174,180,200]){
 let m=bodyMass(kg,h,sex),ideal=(sex===1?50:45.5)+.91*(h-152),abw=.6*ideal+.4*kg;assert(Math.abs(m.Adjusted-abw)<1e-8);assert.equal(m.bmi>27.5,kg*10000>27.5*h*h);cases++
}
console.log("Weights",cases)
cases=0
for(let a=25;a<=55;a++)for(let j of [-21,-20,-19,0,19,20,21])for(let unit of [0,1]){
 let b=a*(100+j)/100;reset35({base:a/(unit?100:1),cur:b/(unit?100:1),unit});let f=facts();assert(Math.abs(f.d/f.b*100-j)<1e-8);cases++
}
console.log("HCT",cases)
reset35({kg:80,height:180,sex:1,dose:80,fb:'Actual',mode:0,rate:5,dur:1})
tab=1
assert(Number.isNaN(fluid36().w))
for(const purpose of [1,2,3]){
 v.purpose=purpose;update()
 assert($('result').innerHTML.includes('<b>'+(purpose===1?350:400)+'</b>'))
}
v.purpose=1;v.mode=1;assert(Number.isNaN(fluid36().w))
for(const dose of [35,69.99,70,70.01,80,139.828,250]){
 Object.assign(v,{mode:0,purpose:1,kg:dose,height:200,sex:1});const m=bodyMass(dose,200,1);v.fb=m.bmi>27.5?'Adjusted':'Actual';v.dose=m[v.fb];assert.equal(fluid36().w,Math.min(v.dose,70))
 v.purpose=4;assert.equal(fluid36().w,Math.min(v.dose,70))
 v.purpose=2;assert.equal(fluid36().w,v.dose);v.dose+=1;assert(Number.isNaN(fluid36().w))
}
for(const [base,cur,unit] of [[40,.48,0],[.4,48,0],[.4,48,1],[40,.48,1],[40,0,0],[40,101,0]]){
 reset35({base,cur,unit});assert(hctIssue());assert(Number.isNaN(facts().d))
}
pairs.hct=['40','0.48'];assert(difference('hct').startsWith('Check'))
reset35({temp:39,spl:1,fer:900,mar:1,nk:2,otherT:2,fast:1,tg:3,fib:3,cd:1000,hb:13,plt:150,anc:2})
for(let tg of [2.99,3,3.01]){v.tg=tg;assert.equal(score().met,tg<3?4:5)}
v.fast=2;assert.equal(score().met,4);assert.equal(score().unknown,1)
reset35({});assert.equal(score().lo,0);assert.equal(score().hi,337)
reset35({af:24,uw:70,hours:2,dbp:50});for(let x of dc.split(';'))v[x.split(':')[0]]=1
tab=5
for(let sbp of [80,90,110])for(let ml of [0,69,70,210,211,630]){
 Object.assign(v,{sbp,ml});update()
 assert.equal($('flags').innerHTML.includes('Checklist complete'),sbp>90&&ml>=70&&ml<=210)
 assert.equal(facts().amber.some(x=>x.includes('SBP')),sbp<=90)
}
console.log('Fluid contexts, HCT units, TG, BP and discharge checks passed')
`)
