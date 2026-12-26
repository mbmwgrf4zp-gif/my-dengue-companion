// v1.4.9: intake beside the dose, own notes only, critical page order. node ux/declutter-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict')
;(async()=>{
 const b=await chromium.launch(),err=[],open=async(w,h)=>{const p=await (await b.newContext({viewport:{width:w,height:h}})).newPage();p.on('pageerror',e=>err.push(e.message));await p.goto('file://'+path.join(__dirname,'../dist/index.html'));await p.evaluate("gate.open();gate.guess('kg',60);gate.guess('height',160);gate.pass()");return p}
 for(const [w,h] of [[360,740],[390,844],[1366,768]]){const p=await open(w,h),q='.docked45 input',T=s=>p.innerText(s)
  await p.evaluate("shell33.start(0);answer(0);answer(0);answer(1)");assert.match(await T('.dose'),/180–300 mL\/h/);assert.match(await T('.quotaNow'),/Limit 5400 mL/)
  const see=async s=>{const x=await p.locator(s).first().boundingBox();return x&&x.y>=0&&x.y<h-(w<1000?64:0)-40}
  assert(await see(q)&&await see('.dose strong'),w+' box and rate together')
  await p.click(q);await p.keyboard.type('5300');assert.equal(await p.inputValue(q),'5300');assert.equal(await p.evaluate("document.activeElement.dataset.input44"),'qused','typing keeps its place')
  assert.match(await T('.dose'),/Rate hidden: 48-hour quota/);assert(await see(q)&&await see('.hold45 strong'),w+' box and consequence together');assert.match(await T('.quotaNow'),/5300 of 5400 mL[\s\S]*100 mL left[\s\S]*Estimated/)
  await p.fill(q,'5600');assert.match(await T('.quotaNow'),/Over by 200 mL/);assert.match(await T('#quota43'),/Exceeded by 200 mL\. Recheck/,'full advice opens by itself')
  await p.fill(q,'1000');assert.match(await T('.dose'),/180–300 mL\/h/);assert.match(await T('.quotaNow'),/4400 mL left/);assert.equal(await p.locator('#quota43').count(),1)
  await p.evaluate("$('quota43').closest('details').open=true");assert.match(await T('.docked45'),/Critical phase without shock only[\s\S]*If shock develops, leave this pathway[\s\S]*Not a volume target/)
  await p.evaluate("restart();shell33.start(2);answer(0)");assert.equal(await p.locator('.docked45').count(),0,'never in shock')
  await p.evaluate("journey.set('critical')");const k=await p.locator('.jKey').allInnerTexts();assert.equal(k.length,4);assert.match(k[0],/^Compensated/);assert.match(k[3],/^Warning signs/);assert(!k.some(t=>/\d/.test(t)));assert(!await p.isVisible('text=Under 6 h ago'));if(w<1000)for(const n of [0,1,2,3])assert(await see('.jKey >> nth='+n),'choice in view '+n)
  await p.click('.onset summary');await p.click('text=Under 6 h ago');assert.match(await T('#jTime'),/0–6 h/);assert.equal(await p.evaluate('hoursIn45()>=0'),true,'still drives the 48-hour check')
  for(let i=0;i<8;i++){await p.evaluate(i=>openTab(6,true,i),i);const t=await p.evaluate("[...document.querySelectorAll('#shortInfo,#flags')].map(e=>e.innerText).join(' ')");assert.equal(/PPV \/ SVV interpretation/.test(t),i===3,'warning on tab '+i);assert.equal(/Lactate can also rise/.test(t),i===1,'lactate note on tab '+i);assert.equal(/contemporaneous/.test(t),i===0)}
  await p.context().close()}
 assert.deepEqual(err,[]);await b.close();console.log('All declutter checks passed')
})().catch(e=>{console.log('FAIL',e.message.slice(0,900));process.exit(1)})
