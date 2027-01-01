// Case files: plays one patient of casedata.js, six scenes, six kinds of task. A wrong step shows why and may be tried again; only the first try counts.
// Fictional and separate from the patient session. It saves nothing itself: play.js keeps which files are finished.
const caseFile=(()=>{
 const NEED=4,KEEP=2,runs={}
 // Six scenes still need 4. Longer files need two thirds, rounded up: 10 needs 7, 12 needs 8.
 const need=n=>n<=6?NEED:Math.ceil(n*2/3)
 // A scene marked crit is safety-critical. Missing one first time means the file is not closed, however well the rest went.
 const missedCrit=()=>run.list.some((s,i)=>s.crit&&run.marks[i]!==true)
 let run=null
 const $c=id=>document.getElementById(id),shuffle=a=>{const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[x[i],x[j]]=[x[j],x[i]]}return x}
 const roman=['xiv','xv','xvi','xvii'],pdf=p=>roman.includes(p)?19+roman.indexOf(p):p+22
 const cite=(p,short)=>'<a class="cite" target="_blank" rel="noopener" href="./cpg-2026.pdf#page='+pdf(p)+'">'+(short?'':'CPG ')+'p. '+p+' ↗</a>'
 const pages=s=>[...new Set((s.p||[]).map(x=>x[0]))]
 const outside=s=>s.src?'<p class="cfSrc">Not in the dengue CPG. '+[...new Set(s.src.map(x=>x[0]))].join(' · ')+'</p>':''
 const cites=s=>(pages(s).length?'<p class="cfCites">CPG '+pages(s).map(p=>cite(p,1)).join(' ')+'</p>':'')+outside(s)
 const btn=(js,label,cls='')=>'<button type="button"'+(cls?' class="'+cls+'"':'')+' onclick="caseFile.'+js+'">'+label+'</button>'
 const figure=g=>'<button type="button" class="cfPic" aria-label="Make the picture larger or smaller" onclick="this.classList.toggle(\'big\')"><img src="cpg-'+g+'.webp" alt="From the CPG: '+learnV3.figure(g)+'"></button>'
 const near=(s,v)=>v>=(s.lo??s.a)&&v<=(s.hi??s.a)
 // Numbers stay in order, words are mixed.
 const mix=a=>a.every(t=>/^[\d.,]+/.test(t))?[...a].sort((x,y)=>parseFloat(x.replace(',',''))-parseFloat(y.replace(',',''))):shuffle(a)
 function deal(){
  const s=run.list[run.at],k=s.k
  run.t={s,k,slip:false,over:false,no:new Set(),yes:new Set(),on:new Set(),got:[],last:'',shown:false,
   opts:k==='one'?shuffle([[s.a[0],'',1],...s.a.slice(1)]):k==='many'?shuffle([...s.yes.map(t=>[t,'',1]),...s.no]):k==='order'?shuffle(s.steps):k==='form'?s.f.map(([n,r,w])=>[n,mix([r,...w]),r]):null}
 }
 // The whole file, or three of its scenes three days later. A file left half way waits until the page is closed.
 function open(id,review){
  const key=id+(review?'+':'');run=runs[key]
  if(!run){const c=caseFiles[id],list=review?shuffle(c.sc.map((s,i)=>i)).slice(0,3).sort((a,b)=>a-b):c.sc.map((s,i)=>i);run=runs[key]={id,key,c,review:!!review,order:list,list:list.map(i=>c.sc[i]),at:0,marks:[],step:'scene'};deal()}
  return run
 }
 const half=id=>{const r=runs[id];return !!r&&r.step==='scene'&&(r.at>0||r.marks.length>0)}
 const drop=()=>{if(run?.step==='end')delete runs[run.key];run=null}
 // The first try is what counts.
 const slip=()=>{run.t.slip=true},done=()=>{run.t.over=true;run.marks[run.at]=!run.t.slip}
 function tap(i){const {t}=run;if(t.over)return
  if(t.k==='one'){if(t.opts[i][2]){t.yes.add(i);done()}else{t.no.add(i);slip()}}
  else if(t.k==='many'){if(t.no.has(i)||t.yes.has(i))return;t.on.has(i)?t.on.delete(i):t.on.add(i);t.last='';return paint(i)}
  else if(t.k==='order'){if(t.opts[i]===t.s.steps[t.got.length]){t.got.push(i);t.last='';if(t.got.length===t.opts.length)done()}else{t.last=i;slip()}}
  paint(i)
 }
 function check(){const {t}=run;if(t.over)return
  if(t.k==='many'){if(!t.on.size)return
   for(const i of t.on)(t.opts[i][2]?t.yes:t.no).add(i);const bad=[...t.on].some(i=>!t.opts[i][2]);t.on.clear();const left=t.s.yes.length-t.yes.size
   if(bad||left)slip();if(!left)done();else t.last=left;return paint()}
  const raw=$c('cfNum').value.trim().replace(/,(?=\d{3}\b)/g,'').replace(',','.'),v=parseFloat(raw);if(!/^\d*\.?\d+$/.test(raw))return $c('cfNum').focus()
  if(near(t.s,v)){t.last=raw;done()}else{t.last=raw;slip();t.tries=(t.tries||0)+1}
  paint()
 }
 function fill(r,i){const {t}=run,[,o,right]=t.opts[r];if(t.over||t.got[r])return
  if(o[i]===right)t.got[r]=right;else{t.no.add(r+'-'+i);slip()}
  if(t.opts.every((x,j)=>t.got[j]))done();paint(r)
 }
 function tell(){run.t.shown=true;run.t.last=String(run.t.s.a);slip();done();paint()}
 function next(){if(!run?.t.over)return
  run.t=null;do run.at++;while(run.at<run.list.length&&run.marks[run.at]===true)
  if(run.at>=run.list.length){run.step='end';const ok=score();if(ok>=(run.review?KEEP:need(run.list.length))&&!missedCrit())nightWard.closed(run.id,run.review)}else deal()
  show()
 }
 const score=()=>run.marks.filter(Boolean).length
 // Only the scenes that slipped are played again.
 function again(){run.step='scene';run.at=run.marks.findIndex(m=>!m);deal();show()}
 const show=()=>{learnV3.redraw();$c('qHead')?.focus({preventScroll:true})}
 function paint(i){
  learnV3.redraw(true);const {t}=run,go=t.over&&document.querySelector('.cfGo')
  const f=go||(t.k==='num'?$c('cfNum'):t.k==='form'?$c('cfForm').children[i]?.querySelector('button:not(:disabled)')||$c('cfForm').querySelector('button:not(:disabled)'):i===undefined?$c('cfTask').querySelector('button:not(:disabled)'):$c('cfTask').querySelectorAll('.cfOpt')[i])
  const g=f?.disabled?$c('cfTask').querySelector('button:not(:disabled)'):f;g?.focus({preventScroll:true})
  if(t.over)requestAnimationFrame(()=>document.querySelector('.cfWhy')?.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}))
 }
 // One answer. The reason a wrong one is wrong stays under it.
 const opt=(i,text,why,cls,off,tag='',press)=>'<button type="button" class="cfOpt '+cls+'"'+(off?' disabled':'')+(press===undefined?'':' aria-pressed="'+press+'"')+' onclick="caseFile.tap('+i+')"><span>'+text+(why?'<small>'+why+'</small>':'')+'</span>'+(tag?'<b>'+tag+'</b>':'')+'</button>'
 function task(){
  const {t}=run,{s,k,over,opts}=t
  if(k==='one')return opts.map(([x,why],i)=>{const n=t.no.has(i),y=t.yes.has(i);return opt(i,x,n||over&&!y?why:'',n?'no':y?'yes':'',n||over,n?'No':y?'Correct':'')}).join('')
  if(k==='many')return opts.map(([x,why,r],i)=>{const n=t.no.has(i),y=t.yes.has(i),on=t.on.has(i);return opt(i,x,n||over&&!r?why:'',n?'no':y?'yes':on?'on':'',n||y||over,n?'No':y?'Yes':on?'✓':'',n||y||over?undefined:on)}).join('')+
   (over?'':'<p class="cfSay" aria-live="polite">'+(t.last?t.last+' more to find.':'')+'</p>'+btn('check()','Check','primary cfCheck'))
  if(k==='order')return opts.map((x,i)=>{const n=t.got.indexOf(i);return opt(i,x,'',n>=0?'yes':t.last===i?'no':'',n>=0||over,n>=0?String(n+1):t.last===i?'Something comes first':'')}).join('')
  if(k==='num')return '<div class="cfCalc"><label for="cfNum">Your answer</label><span><input id="cfNum" type="text" inputmode="decimal" autocomplete="off" value="'+(t.last||'').replace(/[^\d.]/g,'')+'"'+(over?' disabled':'')+' onkeydown="if(event.key===\'Enter\')caseFile.check()"><b>'+(s.u||'')+'</b></span></div>'+
   (over?'':'<p class="cfSay" aria-live="polite">'+(t.last?'Not '+t.last+'. '+s.tip:'')+'</p>'+btn('check()','Check','primary cfCheck')+(t.tries>1?btn('tell()','Show me the answer','cfTell'):''))
  return '<div id="cfForm" class="cfForm">'+opts.map(([n,o,r],j)=>{const got=t.got[j],bad=o.some((x,i)=>t.no.has(j+'-'+i))
   return '<fieldset class="'+(got?'done':'')+'"><legend>'+n+'</legend>'+(got?'<p><b>'+got+'</b><i aria-hidden="true">✓</i></p>':'<div>'+o.map((x,i)=>'<button type="button"'+(t.no.has(j+'-'+i)?' class="no" disabled':'')+' onclick="caseFile.fill('+j+','+i+')">'+x+(t.no.has(j+'-'+i)?'<span class="vh"> is not right</span>':'')+'</button>').join('')+'</div>'+(bad?'<p class="cfSay" aria-live="polite">Not that one. Look on '+cite(pages(s)[0])+'</p>':''))+'</fieldset>'}).join('')+'</div>'
 }
 const table=t=>'<div class="cfTable"><table><thead><tr>'+t[0].map((h,i)=>i?'<th scope="col">'+h+'</th>':'<td></td>').join('')+'</tr></thead><tbody>'+t.slice(1).map(r=>'<tr><th scope="row">'+r[0]+'</th>'+r.slice(1).map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
 const bar=()=>'<div class="cfBar" role="img" aria-label="Scene '+(run.at+1)+' of '+run.list.length+'">'+run.list.map((s,i)=>'<i class="'+(run.marks[i]===true?'ok':run.marks[i]===false?'no':i===run.at?'now':'')+'"></i>').join('')+'</div>'
 const hint={one:'',many:'Choose every one that fits, then check.',order:'Tap them from first to last.',num:'',form:'Tap one answer on each line.'}
 function scene(){
  const {c,t}=run,{s}=t,over=t.over
  return '<div class="learnPage nwPage caseFile"><header class="cfHead"><p><b>'+c.title+'</b> <span>'+c.who+'</span></p>'+bar()+'</header>'+
   '<section class="cfScene">'+(s.g?'<b class="nwTag">Mortality learning point</b>':'')+'<h3 id="qHead" tabindex="-1">'+s.w+'</h3><p>'+s.s+'</p>'+(s.t?table(s.t):'')+(s.pic?figure(s.pic):'')+(s.viz&&typeof phViz!=='undefined'?phViz.draw(s.viz):'')+'</section>'+
   '<section class="cfAsk"><h4>'+s.q+'</h4>'+(hint[s.k]&&!over?'<p class="cfHint">'+hint[s.k]+'</p>':'')+'<div id="cfTask">'+task()+'</div>'+
   '<div aria-live="polite">'+(over?'<div class="cfWhy"><b>'+(t.shown?'The answer is '+s.a.toLocaleString('en')+(s.u?' '+s.u:'')+'.':t.slip?'Right this time.':'Right first time.')+'</b><p>'+s.why+'</p>'+cites(s)+'</div>'+btn('next()',last()?'Close the file':'Next scene','primary cfGo')+(s.after?'<details class="cfMore"><summary>See it in the CPG</summary>'+figure(s.after)+'</details>':''):'')+'</div></section></div>'
 }
 const last=()=>!run.list.some((s,i)=>i>run.at&&run.marks[i]!==true)
 function end(){
  const {c,list,marks,review}=run,n=list.length,ok=score(),want=review?KEEP:need(n),crit=missedCrit(),pass=ok>=want&&!crit,ways=nightWard.after(run.id,pass,review)
  return '<div class="learnPage nwPage caseFile"><header class="nwWho"><p>'+c.title+', '+c.who+'</p><h3 id="qHead" tabindex="-1">'+(pass?'Case closed':'Not closed yet')+'</h3><p>'+ok+' of '+n+' right first time. '+(pass?'':crit?'One of the scenes you missed is one a patient cannot afford. Play it again.':'You need '+want+'. Play the '+(n-ok)+' that slipped again.')+'</p></header>'+
   '<section class="nwCard"><h4>'+(ok===n?'What you did':'What to read again')+'</h4><ul class="nwTicks">'+list.map((s,i)=>'<li class="'+(marks[i]?'yes':s.crit?'crit':'')+'"><i aria-hidden="true">'+(marks[i]?'✓':'○')+'</i><span><b>'+s.q+'</b>'+(s.crit&&!marks[i]?'<em>This one matters most</em>':'')+'<span class="vh">'+(marks[i]?' Right first time':' Slipped')+'</span>'+(marks[i]?'':' '+cites(s))+'</span></li>').join('')+'</ul></section>'+
   (c.dbf&&!review?debrief(c.dbf,list):'')+
   '<div class="learnNext">'+(pass?'':btn('again()','Play '+(n-ok===1?'that one':'those '+(n-ok)),'primary'))+ways+'</div><p class="learnNote">Fictional patients and simulated readings, written from the CPG. A finished file is practice, not proof of competence. Only the files you finish are saved, on this device.</p></div>'
 }
 // The debrief is not a scene and is not scored. It says what happened, what changed the course, and where the first chance was.
 const debrief=(d,list)=>{const ml=list.reduce((a,s)=>a+(s.ml||0),0)
  return '<section class="nwCard cfDbf"><h4>What happened</h4><p>'+d.out+'</p>'+
  (ml?'<p class="cfMl"><b>'+ml.toLocaleString('en')+' mL</b> of intravenous fluid in all'+(d.kg?', '+Math.round(ml/d.kg)+' mL/kg for '+d.kg+' kg':'')+'</p>':'')+
  '<dl><dt>What changed the course</dt><dd>'+d.turn+'</dd><dt>The first sign</dt><dd>'+d.first+'</dd><dt>The earliest chance to act</dt><dd>'+d.early+'</dd></dl>'+
  (d.line?'<h4>The timeline</h4><ol class="cfLine">'+d.line.map(([w,t])=>'<li><b>'+w+'</b><span>'+t+'</span></li>').join('')+'</ol>':'')+
  '<p class="cfRead">'+d.read+'</p></section>'}
 const page=()=>run.step==='end'?end():scene()
 return {open,half,drop,page,tap,check,fill,tell,next,again,cite,pages:id=>[...new Set(caseFiles[id].sc.flatMap(pages))],get run(){return run}}
})()
