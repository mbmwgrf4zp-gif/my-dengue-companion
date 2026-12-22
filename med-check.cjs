const fs=require('fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync('dist/'+f,'utf8')
const store={},$=id=>store[id]??={open:false,showModal(){this.open=true},querySelector(){return null},value:'',innerHTML:''}
const m=Function('$','v','bodyMass',read('sources.js')+'\n'+read('meds.js')+';return meds')($,{},()=>({}))
assert.equal(m.rows.length,46)
for(let r of m.rows){
 assert(r.alias&&r.why&&r.dose&&r.watch)
 assert(m.matches(r.name).includes(r))
 m.card(r.id)
 let html=$('medPanel').innerHTML
 assert(!/undefined|NaN/.test(html),r.name)
 assert(html.includes(r.name)&&html.includes('Evidence and sources'))
 for(let kidney=0;kidney<6;kidney++)for(let mode=0;mode<4;mode++)assert(!/undefined/.test(m.organNote(r.id,{kidney,mode,cr:20,liver:2})))
}
for(const [i,a,b,w,x,y] of [[3,4,50,80,.1,6],[4,3,50,60,.1,6],[5,100,100,1,.03,1.8],[6,250,50,80,5,4.8],[7,10,50,70,.5,10.5]]){
 let r=m.convert(i,a,b,w,x,false)
 assert(!r.outside&&Math.abs(r.rate-y)<1e-8)
 assert(Math.abs(m.convert(i,a,b,w,y,true).dose-x)<1e-8)
 for(let n of [0,-1,Infinity,NaN])assert.equal(m.convert(i,a,n,w,x,false),null)
 assert(m.convert(i,a,b,w,x*1000,false).outside)
}
assert(m.convert(3,16,50,100,1.1,false).outside)
assert.equal(m.convert(3,160,50,70,.1,false),null)
assert(m.matches('dexa').some(x=>x.id===8))
assert(m.matches('norepinephrine').some(x=>x.id===3))
assert(!read('index.html').includes('>Emergency<'))
console.log('46 medication cards and organ states, five pump round trips, limits and invalid inputs passed')
