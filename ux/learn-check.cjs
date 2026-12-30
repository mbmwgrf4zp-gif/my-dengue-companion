// Learn by doing: every item against the guideline PDF, then the pages themselves. Needs PLAYWRIGHT and pdftotext.
const fs=require('fs'),path=require('path'),cp=require('child_process'),http=require('http'),assert=require('assert/strict')
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,'dist',f),'utf8')
const D=new Function(read('stories.js')+';return {cpgMap,recallCards,theSeventeen,shockOrNot,patients,patientGroups}')()
let n=0;const ok=(x,m)=>{n++;assert(x,m)}
// ---- content ----
const text=a=>cp.execFileSync('pdftotext',[...a,path.join(root,'dist/cpg-2026.pdf'),'-'],{maxBuffer:1e8}).toString().split('\f')
const norm=s=>s.replace(/\s+/g,' ').replace(/[’‘]/g,"'").toLowerCase(),A=text(['-layout']).map(norm),B=text([]).map(norm)
const pdfPage=p=>typeof p==='string'?18+['xiv','xv','xvi','xvii'].indexOf(p)+1:p+22
const onPage=(p,e)=>A[pdfPage(p)-1]?.includes(norm(e))||B[pdfPage(p)-1]?.includes(norm(e))
const secs=D.cpgMap.flatMap(x=>x[1]),ids=D.recallCards.map(c=>c[0]),P=D.patients
ok(new Set(ids).size===ids.length,'card ids unique')
for(const [id,q,right,wrong,why,p,e] of D.recallCards){ok(onPage(p,e),'card '+id+' p.'+p+': '+e);ok(secs.some(s=>s[0]===id.slice(0,3)),id);ok(wrong.length===2&&new Set([right,...wrong]).size===3&&q&&why,id)}
for(const s of secs)ok(ids.filter(i=>i.startsWith(s[0])).length>=2,'two cards for '+s[1])
ok(D.theSeventeen.length===17&&new Set(D.theSeventeen).size===17&&D.theSeventeen.every(i=>ids.includes(i)),'17 recommendations')
for(let i=1;i<=17;i++)ok(A.some(t=>new RegExp('recommendations? '+i+'\\b').test(t)),'recommendation '+i+' exists');ok(!A.some(t=>/recommendations? 18\b/.test(t)),'and no 18th')
ok(new Set(P.map(p=>p.id)).size===P.length,'patient ids')
const pp=bp=>{const [s,d]=bp.split('/').map(Number);return s-d}
for(const p of P)p.beats.forEach((b,i)=>{
 const w=p.id+' step '+(i+1);ok(onPage(b.p,b.e),w+' p.'+b.p+': '+b.e);ok([].concat(b.c).every(c=>ids.includes(c)),w)
 ok(b.o?b.o.length===3&&new Set(b.o).size===3:b.pick?b.pick.length>1&&b.x.length>1:b.order?b.order.length>2:b.items.length>2&&b.items.every(x=>x.length===3&&(x[1]===0||x[1]===1)),w)
 // A pulse pressure of 30 or less with a fast pulse is a shock picture. No story may show one and call it anything else.
 if(b.v?.bp&&pp(b.v.bp)<=30&&+b.v.hr>100)ok(/shock/i.test([p.line,b.q,b.w,...(b.o||[]),b.t].join(' '))||p.grave,w+' looks like shock but is not called shock')
})
for(const [t,shock] of D.shockOrNot){const m=t.match(/(\d+)\/(\d+)(?!.*\d+\/\d+)/)||t.match(/(\d+)\/(\d+)/),bps=[...t.matchAll(/(\d{2,3})\/(\d{2,3})/g)].map(x=>x[1]-x[2]);if(shock)ok(Math.min(...bps)<=30,t);else ok(Math.min(...bps)>30,t)}
const longest=P.flatMap(p=>p.beats.filter(b=>b.o)).filter(b=>b.o.slice(1).every(x=>x.length<b.o[0].length)).length,asks=P.flatMap(p=>p.beats.filter(b=>b.o)).length
ok(longest/asks<.4,'the right answer is not given away by its length: '+longest+' of '+asks)
console.log('Content: '+ids.length+' cards, '+P.length+' patients, '+P.reduce((n,p)=>n+p.beats.length,0)+' steps, '+secs.length+' sections. '+n+' checks passed.')
if(process.argv.includes('--content'))process.exit(0)
// ---- pages ----
const {chromium}=require(process.env.PLAYWRIGHT)
const type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.webmanifest':'application/json'}
;(async()=>{
 const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0],f=path.join(root,'dist',u==='/'?'index.html':u);if(!fs.existsSync(f)){r.statusCode=404;return r.end()}r.setHeader('content-type',type[path.extname(f)]||'application/octet-stream');r.end(fs.readFileSync(f))}).listen(0)
 const url='http://127.0.0.1:'+srv.address().port+'/',b=require('./no-gate.cjs')(await chromium.launch()),errs=[]
 const open=async(o={},init)=>{const c=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',...o}),p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));if(init)await p.addInitScript(init);await p.goto(url);return p}
 const answer=(p,right)=>p.evaluate(right=>{
  const a=play.test.ask,x=a.b,hit=t=>[...document.querySelectorAll('#qBox .learnAnswer')].find(e=>e.querySelector('span')?.textContent===t||e.textContent===t).click()
  if(a.k==='one')hit(right?x.o[0]:a.list.find(t=>t!==x.o[0]))
  else if(a.k==='pick'){a.list.filter(t=>x.pick.includes(t)===right).forEach(hit);document.querySelector('.checkBtn').click()}
  else if(a.k==='order'){if(!right)hit(x.order[1]);x.order.forEach(hit)}
  else for(const it of x.items)hit(x.sort[right?it[1]:1-it[1]])
  return {marks:play.test.run.marks.slice(),k:a.k}},right)
 const fits=async(p,w)=>{const x=await p.evaluate(()=>{const d=$('learnV3');const edge=d.scrollWidth-d.clientWidth;for(const a of d.getAnimations({subtree:true}))try{a.finish()}catch{};const box=d.querySelector('.learnPage')||d;return [document.documentElement.scrollWidth-innerWidth,edge,d.scrollWidth-d.clientWidth,box.scrollWidth-box.clientWidth,[...d.querySelectorAll('button,.learnAnswer span,.tiles b,.vials span')].filter(e=>e.offsetParent&&e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline').length]});ok(x.every(v=>v<=0),w+' overflows '+x)}
 // Every patient, all right then all wrong, at phone and desktop widths. Values of the real session never move.
 for(const [width,height] of [[320,640],[390,844],[820,1180],[1280,800]]){
  const p=await open({viewport:{width,height}});const before=await p.evaluate('JSON.stringify(v)')
  await p.evaluate('learnV3.open()');ok(await p.isVisible('.hero'),'one place to start');await fits(p,'learn '+width);await p.evaluate("learnV3.show('patients')");await fits(p,'patients '+width)
  for(const [i,x] of P.entries()){
   const right=width!==390&&i%2===0||width===390
   await p.evaluate(id=>play.start(id),x.id)
   for(let j=0;j<x.beats.length;j++){
    if(x.beats[j].v)ok(!await p.isVisible('.bandHead em'),'pulse pressure is not named before the answer')
    ok(await p.locator('#learnV3 [data-back]').count()===1,'one Back');const r=await answer(p,right);ok(r.marks.length===j+1&&r.marks[j]===right,x.id+' '+j+' '+r.k)
    if(x.beats[j].v)ok(await p.isVisible('.bandHead em'),'and is named after it')
    ok((await p.getAttribute('#qSay .cite','href')).endsWith('#page='+pdfPage(x.beats[j].p)),'CPG link')
    if(x.grave)ok(await p.locator('#learnV3 .bug:not(.aeHead .bug)').count()===0,'she stays away from '+x.id)
    if(width!==820)await fits(p,x.id+' '+j+' '+width);await p.click('.goOn')
   }
   ok((await p.innerText('#qHead')).startsWith((right?x.beats.length:0)+' of '),x.id+' result');if(x.grave)ok(await p.locator('#learnV3 .bug:not(.aeHead .bug)').count()===0,'nor its result');await fits(p,x.id+' result '+width)
   if(!right)ok(await p.locator('.again li').count()>0,'missed cards are listed')
   await p.evaluate('play.leave()')
  }
  ok(await p.isVisible('.groupDone'),'all seen');ok(await p.evaluate('JSON.stringify(v)')===before,'patient session untouched')
  for(const k of ['practise','lookup','quick','map']){await p.evaluate(k=>learnV3.show(k),k);await fits(p,k+' '+width)}
  ok(await p.locator('.vials button').count()===secs.length,'every section on the map');await p.context().close()
 }
 // She never sits beside shock, bleeding or pregnancy cards; each card works on its own.
 {const p=await open();await p.evaluate('learnV3.open()')
  for(const s of secs){await p.evaluate("learnV3.show('map')");await p.evaluate(k=>play.part(k),s[0]);await p.click('.partPage .primary');const len=ids.filter(i=>i.startsWith(s[0])).length
   for(let j=0;j<len;j++){const good=j%2===0;await answer(p,good);if(['dss','ble','sev','aci','icu','org','prg'].includes(s[0]))ok(!await p.locator('#qSay .bug').count(),'no mascot in '+s[0]);if(good)ok(await p.locator('#qHead .gap.in').count()===((await p.evaluate('play.test.ask.b.q')).includes('____')?1:0),'blank filled');await p.click('.goOn')}
   await p.click('.learnBack');ok(await p.isVisible('.partPage'),'back to the section');await p.click('.learnBack');ok(await p.isVisible('.mapPage'),'back to the map')}
  const st=await p.evaluate('Object.keys(play.test.state.cards).length');ok(st===ids.length,'every card reachable');await p.context().close()}
 // Progress: saved, survives New patient and reload, returns when due, fades, clears.
 {const p=await open();await p.evaluate('learnV3.open()');ok(await p.evaluate('localStorage.length')===0,'nothing saved until something is answered')
  await p.evaluate("learnV3.show('patients')");await p.click('.hero');await answer(p,false);await p.click('.goOn');await answer(p,true)
  await p.click('.learnBack');ok(/Carry on/.test(await p.innerText('.hero')),'keeps the place');await p.click('.hero');ok(await p.evaluate('play.test.run.i')===1,'resumes')
  const raw=await p.evaluate('localStorage.getItem("dengue-learn")');ok(/^\{"v":1,"cards":\{[^}]*\},"done":\{[^}]*\},"read":\[\],"look":\[\],"streak":0\}$/.test(raw),raw)
  await p.reload();ok(await p.evaluate('Object.keys(play.test.state.cards).length')===2,'survives a reload')
  const t=await p.evaluate(()=>{const s=play.test.state,d=play.test.day();return [s.cards.dia1,s.cards.not1,d]});assert.deepEqual(t.slice(0,2),[[0,t[2]+1],[1,t[2]+3]]);n++
  await p.evaluate('play.test.grade("not1",true)');ok(await p.evaluate('play.test.state.cards.not1[0]')===1,'answering early does not push it further')
  await p.evaluate(()=>{play.test.state.cards.not1[1]=play.test.day();play.test.state.cards.not2=[1,play.test.day()+5]});ok(await p.evaluate('play.test.level("not").name')==='Fading','fades when due')
  await p.evaluate("learnV3.open();learnV3.show('lessons')");ok(/1 card is ready/.test(await p.innerText('.dueRow')),'offers the due card');await p.click('.dueRow');ok(await p.evaluate('play.test.run.deck[0]')==='not1','due card comes first')
  await answer(p,true);ok(await p.evaluate('play.test.state.cards.not1[0]===2&&play.test.state.cards.not1[1]===play.test.day()+7'),'then waits 7 days');ok(await p.evaluate('play.test.level("not").name')==='Known','and is known again')
  await p.evaluate("play.leave();learnV3.show('map')");await p.click('.wipe');ok(await p.evaluate('localStorage.length')===1,'one tap does not clear');await p.click('.wipe');ok(await p.evaluate('localStorage.length')===0&&await p.evaluate('Object.keys(play.test.state.cards).length')===0,'second tap clears')
  await p.evaluate('learnV3.topic(0);learnV3.answer(dengueLessons[0].correct)');await p.reload();await p.evaluate("learnV3.open();learnV3.show('lessons')");ok(/1 of 70/.test(await p.innerText('.learnOverview')),'lessons are remembered');await p.context().close()}
 // Damaged or blocked storage never breaks the app.
 for(const bad of ['{','null','7','[]','{"v":2}','{"v":1,"cards":{"dia1":["x",-4],"zzz":[1,1],"not1":[99,1]},"done":{"clinic":999},"read":[0,"a",400],"streak":-3}','{"v":1,"cards":[],"done":null}']){
  const p=await open({},'localStorage.setItem("dengue-learn",'+JSON.stringify(bad)+')');await p.evaluate('learnV3.open()');ok(await p.isVisible('.hero')&&await p.evaluate('Object.keys(play.test.state.cards).length')===0,bad);await p.context().close()}
 {const p=await open({},'Object.defineProperty(window,"localStorage",{get(){throw new DOMException("blocked","SecurityError")}})');await p.evaluate("learnV3.open();play.start('clinic')");await answer(p,true);await p.click('.goOn');await p.evaluate('play.leave()');ok(/cannot save/.test(await p.innerText('.learnNote')),'says when it cannot save');await p.context().close()}
 // Shock or not, and the 17.
 {const p=await open();await p.evaluate("learnV3.open();learnV3.show('practise')");await p.click('.tmPlace >> nth=2');await p.click('.placePage >> text=Shock or not?')
  for(let i=0;i<14;i++){const s=await p.evaluate('play.test.run.shock.list[play.test.run.shock.at][1]');await p.click('.sides >> text="'+(s?'Shock':'Not shock')+'"')}
  ok(/Streak 14\. Best 14/.test(await p.innerText('.who')),'streak');const s=await p.evaluate('play.test.run.shock.list[play.test.run.shock.at][1]');await p.click('.sides >> text="'+(s?'Not shock':'Shock')+'"');ok(/Streak 0\. Best 14/.test(await p.innerText('.who')),'streak ends');ok(!await p.locator('#learnV3 .bug:not(.aeHead .bug)').count(),'no mascot in the drill')
  await p.click('.learnBack');ok(await p.isVisible('.placePage'),'back to the place');await p.click('.learnBack');ok(await p.isVisible('.practisePage'),'back to practice');await p.evaluate("learnV3.show('quick')");await p.click('.sevens button >> nth=2');for(let i=12;i<17;i++){ok((await p.innerText('.who'))==='Recommendation '+(i+1)+' of 17','numbered');await answer(p,true);await p.click('.goOn')}
  await p.click('.result .learnNext >> text=Done');ok(/5 of 5 known/.test(await p.innerText('.sevens')),'counted');await p.context().close()}
 // Keyboard alone, and the phone's own back.
 {const p=await open();await p.evaluate("learnV3.open();learnV3.show('patients')");await p.focus('.hero');await p.keyboard.press('Enter');await p.waitForTimeout(80);await p.keyboard.press('Tab');await p.keyboard.press('Enter');ok(await p.evaluate("document.activeElement.classList.contains('goOn')"),'focus moves to Continue');await p.keyboard.press('Enter');await p.waitForTimeout(80);ok(await p.evaluate('play.test.run.i')===1&&await p.evaluate("document.activeElement.id")==='qHead','then to the next question')
  await p.goBack();await p.waitForTimeout(120);ok(await p.isVisible('.patients'),'phone back leaves the patient');await p.context().close()}
 assert.deepEqual(errs,[]);await b.close();srv.close();console.log('Learn: '+n+' checks passed.')
})().catch(e=>{console.error(e);process.exit(1)})
