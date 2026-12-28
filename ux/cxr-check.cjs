// Chest X-ray page, the brain MRI card and the sizes in Tools. node ux/cxr-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict')
;(async()=>{
 const b=await chromium.launch(),err=[],url='file://'+path.join(__dirname,'../dist/index.html')
 const open=async(w,h)=>{const p=await b.newPage({viewport:{width:w,height:h}});p.setDefaultTimeout(6000);p.on('pageerror',e=>err.push(e.message));await p.goto(url);await p.evaluate('gate.look()');await p.waitForTimeout(400);return p}
 // Every combination: one answer, most urgent first, never "give fluid", and "looks clear" stands alone.
 let p=await open(390,844);await p.evaluate('cxr.open()')
 const r=await p.evaluate(()=>{const bad=[],ks=['fl','ov','pn','ar'];for(let m=0;m<16;m++){const on=ks.filter((k,i)=>m>>i&1);cxr.clear();for(const k of on)cxr.tap(k);const a=cxr.answer(),h=k=>on.includes(k),t=document.querySelector('#cxPanel .usAnswer')?.innerText||''
   if(!on.length){if(a||t)bad.push('empty');continue}
   const want=h('ar')?['bad','Think of ARDS']:h('ov')?['bad',h('fl')?'Wet lungs, with pleural fluid':'Wet lungs']:h('pn')?['watch',h('fl')?'Think of pneumonia, with pleural fluid':'Think of pneumonia']:['watch','Plasma is leaking']
   if(a[0]!==want[0]||a[1]!==want[1]||!t.startsWith(want[1]))bad.push([on,a[1]])
   if(/\b(give (a |more )?(fluid|bolus)|start (a )?bolus)\b/i.test(a.flat().join(' ')))bad.push([on,'fluid'])
   if((h('ov')||h('ar'))&&!/fluid may harm/i.test(a.flat().join(' ')))bad.push([on,'no warning'])}
  cxr.clear();cxr.tap('fl');cxr.tap('ok');if(cxr.has('fl')||cxr.answer()[1]!=='Nothing seen'||!/does not rule out a leak/.test(cxr.answer()[2]))bad.push('clear');cxr.tap('pn');if(cxr.has('ok'))bad.push('not clear');cxr.clear();return bad});assert.deepEqual(r,[]);await p.close()
 for(const [w,h] of [[320,640],[390,844],[768,1024],[1366,800]]){p=await open(w,h);await p.evaluate('cxr.open()');await p.waitForTimeout(250)
  const g=await p.evaluate(()=>{const d=$('cxPanel');return {tiles:d.querySelectorAll('.usTile').length,wide:d.scrollWidth>d.clientWidth+1,cut:[...d.querySelectorAll('.usPick b,.usPick small')].filter(e=>e.scrollWidth>e.clientWidth+1).length,small:[...d.querySelectorAll('button:not(.origin)')].filter(e=>e.checkVisibility()&&(e.offsetHeight<44||e.offsetWidth<44)).length,pics:[...d.querySelectorAll('img')].filter(i=>!i.naturalWidth).length}});assert.deepEqual(g,{tiles:5,wide:false,cut:0,small:0,pics:0},w+JSON.stringify(g));assert.match(await p.innerText('#cxPanel'),/breathless, not as routine[\s\S]*not dengue patients/)
  for(const k of ['fl','ov','pn','ar','ok']){await p.evaluate(k=>cxr.look(k),k);const t=await p.innerText('#cxPanel');assert.match(t,/Look for[\s\S]*Means[\s\S]*Careful[\s\S]*not dengue patients[\s\S]*(CC BY-SA|CC0)[\s\S]*Wikimedia Commons/);assert(await p.locator('#cxPanel .usNote a').count()>=2);assert.equal(await p.locator('#cxPanel figure').count(),k==='ok'?1:2);assert.equal(await p.evaluate("$('cxPanel').scrollWidth>$('cxPanel').clientWidth+1"),false)}
  await p.evaluate("$('cxPanel').close();shell33.home()");await p.evaluate('cxr.open()');await p.evaluate("cxr.look('ov')");await p.click('#cxPanel .usSee');assert(await p.evaluate("cxr.has('ov')"));await p.evaluate("cxr.look('fl')");await p.click('#cxPanel [data-back]');assert(await p.isVisible('.cxGrid'));await p.evaluate('exits.step()');assert(!await p.isVisible('#cxPanel'));await p.close()}
 // Ways in and out.
 p=await open(390,844);await p.evaluate('libraryOpen()');await p.click('#matches >> text=Chest X-ray');assert(await p.isVisible('#cxPanel'));assert(await p.isVisible('#cxPanel .footBar'));assert(await p.isVisible('#cxPanel .aeHead'))
 for(const [k,n] of [['fl',3],['ov',4],['pn',2],['ar',3],['ok',2]])for(let i=0;i<n;i++){await p.evaluate(k=>{steadyBar.leave();cxr.open();cxr.clear();cxr.tap(k)},k);await p.click('#cxPanel .usAnswer summary');const x=p.locator('#cxPanel .usGo button').nth(i),t=await x.innerText();await x.click();await p.waitForTimeout(80);assert(await p.evaluate("!$('cxPanel').open||$('library').open||$('roundPanel').open"),t)}
 // Cik Aedes: X-ray questions reach the page; danger and fluid questions still come first.
 const ask=q=>p.evaluate(q=>{steadyBar.leave();cik.open();cik.put(q);return [...document.querySelectorAll('.askLog>*')].at(-1).innerText},q)
 for(const q of ['cxr','when to do chest x-ray','xray bat wing','pneumonia on xray'])assert.match(await ask(q),/Chest X-ray in dengue/,q);assert.match(await ask('mri brain'),/double doughnut/);for(const q of ['cxr effusion can give bolus?','xray wet lungs, more fluid?'])assert.doesNotMatch(await ask(q),/Chest X-ray in dengue/,q);assert.match(await ask('xray clear but sob'),/Not an emergency\?/)
 // The brain guide.
 await p.evaluate("steadyBar.leave();openReference('@neuro')");await p.waitForTimeout(200);const m=await p.innerText('.mriCard');assert.match(m,/Can be normal[\s\S]*Double doughnut[\s\S]*Bleeding comes first[\s\S]*Drawing, not a patient/);await p.close()
 // Tools: size follows importance.
 for(const [w,h] of [[320,700],[360,800],[390,844],[430,932],[1366,820]]){p=await open(w,h);await p.evaluate('libraryOpen()');await p.waitForTimeout(200);const s=await p.evaluate(()=>{const a=c=>[...document.querySelectorAll('#matches .'+c)].map(e=>e.offsetWidth*e.offsetHeight);return {xl:a('xl'),pic:a('pic'),md:a('md'),sm:a('ch')}});assert.deepEqual([s.xl.length,s.pic.length,s.md.length,s.sm.length],[1,2,2,23]);assert(Math.min(...s.xl)>Math.max(...s.pic)&&Math.min(...s.pic)>Math.max(...s.md)&&Math.min(...s.md)>Math.max(...s.sm),w+JSON.stringify(s));await p.close()}
 assert.deepEqual(err,[]);await b.close();console.log('All chest X-ray checks passed')
})().catch(e=>{console.log('FAIL',e.stack.slice(0,1000));process.exit(1)})
