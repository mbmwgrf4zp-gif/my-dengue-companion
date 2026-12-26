// Low urine output card. node ux/lowurine-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict')
;(async()=>{
 const b=await chromium.launch(),err=[]
 for(const [w,h] of [[320,640],[390,844],[1366,800]]){const p=await(await b.newContext({viewport:{width:w,height:h}})).newPage();p.on('pageerror',e=>err.push(e.message));await p.goto('file://'+path.join(__dirname,'../dist/index.html'));await p.evaluate("gate.open();gate.guess('kg',60);gate.guess('height',160);gate.pass()");await p.waitForTimeout(900)
  const card='#uoCard',T=()=>p.innerText(card),put=async(a,t)=>{const f=p.locator('#shortFields input');await f.nth(0).fill(String(a));await f.nth(1).fill(String(t));await p.waitForTimeout(500)},ways=()=>p.$$eval('.uoWay',a=>a.map(e=>e.open))
  await p.evaluate('tool(3)');assert.equal(await p.locator(card).count(),0,'nothing before a result')
  await put(120,4);assert.doesNotMatch(await T(),/Urine is low/,'0.5 exactly is not low');assert.match(await T(),/falsely good/)
  await put(119,4);assert.match(await T(),/Urine is low/);assert.match(await T(),/Low over 4 hours: a warning sign/);assert.deepEqual(await ways(),[false,false,false]);assert(!await p.locator('.perch').isVisible().catch(()=>false),'she stays away')
  await put(29,1);assert.match(await T(),/Urine is low/);assert.doesNotMatch(await T(),/warning sign/,'1 hour alone is not called a warning sign');await put(0,6);assert.match(await T(),/Low over 6 hours/,'no urine at all')
  assert.deepEqual(await p.$$eval('.uoWay summary',a=>a.map(e=>e.firstChild.firstChild.data)),['Poor perfusion','Perfusion good, lungs wet','Perfusion good, lungs clear'])
  await p.click('.uoWay>summary >> nth=1');let t=await T();assert.match(t,/No bolus\. Reduce or stop IV fluid\. Call your senior/);assert.match(t,/loop diuretic only while perfusion and BP are good\. Never for low urine alone/);assert.doesNotMatch(t,/furosemide|\d+ ?mg/i,'no dose')
  await p.click('.uoWay>summary >> nth=2');assert.deepEqual(await ways(),[false,false,true],'one at a time');assert.match(await T(),/No bolus for low urine alone[\s\S]*Recheck perfusion and urine in 1 hour/)
  await put(60,4);assert.deepEqual(await ways(),[false,false,true],'stays open when the number changes')
  const g=await p.evaluate(()=>{const r=s=>document.querySelector(s).getBoundingClientRect();return {below:r('#uoCard').top>=r('#shortResult').bottom-1,over:document.documentElement.scrollWidth>innerWidth,small:[...document.querySelectorAll('#uoCard *')].filter(e=>e.checkVisibility()&&parseFloat(getComputedStyle(e).fontSize)<13).length,low:[...document.querySelectorAll('#uoCard button,#uoCard .uoWay>summary')].filter(e=>e.checkVisibility()&&e.getBoundingClientRect().height<44).length}});assert.deepEqual(g,{below:true,over:false,small:0,low:0},String(w))
  await p.click('.uoWay >> text=48-hour quota >> nth=-1');assert(await p.isVisible('#quotaBox'));await p.evaluate('tool(3)');await p.waitForTimeout(200)
  // Findings already entered open the shock branch and are named.
  await p.evaluate("v.crt='4';tool(3)");await put(60,4);assert.deepEqual(await ways(),[true,false,false]);assert.match(await T(),/You entered: refill 4 s/);await p.click('.uoWay >> text=Treat shock');assert.equal(await p.evaluate('journey.page()'),'shock')
  await p.evaluate("v.crt='';tool(3)");await put(60,4);assert.doesNotMatch(await T(),/You entered/);if(!(await ways())[0])await p.click('.uoWay>summary >> nth=0');await p.click('.uoWay >> text=Suspected bleeding');assert.equal(await p.evaluate('answers.start[0]'),4)
  await p.evaluate("openTab(6,true,7)");await put(60,4);assert.match(await T(),/Urine is low/);await p.evaluate("openTab(6,true,0)");assert.equal(await p.locator(card).count(),0);await p.evaluate("tool(2)");assert.equal(await p.locator(card).count(),0)
  await p.context().close()}
 assert.deepEqual(err,[]);await b.close();console.log('All low urine checks passed')
})().catch(e=>{console.log('FAIL',e.stack.slice(0,900));process.exit(1)})
