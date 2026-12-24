// The learning area is isolated from patient assessment, storage and calculators.
const learnV3=(()=>{
 const topics=dengueLessons,groups=[...new Set(topics.map(t=>t.group))]
 const doing=['patients','quick','map'],tops=[['patients','Patients'],['quick','Quick round'],['map','CPG map'],['lessons','Library']]
 const views=[['lessons','Lessons'],['guides','Visual guides'],['cases','Case questions']]
 let returnFrom=null,view='patients',active=null,caseAt=0,query='',pocket=null,listY=0,readY=0,fresh=-1,party=''
 const size=g=>topics.filter(x=>x.group===g).length
 const completed=new Set(play.read()),answers=new Map()
 const clean=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
 const wide=()=>matchMedia('(min-width:1024px)').matches
 const dialog=()=>$('learnV3')
 const guideName=i=>guides.link(i).replace(/<[^>]+>|▧|&nbsp;/g,'').trim().replace(/ guide$/,'')
 const guideLink=i=>'<button type="button" class="guideLink" onclick="learnV3.guide('+i+')">'+guideName(i)+'</button>'
 // On a phone the page scrolls; on a workstation the lesson list and the reader scroll separately.
 const scroller=part=>wide()?dialog().querySelector(part==='list'?'.learnList':'.learnRead'):dialog()
 function remember(){const l=scroller('list'),r=scroller('read');if(wide()){listY=l?.scrollTop||0;readY=r?.scrollTop||0}else if(active===null)listY=dialog().scrollTop;else readY=dialog().scrollTop}
 function open(restore=false){
  if(!restore){view='patients';play.reset();active=null;query='';pocket=null;listY=readY=0}
  draw();if(!dialog().open)dialog().showModal()
  place(restore)
 }
 function place(restore){
  const l=scroller('list'),r=scroller('read')
  if(wide()){if(l)l.scrollTop=listY;if(r)r.scrollTop=restore?readY:0}
  else dialog().scrollTop=active===null?(view==='lessons'?listY:restore?readY:0):restore?readY:0
 }
 function draw(){
  const reading=view==='lessons'&&active!==null
  const busy=doing.includes(view)&&play.busy(),deep=reading||busy,library=!doing.includes(view)
  dialog().innerHTML='<div class="learnHead'+(deep?' reading':'')+'">'+backButton(busy?'play.back()':'learnV3.'+(reading&&!document.body.hasAttribute('data-wide')?'index':'close')+'()',{name:'learnBack'})+'<h2 tabindex="-1">Learn dengue</h2><div class="learnTabs" role="group" aria-label="Learning sections">'+tops.map(([k,s])=>'<button type="button" aria-pressed="'+(library?k==='lessons':view===k)+'" onclick="learnV3.show(\''+k+'\')">'+s+'</button>').join('')+'</div>'+
   (library?'<div class="learnTabs learnSub" role="group" aria-label="Library">'+views.map(([k,s])=>'<button type="button" aria-pressed="'+(view===k)+'" onclick="learnV3.show(\''+k+'\')">'+s+'</button>').join('')+'<button type="button" onclick="learnV3.trajectory()">Disease trajectory</button></div>':'')+'</div>'+
   (!library?play.page(view):view==='lessons'?'<div class="learnBody'+(reading?' reading':'')+'"><div class="learnList">'+listTools()+'<div id="learnResults" aria-live="polite"></div></div><div class="learnRead">'+(reading?lesson(active):overview())+'</div></div>':view==='guides'?guidePage():casePage())
  if(!library)play.after()
  if(view==='lessons'){
   const s=$('learnSearch');s.value=query
   s.addEventListener('input',e=>{query=e.currentTarget.value;renderIndex()})
   renderIndex()
  }
  if(reading)renderQuiz(active)
  if(view==='cases')renderQuiz(caseAt)
 }
 function listTools(){
  return cik.entry()+'<label class="learnSearch">Find a topic<input type="search" id="learnSearch" placeholder="HLH, HCT, pregnancy" autocomplete="off"></label>'
 }
 const progress=()=>'<div class="learnProgress"><span>'+completed.size+' of '+topics.length+' lessons complete</span><progress value="'+completed.size+'" max="'+topics.length+'" aria-label="Lessons completed"></progress></div>'
 const note='<p class="learnNote">Original teaching summaries based on the Malaysian adult dengue CPG, 4th edition (2026). MaHTAS, Ministry of Health Malaysia. Adult clinical preview; use alongside the full guideline and local protocols.</p>'
 function overview(){
  const next=topics.findIndex((_,i)=>!completed.has(i))
  const card=party?cik.done(party,size(party)):'';if(active===null)party=''
  return '<div class="learnOverview">'+card+'<h3>'+completed.size+' of '+topics.length+'</h3><p>lessons complete</p>'+
   (next>=0?'<button type="button" class="primary nextUp" onclick="learnV3.topic('+next+')"><small>'+(completed.size?'Next lesson':'Start here')+'</small>'+topics[next].title+'</button>':'<p><b>All lessons complete.</b></p>')+note+'</div>'
 }
 function renderIndex(){
  const q=query.trim().toLowerCase()
  const matched=topics.map((t,i)=>({t,i})).filter(({t})=>!q||[t.title,t.intro,t.group,t.sections.flat().join(' '),t.take,t.q].join(' ').toLowerCase().includes(q))
  $('learnResults').innerHTML=(q?'<p class="learnMatch">'+matched.length+' matching '+(matched.length===1?'lesson':'lessons')+'</p>':'')+
   (matched.length?'<div class="wallet">'+groups.map((g,n)=>{
    const rows=matched.filter(({t})=>t.group===g),all=topics.flatMap((t,i)=>t.group===g?[i]:[]),done=all.filter(i=>completed.has(i)).length,open=!!q||pocket===n
    return rows.length?'<section class="t'+n+(open?' open':'')+'"><h3><button type="button" class="pocket" aria-expanded="'+open+'" onclick="learnV3.pocket('+n+')"><span>'+g+'</span><small>'+(done?done+' of '+all.length+' done':all.length+' lessons')+'</small></button></h3>'+rows.map(({t,i})=>'<button type="button" class="lessonRow" onclick="learnV3.topic('+i+')"'+(active===i?' aria-current="true"':'')+'><span>'+t.title+'<small>'+t.intro+'</small></span>'+(completed.has(i)?'<b>Done</b>':'')+'</button>').join('')+'</section>':''}).join('')+'</div>':'<div class="learnEmpty">'+cik.bug()+'<strong>No lesson on that.</strong><p>Try another word, or ask me.</p><button type="button" class="primary" onclick="cik.open();cik.put(document.getElementById(\'learnSearch\').value)">Ask Cik Aedes</button><button type="button" onclick="learnV3.resetSearch()">Clear search</button></div>')
 }
 const quiz='<p class="learnExample">Fictional teaching case</p>'
 function lesson(i){
  const t=topics[i]
  return '<article class="learnArticle t'+groups.indexOf(t.group)+'"><header><p>'+t.group+'</p><h3 tabindex="-1" id="lessonTitle">'+t.title+'</h3><p>'+t.intro+'</p></header>'+
   '<div class="learnText">'+t.sections.map(([title,body])=>'<section><h4>'+title+'</h4><p>'+body+'</p></section>').join('')+'<div class="learnTake"><h4>Clinical takeaway</h4><p>'+t.take+'</p></div></div>'+
   '<div class="learnAside"><section class="learnPractice"><h4>Apply it</h4>'+quiz+'<p class="learnCase">'+t.q+'</p><div id="learnOptions"></div><div id="learnFeedback" aria-live="polite"></div></section>'+
   '<section><h4>See it</h4><div class="guideLinks">'+(t.trajectory?'<button type="button" class="guideLink" onclick="learnV3.trajectory()">Animated disease trajectory</button>':'')+t.guides.map(guideLink).join('')+'</div></section>'+
   '<section><h4>Read the guideline</h4><p>Malaysia · Management of Dengue in Adults (4th ed., 2026), printed pp. '+t.pp+'. MaHTAS, Ministry of Health Malaysia.</p><a target="_blank" rel="noopener" href="./cpg-2026.pdf#page='+(t.pdf+1)+'">Open related CPG pages ↗</a><p><small>The full PDF is available offline once saved through Clinical sources.</small></p></section></div>'+
   '<div class="learnNext"><button type="button" onclick="learnV3.index()">All lessons</button>'+(i+1<topics.length?'<button type="button" class="primary" onclick="learnV3.topic('+(i+1)+')">Next: '+topics[i+1].title+'</button>':'<button type="button" class="primary" onclick="learnV3.index()">Finish</button>')+'</div></article>'
 }
 function guidePage(){
  const set=(title,from,to)=>'<section><h3>'+title+'</h3><div class="guideGrid">'+Array.from({length:to-from},(_,i)=>guideLink(from+i)).join('')+'</div></section>'
  return '<div class="learnPage"><p>21 illustrated guides for bedside interpretation. All values are teaching examples.</p>'+set('Reading a measurement',0,13)+set('Reading a trend',13,21)+note+'</div>'
 }
 function casePage(){
  const t=topics[caseAt]
  return '<div class="learnPage learnCases">'+progress()+'<div class="caseNav"><button type="button" onclick="learnV3.caseGo('+((caseAt+topics.length-1)%topics.length)+')">‹ Previous</button><span>Case '+(caseAt+1)+' of '+topics.length+'</span><button type="button" onclick="learnV3.caseGo('+((caseAt+1)%topics.length)+')">Next ›</button></div><section class="learnPractice"><p class="learnExample">'+t.group+'. Fictional teaching case</p><p class="learnCase" tabindex="-1" id="caseText">'+t.q+'</p><div id="learnOptions"></div><div id="learnFeedback" aria-live="polite"></div><button type="button" class="guideLink" onclick="learnV3.topic('+caseAt+')">Read the lesson: '+t.title+'</button></section></div>'
 }
 function renderQuiz(i){
  const t=topics[i],picked=answers.get(i)
  $('learnOptions').innerHTML=t.options.map((s,j)=>'<button type="button" class="learnAnswer'+(picked!==undefined&&j===t.correct?' right':picked===j?' wrong':'')+'" aria-pressed="'+(picked===j)+'" onclick="learnV3.answer('+j+')"><span>'+clean(s)+'</span>'+(picked!==undefined&&j===t.correct?'<b>Correct</b>':picked===j?'<b>Your answer</b>':'')+'</button>').join('')
  $('learnFeedback').innerHTML=picked===undefined?'':'<div class="learnFeedback"><strong>'+(picked===t.correct?'Correct. Lesson complete.':'Not quite. Review the reasoning and try again.')+'</strong><p>'+t.why+'</p>'+(picked===t.correct&&fresh===i&&view==='lessons'?cik.done(t.group,size(t.group),cik.grave(t)):cik.quiz(picked===t.correct,t))+'</div>'
 }
 function answer(j){
  const i=view==='cases'?caseAt:active
  if(i===null||!Number.isInteger(j)||j<0||j>=topics[i].options.length)return
  answers.set(i,j);const had=completed.has(i);if(j===topics[i].correct){completed.add(i);play.markRead(i)}
  // The group is finished by this answer, not by answering again later.
  fresh=!had&&topics.every((x,n)=>x.group!==topics[i].group||completed.has(n))?i:-1
  // Never beside a case on shock or bleeding: she waits on the lesson list instead.
  if(fresh>=0&&cik.grave(topics[i])&&!/shock|complication/i.test(topics[i].group))party=topics[i].group
  renderQuiz(i);if(view==='lessons')renderIndex()
  const bar=dialog().querySelector('.learnProgress');if(bar)bar.outerHTML=progress()
  $('learnOptions').children[j].focus({preventScroll:true})
 }
 // One topic card is open at a time, like pulling one card out of a wallet.
 function openPocket(n){pocket=pocket===n&&!query?null:n;renderIndex();$('learnResults').querySelector('.t'+n+' .pocket')?.focus({preventScroll:true})}
 function resetSearch(){query='';$('learnSearch').value='';renderIndex()}
 // The playing pages redraw themselves; keep says whether to stay at the same height.
 function redraw(keep){const box=wide()?dialog().querySelector('.learnPage'):dialog(),y=keep&&box?box.scrollTop:0;draw();const now=wide()?dialog().querySelector('.learnPage'):dialog();if(now)now.scrollTop=y}
 const at=k=>{view=k;active=null;if(!dialog().open)dialog().showModal()}
 function close(){if(dialog().open)dialog().close()}
 function show(k){remember();play.reset();view=k;active=null;draw();place(false);dialog().querySelector('.learnTabs [aria-pressed=true]').focus({preventScroll:true})}
 function index(){remember();active=null;view='lessons';draw();place(false);dialog().querySelector('h2').focus({preventScroll:true})}
 function topic(i){if(!topics[i])return;if(dialog().open)remember();view='lessons';active=i;pocket=groups.indexOf(topics[i].group);draw();if(!dialog().open)dialog().showModal();place(false);$('lessonTitle').focus({preventScroll:true})}
 function caseGo(i){if(!topics[i])return;caseAt=i;draw();place(false);$('caseText').focus({preventScroll:true})}
 function leaveTo(id,other){remember();returnFrom=id;close();other()}
 function guide(i){leaveTo('lesson',()=>guides.show(i))}
 function trajectory(){leaveTo('roundPanel',()=>roundUI.open(3))}
 document.addEventListener('close',e=>{if(e.target.id===returnFrom){returnFrom=null;open(true)}},true)
 return {redraw,at,wiped:()=>completed.clear(),open,close,index,show,topic,caseGo,answer,guide,trajectory,pocket:openPocket,resetSearch,forget:()=>{returnFrom=null}}
})()
