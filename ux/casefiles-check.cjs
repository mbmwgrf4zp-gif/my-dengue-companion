// The case files: every scene held to the CPG page it names, every sum worked out again, every page of the working CPG used, and all 13 files played. Needs PLAYWRIGHT and pdftotext.
const fs=require('fs'),path=require('path'),cp=require('child_process'),assert=require('assert/strict')
const root=path.join(__dirname,'..'),D=path.join(root,'dist'),pdf=path.join(D,'cpg-2026.pdf');let n=0;const ok=(x,m)=>{n++;assert(x,m)}
const clean=t=>t.replace(/\s+/g,' ').replace(/[’‘]/g,"'").replace(/ﬁ/g,'fi').replace(/ﬂ/g,'fl'),read=o=>cp.execFileSync('pdftotext',[...o,pdf,'-'],{maxBuffer:1e8}).toString().split('\f').map(clean),A=read(['-layout']),B=read([]),roman={xiv:18,xv:19,xvi:20,xvii:21},ix=p=>roman[p]??p+21
const C=new Function(fs.readFileSync(path.join(D,'casedata.js'),'utf8')+';return caseFiles')()
const {chromium}=require(process.env.PLAYWRIGHT)
// Sums worked out again here, each from the page named.
// 1 Jan 2027: scenes were added to every file, so the scene numbers moved. Every value below is unchanged; only which scene it belongs to has.
const sums={razif:{2:(48-40)/40*100,3:(122-70)-(110-72)},hidayah:{3:(42-35)/35*100},mariam:{5:90*24+50*50},lim:{3:(i=>i+.4*(92-i))(50+.91*13)},salmah:{6:10*64},kumar:{3:40+20+50,5:2900+1300+300},vincent:{5:(53-50)/50*100},rajan:{5:88/.8/34,6:1+3+2+4+2},amir:{5:10*1.8}}
;(async()=>{
 ok(Object.keys(C).length===13,'13 files');const used=new Set(),names=new Set();let longest=0,ones=0
 for(const [id,c] of Object.entries(C)){
  // 1 Jan 2027: files are story-led, 6 to 12 scenes, so the length is no longer fixed at six.
  ok(c.sc.length>=6&&c.sc.length<=12&&c.title&&/^(Encik|Puan|Cik|Nenek) .+, \d\d$/.test(c.who),id);names.add(c.who)
  ok(new Set(c.sc.map(s=>s.k)).size>=3,'at least three kinds of task '+id)
  c.sc.forEach((s,i)=>{const w=id+' '+(i+1)
   for(const [p,t] of s.p){used.add(p);if(t)ok(A[ix(p)].includes(clean(t))||B[ix(p)].includes(clean(t)),w+' p. '+p+': '+t)}
   // 2 Jan 2027, owner's decision: no upper limit on an explanation. The cap was never his rule; it was invented here
   // in 2.30 and it cost real teaching text. Only the floor stays, to catch an explanation that was left empty.
   ok(s.p.length&&s.why.length>30,w+' length '+s.s.length+' '+s.why.length)
   for(const g of [s.pic,s.after])ok(!g||fs.existsSync(path.join(D,'cpg-'+g+'.webp')),w+' '+g)
   // 2 Jan 2027, owner's decision: dopamine and sodium bicarbonate are clinical decisions, not banned words.
   // The ban was invented here in 2.30 and never asked for. It contradicted the rest of the app, which teaches
   // both, and it cost a correct scene on the pH 7.20 threshold. Only the dash check remains; that one is style.
   ok(!/[–—]/.test(JSON.stringify([s.w,s.s,s.q,s.why,s.a,s.f,s.no,s.yes])),w+' wording')
   if(s.k==='num'){const v=sums[id]?.[i+1];ok(v!==undefined&&v>=(s.lo??s.a-.01)&&v<=(s.hi??s.a+.01)&&s.a>=(s.lo??s.a)&&s.a<=(s.hi??s.a),w+' sum '+v+' '+s.a)}
   if(s.k==='one'){ok(s.a.length===3&&s.a.slice(1).every(o=>o.length===2&&o[1].length>15),w);const L=[s.a[0].length,...s.a.slice(1).map(o=>o[0].length)];ones++;longest+=L[0]===Math.max(...L)}
   if(s.k==='many')ok(s.yes.length>=3&&s.no.length===2+(s.no.length>2)&&s.no.every(o=>o.length===2),w)
   if(s.k==='order')ok(s.steps.length>=4&&new Set(s.steps).size===s.steps.length,w)
   if(s.k==='form')ok(s.f.length>=2&&s.f.every(([l,r,x])=>l&&r&&x.length>=2&&new Set([r,...x]).size===x.length+1),w)
   if(s.t){ok(s.t.every(r=>r.length===s.t[0].length),w+' table');const row=k=>s.t.find(r=>r[0]===k);const bp=row('BP'),pp=row('Pulse pressure');if(bp&&pp)bp.slice(1).forEach((b,j)=>{const [x,y]=b.split('/').map(Number);ok(x-y===+pp[j+1],w+' pulse pressure '+b)})}
  })}
 ok(names.size===13,'13 different patients');ok(longest<=ones*.5,'right one is longest '+longest+' of '+ones)
 // Every page a clinician acts on: the algorithms, chapters 1 to 12, discharge, audit and the appendices.
 const want=[...Object.keys(roman),...Array.from({length:86},(_,i)=>i+2),...Array.from({length:18},(_,i)=>i+100)];const miss=want.filter(p=>!used.has(p));ok(!miss.length,'pages not used: '+miss);
 const b=require('./no-gate.cjs')(await chromium.launch()),errs=[]
 for(const [width,height] of [[320,640],[390,844],[820,1180],[1280,800]]){
  const p=await (await b.newContext({viewport:{width,height},reducedMotion:'reduce'})).newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+D+'/index.html');await p.evaluate("learnV3.open();learnV3.show('practise')")
  // Each page belongs to one place on the road, and every place counts from nothing to everything.
  if(width===390){const x=await p.evaluate(()=>{const T=taman.places,B=nightWard.test.book,has=(l,q)=>l.some(([a,z])=>typeof q==='string'?q===a:q>=a&&q<=(z??a));return {n:B.map(q=>T.flatMap(t=>t.ch).filter(([,l])=>has(l,q)).length),bad:B.filter(q=>T.flatMap(t=>t.ch).filter(([,l])=>has(l,q)).length!==1),beds:T.flatMap(t=>t.beds),none:nightWard.test.share([[2,117]],new Set()),pics:Object.values(caseFiles).flatMap(c=>c.sc.flatMap(s=>[s.pic,s.after])).filter(g=>g&&!learnV3.figure(g))}})
   ok(!x.bad.length,'one place each: '+x.bad);ok(new Set(x.beds).size===14,'14 beds on the road');ok(x.none[0]===0&&x.none[1]>90,'counts');ok(!x.pics.length,'named '+x.pics)}
  const look=async w=>{const x=await p.evaluate(()=>{const d=document.getElementById('learnV3'),q=d.querySelector('.learnPage');return {o:[d.scrollWidth-d.clientWidth,q.scrollWidth-q.clientWidth],cut:[...q.querySelectorAll('td,th,button,h3,h4,legend,li')].filter(e=>e.offsetParent&&!e.matches('.vh,.cfPic')&&e.scrollWidth>e.clientWidth+1).map(e=>e.textContent),table:[...q.querySelectorAll('.cfTable')].some(t=>t.scrollWidth>t.clientWidth+1),small:[...q.querySelectorAll('button,summary')].filter(e=>e.offsetParent&&e.offsetHeight<44).map(e=>e.textContent),bug:q.querySelectorAll('.kin,.bug').length,bad:/undefined|NaN|null|\[object/.test(q.innerText)}});ok(x.o.every(v=>v<=0)&&!x.cut.length&&!x.table&&!x.small.length&&!x.bug&&!x.bad,width+' '+w+' '+JSON.stringify(x))}
  const ids=Object.keys(C)
  for(const id of ids){
   await p.evaluate(i=>nightWard.open(i,true),id)
   // 1 Jan 2027: files are no longer all six scenes, so play every scene this file has.
   for(let i=0;i<C[id].sc.length;i++){const s=C[id].sc[i],w=id+' '+(i+1),slip=(i+ids.indexOf(id))%2
    ok(await p.innerText('.caseFile h3')===s.w&&!await p.locator('.cfWhy').count(),w+' asks first');await look(w)
    if(s.k==='one'){const by=async t=>p.locator('.cfOpt').nth(await p.evaluate(t=>caseFile.run.t.opts.findIndex(o=>o[0]===t),t)).click();if(slip){await by(s.a[1][0]);ok((await p.innerText('.cfOpt.no')).includes(s.a[1][1])&&!await p.locator('.cfWhy').count(),w+' says why, then try again');await by(s.a[2][0]);await look(w+' slipped')}await by(s.a[0])}
    if(s.k==='many'){const tap=async t=>p.locator('.cfOpt').nth(await p.evaluate(t=>caseFile.run.t.opts.findIndex(o=>o[0]===t),t)).click();if(slip){await tap(s.no[0][0]);await tap(s.yes[0]);await p.click('.cfCheck');ok((await p.innerText('.cfSay')).includes((s.yes.length-1)+' more to find')&&(await p.innerText('.cfOpt.no')).includes(s.no[0][1]),w+' more to find');for(const y of s.yes.slice(1))await tap(y)}else for(const y of s.yes)await tap(y);await p.click('.cfCheck')}
    if(s.k==='order'){const tap=async t=>p.locator('.cfOpt').nth(await p.evaluate(t=>caseFile.run.t.opts.indexOf(t),t)).click();if(slip){await tap(s.steps[2]);ok(/Something comes first/.test(await p.innerText('.cfOpt.no')),w)}for(const x of s.steps)await tap(x)}
    if(s.k==='num'){await p.fill('#cfNum','abc');await p.click('.cfCheck');ok(!await p.locator('.cfWhy').count()&&await p.evaluate('caseFile.run.t.slip')===false,w+' letters do not count');if(slip){await p.fill('#cfNum','999999');await p.press('#cfNum','Enter');ok((await p.innerText('.cfSay')).includes(s.tip),w+' tip');await p.fill('#cfNum','888888');await p.click('.cfCheck');await look(w+' slipped');if(i%2)await p.click('.cfTell');else{await p.fill('#cfNum',s.a.toLocaleString('en'));await p.click('.cfCheck')}}else{await p.fill('#cfNum',String(s.a));await p.click('.cfCheck')}}
    if(s.k==='form'){for(let j=0;j<s.f.length;j++){const pick=async t=>p.locator('#cfForm fieldset').nth(j).locator('button').nth(await p.evaluate(([j,t])=>caseFile.run.t.opts[j][1].indexOf(t),[j,t])).click();if(slip&&j===1){await pick(s.f[j][2][0]);ok(/Not that one/.test(await p.locator('#cfForm fieldset').nth(j).innerText()),w+' not that one');await look(w+' slipped')}await pick(s.f[j][1])}}
    ok((await p.innerText('.cfWhy')).startsWith(slip?s.k==='num'&&i%2?'The answer is':'Right this time.':'Right first time.'),w+' '+slip);ok(await p.locator('.cfCites .cite').count()===new Set(s.p.map(x=>x[0])).size,w+' pages');ok(await p.evaluate(()=>document.activeElement.classList.contains('cfGo')),w+' focus moves on')
    if(s.after){await p.click('.cfMore summary');await p.waitForTimeout(20)}await look(w+' told');await p.click('.cfGo')}
   {const n=C[id].sc.length,txt=await p.innerText('.caseFile'),m=txt.match(/(\d+) of (\d+) right first time/)
   ok(await p.locator('.nwTicks li').count()===n&&!!m&&+m[2]===n&&Math.abs(+m[1]-n/2)<=.5,id+' ends :: '+txt.slice(0,140).replace(/\n/g,' | '))
   ok(!(await p.evaluate('play.files()')).includes(id),'half is not enough');await look(id+' end')
   // 1 Jan 2027: the number that slipped follows the file's length.}
   {const miss=C[id].sc.length-(+m[1]);await p.click('text='+(miss===1?'Play that one':'Play those '+miss));for(let k=0;k<miss;k++){await p.evaluate(()=>{const c=caseFile,{t}=c.run,{s,k}=t;if(k==='one')c.tap(t.opts.findIndex(o=>o[2]));if(k==='many'){t.opts.forEach((o,i)=>{if(o[2])c.tap(i)});c.check()}if(k==='num'){document.getElementById('cfNum').value=String(s.a);c.check()}if(k==='order')s.steps.forEach(x=>c.tap(t.opts.indexOf(x)));if(k==='form')t.opts.forEach(([,o,r],j)=>c.fill(j,o.indexOf(r)))});await p.click('.cfGo')}}}
   ok(/Case closed/.test(await p.innerText('.caseFile'))&&/still hiding/.test(await p.innerText('.caseFile')),id+' closed, bed still to pass');await look(id+' closed')
   await p.evaluate(i=>play.night(i),id);await p.evaluate("nightWard.leave()");ok(await p.evaluate(i=>nightWard.state(i),id)==='caught',id+' caught once the bed is passed')
  }
  // Home: the end of the road, and every page met.
  // 2 Jan 2027: Si Jentik now has bed 14 at the Helipad, the seventh place, so Home is nth=6.
  // This suite plays only the thirteen files in casedata.js, not her public health file, so one of the
  // fourteen is still uncaught here and Cik Aedes does not concede yet.
  await p.click('.tmPlace >> nth=6');await p.waitForSelector('.kinHead');ok(/Catch my whole family/.test(await p.innerText('.placePage'))&&/13 of 14 caught, 13 of (\d+) case files, (\d+) of \2 CPG pages/.test(await p.innerText('.placePage')),'finale '+await p.innerText('.placePage'));
  // Half way: Back keeps the place, and nothing about it is saved.
  await p.evaluate("nightWard.leave();nightWard.open('mei',true)");await p.evaluate(()=>{const {t}=caseFile.run;t.opts.forEach(([,o,r],j)=>caseFile.fill(j,o.indexOf(r)));caseFile.next()});await p.click('.learnBack');ok(await p.isVisible('.placePage')||await p.isVisible('.taman'),'back where it was opened');await p.evaluate("nightWard.open('mei',true)");ok(await p.evaluate('caseFile.run.at')===1,'carries on');
  const raw=JSON.parse(await p.evaluate("localStorage.getItem('dengue-learn')"));ok(Object.keys(raw).every(k=>/^(v|cards|done|read|look|streak|nights|kin|kb|files)$/.test(k))&&raw.files.length===13,'only finished files are saved');
  // Damaged saves are dropped.
  await p.evaluate(()=>localStorage.setItem('dengue-learn',JSON.stringify({v:1,cards:{},done:{},read:[],look:[],streak:0,files:['mei','x',5,'mei',{a:1}]})));await p.goto('about:blank');await p.goto('file://'+D+'/index.html');ok((await p.evaluate('play.files()')).join()==='mei','damaged files dropped')
  // The short questions now come in the quick rounds, with their pictures.
  if(width===390){const kin=await p.evaluate(()=>{const s=new Set();for(let i=0;i<60;i++){learnV3.open();play.quick();for(const id of play.test.run.deck)s.add(id)}return [...s].filter(i=>/^q[a-z]+\d$/.test(i)).length});ok(kin>60,'quick rounds hold them '+kin)
   for(const g of await p.evaluate(()=>Object.entries(kinQ).flatMap(([w,{q}])=>q.map((_,i)=>'q'+w+i)))){await p.evaluate(id=>{const s=play.test.state;s.cards={[id]:[0,0]};play.quick()},g);const t=await p.evaluate(()=>play.test.run.deck[0]);ok(t===g,'due first '+g);const o=await p.evaluate(()=>{const {ask}=play.test,b=ask.b;play.tap(ask.list.indexOf(b.o[0]));const d=document.getElementById('learnV3'),q=d.querySelector('.learnPage');return {pics:q.querySelectorAll('.kinPic').length,want:(b.pic?1:0)+(b.after?1:0),wide:d.scrollWidth-d.clientWidth,bug:q.querySelectorAll('.she').length,grave:/death|died|mortem|mortality|fatal/i.test(b.q+b.right)}});ok(o.pics===o.want&&o.wide<=0&&!(o.grave&&o.bug),g+' '+JSON.stringify(o))}
   await p.evaluate("play.test.state.cards={};play.quick()");for(let i=0;i<6;i++){await p.evaluate(()=>{const {ask}=play.test,b=ask.b;if(ask.k==='one')play.tap(ask.list.indexOf(b.o[0]))});await p.click('.goOn')}ok(/right first time/.test(await p.innerText('.result')),'a round ends')}
  await p.context().close()}
 ok(!errs.length,errs.join());await b.close();console.log('cases ok '+n)
})().catch(e=>{console.error(e);process.exit(1)})
