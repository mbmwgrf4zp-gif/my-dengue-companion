// Illustrated lessons and the atlas: every quoted fact against the guideline PDF, then every control on every page size. Needs PLAYWRIGHT and pdftotext.
const fs=require('fs'),path=require('path'),cp=require('child_process'),http=require('http'),assert=require('assert/strict')
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,'dist',f),'utf8')
let n=0;const ok=(x,m)=>{n++;assert(x,m)}
const text=a=>cp.execFileSync('pdftotext',[...a,path.join(root,'dist/cpg-2026.pdf'),'-'],{maxBuffer:1e8}).toString().split('\f')
const norm=s=>s.replace(/\s+/g,' ').replace(/[’‘]/g,"'").toLowerCase(),A=text(['-layout']).map(norm),B=text([]).map(norm),on=(p,e)=>A[p+21]?.includes(norm(e))||B[p+21]?.includes(norm(e))
const L=new Function(read('learn-content.js')+read('lessons.js')+read('atlas.js')+read('stories.js')+';return {t:dengueLessons,order:lessonOrder,atlas:cpgAtlas,cards:recallCards}')()
const old=new Function(read('learn-content.js')+';return dengueLessons')()
// The first nineteen lessons keep their words.
old.forEach((x,i)=>{for(const k of ['title','intro','sections','take','q','options','correct','why','pp','pdf'])ok(JSON.stringify(x[k])===JSON.stringify(L.t[i][k]),i+' '+k)})
ok(L.t.length===33&&new Set(L.order).size===33&&L.order.every(i=>L.t[i]),'every lesson is in the reading order once')
const drawn=L.t.filter(t=>t.draw);ok(drawn.length===18&&new Set(drawn.map(t=>t.draw)).size===18,'eighteen drawings')
for(const t of drawn){ok(t.at&&t.slips.length>1&&t.take&&t.q&&t.why&&t.options.length===3&&new Set(t.options).size===3&&t.options[t.correct]&&t.cards&&t.pdf,t.title);ok(L.cards.some(c=>c[0].startsWith(t.cards)),'cards for '+t.title);for(const f of t.figs)ok(L.atlas.some(x=>x[0]===f),f)}
ok(L.t.flatMap(t=>JSON.stringify(t)).every(s=>!/—/.test(s)),'plain punctuation')
// [printed page, words on that page]
const facts=[[2,'every 4 to 5 years'],[2,'2015, 2019 and 2023'],[2,'dropped by more than half in 2025'],[2,'117 dengue deaths'],[2,'0.096%'],[2,'target of 0.2%'],[2,'fewer than 10 endemic countries'],[2,'more than 130 countries'],[2,'11 thousand deaths and 14 million'],[2,'hypertension 27%, diabetes mellitus 23%, obesity 23%, hyperlipidemia 8%, heart disease 7% and chronic renal disease 6%'],[2,'30% of the deceased in 2023'],
[3,'transient and partial immunity'],[3,'antibody-dependent enhancement (ADE)'],[4,'no significant association between virus lineages and clinical severity'],
[5,'heparinase, sialidases, cathepsin L'],[5,'IL-6, IL-8'],[5,'mast cell degranulation'],[5,'syndecan-1'],[6,'the end of febrile phase, peaks during the critical phase'],[6,'both crystalloids and colloids will leak'],[6,'classical Starling model does not fully explain'],[6,'Venous reabsorption is minimal'],[6,'intravascular overload during recovery phase'],
[7,'thrombocytopenia, qualitative platelet dysfunction, coagulopathy, enhanced fibrinolysis, endothelial injury and hepatic impairment'],[7,'independently of shock'],[7,'disseminated intravascular coagulation (DIC) and massive haemorrhage'],[7,'anaerobic metabolism and elevated lactate'],[8,'depresses the myocardium'],
[9,'0.5 - 5.0%'],[9,'36.8%'],[10,'usually lasts 2 - 7 days'],[10,'between days 3 and 7'],[10,'>three times per day'],[10,'Liver enlargement >2 cm'],[10,'4 - 6 hours'],[15,'should not be interpreted as warning signs'],[15,'CRT >3 sec'],[15,'reduces over- triaging'],
[13,'epidemiological risk, clinical progression, laboratory trends'],[16,'Act 342'],[16,'RM10,000 or imprisonment not exceeding two years or both'],[16,'within 24 hours of diagnosis'],[16,'53 sentinel sites'],
[17,'≥20% from baseline'],[17,'male ≤60 years – 46%'],[17,'male > 60 years – 42%'],[17,'female (all age groups) – 40%'],[17,'no correlation between platelet count'],[17,'WCC normalises, followed by platelets'],[17,'91.0%'],[17,'96.0%'],[18,'sensitivity of 95%'],[18,'specificity of 89%'],[18,'sensitivity of 90%'],[18,'Sensitivity 53.8%, specificity 80.9%'],[19,'(100%) and specific (99.2%)'],[19,'peaking by two weeks and typically waning by three months'],[19,'around days 3 - 5'],[19,'within 1-2 days'],[19,'declines by day 6 - 7'],[20,'(67.1 - 77.3%) compared to 94.7 - 98.3%'],[20,'they should not be used to diagnose secondary dengue'],[20,'High risk for severe'],[20,'proceed with dengue IgG high-titre'],
[21,'within 30 days after receipt'],[21,'within 5 days of symptom onset'],[21,'genomic sequencing'],[21,'liver, spleen and kidney'],[22,'Blood culture if bacteraemia is suspected'],
[25,'≥3.2 to 9.04'],[25,'29.8%'],[25,'77.7%'],[25,'93.4%'],[25,'neither tool is endorsed by the WHO'],[25,'on days 3 - 4'],[73,'regional anaesthesia may be contraindicated']]
for(const [p,e] of facts)ok(on(p,e),'p.'+p+': '+e)
const src=read('draw.js'),ors=[...src.matchAll(/\['([^']+)',(\d+\.\d+),(\d+\.\d+),(\d+\.\d+),'(\d+)'\]/g)];ok(ors.length===16,'sixteen odds ratios')
for(const [,t,o,a,z,p] of ors){const t2=(A[+p+21]+' '+A[+p+22]).replace(/ /g,''),num=v=>v.replace(/0+$/,'').replace('.','\\.')+'0*';ok(new RegExp('or='+num(o)+',95%ci'+num(a)+'to'+num(z)).test(t2),t+' '+o)}
for(const x of L.atlas){ok(!x[4]||fs.existsSync(path.join(root,'dist',x[4])),x[0]);const m=x[1].match(/^(Figure|Table|Algorithm|Appendix)s? (\d+)/),pg=typeof x[2]==='string'?{xiv:18,xv:19,xvi:20,xvii:21}[x[2]]:x[2]+21,t=A[pg]+B[pg];if(m)ok(new RegExp(m[1].toLowerCase()+' ?'+m[2]+'\\b').test(t.replace(/ +/g,' ')),x[1]+' is on p.'+x[2])}
ok(/risk of spinal haematoma/.test(L.cards.find(c=>c[0]==='prg3')[4]),'platelet card carries the spinal caution')
console.log('Content: '+n+' checks passed.')
if(process.argv.includes('--content'))process.exit(0)
const {chromium}=require(process.env.PLAYWRIGHT),type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.webmanifest':'application/json'}
;(async()=>{
 const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0],f=path.join(root,'dist',u==='/'?'index.html':u);if(!fs.existsSync(f)){r.statusCode=404;return r.end()}r.setHeader('content-type',type[path.extname(f)]||'application/octet-stream');r.end(fs.readFileSync(f))}).listen(0)
 const url='http://127.0.0.1:'+srv.address().port+'/',b=require('./no-gate.cjs')(await chromium.launch()),errs=[]
 const open=async o=>{const c=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',...o}),p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));await p.goto(url);return p}
 const fit=(p,w)=>p.evaluate(()=>{const d=$('learnV3'),box=d.querySelector('.learnRead')||d.querySelector('.learnPage'),out=[];if(d.scrollWidth>d.clientWidth+1)out.push('page');if(box&&box.scrollWidth>box.clientWidth+1)out.push('body')
  const pic=$('visPic')?.querySelector('svg');if(pic){const f=pic.getBoundingClientRect();for(const t of pic.querySelectorAll('text')){const r=t.getBoundingClientRect();if(r.width&&(r.left<f.left-1||r.right>f.right+1))out.push('cut: '+t.textContent);if(parseFloat(getComputedStyle(t).fontSize)*f.width/360<12.9)out.push('small: '+t.textContent)}}
  for(const e of d.querySelectorAll('#vis button'))if(e.offsetParent&&(e.scrollWidth>e.clientWidth+1||e.offsetHeight<44))out.push('button: '+e.textContent);return out}).then(x=>ok(!x.length,w+' '+x))
 for(const [width,height] of [[320,640],[390,844],[820,1180],[1366,768]]){
  const p=await open({viewport:{width,height}}),before=await p.evaluate('JSON.stringify(v)+JSON.stringify(Object.keys(localStorage))');await p.evaluate('learnV3.open()')
  for(const [i,t] of L.t.entries())if(t.draw){
   await p.evaluate(i=>learnV3.topic(i),i);ok((await p.innerText('#visSay')).length>40,t.title);await fit(p,width+' '+t.draw)
   const seen=new Set()
   for(const b of await p.locator('#vis .visCtl .visTabs button').all()){await b.click();seen.add(await p.innerText('#visSay'));ok(await b.getAttribute('aria-pressed')!==null,'pressed state');await fit(p,width+' '+t.draw)}
   const r=p.locator('#visRange');if(await r.count()){const [a,z]=await r.evaluate(e=>[+e.min,+e.max]);for(let k=0;k<=8;k++){await r.evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},a+(z-a)*k/8);seen.add(await p.innerText('#visSay')+await p.innerText('#visOut'));await fit(p,width+' '+t.draw+' '+k)}ok((await r.getAttribute('aria-valuetext')).length>1,'spoken value')}
   if(t.draw==='ddx'){for(let k=0;k<8;k++)await p.locator('#visPic .four button').first().click();ok(await p.isVisible('.mimics'),'table after eight')}
   if(t.draw==='risk')for(const x of await p.locator('.forest button').all()){await x.click();seen.add(await p.innerText('#visSay'))}
   if(t.draw==='epi'){await p.click('#visGo');ok(/30 of 100/.test(await p.innerText('#visSay'))&&!await p.isVisible('#visGo'),'answer shown')}
   ok(t.draw==='ddx'||seen.size>1,t.draw+' changes its words')
   ok(await p.evaluate("$('vis').textContent.includes('undefined')||$('vis').innerHTML.includes('NaN')")===false,t.draw)
  }
  // Every rapid test pattern: the CPG's words, or an honest "not in the table".
  await p.evaluate("learnV3.topic(dengueLessons.findIndex(t=>t.draw==='rdt'))")
  const bad=await p.evaluate(()=>{const out=[];let listed=0;for(const w of ['early','late'])for(let k=0;k<8;k++){Object.assign(vis.state,{w,n:!!(k&4),m:!!(k&2),g:!!(k&1)});vis.paint();const key=k.toString(2).padStart(3,'0'),row=vis.t5[w][key],s=$('visSay').textContent;if(row){listed++;if(!s.includes(row))out.push(w+key)}else if(!s.includes('Not in the CPG table'))out.push(w+key)}return out.concat(listed===9?[]:'rows '+listed)});ok(!bad.length,'rapid test '+bad)
  // Atlas: find, open, enlarge, back.
  await p.evaluate("learnV3.show('atlas')");await p.waitForTimeout(80);await fit(p,'atlas '+width);await p.fill('#atlasSearch','IgM');ok(await p.locator('.fig').count()===2,'atlas search');await p.fill('#atlasSearch','zzz');ok(/Nothing by that name/.test(await p.innerText('#atlasGrid')),'no match');await p.fill('#atlasSearch','')
  ok(await p.locator('.fig').count()===L.atlas.length,'whole list')
  for(const x of L.atlas.filter(x=>x[4])){await p.evaluate(id=>learnV3.pic(id),x[0]);ok(await p.evaluate("$('picImg').decode().then(()=>$('picImg').naturalWidth>800)"),x[0]);ok((await p.innerText('.credit')).includes(x[5]||'MaHTAS')&&/Shown unchanged/.test(await p.innerText('.credit')),'credit '+x[0]);await p.click('[data-z="2.6"]');await fit(p,'picture '+width);ok(await p.evaluate("document.querySelector('.picBox').scrollWidth>document.querySelector('.picBox').clientWidth*2"),'enlarges');ok(await p.locator('#learnV3 [data-back]').count()===1,'one Back');await p.evaluate('learnV3.leavePic()')}
  // From a lesson, Back returns to the lesson.
  await p.evaluate('learnV3.topic(21)');await p.locator('.figRow .fig').first().click();ok(await p.isVisible('#picTitle'),'figure opens');await p.click('#learnV3 .learnBack');await p.waitForTimeout(200);ok(/lining/.test(await p.innerText('#lessonTitle')),'back to the lesson')
  ok(before===await p.evaluate('JSON.stringify(v)+JSON.stringify(Object.keys(localStorage))'),'nothing touches the patient or is saved');await p.context().close()
 }
 // Play, pause, replay; and reduced motion.
 {const p=await open();await p.evaluate('learnV3.open();learnV3.topic(21)');await p.click('#visPlay');await p.waitForTimeout(500);ok(await p.innerText('#visPlay')==='Pause','playing');await p.click('#visPlay');const x=await p.evaluate('vis.state.t');ok(x>0,'moved');await p.waitForTimeout(250);ok(x===await p.evaluate('vis.state.t'),'paused');await p.evaluate("vis.set('t',100)");ok(await p.innerText('#visPlay')==='Replay','replay');await p.click('#visPlay');await p.waitForTimeout(150);ok(await p.evaluate('vis.state.t')<20,'starts again');await p.evaluate('learnV3.close()');const y=await p.evaluate('vis.state.t');await p.waitForTimeout(250);ok(y===await p.evaluate('vis.state.t'),'closing stops it');await p.context().close()}
 {const p=await open({reducedMotion:'reduce'});await p.evaluate('learnV3.open();learnV3.topic(21)');for(const want of [30,62,95,100]){await p.click('#visPlay');ok(await p.evaluate('vis.state.t')===want,'one stage per tap')}ok(await p.evaluate("getComputedStyle(document.querySelector('.drop')).animationName")==='none','drops stand still');await p.context().close()}
 // Tools, cards, search and Cik Aedes.
 {const p=await open();for(const t of L.t.filter(t=>t.tool)){await p.evaluate(i=>{learnV3.open();learnV3.topic(i)},L.t.indexOf(t));await p.click('text=Open the tool');await p.waitForTimeout(60);ok(!await p.evaluate("$('learnV3').open"),'tool opens from '+t.title)}
  await p.evaluate('learnV3.open();learnV3.topic(25)');await p.click('text=Recall cards on this topic');ok(await p.isVisible('#qBox'),'cards');await p.evaluate("learnV3.show('lessons')");for(const [q,t] of [['ICD','Notify and code'],['APRI','APRI'],['Starling','Where the fluid goes'],['Qdenga','vaccine'],['tube','Tubes']]){await p.fill('#learnSearch',q);ok((await p.innerText('#learnResults')).includes(t),q)}
  await p.evaluate("learnV3.close();cik.open()");for(const [q,t] of [['glycocalyx','The lining that holds plasma in'],['starling','Where the fluid goes'],['ICD-11','Notify and code'],['antibody dependent enhancement','Four serotypes'],['specimen tube','Tubes, transport'],['APRI score','handle with care'],['differential diagnosis','What else could it be?'],['which tube for PCR','Tubes, transport'],['NS1 negative IgG positive','Reading the rapid test'],['second infection','Four serotypes'],['why does dengue bleed','Why dengue bleeds'],['predictors of severe dengue','likely to get worse']]){await p.evaluate(q=>cik.put(q),q);ok((await p.innerText('.askLog')).includes(t),'Cik Aedes: '+q+' '+(await p.innerText('.askLog')).slice(-300))}
  for(const q of ['leptospirosis bp 80/40','post vaccine fever cold hands','predictors, vomiting blood'])ok(await p.evaluate(q=>{const r=cik.reply(q);return !!r.kind&&!(r.to||[]).some(x=>/^Lesson/.test(x[0]))},q),'no lesson beside an alarm: '+q)
  await p.context().close()}
 ok(!errs.length,errs.join(' | '));await b.close();srv.close();console.log(n+' checks passed.')
})().catch(e=>{console.error(e.message);process.exit(1)})
