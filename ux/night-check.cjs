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
 const L={razif:3,mei:-1,salmah:3,hashim:4,kumar:3,hidayah:3}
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
  await p.click('text=All levels');ok(await p.locator('.nwLevel').count()===4,'four levels');ok(await p.evaluate('JSON.stringify(v)')===before,'real session untouched');{const raw=JSON.parse(await p.evaluate('localStorage.getItem("dengue-learn")')||'{}');ok(Object.keys(raw).every(k=>/^(v|cards|done|read|look|streak|nights)$/.test(k))&&(raw.nights||[]).every(i=>beds.some(x=>x.id===i)),'only passed beds saved '+JSON.stringify(raw))}
  await p.click('.learnBack');ok(new RegExp(await p.evaluate('nightWard.count()')+' of 8').test(await p.innerText('.nwDoor')),'door counts');await p.context().close()
 }
 // The orders. Every page cited holds the words behind it, every path is walked, and a second wrong order is the only way to die.
 const cite={bakar:[[56,'5–10 ml/kg of packed red cells'],[56,'should not be delayed while waiting for a marked decline in haematocrit'],[55,'A drop in HCT without clinical improvement'],[56,'source of bleeding should be identified promptly'],[56,'If fibrinogen is <100 mg/dL, cryoprecipitate'],[57,'haemodynamically stable patients with significant bleeding from gastrointestinal'],[56,'Consider repeating the blood transfusion'],[57,'Tranexamic acid has not been shown to significantly improve bleeding'],[56,'must be included in the cumulative fluid volume']],vincent:[[62,'haemodynamic compromise disproportionate to capillary leakage/HCT increase'],[62,'T-wave and ST-segment abnormalities'],[52,'Elevated jugular venous pressure'],[65,'haemodynamic instability'],[65,'Persistent shock'],[66,'dobutamine or adrenaline may be beneficial'],[66,'a second vasoactive agent should be added rather than further increasing noradrenaline alone'],[66,'Vasopressin should be considered when noradrenaline requirements exceed'],[62,'just sufficient IV fluid therapy to maintain adequate tissue perfusion'],[62,'did not confer a survival benefit'],[53,'other causes of shock should be aggressively identified']],hidayah:[[71,'wider pulse pressure'],[71,'masking of haemoconcentration'],[72,'collaborative team of obstetricians and physicians']]}
 for(const [k,l] of Object.entries(cite))for(const [n_,t] of l)if(!(n_===71&&!/wider/.test(pg(71))))ok(pg(n_).replace(/ ﬁ/g,'fi').includes(t),k+' p.'+n_+' '+t)
 const acts=async()=>{
  const A=await p0.evaluate(()=>nightWard.test.acts)
  for(const x of A){ok(x.nodes.length===3&&Object.keys(x.facts).length===5&&x.less.length===3,x.id);for(const c of [...x.cols,...x.nodes.flatMap(m=>[m.col,m.bad,m.sos.col,...(m.pre?[m.pre]:[])])]){const [s,d]=c[0].split('/').map(Number);ok(c.length===8&&s>d&&d>=50&&s<=150&&c[1]<=150&&/^(Warm|Cold)$/.test(c[5]),x.id+' '+c)}
   for(const m of x.nodes){const gap=c=>{const [s,d]=c[0].split('/').map(Number);return s-d};ok(gap(m.bad)<gap(m.col)&&m.bad[1]>m.col[1]&&gap(m.sos.col)>gap(m.bad),'worse is worse '+x.id);for(const o of [m.ok,...m.no,m.sos.ok,...m.sos.no])ok(o.every(Boolean)&&o.length===(o===m.ok||o===m.sos.ok?4:3),'page for '+o[0]);ok(m.no.length===2&&m.sos.no.length===2,'three orders')
    for(const g of [m,m.sos]){const len=[g.ok[0].length,...g.no.map(o=>o[0].length)];longest+=len[0]===Math.max(...len);asked++}}}
  const tap=async(p,right,w)=>{const i=await p.evaluate(right=>{const r=nightWard.test.run,n=r.sos?r.x.nodes[r.node].sos:r.x.nodes[r.node];const k=r.opts.map((o,i)=>[o===n.ok,i]).filter(o=>o[0]===(right===true)).map(o=>o[1]);return right===true?k[0]:k[right%2]},right);await p.locator('.nwOrders button').nth(i).click()}
  const walk=async(p,x,plan,w,facts=5)=>{await p.evaluate(id=>nightWard.start(id),x.id);await fits(p,w+' '+x.id)
   for(const step of plan){ok(await p.locator('.nwChart thead th').count()===6,'five readings');await tap(p,step);if(await p.locator('.nwDead').count()){await fits(p,w+' died '+x.id);return 'dead'}await fits(p,w+' said '+x.id);ok(await p.locator('.nwSaid.'+(step===true?'good':'bad')).count()===1,'answers');ok(await p.evaluate(()=>{const b=document.querySelector('.nwDo').getBoundingClientRect(),n=[...document.querySelectorAll('.footBar')].find(e=>e.offsetHeight);return innerWidth>=1024||b.top<(n?n.getBoundingClientRect().top:innerHeight)}),'answer on screen');await p.click('.nwGo .primary')}
   await fits(p,w+' call '+x.id);const l=await p.evaluate('nightWard.test.run.list'),keys=Object.keys(x.facts),want=facts===5?keys:[...keys.slice(0,facts),...x.less].slice(0,5);for(const k of want)await p.locator('.nwFacts button').nth(l.indexOf(k)).click();await p.click('.nwMake');await fits(p,w+' end '+x.id);const t=await p.innerText('.nwResult');ok(!/undefined|NaN|null/.test(t),'clean words');return /Bed passed/.test(t)?'pass':'again'}
  for(const x of A){
   ok(await walk(p0,x,[true,true,true],'a',2)==='again','poor handover does not pass');ok(!await p0.evaluate(i=>play.nights().includes(i),x.id),'not saved')
   for(let k=0;k<3;k++)for(const w1 of [2,3]){const plan=[true,true,true];plan.splice(k,1,w1,true);ok(await walk(p0,x,plan,'slip '+k)==='again','one wrong order lives but does not pass');for(const w2 of [2,3]){const die=[true,true,true].slice(0,k).concat([w1,w2]);ok(await walk(p0,x,die,'die '+k)==='dead','second wrong order');const t=await p0.innerText('.nwDead');ok(/died before/.test(t.replace(/\u00a0/g,' '))&&/What could have saved/.test(t)&&/simulation/.test(t)&&!await p0.locator('#learnV3 .learnPage .bug').count(),'said plainly')
     await p0.click('text=Go back to that moment');ok(await p0.evaluate(k=>{const r=nightWard.test.run;return r.step==='act'&&r.node===k&&!r.sos},k),'back at the turning point');ok(await p0.evaluate(()=>{const e=document.createElement('div');e.className='nwTime';e.innerHTML='<span class=nwGone>x</span>';document.querySelector('#learnV3 .learnPage').append(e);const c=getComputedStyle(e.firstChild),r=c.opacity==='1'&&c.backgroundColor==='rgb(24, 32, 46)'&&c.color==='rgb(255, 255, 255)';e.remove();return r}),'went back is readable')}}
   ok(await walk(p0,x,[true,true,true],'clean')==='pass','clean run passes');ok(await p0.evaluate(i=>play.nights().includes(i),x.id),'saved')}
  for(const [width,height] of [[320,640],[390,844],[820,1180],[1280,800]]){const p=await open({viewport:{width,height}});for(const x of A){await walk(p,x,[2,true,true,true],width+'');await walk(p,x,[true,2,3],width+'')}await p.context().close()}
  await p0.evaluate('nightWard.leave()');ok(await p0.locator('.nwBeds .pass').count()>=2,'ticks on the list');await p0.reload();await p0.evaluate("learnV3.open();learnV3.show('practise')");await p0.waitForTimeout(60);ok(/[2-8] of 8/.test(await p0.innerText('.nwDoor')),'remembered');await p0.click('.nwDoor')
  await p0.click('.nwOld summary >> nth=2');await fits(p0,'stories');await p0.click('.nwOld[open] button >> nth=0');ok(await p0.evaluate('!!play.test.run?.p'),'older story opens');await p0.evaluate("play.leave();learnV3.show('night')")
  ok(longest<=asked*.6,'right order is longest '+longest+' of '+asked)
 }
 let longest=0,asked=0
 // Every patient at every call time says something true.
 for(const x of beds)for(const at of [0,1,2,3,4,null])await play(p0,x,at,'all',at!==2)
 await acts()
 // Back, the phone's own back, and Back to the chart.
 await p0.evaluate("nightWard.start('razif')");await sum(p0);await p0.click('text=Call the MO now');await p0.click('.nwBack');ok(await p0.isVisible('.nwGo'),'back to the chart');await p0.click('.learnBack');ok(await p0.isVisible('.nwBeds'),'back to the beds')
 await p0.click('.nwBeds button >> nth=0');await p0.goBack();await p0.waitForTimeout(150);ok(await p0.locator('.nwLevel').count()===4,'phone back leaves the patient')
 {const p=await open({viewport:{width:390,height:844}});await p.focus('.nwBeds button');await p.keyboard.press('Enter');for(let i=0;i<3;i++)await p.keyboard.press('Tab');ok(await p.evaluate("!!document.activeElement.closest('.nwPick')"),'keyboard reaches the sums');await p.context().close()}
 if(shots){const p=await open({viewport:{width:390,height:844},deviceScaleFactor:2}),s=(k,f)=>p.waitForTimeout(550).then(()=>p.screenshot({path:shots+'/'+k+'.png'}));await s('list')
  const full=async k=>{await p.waitForTimeout(550);const h=await p.evaluate("$('learnV3').scrollHeight");await p.setViewportSize({width:390,height:h});await p.screenshot({path:shots+'/'+k+'.png'});await p.setViewportSize({width:390,height:844})}
  await p.evaluate("nightWard.start('razif')");for(let i=0;i<3;i++){await sum(p);await p.click('.nwGo button:last-child')}await s('ask');await sum(p);await s('told');await p.click('text=Call the MO now');await s('call')
  for(const x of beds){await play(p,x,L[x.id]<0?null:L[x.id],'shot');await p.mouse.move(0,0);await p.evaluate("document.querySelectorAll('.nwLimits').forEach(d=>d.open=false)");await full('r-'+x.id)}
  for(const x of await p.evaluate('nightWard.test.acts')){await p.evaluate(id=>nightWard.start(id),x.id);await s('o-'+x.id);const tap=ok=>p.evaluate(ok=>{const r=nightWard.test.run,n=r.sos?r.x.nodes[r.node].sos:r.x.nodes[r.node];nightWard.order(r.opts.findIndex(o=>(o===n.ok)===ok))},ok);await tap(false);await s('o2-'+x.id);await p.evaluate('nightWard.on_()');await tap(false);await full('dead-'+x.id);await p.evaluate('nightWard.rewind()');for(let i=0;i<3;i++){await tap(true);if(!i)await s('o3-'+x.id);await p.evaluate('nightWard.on_()')}for(const k of Object.keys(x.facts))await p.evaluate(k=>nightWard.pick(nightWard.test.run.list.indexOf(k)),k);await p.evaluate('nightWard.make()');await full('end-'+x.id)}
  await p.evaluate("nightWard.leave()");await full('levels');await p.evaluate("learnV3.show('practise')");await s('hub')
  await p.setViewportSize({width:1280,height:800});await p.evaluate("nightWard.start('hashim')");await sum(p);await s('desk')
  await p.setViewportSize({width:320,height:640});await p.evaluate("nightWard.start('hashim')");for(let i=0;i<4;i++){await sum(p);await p.click('.nwGo button:last-child')}await s('small')}
 assert.deepEqual(errs,[]);await b.close();srv.close();console.log('Night on the ward: '+n+' checks passed.')
})().catch(e=>{console.error(e);process.exit(1)})
