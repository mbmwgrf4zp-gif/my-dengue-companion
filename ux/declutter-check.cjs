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
  for(let i=0;i<8;i++){await p.evaluate(i=>openTab(6,true,i),i);const t=await p.evaluate("[...document.querySelectorAll('#shortInfo,#flags')].map(e=>e.innerText).join(' ')");assert.equal(/PPV \/ SVV interpretation/.test(t),false,'the checklist replaces the small print, tab '+i);assert.equal(/Lactate can also rise/.test(t),i===1,'lactate note on tab '+i);assert.equal(/contemporaneous/.test(t),i===0)}
  await p.context().close()}
 // v1.5.1
 for(const [w,h] of [[320,640],[390,844],[1366,768]]){const p=await open(w,h);await p.waitForTimeout(900);const vis=s=>p.locator(s).first().isVisible()
  await p.evaluate("tool(7);bloodPick('btReason',0)");assert.match(await p.innerText('#btBody'),/300–600 mL/);assert(!await vis('#component43'));assert.equal(await p.locator('.btFold').count(),2);assert.match(await p.innerText('.btNote'),/Start PRBC promptly[\s\S]*Check fibrinogen, PT and aPTT/)
  await p.click('.btFold>summary >> nth=0');assert(await vis('#component43'));await p.fill('[data-input44=fib]','80');assert.match(await p.innerText('#component43'),/give cryoprecipitate/)
  await p.click('.btFold>summary >> nth=1');await p.click('#btBody >> text=Persistent shock >> nth=0');assert(await vis('#component43'),'stays open after a choice');assert.match(await p.innerText('.btFold >> nth=1'),/Review haemodynamics and ongoing loss now[\s\S]*Algorithm 4/)
  await p.evaluate("openTab(7);bloodPick('btPage',0)");assert(await vis('#component43'),'opens by itself when a value is there')
  await p.evaluate("bloodPick('btReason',1)");assert.equal(await p.locator('.btFold').count(),0);assert(await vis('text=HCT trend'),'occult bleed: nothing folded')
  assert(await p.evaluate("document.documentElement.scrollWidth<=innerWidth"))
  await p.evaluate("learnV3.open();learnV3.show('lessons')");if(w<1000)await p.evaluate('learnV3.rest()');const r=await p.evaluate(()=>{const lum=c=>{const a=c.match(/\d+/g).slice(0,3).map(x=>(x/=255)<=.03928?x/12.92:((x+.055)/1.055)**2.4);return .2126*a[0]+.7152*a[1]+.0722*a[2]};return [...document.querySelectorAll('.wallet section')].map(e=>{const b=e.querySelector('.pocket'),m=lum(getComputedStyle(e).backgroundColor);return {open:e.className.includes('open'),h:b.offsetHeight,min:Math.min(...[b,b.querySelector('small')].map(x=>{const t=lum(getComputedStyle(x).color);return (Math.max(m,t)+.05)/(Math.min(m,t)+.05)}))}})});assert.equal(r.length,10);for(const x of r)assert(x.min>=4.5&&x.h>=48&&(x.open||x.h<=80),JSON.stringify(x))
  await p.evaluate("$('learnV3').close();cik.open();cik.put('HCT rising after 2 boluses')");assert.equal(await p.locator('.found .lead').count(),1);await p.evaluate("cik.put('he looks weird')");assert.equal(await p.locator('.found >> nth=-1 >> .lead').count(),0,'nothing competes with the unwell question')
  await p.context().close()}
 // Words in the blanks are visible, and she is never a still picture.
 for(const reducedMotion of ['no-preference','reduce']){const p=await(await b.newContext({viewport:{width:390,height:844},reducedMotion})).newPage();p.on('pageerror',e=>err.push(e.message));await p.goto('file://'+path.join(__dirname,'../dist/index.html'));await p.evaluate("gate.look()");await p.waitForTimeout(900)
  const alive=()=>p.evaluate(()=>[...document.querySelectorAll('.bug')].filter(e=>e.checkVisibility()).map(e=>e.getAnimations({subtree:true}).filter(a=>a.playState==='running').length)),on=reducedMotion!=='reduce'
  const check=async k=>{await p.waitForTimeout(700);const a=await alive();assert(a.length>0,k+': she is there');assert(a.every(n=>on?n>=3:n===0),k+' '+a)}
  await check('home');await p.evaluate("cik.open()");await check('ask');await p.evaluate("$('ask').close();learnV3.open()");await check('learn')
  await p.evaluate("play.quick()");let blanks=0;for(let i=0;i<40&&!await p.locator('.again').count();i++){const g=p.locator('#qHead .gap');if(await g.count()){blanks++;const x=await g.first().boundingBox();assert(x.height>=3&&x.width>(await g.first().evaluate(e=>e.classList.contains('in'))?4:20),'blank line is visible '+JSON.stringify(x))}const o=p.locator('.learnPage button:visible:not([disabled]),.playing button:visible:not([disabled])');const n=await o.count();if(!n)break;await o.nth(i%2?n-1:0).click();await p.waitForTimeout(120)}
  await p.evaluate(()=>{const e=document.createElement('ul');e.className='again';e.innerHTML='<li>The diagnosis should be <b class="gap in">reviewed</b>.</li>';document.querySelector('#learnV3').append(e)});await p.waitForTimeout(500);assert((await p.locator('.gap.in').last().boundingBox()).height>12,'answer is visible')
  await p.evaluate("$('learnV3').close();tool(1)");await check('calculator');await p.context().close()}
 // v1.5.2: Learn icon
 for(const [w,h,m] of [[390,844,'no-preference'],[390,844,'reduce'],[1366,768,'no-preference']]){const p=await(await b.newContext({viewport:{width:w,height:h},reducedMotion:m})).newPage();p.on('pageerror',e=>err.push(e.message));await p.goto('file://'+path.join(__dirname,'../dist/index.html'));await p.evaluate("gate.look()");await p.waitForTimeout(900);const s=w<1000?'#appFoot':'#rail'
  assert.equal(await p.locator(s+' .cpgIcon').count(),1);await p.click(s+' button:has(.cpgIcon)');assert(await p.evaluate("$('learnV3').open"),'opens at once');for(const t of [30,150,400]){await p.waitForTimeout(t);assert.equal(await p.locator('.cpgFly,body>[popover]').count(),0,'nothing left behind on the new page')}
  if(w<1000){await p.evaluate("$('learnV3').close();shell33.start(2);answer(0)");await p.waitForTimeout(100);assert.equal(await p.locator('#appFoot .cpgIcon').count(),0,'Reassess keeps its own icon');assert.match(await p.innerText('#appFoot'),/Reassess/)}await p.context().close()}
 assert.deepEqual(err,[]);await b.close();console.log('All declutter checks passed')
})().catch(e=>{console.log('FAIL',e.message.slice(0,900));process.exit(1)})
