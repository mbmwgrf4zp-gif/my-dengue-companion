// Night on the ward: the numbers against the limits printed in Appendix 10, then every patient played on every kind of screen. Needs PLAYWRIGHT and pdftotext.
const fs=require('fs'),path=require('path'),cp=require('child_process'),http=require('http'),assert=require('assert/strict')
const root=path.join(__dirname,'..'),shots=process.env.SHOTS
let n=0;const ok=(x,m)=>{n++;assert(x,m)}
const pages=cp.execFileSync('pdftotext',['-layout',path.join(root,'dist/cpg-2026.pdf'),'-'],{maxBuffer:1e8}).toString().split('\f').map(t=>t.replace(/\s+/g,' ').replace(/[’‘]/g,"'")),pg=p=>pages[p+21]
for(const t of ['if >24 please INFORM DR','INFORM DR IF PP <30','INFORM DR IF MAP<65','PR< 50 OR > 120','INFORM IF PR>SBP','≤95% INFORM DR'])ok(pg(113).includes(t),'Appendix 10: '+t)
const src={razif:[12,'narrow pulse pressure'],salmah:[55,'A drop in HCT without clinical improvement despite adequate fluid'],hashim:[76,'It may signify relative hypotension and early shock'],kumar:[37,'intravenous fluids should be progressively reduced or discontinued to avoid fluid overload']}
for(const [k,[p,t]] of Object.entries(src))ok(pg(p).includes(t),k+' p.'+p)
ok(pg(76).includes('can mask tachycardia'),'beta-blocker, p. 76')
const {chromium}=require(process.env.PLAYWRIGHT),type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.webmanifest':'application/json'}
;(async()=>{
 const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0],f=path.join(root,'dist',u==='/'?'index.html':u);if(!fs.existsSync(f)){r.statusCode=404;return r.end()}r.setHeader('content-type',type[path.extname(f)]||'application/octet-stream');r.end(fs.readFileSync(f))}).listen(0)
 const url='http://127.0.0.1:'+srv.address().port+'/',b=require('./no-gate.cjs')(await chromium.launch()),errs=[]
 const open=async o=>{const c=await b.newContext({serviceWorkers:'block',...o}),p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(url);await p.evaluate('learnV3.open()');await p.waitForTimeout(60);await p.evaluate("learnV3.show('practise')");await p.waitForTimeout(60);await p.click('.nwDoor');return p}
 const p0=await open({viewport:{width:390,height:844}})
 const beds=await p0.evaluate(()=>nightWard.test.beds)
 // Limits worked out here again, on their own.
 const calls=(x,i)=>{const [s,d]=x.bp[i].split('/').map(Number);return x.rr[i]>24||s-d<30||(s+2*d)/3<65||x.pr[i]<50||x.pr[i]>120||x.pr[i]>s||x.sp[i]<=95}
 const L={razif:3,mei:-1,salmah:3,hashim:4,kumar:3}
 for(const x of beds){
  for(const k of ['temp','rr','bp','pr','sp','crt','hand','hct','ur'])ok(x[k].length===5,x.id+' '+k)
  const l=[0,1,2,3,4].findIndex(i=>calls(x,i));ok(l===L[x.id]&&await p0.evaluate(id=>nightWard.test.limitAt(nightWard.test.beds.find(b=>b.id===id)),x.id)===l,x.id+' limit at '+l)
  for(let i=l;l>=0&&i<5;i++)ok(calls(x,i),x.id+' stays past the limit')
  if(l>=0){ok(x.first[0]<l,'a change comes before the limit: '+x.id);ok(x.keys.length===5&&x.less.length===3,x.id+' facts')}
 }
 assert.deepEqual(await p0.evaluate(()=>nightWard.test.limits.map(l=>l[0])),['Respiratory rate above 24','Pulse pressure below 30','MAP below 65','Pulse below 50','Pulse above 120','Pulse higher than the systolic BP','SpO₂ 95% or less'])
 const fits=async(p,w)=>{const x=await p.evaluate(()=>{const d=$('learnV3'),box=d.querySelector('.learnPage');return {o:[d.scrollWidth-d.clientWidth,box.scrollWidth-box.clientWidth],cut:[...box.querySelectorAll('td,th,button,h3,h4')].filter(e=>e.offsetParent&&!e.classList.contains('vh')&&!e.closest('.nwGraph')&&e.scrollWidth>e.clientWidth+1).map(e=>e.textContent),small:[...box.querySelectorAll('button,summary')].filter(e=>e.offsetParent&&e.offsetHeight<44).map(e=>e.textContent),tiny:[...box.querySelectorAll('*')].filter(e=>e.offsetParent&&[...e.childNodes].some(c=>c.nodeType===3&&c.data.trim())&&parseFloat(getComputedStyle(e).fontSize)<13&&!e.classList.contains('vh')).map(e=>e.textContent)}});ok(x.o.every(v=>v<=0)&&!x.cut.length&&!x.small.length&&!x.tiny.length,w+' '+JSON.stringify(x))}
 const sum=async(p,wrong)=>{const r=await p.evaluate(()=>{const {run,pp}=nightWard.test;return [pp(run.x,run.at),run.opts]});ok(new Set(r[1]).size===3&&r[1].every(o=>o>0),'three sums');if(wrong){await p.click('.nwPick button:text-is("'+r[1].find(o=>o!==r[0])+'")');ok(/Take the diastolic from the systolic/.test(await p.innerText('#nwSay')),'shows the sum');ok(!await p.locator('.nwGo').count(),'no buttons yet')}ok((await p.locator('.nwChart .pp .nwNow').innerText())==='?','not told before the answer');await p.click('.nwPick button:text-is("'+r[0]+'")');ok((await p.locator('.nwChart .pp .nwNow').innerText()).startsWith(r[0]),'then filled in')}
 // Play one patient. at = the reading to call on, or null.
 const play=async(p,x,at,w,good=true)=>{
  await p.evaluate(id=>nightWard.start(id),x.id)
  for(let i=0;i<5;i++){
   await fits(p,w+' '+x.id+' ask '+i);await sum(p,i===1);await fits(p,w+' '+x.id+' '+i)
   if(i)await p.waitForTimeout(40);if(i)ok(await p.evaluate(()=>{const n=[...document.querySelectorAll('.footBar')].find(b=>b.offsetHeight);return document.querySelector('.nwDo').getBoundingClientRect().bottom<=(n&&innerWidth<1024?n.getBoundingClientRect().top:innerHeight)}),w+' buttons clear of the bottom bar')
   const red=await p.locator('.nwChart .nwCall').count();ok(!!red===calls(x,i),x.id+' '+i+' red only at a limit')
   if(at===i){await p.click('text=Call the MO now');break}
   await p.click('.nwGo button:last-child')
  }
  if(at!==null&&x.keys.length){
   const list=await p.evaluate('nightWard.test.run.list');ok(await p.locator('.nwFacts button').count()===8,'eight to choose from');await fits(p,w+' call '+x.id)
   await p.click('.nwMake');ok(await p.isVisible('.nwFacts'),'needs five')
   const want=good?x.keys:[...x.less,...x.keys.slice(0,2)];for(const k of want)await p.locator('.nwFacts button').nth(list.indexOf(k)).click()
   ok(await p.locator('.nwFacts [aria-pressed=true]').count()===5,'five picked');await p.locator('.nwFacts [aria-pressed=false]').first().click();ok(await p.locator('.nwFacts [aria-pressed=true]').count()===5,'never six')
   await p.click('.nwMake');ok((await p.innerText('.nwResult')).includes('Your call: '+(good?5:2)+' of 5'),'score')
   ok(!/undefined|NaN|null/.test(await p.innerText('.nwResult')),'clean words')
  }
  const head=await p.innerText('#qHead'),l=L[x.id]
  ok(l<0?at===null?/No call needed/.test(head):/You called/.test(head):at===null?/Nobody called/.test(head):at>l?/late/.test(head):at<l&&at>=x.first[0]?/Good catch/.test(head):/^You called at/.test(head),x.id+' '+at+' '+head)
  await p.evaluate("document.querySelectorAll('.nwLimits').forEach(d=>d.open=true)");await fits(p,w+' result '+x.id)
  ok(!await p.locator('#learnV3 .learnPage .bug').count(),'no mascot on the ward');return head
 }
 for(const [width,height] of [[320,640],[390,844],[820,1180],[1280,800],[1920,1080]]){
  const p=await open({viewport:{width,height}}),before=await p.evaluate('JSON.stringify(v)');await fits(p,'list '+width)
  for(const x of beds)await play(p,x,width===820?null:width===1280?4:L[x.id]<0?width===390?null:2:L[x.id]-(width===320?1:0),width,width!==1280)
  await p.click('text=All five done');ok(await p.locator('.practiseRow b:text-is("Done")').count()===5,'five done');ok(await p.evaluate('JSON.stringify(v)')===before,'real session untouched');ok(await p.evaluate('localStorage.length')===0,'nothing saved')
  await p.click('.learnBack');ok(/5 of 5 patients done/.test(await p.innerText('.nwDoor')),'door counts');await p.context().close()
 }
 // Every patient at every call time says something true.
 for(const x of beds)for(const at of [0,1,2,3,4,null])await play(p0,x,at,'all',at!==2)
 // Back, the phone's own back, and Back to the chart.
 await p0.evaluate("nightWard.start('razif')");await sum(p0);await p0.click('text=Call the MO now');await p0.click('.nwBack');ok(await p0.isVisible('.nwGo'),'back to the chart');await p0.click('.learnBack');ok(await p0.isVisible('.nwUp,.practiseRow'),'back to the beds')
 await p0.click('.practiseRow >> nth=0');await p0.goBack();await p0.waitForTimeout(150);ok(await p0.locator('.practiseRow').count()===5,'phone back leaves the patient')
 {const p=await open({viewport:{width:390,height:844}});await p.focus('.practiseRow');await p.keyboard.press('Enter');for(let i=0;i<3;i++)await p.keyboard.press('Tab');ok(await p.evaluate("!!document.activeElement.closest('.nwPick')"),'keyboard reaches the sums');await p.context().close()}
 if(shots){const p=await open({viewport:{width:390,height:844},deviceScaleFactor:2}),s=(k,f)=>p.waitForTimeout(550).then(()=>p.screenshot({path:shots+'/'+k+'.png'}));await s('list')
  const full=async k=>{await p.waitForTimeout(550);const h=await p.evaluate("$('learnV3').scrollHeight");await p.setViewportSize({width:390,height:h});await p.screenshot({path:shots+'/'+k+'.png'});await p.setViewportSize({width:390,height:844})}
  await p.evaluate("nightWard.start('razif')");for(let i=0;i<3;i++){await sum(p);await p.click('.nwGo button:last-child')}await s('ask');await sum(p);await s('told');await p.click('text=Call the MO now');await s('call')
  for(const x of beds){await play(p,x,L[x.id]<0?null:L[x.id],'shot');await p.mouse.move(0,0);await p.evaluate("document.querySelectorAll('.nwLimits').forEach(d=>d.open=false)");await full('r-'+x.id)}
  await p.evaluate("nightWard.leave();learnV3.show('practise')");await s('hub')
  await p.setViewportSize({width:1280,height:800});await p.evaluate("nightWard.start('hashim')");await sum(p);await s('desk')
  await p.setViewportSize({width:320,height:640});await p.evaluate("nightWard.start('hashim')");for(let i=0;i<4;i++){await sum(p);await p.click('.nwGo button:last-child')}await s('small')}
 assert.deepEqual(errs,[]);await b.close();srv.close();console.log('Night on the ward: '+n+' checks passed.')
})().catch(e=>{console.error(e);process.exit(1)})
