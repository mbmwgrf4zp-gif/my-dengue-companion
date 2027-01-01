// Doses on every Meds list, the weight each uses, and the In dengue notes for all 46 drugs. node ux/doselist-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict')
;(async()=>{
 const b=require('./no-gate.cjs')(await chromium.launch()),err=[]
 const open=async(kg,h,s,w=390,extra='')=>{const p=await b.newPage({viewport:{width:w,height:844},reducedMotion:'reduce'});p.on('pageerror',e=>err.push(e.message));await p.goto('file://'+path.join(__dirname,'../dist/index.html'));await p.evaluate(([k,h,s,x])=>{v.kg=k;v.height=h;v.sex=s;eval(x);meds.open()},[kg,h,s,extra]);return p}
 const list=async(p,c)=>{await p.evaluate(c=>meds.browse(c),c);return p.evaluate(()=>Object.fromEntries([...document.querySelectorAll('#dlBox .dl')].map(e=>[e.dataset.id,e.innerText.replace(/\s+/g,' ')])))}
 let p=await open('60','160','2')
 // Every drug of every problem is on its list, once.
 const want=await p.evaluate(()=>Array.from({length:14},(_,c)=>meds.rows.filter(r=>r.g.includes(c)).map(r=>r.id)))
 for(let c=0;c<14;c++){const l=await list(p,c);assert.deepEqual(Object.keys(l).map(Number).sort((a,b)=>a-b),want[c],'list '+c);assert.equal(await p.locator('#mdList .medRow').count(),0);const heads=await p.evaluate(c=>doseList.parts[c].filter(x=>x[0]).map(x=>x[0]),c);assert.deepEqual(await p.locator('#dlBox>h3').allTextContents(),heads)}
 // Worked by hand. 60 kg, 160 cm woman: BMI 23.4, lean 556200/14498.75 = 38.4 kg, ideal 45.5 + 0.91 × 8 = 52.8 kg.
 const has=(l,x)=>{for(const [id,re] of Object.entries(x))assert.match(l[id],re,id+' '+l[id])}
 has(await list(p,10),{31:/38\.4 kg lean 38–77 mg/,32:/38\.4 kg lean 4–12 mg/,33:/38–58 mg[\s\S]*Not a shock regimen/,34:/52\.8 kg ideal 32–63 mg IV = 3\.2–6\.3 mL/,35:/60 kg actual 60 mg/})
 has(await list(p,1),{3:/4 mg in 50 mL · 60 kg actual 4\.5 mL\/h = 0\.1 microgram\/kg\/min/,4:/3 mg in 50 mL · 60 kg actual 6 mL\/h = 0\.1/,5:/0\.01–0\.03 units\/min/,6:/1\.8 mL\/h = 2\.5 micrograms/,9:/50 mg IV every 6 h/})
 has(await list(p,4),{12:/9 g IV over 15–60 min then 750 mg\/h for 4 h then 375 mg\/h/});has(await list(p,9),{28:/4 mg/,29:/3\.6 g/,30:/1\.2 g IV, no faster than 50 mg\/min/});has(await list(p,7),{20:/300–600 mL/,21:/600–1200 mL/});has(await list(p,11),{36:/6 units\/h[\s\S]*above 3\.5/})
 // Guards: no HLH dose, no milrinone rate without the kidneys, avoid means avoid.
 let l=await list(p,3);assert.doesNotMatch(l[8],/10 mg|mg\/m/);assert.match(l[10],/No dose here/);assert.match(l[11],/No dose here/);assert.match((await list(p,2))[7],/9 mL\/h = 0\.5 microgram\/kg\/min/) // 2.58: milrinone shows its rate; the bands are on its page;l=await list(p,13);for(const id of [42,45,8,9]){assert.match(l[id],/Avoid/);assert.doesNotMatch(l[id],/\d+ ?mg/)}
 // The full page and Cik Aedes give the same doses.
 for(const [id,re] of [[31,/38–77 mg/],[32,/4–12 mg/],[33,/38–58 mg/],[34,/32–63 mg/],[35,/60 mg/]]){await p.evaluate(i=>meds.card(i),id);assert.match(await p.innerText('#doseNow'),re);await p.evaluate(i=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());cik.open();cik.put(meds.rows[i].name)},id);assert.match(await p.innerText('.askLog>:last-child .dd'),re,'Cik '+id);await p.evaluate("$('ask').close();meds.open()")}
 // Every dose and frequency on a list is written in the drug's own entry or is its sum.
 const src=await p.evaluate(()=>Object.entries(doseList.pump).map(([i,[a,b]])=>{const m=doseCard.mixes[+i][0];return [+i,a,b,m[0],m[1]]}));for(const [i,a,b,x,y] of src)assert.deepEqual([a,b],[x,y],'mixture '+i)
 await p.close()
 // Weight above BMI 27.5: intubation drugs have their own weight, the rest wait for a choice. Lean never above actual, ideal never above actual.
 p=await open('110','160','1');l=await list(p,10);has(l,{31:/64\.0? ?kg lean|6\d(\.\d)? kg lean/,34:/57\.3 kg ideal 34–69 mg/,35:/110 kg actual 110 mg/});l=await list(p,9);assert.match(l[29],/110 kg actual 4\.5 g[\s\S]*maximum reached/);assert.equal(await p.locator('#dlBox .dcKg').count(),0,'the app picks the weight')
 has(await list(p,1),{3:/78\.4 kg adjusted/,9:/50 mg/});has(await list(p,7),{20:/78\.4 kg adjusted/,21:/78\.4 kg adjusted/});has(await list(p,4),{12:/110 kg actual[\s\S]*16\.5 g/});has(await list(p,11),{36:/110 kg actual 11 units\/h/});await p.close()
 p=await open('40','170','1');l=await list(p,10);assert.match(l[34],/40 kg ideal/);await p.close()
 // No weight, no sex, pregnancy, child.
 p=await open('','','');l=await list(p,10);for(const i of [31,32,33,34,35])assert.match(l[i],/Set weight/);assert.match((await list(p,6))[14],/1\.2 g/);await p.close()
 // Since 2.59 a lean or ideal weight drug asks for height and sex instead of falling back to actual weight (audit, 1 Jan 2027).
 p=await open('60','160','');l=await list(p,10);assert.match(l[31],/Add height and sex for lean weight/);assert.doesNotMatch(l[31],/\d+–\d+ mg/);await p.close()
 p=await open('100','','2');l=await list(p,1);assert.match(l[3],/100 kg actual[\s\S]*Add height for adjusted weight/);await p.close()
 p=await open('60','160','2',390,"v.preg='1'");l=await list(p,10);assert.match(l[31],/Set weight/);await p.close()
 p=await open('30','130','1',390,"v.age='12'");await p.evaluate('meds.browse(10)');assert.equal(await p.locator('#dlBox').count(),0);await p.close()
 // Notes: all 46, each line with a known source and a visible kind; short.
 p=await open('60','160','2');const N=await p.evaluate(()=>({n:inDengue.notes,k:Object.keys(inDengue.from),c:meds.rows.length}));assert.equal(Object.keys(N.n).length,46);const used=new Set()
 for(const [id,ls] of Object.entries(N.n)){assert(ls.length&&ls.length<=4,id);for(const [h,k,t,s] of ls){assert(h&&k&&t.length<150,id+' '+t);assert(typeof s==='number'?/CPG/.test(k)&&s>=24&&s<=80:s==='meds'?/Meds entry|Arithmetic/.test(k):N.k.includes(s)&&!/CPG|Meds/.test(k),id+' '+s);used.add(s)}}
 assert.deepEqual(N.k.filter(k=>!used.has(k)),[],'unused sources')
 // Search shows doses, the note opens in place, and Back returns.
 await p.fill('#mdSearch','keta');assert.match(await p.innerText('#dlBox'),/Ketamine[\s\S]*38–77 mg/);assert(await p.evaluate("document.activeElement===$('mdSearch')"));await p.click('.dlTog');assert.match(await p.innerText('.dlIn'),/Bleeding shock/);assert.equal(await p.getAttribute('.dlTog','aria-expanded'),'true');await p.click('.dlTog');assert.equal(await p.locator('.dlIn').count(),0);await p.evaluate('meds.browse(10)');await p.click('.dlMain');assert(await p.locator('#doseNow').count());await p.click('.medNav button');assert(await p.locator('#dlBox').count(),'back to the list');await p.close()
 // Not shown to help: only on Bleeding, in the CPG's words, no dose, found by search.
 p=await open('60','160','2');for(let c=0;c<14;c++){await list(p,c);assert.equal(await p.locator('.dlNot').count(),c===7?1:0,'adjuncts '+c)}
 await list(p,7);const adj=await p.innerText('.dlNot');for(const w of ['factor VII','Tranexamic','PCC','IVIG','IL-11','menstrual bleeding','CPG p. 57','CPG p. 58'])assert(adj.includes(w),w);assert.doesNotMatch(adj,/\d ?(mg|g|units|mL|mcg)\b/);assert.equal((adj.match(/Should not be routinely used/g)||[]).length,3)
 await p.evaluate('meds.browse(-1)');for(const [q,re] of [['novoseven',/factor VII/],['factor vii',/factor VII/],['tranexamic',/Tranexamic/],['pcc',/PCC/],['ivig',/IV immunoglobulin[\s\S]*Not shown to help/]]){await p.fill('#mdSearch',q);const t=await p.innerText('#mdList');assert.match(t,re,q);assert(!t.includes('No match'),q);assert.equal(await p.locator('.dlNot').count(),1,q)}
 await p.fill('#mdSearch','zzz');assert.match(await p.innerText('#mdList'),/No match/);await p.close()
 // Fits every width, open and closed. Text 13 px or more, 44 px to tap, nothing under the name.
 for(const w of [320,360,390,768,1366]){p=await open('110.5','160','1',w,"v.measured='0'");for(let c=0;c<14;c++){await list(p,c);for(const all of [0,1]){if(all)await p.evaluate(()=>[...document.querySelectorAll('.dl')].forEach(e=>doseList.toggle(+e.dataset.id)))
   const bad=await p.evaluate(()=>{const o=[],P=$('medPanel');if(P.scrollWidth>P.clientWidth+1)o.push('wide');for(const e of document.querySelectorAll('#dlBox *,.dlNot *')){const r=e.getBoundingClientRect(),s=parseFloat(getComputedStyle(e).fontSize);if(r.width&&(r.right>innerWidth+1||r.left<-1))o.push('off '+e.className);if([...e.childNodes].some(n=>n.nodeType===3&&n.data.trim())&&s<13)o.push('small '+e.textContent);if(e.matches('button,a')&&r.height<43.5)o.push('tap '+e.textContent+r.height)}
    for(const d of document.querySelectorAll('.dl')){const n=document.createRange();n.selectNodeContents(d.querySelector('.dlMain>b'));const t=document.createRange();t.selectNodeContents(d.querySelector('.dlTog'));const a=n.getBoundingClientRect(),z=t.getBoundingClientRect();if(a.right>z.left)o.push('name touches '+d.dataset.id)}return o});assert.deepEqual(bad,[],w+' '+c+' '+all)}
   await p.evaluate(()=>[...document.querySelectorAll('.dl.open')].forEach(e=>doseList.toggle(+e.dataset.id)))}await p.close()}
 assert.deepEqual(err,[]);await b.close();console.log('All dose list and In dengue checks passed')
})().catch(e=>{console.log('FAIL',e.stack.slice(0,900));process.exit(1)})
