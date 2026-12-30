// Learn wears the CPG cover. node ux/cover-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict')
;(async()=>{
 const b=await chromium.launch(),err=[],url='file://'+path.join(__dirname,'../dist/index.html')
 for(const [w,h,calm] of [[320,640],[390,844],[768,1024],[1366,800],[390,844,1]]){const p=await(await b.newContext({viewport:{width:w,height:h},reducedMotion:calm?'reduce':'no-preference'})).newPage();p.on('pageerror',e=>err.push(e.message));await p.goto(url);await p.evaluate('gate.look()');await p.waitForTimeout(400);const red=await p.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--coral')");await p.evaluate("learnV3.open();learnV3.show('lessons')");await p.waitForTimeout(300)
  const r=await p.evaluate(()=>{const c=document.querySelector('.nextUp.book'),i=c.querySelector('img'),q=i.getBoundingClientRect(),t=c.querySelector('.bookText'),x=t.getBoundingClientRect(),k=c.getBoundingClientRect(),top=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return {seen:top===i,loaded:i.naturalWidth>100,apart:q.right<=x.left+1,inside:q.top>=k.top&&q.bottom<=k.bottom&&x.right<=k.right,cut:t.scrollWidth>t.clientWidth+1,wide:document.querySelector('#learnV3').scrollWidth>document.querySelector('#learnV3').clientWidth+1,name:c.innerText}})
  assert.deepEqual({...r,name:0},{seen:true,loaded:true,apart:true,inside:true,cut:false,wide:false,name:0},w+' '+JSON.stringify(r));assert.match(r.name,/Start here\s+The three phases/)
  // The cover opens, then the lesson; reduced motion and a second tap go straight in; leaving at once cancels it.
  await p.click('.nextUp.book');if(calm)assert(await p.isVisible('#lessonTitle'),'at once');else{assert(!await p.isVisible('#lessonTitle'));await p.waitForSelector('#lessonTitle',{timeout:1500})}
  assert.match(await p.innerText('.learnArticle header'),/three phases/i)
  // White words on blue, everywhere the cover colours are used.
  const lum=c=>{const a=c.match(/[\d.]+/g).slice(0,3).map(x=>(x/=255)<=.03928?x/12.92:((x+.055)/1.055)**2.4);return .2126*a[0]+.7152*a[1]+.0722*a[2]}
  for(const tab of [0,1,2]){await p.evaluate(i=>{if(!document.querySelector('.learnTabs').checkVisibility())learnV3.index();document.querySelectorAll('.learnTabs button')[i].click()},tab);for(const [f,g] of await p.$$eval('.learnTabs [aria-pressed=true],.drill,.hero',a=>a.filter(e=>e.checkVisibility()).map(e=>{const s=getComputedStyle(e);return [s.color,s.backgroundColor]}))){const x=lum(f),y=lum(g),k=(Math.max(x,y)+.05)/(Math.min(x,y)+.05);assert(k>=4.5,f+' on '+g+' '+k)}}
  if(!calm&&w===390){await p.evaluate("document.querySelectorAll('.learnTabs button')[1].click()");await p.click('.nextUp.book');await p.evaluate("$('learnV3').close();learnV3.open();learnV3.show('lessons')");await p.waitForTimeout(700);assert(!await p.isVisible('#lessonTitle'),'closed in time: no lesson opens by itself');await p.evaluate("const x=document.querySelector('.nextUp.book');x.click();x.click()");assert(await p.isVisible('#lessonTitle'),'second tap')}
  // Only Learn is blue.
  await p.evaluate("$('learnV3').close()");assert.equal(await p.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--coral')"),red);await p.context().close()}
 assert.deepEqual(err,[]);await b.close();console.log('All cover checks passed')
})().catch(e=>{console.log('FAIL',e.stack.slice(0,900));process.exit(1)})
