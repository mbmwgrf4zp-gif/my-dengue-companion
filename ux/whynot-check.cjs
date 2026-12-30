// A reason under every wrong option: recall cards, quick questions and stories. node ux/whynot-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict')
;(async()=>{
 const b=require('./no-gate.cjs')(await chromium.launch()),errs=[]
 for(const w of [320,390,1280]){
  const p=await(await b.newContext({viewport:{width:w,height:844},reducedMotion:'reduce'})).newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+path.join(__dirname,'../dist/index.html'));await p.evaluate('learnV3.open()')
  const all=await p.evaluate(()=>{const need={};for(const c of recallCards)need[c[0]]=c[3];for(const [k,{q}] of Object.entries(kinQ))q.forEach((x,i)=>need['q'+k+i]=x[2]);for(const s of patients)s.beats.forEach((x,i)=>{if(x.o)need[s.id+'#'+i]=x.o.slice(1);if(x.pick)need[s.id+'#'+i]=x.x});return {need,have:whyNot}})
  assert.deepEqual(Object.keys(all.have).sort(),Object.keys(all.need).sort());let n=0
  for(const [k,o] of Object.entries(all.need)){assert.equal(all.have[k].length,o.length,k);assert.equal(new Set(all.have[k]).size,o.length,k+' repeats a reason');for(const r of all.have[k]){n++;assert(r.length>=15&&r.length<=90&&/[.]$/.test(r)&&!/[—–]/.test(r),k+': '+r)}}
  assert.equal(n,701)
  // On the page: hidden before the answer, then one under each wrong option and none under the right one.
  const walk=await p.evaluate(()=>{const bad=[];let seen=0
   for(const s of patients){play.start(s.id);for(let i=0;i<s.beats.length;i++){const x=s.beats[i],box=()=>[...document.querySelectorAll('#qBox .learnAnswer')]
     if(x.o){if(document.querySelector('#qBox small'))bad.push(s.id+i+' early');play.tap(i%3)}else if(x.pick){play.tap(0);play.check()}else if(x.order){for(let g=0;g<40&&!document.querySelector('.goOn');g++)play.tap(g%x.order.length)}else for(let g=0;g<x.items.length;g++)play.tap(0)
     if(x.o||x.pick){const no=x.o?x.o.slice(1):x.x;for(const e of box()){const t=e.querySelector('span').firstChild.textContent,sm=e.querySelector('small'),j=no.indexOf(t);if(j<0?!!sm:sm?.textContent!==whyNot[s.id+'#'+i][j])bad.push(s.id+i+' '+t);if(sm){seen++;if(parseFloat(getComputedStyle(sm).fontSize)<13||getComputedStyle(sm).display!=='block')bad.push('look')}}}
     if($('learnV3').scrollWidth>$('learnV3').clientWidth+1)bad.push(s.id+i+' wide');play.next()}}
   return {bad,seen}});assert.deepEqual(walk.bad,[]);assert(walk.seen>=185,String(walk.seen))
  await p.evaluate("play.leave();play.part('dss');play.practise('dss')");await p.locator('#qBox .learnAnswer').first().click();assert.equal(await p.locator('#qBox small').count(),2);console.log('PASS',w,walk.seen);await p.close()}
 assert.deepEqual(errs,[]);await b.close();console.log('All 701 reasons checked')
})().catch(e=>{console.error(e.message.slice(0,1500));process.exit(1)})
