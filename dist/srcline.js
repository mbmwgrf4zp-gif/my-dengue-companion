// Clinical references: one grey row, last on every page, and one link into Learn above it (owner's decisions, 27 Dec 2026).
// It reads the labels the page already has and changes none of their words. The list keeps three kinds apart: CPG, supplementary guidance, and the app's own calculations.
const srcLine=(()=>{
 const roman={i:1,v:5,x:10}
 const num=s=>/^\d+$/.test(s)?+s:[...s].reduce((t,c,i,a)=>t+(roman[c]<(roman[a[i+1]]||0)?-roman[c]:roman[c]),-1000)
 const span=t=>{const o=[];for(const m of t.matchAll(/\bpp?\.\s*((?:[ivx]+|\d+)(?:[–-](?:[ivx]+|\d+))?(?:(?:, | and )(?:[ivx]+|\d+)(?:[–-](?:[ivx]+|\d+))?(?![\w.]))*)/g))for(const p of m[1].split(/, | and /)){const [a,b]=p.split(/[–-]/);o.push([num(a),num(b||a)])}return o}
 const flat=r=>[...new Set(r.flatMap(([a,b])=>Array.from({length:Math.max(1,b-a+1)},(_,i)=>a+i)))].sort((x,y)=>x-y)
 const back=n=>n>0?''+n:({1:'i',2:'ii',3:'iii',4:'iv',5:'v',6:'vi',7:'vii',8:'viii',9:'ix',10:'x',11:'xi',12:'xii',13:'xiii',14:'xiv',15:'xv',16:'xvi',17:'xvii',18:'xviii'})[n+1000]
 function pages(list){
  const n=flat(list),g=[];for(const x of n){const l=g.at(-1);if(l&&l[1]===x-1)l[1]=x;else g.push([x,x])}
  const t=g.slice(0,3).map(([a,b])=>back(a)+(b>a?'–'+back(b):''))
  return (n.length>1?'pp. ':'p. ')+(g.length>3?t.join(', ')+' and more':t.join(', ').replace(/, ([^,]*)$/,' and $1'))}
 // Short names for what is not from the dengue CPG.
 const short=[[/^Fibrinogen 100–199/,'NICE, trauma and ESA guidelines'],[/^KDIGO/,'KDIGO 2012'],[/^ISTH/,'ISTH 2025'],[/^WSACS/,'WSACS 2013'],[/^AASLD/,'AASLD 2011'],[/^ESC /,'ESC 2025'],[/^ESICM/,'ESICM 2025'],[/^SOAP/,'SOAP 2021'],[/^WHO/,'WHO dengue handbook'],[/^Berlin/,'Berlin definition 2012'],[/Amato/,'Amato 2015, for driving pressure'],[/Percentages: Fardet/,'Fardet 2014, for the percentages'],[/^Not in the CPG$/,'published normal ranges'],[/^Respiratory mechanics|^ICU practice/,'usual ICU practice'],[/^App suggestion/,'this app’s own suggestion'],[/^Lung ultrasound/,'lung ultrasound review'],[/^Haemodynamic monitoring/,'haemodynamic monitoring review'],[/^Arterial waveform/,'arterial waveform review'],[/^Lactate kinetics/,'lactate review'],[/^HScore/,'HScore 2014'],[/^HLH-2004/,'HLH-2004'],[/^HACOR/,'HACOR'],[/^Fluid overload in the ICU/,'ICU fluid overload review']]
 // The lesson for a source, where the page numbers alone would choose a less useful one.
 const best=[[/^§4\.2\.1, p\. 10 · Table 5/,25],[/^§9\.3\.2, p\. 53/,50],[/^pp\. 32–34|^Antiplatelet/,7],[/^§4\.2\.2/,3],[/^§9\.5, p\. 64/,52],[/^Table 9 · p\. 38 · Alg|^Key indicators|^§4\.2\.3, pp/,39],[/^Common pitfalls/,18],[/^§4\.2 · /,1],[/^§9\.4\.2 · pp\. 54/,50],[/Appendix 13|^§9\.5\.1/,13],[/^Table 5/,25],[/^§7\.3/,27],[/Appendix 8/,38],[/Tables? 9|Table 10|Tables 9/,4],[/§9\.4\.2|^pp\. 5[4-7]|§9\.4\.2\(e\)/,51],[/^Tables 11/,40],[/^Table 13/,45],[/^Figure 13|^pp\. 50|^Thresholds/,47],[/Liver involvement/,14],[/^HLH|^p\. 63$|^CPG p\. 63/,15],[/^Rec\. 8|^Fluid tolerance|^Figure 13 and/,10],[/^Table 14, p\. 49 · Alg|^Table 14 ·/,8],[/^Algorithm 1/,41],[/^Algorithm 2/,42],[/^Algorithm 3/,43],[/^Algorithms? 4|^Algorithm 4/,9],[/^§9\.5\.5/,52],[/^pp\. 71, 75/,62],[/^pp\. 71 and 76/,59],[/^p\. 75$/,58],[/^§§10\.2/,17],[/^§10\.1/,53],[/^p\. 54$/,49],[/^p\. 31$|^pp\. 10, 31/,16],[/^§9\.5\.3/,16],[/^§13/,18],[/^Cardiac|^Neurological|^Myositis|^§9\.4\.3/,14],[/^Printed pp/,-1]]
 // The lesson for a page, where its sources alone would choose a less useful one, or it has only a sum. Tools by tab and page, the rest by heading.
 const fits={'t0.0':8,'t0.1':1,'t0.2':8,'t0.3':3,'t2.0':5,'t3.0':16,'t6.0':13,'t6.1':49,'t6.2':13,'t6.3':47,'t6.4':47,urine:16,recovery:18,infection:15,fluid:10,'Fluid accumulation':13,'Move the bed, measure flow':48,'Ask three separate questions':10,'Lactate (mmol/L)':49,'Haematocrit (%)':5,'Compare against the baseline':5,'Where do B-lines start?':38,'Compare the same VTI envelope':38,'LVOT VTI (cm)':38,'Urine collected (mL each hour)':16,'Pulse pressure (mmHg)':8,'FiO₂ (%)':13,'Read two gases together':49}
 const fit=(root,h)=>root.tagName==='MAIN'?shortMode?fits['t'+tab+'.'+shortIndex]:undefined:root.id==='companion'?reference?fits[reference.replace('@','')]:undefined:/library|lesson/.test(root.id)?fits[(h.querySelector('h2')||{}).textContent]:undefined
 const topic=()=>typeof dengueLessons==='undefined'?[]:dengueLessons
 function lesson(ref,list){
  const own=/lesson “/.test(ref.note||'')&&topic().findIndex(t=>ref.note.includes('“'+t.title+'”'));if(own>=0&&own!==false)return own
  for(const [re,i] of best)if(i>=0&&re.test(ref.ref))return i
  const want=flat(list);let at=-1,top=0
  topic().forEach((t,i)=>{const have=flat(span('pp. '+String(t.pp).replace(/;.*/,''))),both=want.filter(x=>have.includes(x)).length,s=both/(want.length+have.length-both);if(s>top){top=s;at=i}})
  return at}
 // What one label says. Its words are taken as they are.
 function read(e){
  const type=[...e.classList].find(c=>c!=='origin'),box=e.querySelector(':scope>span'),ref=box.querySelector('b').textContent,parts=box.innerHTML.split('<br>'),note=parts.at(-1),doc=parts.length>2?parts[0]:'',adapt=/Adapted/.test(e.querySelector('summary').textContent)
  const own=type==='CPG',mixed=/\bCPG p{1,2}\. |^pp\. 55–56, with MOH/.test(ref)&&!own,list=own?span(ref):mixed?span(ref.replace(/(Percentages|Driving pressure):.*/,'')):[]
  const x={type,ref,note,doc,adapt,own,mixed,list,calc:type==='CALC'};x.name=x.calc&&!short.some(([r])=>r.test(ref))?'':(short.find(([r])=>r.test(ref))||[])[1]||(type==='MOH'?(/55–56|Blood Management/.test(ref)?'MOH blood management consensus':'National Blood Centre handbook 2020'):ref.split(' · ')[0].replace(/\.? Not in the .*/,''))
  if(list.length)x.lesson=lesson(x,list)
  return x}
 const list=a=>a.join(', ').replace(/, ([^,]*)$/,' and $1'),uniq=a=>[...new Set(a)]
 const clean=s=>s.replace(/ · /g,', ')
 // What the row says. One CPG reference is given whole, with its table or algorithm. Several are given by page; the list has each one whole.
 function words(all){
  const cpg=all.filter(x=>x.list.length),other=uniq(all.filter(x=>!x.own&&!x.calc).map(x=>x.name)),one=cpg.length===1&&cpg[0].own?clean(cpg[0].ref):''
  const no=other.length>2?other.slice(0,2).join(', ')+' and more':list(other)
  return [cpg.length&&'CPG '+(one&&one.length<44?one:pages(cpg.flatMap(x=>x.list)))+(cpg.every(x=>x.adapt)?', adapted':''),no&&'Supplementary: '+no,all.some(x=>x.calc)&&'App calculation'].filter(Boolean).join(' · ')}
 const store=new Map();let serial=0
 function put(host,all,cls,at){
  const L=at??all.find(x=>x.lesson>=0)?.lesson??-1,key=L+all.map(x=>x.type+x.adapt+x.ref+x.note).join('|');let e=[...host.children].find(c=>c.classList.contains(cls))
  if(!all.length){e?.remove();return}
  if(e?.dataset.key!==key){const id='s'+ ++serial,big=host.closest('#lesson'),n=document.createElement('div');n.className=cls+' srcWrap';n.dataset.key=key;n.innerHTML=(cls==='srcPage'&&L>=0?ui.learn(L,topic()[L].title,big):'')+ui.refs(id,words(all),cls!=='srcPage');store.set(id,all);if(e){store.delete(e.querySelector('[data-src]').dataset.src);e.replaceWith(n)}else host.append(n);e=n}
  const last=[...host.children].filter(c=>!c.matches('.footBar,dialog')).at(-1);if(last!==e)last.after(e)}
 const same=a=>{const seen=new Set();return a.filter(x=>{const k=x.type+x.ref;if(seen.has(k))return false;seen.add(k);return true})}
 // Page parts. A fold keeps its own line. A card that is not from the CPG, on a page that is, says so beside its words.
 const roots=()=>[[$('companion'),()=>$('companion').querySelector('.newScreen')||$('companion')],[document.querySelector('main'),host],[$('library'),()=>$('library').querySelector('.rg')],[$('roundPanel'),()=>$('roundPanel')],[$('walk'),()=>$('walk').querySelector('.walkBody')||$('walk')],[$('lesson'),()=>$('lesson')],...['usPanel','cxPanel','clPanel','bpPanel'].map(i=>[$(i),()=>$(i).querySelector('.usBody')])]
 const host=()=>{const c=$('shortCard');return c?.checkVisibility()?c:$('form')}
 const beside='.jCard,.rgCard,.mriCard,.panel41,.cpgNote,.clNorm',shown=e=>e.parentElement?.checkVisibility()
 function page(root,at){
  const h=at();if(!root||!h||root.tagName==='DIALOG'&&!root.open)return
  const top=[],folds=new Map(),side=[]
  for(const e of root.querySelectorAll('details.origin')){
   if(!e.parentElement.checkVisibility()&&!e.closest('details:not(.origin)'))continue
   const f=e.parentElement.closest('details:not(.origin)');if(f&&root.contains(f)){if(!folds.has(f))folds.set(f,[]);folds.get(f).push(read(e))}else top.push([read(e),e])}
  // Blood products keeps its sources as two paragraphs in a fold. The same words become two rows.
  const fold=root.querySelector('.btRef');if(fold&&fold.parentElement.checkVisibility()){const [a,b]=[...fold.querySelectorAll('p')].map(e=>e.textContent);top.push([{type:'CPG',own:true,ref:'§9.4.2 · pp. 55–57 · Recommendation 9 · Algorithms 3–4',note:'',doc:'',adapt:false,list:[[55,57]],lesson:51},fold],[{type:'MOH',own:false,ref:'National Blood Centre Handbook on Clinical Use of Blood, §§3.2–3.3',note:b,doc:'',list:[],name:'National Blood Centre handbook 2020'},fold])}
  const cpg=top.some(([x])=>x.own)
  for(const [x,e] of top){const c=cpg&&!x.own&&!x.calc&&!x.mixed?e.closest(beside):null;if(c&&root.contains(c))side.push([x,c])}
  const aside=new Set(side.map(([x])=>x)),byCard=new Map();for(const [x,c] of side){if(!byCard.has(c))byCard.set(c,[]);byCard.get(c).push(x)}
  put(h,same(top.map(([x])=>x).filter(x=>!aside.has(x))),'srcPage',fit(root,h))
  for(const [f,a] of folds)put(f,same(a),'srcFold');for(const [c,a] of byCard)put(c,same(a),'srcSide')
  for(const e of root.querySelectorAll('.srcFold'))if(!folds.has(e.parentElement))e.remove()
  for(const e of root.querySelectorAll('.srcSide'))if(!byCard.has(e.parentElement))e.remove()
  for(const e of root.querySelectorAll('.srcPage'))if(e.parentElement!==h)e.remove()}
 // An answer in Cik Aedes brings its own lessons as buttons. The most specific becomes the Learn link, after the things to do: the last one, unless that is a broad lesson. The rest are not shown.
 function lessons(f){
  const L=[...f.querySelectorAll(':scope>button')].filter(b=>/^Lesson: /.test(b.textContent));if(!L.length)return
  // A list of closest pages is a choice of results, so every lesson found stays.
  const list=/Closest pages in this app/.test(f.textContent),own=list?null:L.filter(b=>!/: (Virus, leakage and shock|Persistent shock)/.test(b.textContent)).at(-1)||L[0]
  L.forEach(b=>{if(own&&b!==own){b.remove();return}const t=b.textContent.slice(8);b.className='uiLearn';b.innerHTML=ui.cpg+'<span><b>Learn:</b> '+t+'</span><i aria-hidden="true"></i>';f.append(b)})
  const first=[...f.querySelectorAll(':scope>button.side')][0];if(first&&!f.querySelector(':scope>button.lead'))first.className='lead'}
 // Lines under earlier answers must not push the newest one, or its emergency button, down the screen.
 function answers(){
  const d=$('ask'),last=[...d.querySelectorAll('.me')].at(-1),y=last?.getBoundingClientRect().top
  for(const f of d.querySelectorAll('.found')){const a=[...f.querySelectorAll(':scope>details.origin')].map(read);for(const x of a)x.lesson=-1;lessons(f);put(f,a,'srcPage')}
  const by=last?last.getBoundingClientRect().top-y:0;if(by){let e=last;while(e&&!(e.scrollHeight>e.clientHeight+1&&/auto|scroll/.test(getComputedStyle(e).overflowY)))e=e.parentElement;if(e)e.scrollTop+=by}}
 // Meds: its labels were pictures, and its references sat in a fold. Both become the same line.
 function drug(){
  const m=$('medPanel'),tags=[...m.querySelectorAll('.medTags>span')].map(e=>e.textContent),fold=[...m.querySelectorAll('details')].find(d=>d.querySelector('summary')?.textContent==='Evidence and sources');if(!m.open||!fold)return
  fold.classList.add('medRefs');for(const t of m.querySelectorAll('.medTags'))t.classList.toggle('none',![...t.children].some(e=>!/^(CPG|MOH|ICU|Guideline)$/.test(e.textContent)))
  const links=[...fold.querySelectorAll('a')],inside=tags.includes('CPG'),p=links.filter(a=>/^(CPG|Algorithm)/.test(a.textContent)).map(a=>a.textContent.replace(/\s*↗/,'')),out=links.filter(a=>!/^(CPG|Algorithm)/.test(a.textContent)),all=[]
  const c=p.length?{type:'CPG',own:true,ref:p.map(x=>x.replace(/^CPG /,'')).join(' · '),note:[...fold.querySelectorAll('p')].map(e=>e.textContent).filter(t=>!/^(Malaysian adult|Badges describe)/.test(t)).join(' '),doc:'Malaysia · Management of Dengue in Adults, 4th ed.',list:span(p.join(' ')),adapt:false}:null
  const from=flat(c?.list||[]);if(c)c.lesson=from.some(x=>x===63)?15:from.some(x=>x>=32&&x<=34)&&!from.includes(76)?7:lesson({ref:'',note:''},c.list)
  if(c&&inside)all.push(c)
  for(const a of out){const n=a.textContent.replace(/\s*↗/,'');all.push({type:'REF',ref:n,note:'',doc:'',list:[],name:ext(n),href:a.href})}
  if(c&&!inside)all.push(c)
  for(const e of m.querySelectorAll('details.origin'))if(!e.parentElement.closest('details:not(.origin)')){const x=read(e);if(!all.some(y=>y.ref===x.ref)&&!(x.own&&c))all.push(x)}
  if(all.length)put(m,all,'srcPage')}
 const ext=n=>/SmPC|DailyMed/.test(n)?'product label':/^MOH NAG/.test(n)?'MOH National Antimicrobial Guideline':/^WHO/.test(n)?'WHO arboviral guidance':/^(Royal Cornwall|NHS Lothian|Walton Centre|SCCM|DBTH|NHS Scotland)/.test(n)?n.split(' · ')[0]+' guideline':/^NHS SPS/.test(n)?'NHS Specialist Pharmacy Service':n.split(' · ')[0]
 let busy=false
 function run(){if(busy)return;busy=true;try{for(const [r,at] of roots())page(r,at);if($('ask').open)answers();drug()}finally{eye.takeRecords();busy=false}}
 const eye=new MutationObserver(run)
 // The list. One row for each source, in the words the label had.
 let origin=null,reading=''
 function open(id){
  const all=store.get(id),d=$('srcSheet');if(!all)return
  origin=document.activeElement
  const kinds=[['cpg','CPG recommendation','Malaysia, Management of Dengue in Adults, 4th ed.',x=>x.own],['more','Supplementary guidance','Not in the dengue CPG.',x=>!x.own&&!x.calc],['calc','App calculation','Worked out by this app from what you enter.',x=>x.calc]]
  const item=x=>'<li><b>'+(x.own?clean(x.ref):clean((x.type==='MOH'&&x.doc&&!x.mixed?x.doc+', ':'')+x.ref.replace(/\. Not in the (dengue )?CPG/,'').replace(/^Not in the CPG$/,'Published normal ranges')))+'</b>'+(x.own&&x.adapt?'<em>Adapted for this app</em>':'')+(x.note?'<p>'+x.note+'</p>':'')+(x.href?'<a href="'+x.href+'" target="_blank" rel="noopener">Open the reference</a>':'')+'</li>'
  d.innerHTML='<div class="srcTop">'+backButton('srcLine.close()')+'<h2 tabindex="-1">Clinical references</h2></div>'+kinds.map(([k,t,sub,is])=>{const a=all.filter(is);return a.length?'<section class="srcKind" data-kind="'+k+'"><h3>'+t+'</h3><small>'+sub+'</small><ul>'+a.map(item).join('')+'</ul></section>':''}).join('')+(all.some(x=>x.type==='REF')?'<p class="srcNote">The use and the dose can come from different references. Check your local product and protocol.</p>':'')
  if(!d.open)d.showModal();d.scrollTop=0;d.querySelector('h2').focus({preventScroll:true})}
 const close=()=>$('srcSheet').close()
 function learn(i){if($('srcSheet').open)close();learnV3.topic(i);reading=$('lessonTitle')?.textContent||''}
 // Back from that lesson returns to the page it was opened from, not to the list of lessons.
 document.addEventListener('click',e=>{
  const l=e.target.closest?.('[data-learn]');if(l){learn(+l.dataset.learn);return}
  const b=e.target.closest?.('[data-src]');if(b){open(b.dataset.src);return}
  if(reading&&e.target.closest?.('#learnV3 [data-back]')){const same=$('lessonTitle')?.textContent===reading;reading='';if(same){e.stopPropagation();e.preventDefault();learnV3.close()}}},true)
 function init(){
  $('learnV3').addEventListener('close',()=>{reading=''})
  $('srcSheet').addEventListener('click',e=>{if(e.target===$('srcSheet'))close()})
  $('srcSheet').addEventListener('close',()=>{if(origin?.isConnected&&!$('learnV3').open)origin.focus({preventScroll:true});origin=null})
  document.body.classList.add('srcOn');eye.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open','hidden','class']});run()}
 return {init,open,close,learn,read,run,words,lesson,all:id=>store.get(id)}
})()
srcLine.init()
