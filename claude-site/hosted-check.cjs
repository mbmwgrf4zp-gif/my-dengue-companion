// Runs the Claude build in a sandboxed frame without modals, and dist under a sub-path as GitHub Pages serves it.
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert/strict')
const T={js:'text/javascript',css:'text/css',html:'text/html',svg:'image/svg+xml',webp:'image/webp',png:'image/png',pdf:'application/pdf',webmanifest:'application/json'}
const out=path.join(__dirname,'out'),dist=path.join(__dirname,'../dist')
const srv=http.createServer((q,r)=>{let u=q.url.split('?')[0];if(u==='/frame'){r.setHeader('Content-Type','text/html');return r.end('<style>*{margin:0;border:0}iframe{width:100vw;height:100vh;display:block}</style><iframe sandbox="allow-scripts allow-same-origin allow-forms" src="/site/"></iframe>')}
 const [,base,...rest]=u.split('/'),dir={site:out,'my-dengue-companion':dist}[base],f=dir&&path.join(dir,rest.join('/')||'index.html');if(!f||!fs.existsSync(f)){r.statusCode=404;return r.end()}r.setHeader('Content-Type',T[f.split('.').pop()]||'');fs.createReadStream(f).pipe(r)})
srv.listen(0,async()=>{const url='http://localhost:'+srv.address().port,b=require('../ux/no-gate.cjs')(await chromium.launch());let bad=0
 const step=async(n,fn)=>{try{await fn();console.log('PASS',n)}catch(e){bad++;console.log('FAIL',n,e.message.slice(0,500))}}
 for(const [w,h] of [[390,844],[1366,768]]){const c=await b.newContext({viewport:{width:w,height:h},serviceWorkers:'block'}),p=await c.newPage(),err=[],miss=[];p.on('pageerror',e=>err.push(e.message));p.on('response',r=>{if(r.status()>=400&&!r.url().includes('favicon'))miss.push(r.url())});p.on('dialog',()=>err.push('native dialog'))
  await p.goto(url+'/frame');const f=p.frames()[1];await f.waitForSelector('#welcome')
  await step(w+' new patient asks in the page, cancels, then clears',async()=>{
   await f.evaluate("v.kg='60';shell33.start(2);answer(0);shell33.home()")
   const go=w<1024?async()=>{await f.click('#appFoot >> text=More');await f.click('#moreList >> text=New patient')}:async()=>{await f.evaluate('workspace.panel(true)');await f.click('#casePane >> text=New patient')}
   await go();assert(await f.isVisible('#hostAsk'));if(w===390)await p.screenshot({path:process.env.SHOT||'/tmp/ask.png'});await f.click('#hostNo');assert.equal(await f.evaluate('v.kg'),'60')
   if(w<1024)await f.click('#moreList >> text=New patient');else await go()
   await Promise.all([f.waitForNavigation(),f.click('#hostYes')]);await f.waitForSelector('#welcome');assert.equal(await f.evaluate("v.kg===undefined&&current==='start'"),true)})
  await step(w+' start new assessment asks, then restarts',async()=>{await f.evaluate('shell33.start(2);answer(0);shell33.home()');await f.click('text=Start new assessment');assert.equal(await f.evaluate('current'),'@dInitial');await f.click('#hostYes');assert.notEqual(await f.evaluate('current'),'@dInitial');assert(!await f.isVisible('#hostAsk'))
   await f.evaluate('shell33.home()');await f.click('.shockNow');await f.click('.jKey >> nth=0');assert(await f.isVisible('#hostAsk'),'must ask again next time');await f.click('#hostNo')})
  await step(w+' warning messages are shown',async()=>{await f.evaluate("alert('Check volume and event time.')");assert.match(await f.innerText('#hostAsk'),/Check volume/);await f.click('#hostYes')})
  await step(w+' guideline opens at the linked page',async()=>{await f.evaluate("showInfo('sourcesApp')");await f.click('.jumpPage >> nth=2');assert.equal(await f.inputValue('#cpgNo'),'21');await f.waitForFunction(()=>document.getElementById('cpgPage').naturalWidth>1000);if(w===390)await p.screenshot({path:'/tmp/reader.png'})
   await f.click('#cpgNext');assert.equal(await f.inputValue('#cpgNo'),'22');assert(await f.evaluate('document.getElementById("cpgView").scrollWidth<=innerWidth'));await f.click('#cpgDone');assert(!await f.isVisible('#pdfOfflineBtn44'));await f.click('#sourcesApp button >> text=Back')})
  await step(w+' dose calculates',async()=>{await f.evaluate("shell33.start(2)");if(await f.isVisible('#hostAsk'))await f.click('#hostYes');await f.evaluate("restart();shell33.start(2);answer(0)");await f.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)");await f.fill('[data-weight44=kg]','60');assert.match(await f.innerText('.dose'),/1200 mL|20 mL\/kg/)})
  await step(w+' no errors or missing files',async()=>{assert.deepEqual(err,[]);assert.deepEqual(miss,[])});await c.close()}
 await step('GitHub Pages path: loads, caches, works offline',async()=>{const c=await b.newContext(),p=await c.newPage();await p.goto(url+'/my-dengue-companion/');await p.evaluate('navigator.serviceWorker.ready.then(()=>1)');await p.waitForTimeout(800);await p.reload();await c.setOffline(true);await p.reload();assert(await p.isVisible('text=Which phase?'));await c.close()})
 await b.close();srv.close();process.exitCode=bad?1:0})
