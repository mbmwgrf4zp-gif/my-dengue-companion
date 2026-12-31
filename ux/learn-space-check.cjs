// Learn: no word split in two, no column of squeezed buttons, nothing touching the Next button. node ux/learn-space-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict')
;(async()=>{
 const b=require('./no-gate.cjs')(await chromium.launch()),err=[]
 for(const w of [320,360,393,430]){
  const p=await b.newPage({viewport:{width:w,height:852},reducedMotion:'reduce'});p.on('pageerror',e=>err.push(e.message));await p.goto('file://'+path.join(__dirname,'../dist/index.html'));await p.evaluate("learnV3.open();learnV3.show('practise')")
  const beds=await p.evaluate("(()=>{const l=taman.places.flatMap(q=>q.beds);l.forEach(id=>{play.night(id);play.hold(id,1)});l.slice(0,5).forEach(id=>play.file(id));return l})()")
  const look=async(n,js)=>{await p.evaluate(js);await p.waitForTimeout(25);const r=await p.evaluate(()=>{const d=$('learnV3'),o=[],w=document.createTreeWalker(d,4),vis=e=>e.checkVisibility({visibilityProperty:true})&&!e.closest('.vh,svg')
    while(w.nextNode()){const t=w.currentNode,e=t.parentElement;if(!t.data.trim()||!vis(e))continue;for(const m of t.data.matchAll(/[^\s\-–\/]{3,}/g)){const g=document.createRange();g.setStart(t,m.index);g.setEnd(t,m.index+m[0].length);if(new Set([...g.getClientRects()].map(q=>Math.round(q.top))).size>1)o.push('split '+m[0])}}
    for(const e of d.querySelectorAll('.learnNext button')){const r=e.getBoundingClientRect();if(r.height>r.width||r.height<44)o.push('squeezed '+e.innerText)}
    if(d.scrollWidth>d.clientWidth+1)o.push('sideways');return o});assert.deepEqual(r,[],w+' '+n)}
  for(const v of ['practise','lessons','lookup','patients','quick','map','cases','atlas','guides'])await look(v,"learnV3.show('"+v+"')")
  for(const id of beds)await look('meet '+id,"nightWard.leave(true);nightWard.meet('"+id+"')")
  for(let i=0;i<70;i++)await look('lesson '+i,"learnV3.show('lessons');learnV3.topic("+i+")")
  // The same page reached from Practice has the longest Back.
  await look('17 from Practice',"learnV3.show('practise');document.querySelector('.quizMe').click();play.leave();learnV3.show('quick')");const bk=await p.evaluate("(()=>{const r=document.querySelector('.learnHead .bk').getBoundingClientRect();return Math.min(r.width,r.height)})()");assert(bk>=44,'Back is easy to tap '+bk)
  await p.evaluate("learnV3.show('patients');play.start(patients[0].id);document.querySelector('#qBox button').click()");await p.waitForTimeout(100);await p.evaluate("$('learnV3').scrollTop=1e6");await p.waitForTimeout(100);const gap=await p.evaluate("document.querySelector('.goOn').getBoundingClientRect().top-document.querySelector('.learnFeedback').getBoundingClientRect().bottom");assert(gap>=12,'room above Continue '+gap)
  // Loose and rattling ones are met on the road, not in cards above it.
  await p.evaluate("play.reset();play.night('razif');play.test.state.kin={};learnV3.show('practise')");assert.equal(await p.locator('.kinWait').count(),0);assert.doesNotMatch(await p.evaluate("document.querySelector('.practisePage').innerText"),/is still loose|is rattling the glass/);await p.click('.tmSpot.is-loose >> nth=0');await p.waitForTimeout(60);assert.match(await p.innerText('#learnV3'),/Tap|Which|What|How/);await p.close()}
 assert.deepEqual(err,[]);await b.close();console.log('All Learn spacing checks passed')
})().catch(e=>{console.log('FAIL',e.stack.slice(0,900));process.exit(1)})
