// Doses shown at once by Cik Aedes, and her button in every header. node ux/dose-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict')
;(async()=>{
 const b=await chromium.launch(),err=[],open=async(w=390,h=844,kg=60,cm=160)=>{const p=await(await b.newContext({viewport:{width:w,height:h}})).newPage();p.on('pageerror',e=>err.push(e.message));await p.goto('file://'+path.join(__dirname,'../dist/index.html'));await p.evaluate(([kg,cm])=>{gate.open();if(kg){gate.guess('kg',kg);gate.guess('height',cm);gate.pass()}else gate.look()},[kg,cm]);await p.waitForTimeout(900);await p.evaluate('cik.open()');return p}
 const ask=async(p,q)=>{await p.evaluate(q=>cik.put(q),q);const d=p.locator('.askLog>:last-child');return (await d.locator('.dd').count())?(await d.locator('.dd').innerText()):''}
 let p=await open()
 // Every figure used in a sum is written in that drug's Meds entry.
 const src=await p.evaluate(()=>Object.entries(directDose.sums).map(([id,l])=>[meds.rows[id].name,meds.rows[id].dose+' '+meds.rows[id].watch,l]));assert.equal(src.length,10)
 for(const [n,t,l] of src)for(const [,lo,hi,u,how,cap] of l){const say=x=>String(x);assert(t.includes(say(lo)),n+' '+lo);if(hi)assert(t.includes(lo+'–'+hi),n+' '+hi);if(cap)assert(t.includes(cap===4500?'4,500 mg':'maximum 2 g'),n+' cap');for(const m of how.matchAll(/\d+(?:–\d+)?/g))assert(t.includes(m[0]),n+' '+how)}
 // Sums, by hand, at 60 kg.
 for(const [q,re] of [['nac',/9000 mg \(9 g\) IV over 15–60 min[\s\S]*750 mg\/h for 4 h[\s\S]*375 mg\/h[\s\S]*6000 mg \(6 g\)|9000 mg \(9 g\) IV over 15–60 min[\s\S]*750 mg\/h for 4 h[\s\S]*375 mg\/h[\s\S]*6000 mg\/day/],['keppra',/3600 mg \(3\.6 g\)/],['phenytoin',/1200 mg \(1\.2 g\)/],['ketamine',/60[.0]*–120 mg/],['etomidate',/6–18 mg/],['propofol dose',/60[.0]*–90 mg/],['rocuronium',/36–72 mg/],['insulin dose',/6 units\/h/]])assert.match(await ask(p,q),re,q)
 // The whole Meds sentence is always there, and high-risk drugs start with their caution.
 const all=await p.evaluate(()=>meds.rows.map(r=>[r.id,r.name,r.dose,r.watch]));let shown=0
 for(const [id,n,dose,watch] of all){const t=await ask(p,n);if(!t)continue;shown++;if(id===8){assert(!t.includes('10 mg/m'),'dexamethasone stays guarded');assert.match(t,/once an HLH specialist has agreed/);continue}assert(t.includes(dose),n);assert(t.includes(watch),n);if([3,4,5,6,7,24,27,30,31,32,33,34,35,36].includes(id))assert(t.startsWith('Check first.'),n)}
 assert(shown>=36,'drugs answered '+shown)
 // Not shown: an alarm, a drug that was not named, routine platelets.
 for(const q of ['platelet 15 no bleeding','high lft','glucose 2.1','norad bp 70/40','sugar low','plt low'])assert.equal(await ask(p,q),'',q)
 // Caps, obesity, no weight, pregnancy.
 p=await open(390,844,90,180);await p.evaluate("v.kg='110';weightRefresh44?.()");assert.match(await ask(p,'keppra'),/maximum reached|Choose the dosing weight/)
 p=await open(390,844,90,150);let t=await ask(p,'nac');assert.match(t,/BMI is above 27\.5\. Choose the dosing weight/);assert.doesNotMatch(t,/\d+ mg \(/,'nothing worked out until a weight is chosen');await p.click('.ddKg button >> nth=0');assert.match(await p.innerText('.dd'),/For 90 kg, actual[\s\S]*13500 mg \(13\.5 g\)/)
 p=await open(390,844,0);t=await ask(p,'nac');assert.match(t,/Set weight to work it out/);assert.match(t,/150 mg\/kg/);await p.click('.ddSet');assert(await p.evaluate("$('gate').open"));await p.click('[data-kg="60"]');await p.click('[data-height="160"]');await p.click('.go');await p.waitForTimeout(700);assert.match(await p.innerText('.dd'),/For 60 kg[\s\S]*9000 mg/,'filled in after the weight is set')
 // Her button: top right on every page, 42 px or more, one per header, opens her.
 const pages={tool:'tool(3)',blood:'tool(7)',shock:"journey.open('shock')",icu:"journey.open('icu')",question:'shell33.start(2)',result:'shell33.start(2);answer(0)',tools:'libraryOpen()',risk:'roundsGuide.show(3)',pregnancy:'roundsGuide.show(2)',round:'roundUI.open(0)',meds:'meds.open()',drug:'meds.open();meds.card(12)',walk:'walkOpen(6)',guide:'guides.show(3)',learn:'learnV3.open()',lesson:'learnV3.open();learnV3.topic(3)',more:'shell33.more()'}
 for(const [w,h] of [[320,640],[360,740],[390,844]]){p=await open(w,h);await p.evaluate("$('ask').close()");assert.equal(await p.locator('.aeHead:visible').count(),0,'Home keeps its own button')
  for(const [k,js] of Object.entries(pages)){await p.evaluate("document.querySelectorAll('dialog[open]').forEach(d=>d.close());shell33.home();"+js);await p.waitForTimeout(120);const r=await p.evaluate(()=>{const top=[...document.querySelectorAll('dialog[open]')].at(-1)||document.body,B=[...top.querySelectorAll('.aeHead')].filter(e=>e.checkVisibility()),x=B[0]?.getBoundingClientRect(),bar=B[0]?.parentElement,hit=[...(bar?.children||[])].filter(e=>e!==B[0]&&e.checkVisibility()).map(e=>[e.className||e.tagName,e.getBoundingClientRect(),e.scrollWidth>e.clientWidth+1]).filter(([,r])=>r.width&&r.right>x.left+1&&r.left<x.right-1&&r.top<x.bottom-1&&r.bottom>x.top+1).map(a=>a[0]),title=bar?.querySelector('strong,h2');return {n:B.length,w:x?.width,h:x?.height,y:x?.top,right:innerWidth-(x?.right||0),hit,cut:title?title.scrollWidth>title.clientWidth+1:false}})
   assert.equal(r.n,1,w+' '+k+' has '+r.n);assert(Math.abs(r.w-r.h)<=2,k+' is round '+r.w+'x'+r.h);assert(r.w>=42&&r.right>=0&&r.right<=26,w+' '+k+' '+JSON.stringify(r));if(k!=='more')assert(r.y<30,k+' y '+r.y);assert.deepEqual([r.hit,r.cut],[[],false],w+' '+k+' '+JSON.stringify(r))
   if(w===390){await p.locator('.aeHead:visible').last().click();assert(await p.evaluate("$('ask').open"),k);await p.evaluate("$('ask').close()")}}
  await p.context().close()}
 p=await open(1366,800);await p.evaluate("$('ask').close();tool(3)");await p.waitForTimeout(100);assert.equal(await p.locator('.aeHead:visible').count(),0,'already in the sidebar')
 assert.deepEqual(err,[]);await b.close();console.log('All dose and header checks passed · '+shown+' drugs')
})().catch(e=>{console.log('FAIL',e.stack.slice(0,900));process.exit(1)})
