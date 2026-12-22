// The learning hub is isolated from patient assessment, storage and calculators.
const learnV3=(()=>{
 const topics=dengueLessons,groups=[...new Set(topics.map(t=>t.group))];
 let returnFrom=null,active=null,query='',filter='All',locationY=0,returnY=0;
 const completed=new Set(),answers=new Map();
 const clean=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const label=(i)=>guides.link(i).replace('onclick="guides.show('+i+')"','onclick="learnV3.guide('+i+')"');
 function dialog(){return $('learnV3')}
 function head(title,back){return '<div class="v3-learn-head"><button type="button" onclick="learnV3.'+back+'()">‹ Back</button><h2>'+title+'</h2></div>'}
 function show(){if(!dialog().open)dialog().showModal()}
 function count(){return completed.size+' of '+topics.length+' complete this session'}
 function open(restore=false){
  active=null;const el=dialog();
  if(!restore){query='';filter='All';locationY=0}
  el.innerHTML=head('Learn dengue','close')+'<div class="learn-index-layout"><div class="learn-index-tools">'+
   '<div class="v3-learn-hero"><h3>Learn dengue.</h3><p>Adult clinical learning</p></div>'+
   '<div class="learn-progress"><div><strong>Clinical curriculum</strong><span>'+count()+'</span></div><progress value="'+completed.size+'" max="'+topics.length+'" aria-label="Lessons completed"></progress><small>Progress is for this session only.</small></div>'+
   '<label class="learn-search"><span>Find a topic, e.g. HLH, HCT, pregnancy</span><input type="search" id="learnSearch" placeholder="Search lessons" autocomplete="off"></label>'+
   '<div id="learnFilters" class="learn-filters" aria-label="Lesson topics"></div></div><div class="learn-index-content"><div id="learnResults" aria-live="polite"></div>'+
   '<section class="learn-library"><h3>Visual reference library</h3><p>Practice bedside interpretation with 21 illustrated guides.</p><button class="learn-primary" onclick="learnV3.trajectory()">Explore the disease trajectory ↗</button><details><summary>All 21 visual guides</summary><div class="v3-all-guides">'+Array.from({length:21},(_,i)=>label(i)).join('')+'</div></details></section>'+
   '<p class="learn-note">Original teaching summaries based on the Malaysian adult dengue CPG, 4th edition (2026). MaHTAS, Ministry of Health Malaysia. Adult clinical preview; use alongside the full guideline and local protocols.</p></div></div>';
  el.querySelector('#learnSearch').value=query;
  el.querySelector('#learnSearch').addEventListener('input',e=>{query=e.currentTarget.value;renderIndex()});
  renderIndex();show();el.scrollTop=restore?locationY:0;el.querySelector('button').focus({preventScroll:true});
 }
 function renderIndex(){
  const matched=topics.map((t,i)=>({t,i})).filter(({t})=>(filter==='All'||filter===t.group)&&(!query.trim()||[t.title,t.intro,t.group,t.sections.flat().join(' '),t.take,t.q].join(' ').toLowerCase().includes(query.trim().toLowerCase())));
  $('learnFilters').innerHTML=['All',...groups].map((g,i)=>'<button type="button" aria-pressed="'+(filter===g)+'" onclick="learnV3.setFilter('+i+')">'+g+'</button>').join('');
  $('learnResults').innerHTML=(query.trim()||filter!=='All'?'<p class="learn-match">'+matched.length+' matching '+(matched.length===1?'lesson':'lessons')+'</p>':'')+
  (matched.length?groups.map(g=>{const rows=matched.filter(({t})=>t.group===g);return rows.length?'<section class="learn-group"><h3>'+g+'</h3><div class="v3-learn-path">'+rows.map(({t,i})=>'<button type="button" class="v3-lesson" onclick="learnV3.topic('+i+')"><img loading="lazy" src="'+t.art+'" alt=""><span><strong>'+t.title+'</strong><small>'+t.intro+'</small></span><b class="lesson-mark" aria-label="'+(completed.has(i)?'Completed':'Open lesson')+'">'+(completed.has(i)?'✓':'›')+'</b></button>').join('')+'</div></section>':''}).join(''):'<div class="learn-empty"><strong>No matching lessons</strong><p>Try another term or select All topics.</p><button onclick="learnV3.resetSearch()">Clear search</button></div>');
 }
 function setFilter(i){filter=['All',...groups][i]||'All';renderIndex()}
 function resetSearch(){query='';filter='All';$('learnSearch').value='';renderIndex()}
 function close(){if(dialog().open)dialog().close()}
 function index(){open(true)}
 function topic(i,restore=false){
  const t=topics[i];if(!t)return;
  const el=dialog();if(active===null&&!restore)locationY=el.scrollTop;active=i;
  el.innerHTML=head('Clinical lesson','index')+
   '<article class="learn-article"><div class="learn-article-hero" style="background-image:linear-gradient(90deg,#391223e8,#39122377),url('+t.art+')"><small>'+t.group+'</small><h3>'+t.title+'</h3><p>'+t.intro+'</p></div>'+
   '<div class="learn-reading">'+t.sections.map(([title,body])=>'<section><h4>'+title+'</h4><p>'+body+'</p></section>').join('')+'</div>'+
   '<div class="learn-take"><strong>Clinical takeaway</strong><p>'+t.take+'</p></div>'+
   '<section class="learn-practice"><h3>Apply what you learned</h3><p class="learn-example">Fictional teaching case</p><p class="learn-case">'+t.q+'</p><div id="learnOptions" class="learn-options"></div><div id="learnFeedback" aria-live="polite"></div></section>'+
   '<section class="learn-related"><h3>Visualise the concept</h3>'+(t.trajectory?'<button class="learn-primary" onclick="learnV3.trajectory()">Explore animated trajectory ↗</button>':'')+'<div class="v3-all-guides">'+t.guides.map(label).join('')+'</div></section>'+
   '<section class="learn-source"><h3>Read the guideline</h3><p>Malaysia · Management of Dengue in Adults (4th ed., 2026), printed pp. '+t.pp+'. MaHTAS, Ministry of Health Malaysia.</p><a class="learn-primary" target="_blank" rel="noopener" href="./cpg-2026.pdf#page='+(t.pdf+1)+'">Open related CPG pages ↗</a><small>The full PDF is available offline once saved through Clinical sources.</small></section>'+
   '<div class="learn-next"><button type="button" onclick="learnV3.index()">All lessons</button>'+(i+1<topics.length?'<button class="learn-primary" type="button" onclick="learnV3.topic('+(i+1)+')">Next lesson ›</button>':'<button class="learn-primary" onclick="learnV3.index()">Finish ›</button>')+'</div></article>';
  renderQuiz();show();el.scrollTop=restore?returnY:0;el.querySelector('button').focus({preventScroll:true});
 }
 function renderQuiz(){
  const t=topics[active],picked=answers.get(active);
  $('learnOptions').innerHTML=t.options.map((s,i)=>'<button type="button" class="learn-answer'+(picked===i?' chosen':'')+(picked!==undefined&&i===t.correct?' right':'')+'" aria-pressed="'+(picked===i)+'" onclick="learnV3.answer('+i+')">'+clean(s)+(picked!==undefined&&i===t.correct?'<b aria-label="Correct answer">✓</b>':'')+'</button>').join('');
  $('learnFeedback').innerHTML=picked===undefined?'':'<div class="learn-feedback '+(picked===t.correct?'correct':'retry')+'"><strong>'+(picked===t.correct?'Correct. Lesson complete.':'Not quite. Review the reasoning and try again.')+'</strong><p>'+t.why+'</p></div>';
 }
 function answer(i){if(active===null||!Number.isInteger(i)||i<0||i>=topics[active].options.length)return;answers.set(active,i);if(i===topics[active].correct)completed.add(active);renderQuiz();$('learnOptions').children[i].focus({preventScroll:true})}
 function leaveTo(id,showOther){returnY=dialog().scrollTop;if(active===null)locationY=returnY;returnFrom=id;close();showOther()}
 function guide(i){leaveTo('lesson',()=>guides.show(i))}
 function trajectory(){leaveTo('roundPanel',()=>roundUI.open(3))}
 document.addEventListener('close',e=>{if(e.target.id===returnFrom){returnFrom=null;const i=active;i===null?open(true):topic(i,true)}},true)
 return {open,close,index,topic,answer,guide,trajectory,setFilter,resetSearch}
})()
