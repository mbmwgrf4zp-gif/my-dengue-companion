// The case questions: fair options, a reason for each, sums that add up, and the page itself. node ux/cases-check.cjs   (needs Playwright)
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,'dist',f),'utf8')
const {t,p:P,a}=new Function(['learn-content','lessons','lessons2','lessons3','lessons4','lesson-cases','atlas'].map(f=>read(f+'.js')).join('\n')+';return {t:dengueLessons,p:lessonPaths,a:cpgAtlas}')()
const must=JSON.parse(read('v3.js').match(/const must=(\[[\d,]+\])/)[1]),sets=[...t.map((x,i)=>[i,x]),...t.flatMap((x,i)=>x.path?[['new patient '+i,x.path.check]]:[])]
let long=0
for(const [k,x] of sets){
 assert(x.options.length===3&&new Set(x.options).size===3&&x.no.length===3&&x.no.every(y=>y.length>15),k+': three options, three reasons')
 const [r,b,c]=x.options.map(o=>o.length);if(r>1.15*Math.max(b,c))long++
 assert(!/—/.test(JSON.stringify(x.options)+x.no+x.q),k+' punctuation')
}
assert(long/sets.length<.2,'the right answer is not given away by its length: '+long)
assert(must.every(i=>t[i].path)&&t.every(x=>x.path),'every lesson has a path')
for(const [i,x] of Object.entries(P)){assert(a.some(f=>f[0]===x.fig&&f[4]),'picture '+i);assert(x.act.length>=3,'what to do '+i);assert(x.check[0]!==t[i].q,'a new patient '+i)}
const near=(x,y)=>assert(Math.abs(x-y)<.6,x+' '+y)
near(110-86,24);near(10/46*100,22);near(8/36*100,22);near(7/35*100,20);near(6/30*100,20);near(7/31*100,23);near(53+.4*37,68);near(10*(66.4+.4*(120-66.4)),878);near(5400-1800-1200,2400);near(20*60,1200);near((16.5/14-1)*100,18);near((48-36)/48*100,25);near((90+53)/2,72);near(94/.8/36,3.26);near(45.5+.91*(150-152)+.4*(85-43.68),60.2);near((54-44)/44*100,23);near(7/40*100,17.5);near(85/1.5/1.5,37.8);near(8/30*100,27);near(118-92,26);near(500*.00096,.48);near(40+20+50,110);near(40+20+62,122);near(2/31*100,6);near(7/33*100,21);near(50+.91*(175-152)+.4*(130-70.93),94.6);near((1500+20*(94.6-20)+50*94.6)/1000,7.7);near((1500+20*110+50*130)/1000,10.2)
console.log(sets.length+' questions. Right answer clearly the longest in '+long+'.')
const {chromium}=require(process.env.PLAYWRIGHT||'playwright')
;(async()=>{
 const b=require('./no-gate.cjs')(await chromium.launch()),url='file://'+path.join(root,'dist/index.html'),errs=[]
 for(const [width,height] of [[320,640],[360,740],[390,844],[820,1180],[1280,800]]){
  const c=await b.newContext({viewport:{width,height}}),p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(url);const before=await p.evaluate('JSON.stringify(v)')
  for(let i=0;i<70;i++){
   await p.evaluate(i=>{learnV3.open();learnV3.topic(i);if(dengueLessons[i].path)learnV3.tryIt(i%3);document.querySelectorAll('.moreText').forEach(d=>d.open=true)},i)
   if(t[i].path){assert.equal(await p.locator('#tryOptions small').count(),3);assert.equal(await p.locator('#learnOptions small').count(),0,'the last question stays closed');assert(await p.evaluate("[...document.querySelectorAll('.bigFig img')].every(x=>x.getBoundingClientRect().width>200)"),'large picture')}
   await p.evaluate(i=>learnV3.answer(i%3),i);assert.equal(await p.locator('#learnOptions small').count(),3)
   const bad=await p.evaluate(()=>{const d=$('learnV3'),r=d.querySelector('.learnRead')||d,out=[];if(d.scrollWidth>d.clientWidth+1||r.scrollWidth>r.clientWidth+1)out.push('wide');const w=d.querySelector('.learnText').getBoundingClientRect().width;if(w<Math.min(innerWidth*.8,innerWidth-60)&&innerWidth<700)out.push('narrow text '+w)
    for(const e of d.querySelectorAll('.learnAnswer,.moreText summary,.bigFig'))if(e.offsetHeight<44||e.scrollWidth>e.clientWidth+1)out.push('button '+e.textContent.slice(0,30));for(const e of d.querySelectorAll('.learnText small'))if(parseFloat(getComputedStyle(e).fontSize)<13)out.push('small text')
    const g=d.querySelector('.learnAnswer.right small');if(getComputedStyle(g).color!=='rgb(255, 255, 255)')out.push('faint reason');return out});assert.deepEqual(bad,[],i+' at '+width)
  }
  assert.equal(await p.evaluate('JSON.stringify(v)'),before,'patient untouched');await c.close()
 }
 const c=await b.newContext({viewport:{width:390,height:844}}),p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(url)
 // Order is mixed: each option turns up in each place.
 const first=new Set();for(let n=0;n<40;n++){await p.evaluate('learnV3.open();learnV3.topic(0)');first.add(await p.locator('#learnOptions .learnAnswer').first().getAttribute('data-n'))}assert.equal(first.size,3,'mixed order')
 // Trying the first case does not finish a lesson. The first answer to the last question counts.
 await p.evaluate('learnV3.topic(8);learnV3.tryIt(0)');assert.equal(await p.evaluate('play.read().length'),0)
 await p.evaluate('learnV3.answer(2);learnV3.answer(0)');assert.equal(await p.evaluate('play.read().length'),0,'a second tap does not complete it');assert.deepEqual(await p.evaluate('play.look()'),[8])
 await p.reload();await p.evaluate("learnV3.open();learnV3.show('lessons')");assert.match(await p.innerText('.learnOverview'),/1 lesson to look at again/)
 await p.click('text=1 lesson to look at again');assert.match(await p.innerText('#lessonTitle'),/shock/i);await p.locator('#learnOptions .learnAnswer[data-n="0"]').click();assert.match(await p.innerText('#learnFeedback'),/Lesson complete/);assert.deepEqual(await p.evaluate('[play.look(),play.read()]'),[[],[8]])
 // Going to the CPG picture and back keeps the answers.
 await p.evaluate('learnV3.topic(25);learnV3.tryIt(1)');await p.click('.bigFig');await p.click('.learnBack');assert.equal(await p.locator('#tryOptions small').count(),3,'answers kept')
 assert.deepEqual(errs,[]);await b.close();console.log('All case checks passed')
})().catch(e=>{console.log('FAIL',e.message);process.exit(1)})
