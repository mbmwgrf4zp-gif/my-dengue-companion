// CPG ultrasound pictures in the two lessons. node ux/scan-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict')
;(async()=>{
 const b=await chromium.launch(),err=[],url='file://'+path.join(__dirname,'../dist/index.html');let n=0
 for(const w of [320,390,1280]){
  const p=await(await b.newContext({viewport:{width:w,height:844},reducedMotion:'reduce'})).newPage();p.on('pageerror',e=>err.push(e.message));await p.goto(url);await p.click('text=No patient, just looking')
  await p.evaluate(()=>libraryOpen&&document.querySelector('#appFoot button[onclick*=earn],#appFoot [aria-label="Learn dengue"]')?.click());await p.waitForTimeout(100)
  if(!await p.evaluate("$('learnV3').open"))await p.evaluate("learnV3.open()")
  const look=()=>p.evaluate(()=>{const v=document.getElementById('visPic'),i=v.querySelector('img'),r=i?.getBoundingClientRect(),q=v.getBoundingClientRect();return {src:i?.getAttribute('src')||'',ok:!i||i.complete&&i.naturalWidth>100&&r.left>=q.left-1&&r.right<=q.right+1,alt:i?.alt||'',cap:v.querySelector('.scan p')?.innerText||'',swap:document.getElementById('visSwap')?.innerText||'',wide:document.documentElement.scrollWidth>innerWidth}})
  const tap=async s=>{await p.click('#vis '+s);await p.waitForTimeout(120);return look()}
  const go=async t=>{await p.evaluate(t=>learnV3.topic(vis&&lessonFor?[...Array(200).keys()].find(i=>{try{learnV3.topic(i);return document.getElementById('lessonTitle')?.textContent===t}catch(e){return false}}):0),t);await p.waitForTimeout(250);return look()}
  const cpg=(x,src,kind)=>{n++;assert.equal(x.src,'cpg-us-'+src+'.webp');assert(x.ok,src+' loads and fits at '+w);assert(x.alt.startsWith(kind==='Real scan'?'Real scan':'Illustration'),x.alt);assert(x.cap.startsWith(kind+'.'),x.cap);assert.match(x.cap,kind==='Real scan'?/Figure 10, p\. 24.*Kuala Lumpur/:/Appendix 8, p\. 109/);assert.equal(x.swap,'Show the labelled drawing');assert(!x.wide)}
  cpg(await go('Seeing the leak'),'gb1','Real scan');cpg(await tap('[data-i="1"]'),'gb2','Real scan');cpg(await tap('[data-i="2"]'),'gb3','CPG illustration')
  let x=await tap('#visSwap');assert.equal(x.src,'');assert.equal(x.swap,'Show the CPG picture');assert.equal(await p.evaluate("document.activeElement.id"),'visSwap');await tap('#visSwap')
  cpg(await tap('[data-v=pl]'),'pl','CPG illustration');cpg(await tap('[data-v=as]'),'as','CPG illustration')
  for(const v of ['gb','pl','as']){await tap('[data-v='+v+']');x=await tap('[data-v=no]');assert.equal(x.src+x.swap,'','no CPG picture may stand for normal');assert.match(await p.innerText('#visPic'),/not a scan/i);await tap('[data-v=yes]')}
  cpg(await go('Heart, vena cava and lungs'),'ivcs','CPG illustration');cpg(await tap('[data-v=vti]'),'vti','CPG illustration');cpg(await tap('[data-v=wide]'),'ivcw','CPG illustration');cpg(await tap('[data-v=blines]'),'bl','CPG illustration')
  x=await tap('[data-v=weak]');assert.equal(x.src+x.swap,'','the CPG heart picture is not used');const s=await p.evaluate("['strong','poor'].map(c=>document.querySelector('.beat.'+c).getBoundingClientRect().height)");assert(s[0]<s[1]*.6,'the two hearts differ')
 }
 assert.deepEqual(err,[]);await b.close();console.log('All scan checks passed ·',n,'pictures')
})().catch(e=>{console.log('FAIL',e.message);process.exit(1)})
