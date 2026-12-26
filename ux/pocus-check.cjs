// Bedside ultrasound. node ux/pocus-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict')
;(async()=>{
 const b=await chromium.launch(),err=[],url='file://'+path.join(__dirname,'../dist/index.html')
 const open=async(w,h,o={})=>{const p=await(await b.newContext({viewport:{width:w,height:h},...o})).newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>err.push(e.message));await p.goto(url);await p.evaluate('gate.look()');await p.waitForTimeout(400);await p.evaluate('pocus.open()');await p.waitForTimeout(250);return p}
 const all=['gb','pl','as','flat','fat','bl','hy','we','vt','ta']
 // Every combination of findings: one answer, never "give fluid", most urgent first.
 let p=await open(390,844);const r=await p.evaluate(all=>{const bad=[];let n=0
  for(let m=0;m<1024;m++){const on=all.filter((k,i)=>m>>i&1);if(on.includes('flat')&&on.includes('fat')||on.includes('hy')&&on.includes('we'))continue
   pocus.clear();for(const k of on)pocus.tap(k);const a=pocus.answer(),h=k=>on.includes(k),leak=h('gb')||h('pl')||h('as');n++
   const t=document.querySelector('#usPanel .usAnswer')?.innerText||''
   if(on.some(k=>!pocus.has(k)))bad.push([on,'lost'])
   if(!on.length){if(a||t)bad.push([on,'empty']);continue}
   if(!a){bad.push([on,'no answer']);continue}
   if(/\b(give (a |more )?(fluid|bolus)|start (a )?bolus)\b/i.test(a.flat().join(' ').replace(/not a reason to give fluid/g,'')))bad.push([on,a])
   const want=h('ta')?'Possible tamponade':h('bl')?(h('we')?'Weak heart, wet lungs':leak?'Leaking, and the lungs are wet':'Wet lungs'):h('we')?'Weak heart':leak&&h('fat')?'Leaking, but the IVC is full':leak&&(h('flat')||h('hy'))?'Leaking, and looks empty':leak?'Plasma is leaking':h('fat')?'IVC is full':h('flat')&&h('hy')?'Looks empty':h('flat')||h('hy')?'May be dry':'Low flow'
   const colour=h('ta')||h('bl')||h('we')?'bad':(h('flat')||h('hy'))&&!leak&&!h('fat')?'info':'watch'
   if(a[1]!==want||a[0]!==colour||!t.startsWith(want))bad.push([on,a[0],a[1],want])}
  pocus.clear();return {n,bad:bad.slice(0,4)}},all);assert.deepEqual(r.bad,[]);assert.equal(r.n,576)
 // Opposites replace each other. Answers are shared with the ICU assessment and cleared again.
 await p.click('[data-us=flat]');await p.click('[data-us=fat]');assert.deepEqual(await p.evaluate("[pocus.has('flat'),pocus.has('fat')]"),[false,true]);await p.click('[data-us=we]');await p.evaluate("pocus.tap('bl')");assert.deepEqual(await p.evaluate('[v.lv,v.lines]'),['3','1']);await p.evaluate('pocus.clear()');assert.deepEqual(await p.evaluate("[v.lv||'',v.lines||'',v.eff||'']"),['','','']);await p.evaluate("v.lv='2'");await p.evaluate("pocus.tap('we');pocus.tap('we')");await p.context().close()
 for(const [w,h] of [[320,640],[390,844],[768,1024],[1366,800]]){p=await open(w,h)
  const g=await p.evaluate(()=>{const d=$('usPanel');return {tiles:d.querySelectorAll('.usTile').length,wide:d.scrollWidth>d.clientWidth+1,cut:[...d.querySelectorAll('.usPick b,.usPick small')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent),small:[...d.querySelectorAll('button:not(.origin)')].filter(e=>e.checkVisibility()&&(e.offsetHeight<44||e.offsetWidth<44)).map(e=>e.textContent||e.ariaLabel),pics:[...d.querySelectorAll('img')].filter(i=>!i.naturalWidth).length,font:[...d.querySelectorAll('*')].filter(e=>!e.closest('.footBar')&&e.checkVisibility()&&[...e.childNodes].some(n=>n.nodeType===3&&n.data.trim())&&parseFloat(getComputedStyle(e).fontSize)<13).length,unknown:/unknown/i.test(d.innerText)}});assert.deepEqual(g,{tiles:10,wide:false,cut:[],small:[],pics:0,font:0,unknown:false},w+' '+JSON.stringify(g))
  // A tap low on the page keeps the picture in place and the answer in view.
  await p.locator('[data-us=ta]').scrollIntoViewIfNeeded();const y=await p.evaluate("document.querySelector('[data-us=ta]').getBoundingClientRect().top");await p.click('[data-us=ta] b');await p.waitForTimeout(80);const z=await p.evaluate("[document.querySelector('[data-us=ta]').getBoundingClientRect().top,document.querySelector('.usAnswer b').getBoundingClientRect()].map(x=>x.top??x)");assert(Math.abs(z[0]-y)<130,w+' moved '+(z[0]-y));assert(z[1]>=0&&z[1]<200,w+' answer at '+z[1])
  // Closer look: words, source, label on every animation, and Back returns to the same place.
  for(const k of all){await p.evaluate(k=>pocus.look(k),k);const t=await p.innerText('#usPanel');assert.match(t,/Look for[\s\S]*Means[\s\S]*Careful[\s\S]*Put the probe/);if(await p.locator('.usFilm').count())assert.match(t,/Animation made for this app\. Not a patient\./);if(await p.locator('.usCpg').count())assert.match(t,/Appendix 8, p\. 109/);assert.equal(await p.evaluate("$('usPanel').scrollWidth>$('usPanel').clientWidth+1"),false,w+k)}
  await p.evaluate("pocus.look('we')");await p.click('.usSee');assert(await p.evaluate("pocus.has('we')&&!!document.querySelector('.usGrid')"));await p.evaluate("pocus.look('gb')");await p.click('#usPanel [data-back]');assert(await p.isVisible('.usGrid'));await p.click('#usPanel [data-back]');assert(!await p.isVisible('#usPanel'));await p.context().close()}
 // The pictures move, stop when the page closes, and wait for Play with reduced motion.
 const seen=async(p,ms)=>{const s=new Set();for(let i=0;i<8;i++){s.add(await p.evaluate("[...document.querySelectorAll('.usFilm')].map(c=>c.dataset.i).join()"));await p.waitForTimeout(ms/8)}return s.size}
 p=await open(390,844);await p.evaluate("pocus.look('hy')");await p.waitForTimeout(300);assert(await seen(p,700)>=5,'moves');const shot=(await p.locator('.usFilm').first().screenshot()).length;assert(shot>8000,'drawn '+shot);await p.evaluate("$('usPanel').close()");await p.waitForTimeout(100);assert.equal(await seen(p,400),1,'stops')
 // Ways in: Tools, ICU measures, Cik Aedes.
 await p.evaluate('libraryOpen()');await p.click('#matches >> text=Bedside ultrasound');assert(await p.isVisible('#usPanel'));await p.evaluate('steadyBar.leave();openTab(6,true,0)');await p.click('.qtTabs >> text=Echo');assert(await p.isVisible('#usPanel'));await p.evaluate("steadyBar.leave();cik.open();cik.put('echo')");await p.click('#ask >> text=Bedside ultrasound');await p.waitForTimeout(150);assert(await p.evaluate("[...document.querySelectorAll('dialog[open]')].at(-1).id==='usPanel'||document.elementFromPoint(200,400).closest('#usPanel')!==null"))
 for(const [k,ids] of [['ta',['Need ICU?','Treat shock']],['bl',['Need ICU?','Fluid accumulation']],['pl',['Treat shock','Suspected bleeding']]])for(const t of ids){await p.evaluate(k=>{steadyBar.leave();pocus.open();pocus.clear();pocus.tap(k)},k);await p.click('.usAnswer summary');await p.click('.usGo >> text='+t);await p.waitForTimeout(80);assert(await p.evaluate("!$('usPanel').open||$('library').open||$('roundPanel').open"),t)}
 await p.context().close();p=await open(390,844,{reducedMotion:'reduce'});await p.evaluate("pocus.look('we')");await p.waitForTimeout(200);assert.equal(await seen(p,400),1,'still');await p.click('.usPlay');assert(await seen(p,700)>=4,'plays when asked');await p.click('.usPlay');await p.waitForTimeout(80);assert.equal(await seen(p,300),1);await p.context().close()
 assert.deepEqual(err,[]);await b.close();console.log('All ultrasound checks passed · 576 combinations')
})().catch(e=>{console.log('FAIL',e.stack.slice(0,1000));process.exit(1)})
