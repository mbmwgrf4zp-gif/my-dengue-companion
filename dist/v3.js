// The learning area is isolated from patient assessment, storage and calculators.
const learnV3=(()=>{
 const topics=dengueLessons,order=lessonOrder,groups=[...new Set(order.map(i=>topics[i].group))]
 // Three doors. Everything else is one page behind one of them, with Back to the door it came from.
 const doing=['practise','patients','quick','map','night'],tops=[['practise','Training'],['lessons','Lessons'],['lookup','Look up']]
 const under={night:['practise','On the road'],patients:['practise','All patients'],quick:['lookup','17 recommendations'],map:['lookup','CPG map'],cases:['practise','Case questions'],atlas:['lookup','Atlas'],guides:['lookup','Visual guides']}
 // Read these before the first ward call. The owner approves this list; the order is the order of an illness.
 const must=[1,3,25,30,33,36,7,6,41,42,43,18]
 // The shock chapter is long, so it carries small headings. Key = the first lesson under each.
 const heads={8:'Shock, step by step',10:'Will more fluid help?',9:'Shock that does not settle',11:'Bleeding and blood',12:'Support in ICU'}
 let picDoor=false,mustOpen=false,restOpen=false,onPath=false
 let returnFrom=null,view='lessons',active=null,caseAt=0,query='',pocket=null,listY=0,readY=0,fresh=-1,party='',pic=null,picFrom=null,picQ='',zoomed=1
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
  if(!restore){view='practise';mustOpen=restOpen=onPath=false;play.reset();active=null;pic=picFrom=null;query='';pocket=null;listY=readY=0}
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
  const busy=doing.includes(view)&&play.busy(),seeing=view==='atlas'&&pic!==null,sub=under[view],deep=reading||busy||seeing||!!sub,library=!doing.includes(view),door=sub?sub[0]:view
  dialog().innerHTML='<div class="learnHead'+(deep?' reading':'')+'">'+backButton(busy?'play.back()':seeing?'learnV3.leavePic()':'learnV3.'+(reading&&!document.body.hasAttribute('data-wide')?'index':sub?'up':'close')+'()',{name:'learnBack'})+'<h2 tabindex="-1"'+(view==='quick'?' class="long"':'')+'>'+(sub&&!busy&&!seeing?sub[1]:'Learn dengue')+'</h2><div class="learnTabs" role="group" aria-label="Learning sections">'+tops.map(([k,s])=>'<button type="button" aria-pressed="'+(door===k)+'" onclick="learnV3.show(\''+k+'\')">'+s+'</button>').join('')+'</div>'+
   '</div>'+
   (!library?play.page(view):view==='lessons'?'<div class="learnBody'+(reading?' reading':'')+'"><div class="learnList">'+listTools()+'<div id="learnResults" aria-live="polite"></div></div><div class="learnRead">'+(reading?lesson(active):overview())+'</div></div>':view==='atlas'?(seeing?picPage():atlasPage()):view==='guides'?guidePage():view==='lookup'?lookPage():casePage())
  if(!library)play.after()
  if(view==='lessons'){
   const s=$('learnSearch');s.value=query
   s.addEventListener('input',e=>{query=e.currentTarget.value;renderIndex()})
   renderIndex()
  }
  if(reading){renderQuiz(active);if(topics[active].draw)vis.paint()}else vis.stop()
  if(view==='atlas'&&!seeing){const s=$('atlasSearch');s.value=picQ;s.addEventListener('input',e=>{picQ=e.currentTarget.value;$('atlasGrid').innerHTML=atlasGrid()})}
  if(view==='cases')renderQuiz(caseAt)
 }
 function listTools(){
  return cik.entry()+'<label class="learnSearch">Find a topic<input type="search" id="learnSearch" placeholder="HLH, HCT, pregnancy" autocomplete="off"></label>'
 }
 const progress=()=>'<div class="learnProgress"><span>'+completed.size+' of '+topics.length+' lessons complete</span><progress value="'+completed.size+'" max="'+topics.length+'" aria-label="Lessons completed"></progress></div>'
 const note='<p class="learnNote">Original teaching summaries based on the Malaysian adult dengue CPG, 4th edition (2026). MaHTAS, Ministry of Health Malaysia. For adult patients; use alongside the full guideline and local protocols.</p>'
 const nextIn=(list,from=-1)=>{const n=list.indexOf(from);return [...list.slice(n+1),...list.slice(0,n+1)].find(i=>!completed.has(i))??-1}
 // Where to go on: the must-know list first. Someone who has moved on to another chapter carries on there.
 function going(){
  const last=play.read().at(-1),m=nextIn(must,must.includes(last)?last:-1)
  if(last===undefined||must.includes(last)&&m>=0)return [m,'Start here',true]
  const n=nextIn(order,last);return n<0?[-1]:[n,'Carry on',false]
 }
 function mustList(){
  const k=must.filter(i=>completed.has(i)).length
  return '<section class="must'+(mustOpen?' open':'')+'"><h4><button type="button" class="mustHead" aria-expanded="'+mustOpen+'" onclick="learnV3.must()"><span>Must know<small>12 lessons to read before your first ward call</small></span><b>'+(k===must.length?'All read':k+' of '+must.length)+'</b></button></h4>'+(mustOpen?'<ol>'+must.map((i,n)=>'<li><button type="button" class="mustRow" onclick="learnV3.topic('+i+',true)"><i>'+(n+1)+'</i><span>'+topics[i].title+'</span>'+state(i)+'</button></li>').join('')+'</ol>':'')+'</section>'
 }
 // Lessons whose last answer was wrong.
 const lookRow=()=>{const l=order.filter(i=>play.look().includes(i));return l.length?'<button type="button" class="dueRow" onclick="learnV3.topic('+l[0]+')"><b>'+l.length+(l.length===1?' lesson':' lessons')+' to look at again</b><small>Next: '+topics[l[0]].title+'</small></button>':''}
 const state=i=>play.look().includes(i)?'<b class="lookAgain">Look again</b>':completed.has(i)?'<b>Done</b>':''
 function overview(){
  const [next,word,path]=going(),card=party?cik.done(party,size(party)):'',first=!completed.size&&play.first();if(active===null)party=''
  return '<div class="learnOverview">'+card+'<p class="learnCount"><b>'+completed.size+' of '+topics.length+'</b> lessons complete</p>'+
   (next>=0?'<button type="button" class="hero nextUp book" onclick="learnV3.turn(this,'+next+','+path+')"><i class="bookCover" aria-hidden="true"><i class="bookPage"></i><img src="cpg-cover.webp" alt="" width="336" height="518"></i><span class="bookText"><small>'+(completed.size?path?'Next must-know lesson':word:word)+'</small><b>'+topics[next].title+'</b><span>'+topics[next].intro+'</span></span></button>':'<p><b>All lessons complete.</b></p>')+lookRow()+play.dueRow()+
   (first?'<button type="button" class="firstOne" onclick="play.start(\''+first.id+'\')"><span>Rather meet a patient first?<small>'+first.title+', about 3 minutes</small></span></button>':nightWard.strip())+mustList()+note+'</div>'
 }
 // The cover opens, then the lesson shows. A second tap, or reduced motion, goes straight in.
 let turning=0
 function turn(b,next,path){
  const go=()=>{clearTimeout(turning);turning=0;if(b.isConnected)topic(next,path)}
  if(turning||matchMedia('(prefers-reduced-motion: reduce)').matches)return go()
  b.classList.add('opening');turning=setTimeout(go,290)
 }
 // Things to look up, not to study.
 function lookPage(){
  const row=(js,t,s,pic)=>'<button type="button" class="lookCard" onclick="'+js+'">'+(pic?'<img src="'+pic+'" alt="" loading="lazy">':'')+'<span><b>'+t+'</b><small>'+s+'</small></span></button>'
  return '<div class="learnPage lookPage">'+cik.entry()+'<h3>Algorithms</h3><div class="algs">'+[1,2,3,4].map(n=>{const x=find('alg-'+n);return '<button type="button" onclick="learnV3.pic(\'alg-'+n+'\')"><b>'+n+'</b><span>'+x[1].replace(/^Algorithm \d\. /,'')+'</span></button>'}).join('')+'</div><h3>Pictures and guides</h3>'+
   row("learnV3.show('atlas')",'Atlas','Every figure, table and form in the CPG',find('fig-7')[4])+row("learnV3.show('guides')",'Visual guides','21 guides to bedside readings and trends',find('fig-10')[4])+row('learnV3.trajectory()','Disease trajectory','How each number moves through the illness',find('fig-8')[4])+
   '<h3>What you know so far</h3>'+[['map','CPG map','Which sections of the CPG you still know'],['quick','The 17 recommendations','What the CPG most wants you to remember']].map(([k,t,s])=>'<button type="button" class="practiseRow" onclick="learnV3.show(\''+k+'\')"><span>'+t+'<small>'+s+'</small></span></button>').join('')+'<a class="readCpg" target="_blank" rel="noopener" href="./cpg-2026.pdf">Open the full CPG ↗</a></div>'
 }
 function renderIndex(){
  const q=query.trim().toLowerCase()
  // Ward words still find the lesson, now that the lesson uses the medical word.
  const medical=t=>t.replace(/weak heart/g,'cardiac dysfunction').replace(/hidden/g,'occult').replace(/\bdrips?\b/g,'iv fluid').replace(/\b(?:tummy|belly)\b/g,'abdom').replace(/^(?:slow )?refill$/g,'crt')
  const matched=order.map(i=>({t:topics[i],i})).filter(({t})=>!q||[t.title,t.tags||'',t.intro,t.group,t.sections.flat().join(' '),t.take,t.q].join(' ').toLowerCase().split('\n').some(t=>t.includes(q)||t.includes(medical(q))))
  $('learnResults').innerHTML=(q?'<p class="learnMatch">'+matched.length+' matching '+(matched.length===1?'lesson':'lessons')+'</p>':'')+
   (q?'':'<section class="must rest'+(restOpen?' open':'')+'"><h4><button type="button" class="mustHead" aria-expanded="'+restOpen+'" onclick="learnV3.rest()"><span>Other lessons<small>'+(topics.length-must.length)+' more, by chapter</small></span><b>'+[...completed].filter(i=>!must.includes(i)).length+' of '+(topics.length-must.length)+'</b></button></h4></section>')+
   (matched.length?'<div class="wallet'+(q||restOpen?'':' folded')+'">'+groups.map((g,n)=>{
    const rows=matched.filter(({t})=>t.group===g),all=topics.flatMap((t,i)=>t.group===g?[i]:[]),done=all.filter(i=>completed.has(i)).length,open=!!q||pocket===n
    return rows.length?'<section class="t'+n+(open?' open':'')+'"><h3><button type="button" class="pocket" aria-expanded="'+open+'" onclick="learnV3.pocket('+n+')"><span>'+g+'</span><small>'+(done?done+' of '+all.length+' done':all.length+' lessons')+'</small></button></h3>'+rows.map(({t,i})=>(!q&&heads[i]?'<h4 class="rowHead">'+heads[i]+'</h4>':'')+'<button type="button" class="lessonRow" onclick="learnV3.topic('+i+')"'+(active===i?' aria-current="true"':'')+'><span>'+t.title+'<small>'+t.intro+'</small></span>'+(state(i)||(must.includes(i)?'<i class="drawn">Must know</i>':t.draw?'<i class="drawn">Interactive</i>':''))+'</button>').join('')+'</section>':''}).join('')+'</div>':'<div class="learnEmpty">'+cik.bug()+'<strong>No lesson on that.</strong><p>Try another word, or ask me.</p><button type="button" class="primary" onclick="cik.open();cik.put(document.getElementById(\'learnSearch\').value)">Ask Cik Aedes</button><button type="button" onclick="learnV3.resetSearch()">Clear search</button></div>')
 }
 const quiz='<p class="learnExample">Fictional teaching case</p>'
 // Lessons with a path start with the case and end with a new patient. The others keep the case at the end.
 function lesson(i){
  const t=topics[i],p=t.path,li=x=>'<li>'+x+'</li>',rest=p?t.figs.filter(f=>f!==p.fig):t.figs||[]
  const parts=t.sections.map(([title,body])=>'<section><h4>'+title+'</h4><p>'+body+'</p></section>').join('')
  const at=t.at?'<section><h4>At the bedside</h4><p>'+t.at+'</p></section>':'',slips=t.slips?'<section class="slips"><h4>Easy to get wrong</h4><ul>'+t.slips.map(li).join('')+'</ul></section>':'',take='<div class="learnTake"><h4>Clinical takeaway</h4><p>'+t.take+'</p></div>',figs=rest.length?'<div class="figRow">'+rest.map(figCard).join('')+'</div>':''
  const ask=(h,note,q,id)=>'<section class="learnPractice"><h4>'+h+'</h4>'+note+'<p class="learnCase">'+q+'</p><div id="'+id+'Options"></div><div id="'+id+'Feedback" aria-live="polite"></div></section>'
  const body=!p?(t.draw?vis.html(t.draw,t.title):'')+parts+at+slips+take:
   ask('Try it first',quiz,t.q,'try')+(t.draw?'<h4 class="seeWhy">See why</h4>'+vis.html(t.draw,t.title):'')+
   '<section><h4>What the CPG says</h4>'+bigFig(p.fig)+'</section>'+at+
   '<section class="nextDo"><h4>What to do next</h4><ol>'+p.act.map(([x,pg])=>'<li>'+x+(pg?' <small class="nw">p.&nbsp;'+pg+'</small>':/not from the dengue CPG/.test(x)?'':' <small class="nw">Good practice, not a CPG line</small>')+'</li>').join('')+'</ol>'+figs+'</section>'+slips+take+
   ask('Now a new patient','<p class="learnExample">Fictional teaching case. This one completes the lesson.</p>',p.check.q,'learn')+'<details class="moreText"><summary>Read more</summary>'+parts+'</details>'
  return '<article class="learnArticle t'+groups.indexOf(t.group)+(p?' guided':'')+'"><header><p>'+t.group+'</p><h3 tabindex="-1" id="lessonTitle">'+t.title+'</h3><p>'+t.intro+'</p></header>'+
   '<div class="learnText">'+body+'</div>'+
   '<div class="learnAside">'+(p?'':ask('Apply it',quiz,t.q,'learn')+(figs?'<section><h4>In the CPG</h4>'+figs+'</section>':''))+
   (t.cards||t.tool?'<section><h4>Practise and use</h4><div class="guideLinks">'+(t.cards?'<button type="button" class="guideLink" onclick="learnV3.cards(\''+t.cards+'\')">Recall cards on this topic</button>':'')+(t.tool?'<button type="button" class="guideLink" onclick="learnV3.tool(\''+t.tool[1]+'\')">Open the tool: '+t.tool[0]+'</button>':'')+'</div></section>':'')+
   (!t.trajectory&&!t.guides.length?'':'<section><h4>See it</h4><div class="guideLinks">'+(t.trajectory?'<button type="button" class="guideLink" onclick="learnV3.trajectory()">Animated disease trajectory</button>':'')+t.guides.map(guideLink).join('')+'</div></section>')+
   '<section><h4>Read the guideline</h4><p>Malaysia · Management of Dengue in Adults (4th ed., 2026), printed pp. '+t.pp+'. MaHTAS, Ministry of Health Malaysia.</p><a target="_blank" rel="noopener" href="./cpg-2026.pdf#page='+(t.pdf+1)+'">Open related CPG pages ↗</a><p><small>The full PDF is available offline once saved through Clinical sources.</small></p></section></div>'+
   '<div class="learnNext"><button type="button" onclick="learnV3.index()">All lessons</button>'+(after(i)>=0?'<button type="button" class="primary" onclick="learnV3.topic('+after(i)+','+(onPath&&must.includes(after(i)))+')">Next: '+topics[after(i)].title+'</button>':'<button type="button" class="primary" onclick="learnV3.index()">Finish</button>')+'</div></article>'
 }
 // On the must-know path, Next follows the path. Elsewhere it follows the chapters.
 const after=i=>{const m=onPath&&must.includes(i)?(must.slice(must.indexOf(i)+1).find(x=>!completed.has(x))??must.find(x=>x!==i&&!completed.has(x))??-1):-1;return m>=0?m:order[order.indexOf(i)+1]??-1}
 // The CPG's own pictures, unchanged.
 const atlasPdf=p=>typeof p==='string'?{xiv:19,xv:20,xvi:21,xvii:22}[p]:p+22
 const find=id=>cpgAtlas.find(x=>x[0]===id)
 const figCard=id=>{const x=find(id);return x[4]?'<button type="button" class="fig" onclick="learnV3.pic(\''+id+'\')"><img src="'+x[4]+'" alt="" loading="lazy"><span>'+x[1]+'<small>CPG p. '+x[2]+'</small></span></button>':'<a class="fig page" target="_blank" rel="noopener" href="./cpg-2026.pdf#page='+atlasPdf(x[2])+'"><span>'+x[1]+'<small>Opens CPG p. '+x[2]+' ↗</small></span></a>'}
 function atlasGrid(){
  const q=picQ.trim().toLowerCase().split(/\s+/).filter(Boolean),hit=cpgAtlas.filter(x=>q.every(w=>(x[1]+' '+x[3]+' '+(x[5]||'')).toLowerCase().includes(w)))
  const part=(t,re)=>{const l=hit.filter(x=>re.test(x[0]));return l.length?'<h4>'+t+'</h4><div class="figGrid">'+l.map(x=>figCard(x[0])).join('')+'</div>':''}
  return hit.length?part('Figures',/^fig/)+part('Tables and lists',/^(?!fig|alg|app)/)+part('Algorithms',/^alg/)+part('Appendices',/^app/):'<p>Nothing by that name. Try one word, such as “fluid” or “IgM”.</p>'
 }
 const thanks='Malaysia. Clinical Practice Guidelines: Management of Dengue in Adults (4th ed., 2026). MaHTAS, Ministry of Health Malaysia.'
 function atlasPage(){return '<div class="learnPage atlas"><p>The guideline’s own figures and tables. Tap one to enlarge it.</p><label class="learnSearch">Find a figure<input type="search" id="atlasSearch" placeholder="IgM, shock, fluid" autocomplete="off"></label><div id="atlasGrid" aria-live="polite">'+atlasGrid()+'</div><p class="learnNote">Shown unchanged with acknowledgement to '+thanks+' Items from other publishers carry their printed credit.</p></div>'}
 function picPage(){
  const x=find(pic),used=order.filter(i=>topics[i].figs?.includes(pic))
  return '<div class="learnPage picPage"><h3 tabindex="-1" id="picTitle">'+x[1]+'</h3><div class="zoom" role="group" aria-label="Size">'+[[1,'Fit'],[1.7,'Larger'],[2.6,'Largest']].map(([z,t])=>'<button type="button" aria-pressed="'+(zoomed===z)+'" data-z="'+z+'" onclick="learnV3.zoom('+z+')">'+t+'</button>').join('')+'</div>'+
   '<div class="picBox" tabindex="0" role="region" aria-label="Picture, scrolls when enlarged"><img id="picImg" src="'+x[4]+'" alt="'+x[1]+'. Original image from the CPG, printed page '+x[2]+'." style="width:'+zoomed*100+'%"></div>'+
   '<p class="credit">'+(x[5]?'<b>Printed credit:</b> '+x[5]+'.<br>':'')+'From: '+thanks+' Page '+x[2]+'. Shown unchanged.</p>'+
   '<a class="readCpg" target="_blank" rel="noopener" href="./cpg-2026.pdf#page='+atlasPdf(x[2])+'">Open the CPG page ↗</a>'+(used.length&&picFrom===null?'<h4>Lessons that use it</h4><div class="guideLinks">'+used.map(i=>'<button type="button" class="guideLink" onclick="learnV3.topic('+i+')">'+topics[i].title+'</button>').join('')+'</div>':'')+'</div>'
 }
 function showPic(id){if(!find(id)?.[4])return;remember();picFrom=view==='lessons'?active:null;picDoor=view==='lookup';zoomed=1;pic=id;view='atlas';draw();place(false);$('picTitle').focus({preventScroll:true})}
 function leavePic(){pic=null;if(picFrom!==null){const i=picFrom;picFrom=null;view='lessons';active=i;draw();place(true)}else{if(picDoor){picDoor=false;view='lookup'}draw();place(false);dialog().querySelector('h2').focus({preventScroll:true})}}
 function zoom(z){zoomed=z;$('picImg').style.width=z*100+'%';for(const b of dialog().querySelectorAll('.zoom button'))b.setAttribute('aria-pressed',String(+b.dataset.z===z))}
 function cards(k){view='map';active=null;play.practise(k)}
 function guidePage(){
  const set=(title,from,to)=>'<section><h3>'+title+'</h3><div class="guideGrid">'+Array.from({length:to-from},(_,i)=>guideLink(from+i)).join('')+'</div></section>'
  return '<div class="learnPage"><p>21 illustrated guides for bedside interpretation. All values are teaching examples.</p>'+set('Reading a measurement',0,13)+set('Reading a trend',13,21)+note+'</div>'
 }
 const bigFig=id=>{const x=find(id);return '<button type="button" class="bigFig" onclick="learnV3.pic(\''+id+'\')"><img src="'+x[4]+'" alt="'+x[1]+'"><span>'+x[1]+'<small>CPG p. '+x[2]+'. Tap to enlarge</small></span></button>'}
 function casePage(){
  const t=topics[caseAt]
  return '<div class="learnPage learnCases">'+progress()+'<div class="caseNav"><button type="button" onclick="learnV3.caseGo('+((caseAt+topics.length-1)%topics.length)+')">‹ Previous</button><span>Case '+(caseAt+1)+' of '+topics.length+'</span><button type="button" onclick="learnV3.caseGo('+((caseAt+1)%topics.length)+')">Next ›</button></div><section class="learnPractice"><p class="learnExample">'+t.group+'. Fictional teaching case</p><p class="learnCase" tabindex="-1" id="caseText">'+final(t).q+'</p><div id="learnOptions"></div><div id="learnFeedback" aria-live="polite"></div><button type="button" class="guideLink" onclick="learnV3.topic('+caseAt+')">Read the lesson: '+t.title+'</button></section></div>'
 }
 // The question that completes a lesson: the new patient where there is one, otherwise the case.
 const final=t=>t.path?t.path.check:t
 // The right answer is stored first, so each showing gets its own order.
 const mixed=new Map(),mix=k=>{if(!mixed.has(k)){const a=[0,1,2];for(let n=2;n>0;n--){const m=Math.random()*(n+1)|0;[a[n],a[m]]=[a[m],a[n]]}mixed.set(k,a)}return mixed.get(k)}
 const fresher=i=>{for(const k of [i,'try'+i]){answers.delete(k);mixed.delete(k)}}
 // After an answer every option says why it is right or wrong.
 function choices(x,k,js){
  const picked=answers.get(k),told=picked!==undefined
  return mix(k).map(j=>'<button type="button" class="learnAnswer'+(told&&j===0?' right':picked===j?' wrong':'')+(told?' told':'')+'" data-n="'+j+'" aria-pressed="'+(picked===j)+'"'+(told?' disabled':'')+' onclick="learnV3.'+js+'('+j+')"><span>'+clean(x.options[j])+(told?'<small>'+x.no[j]+'</small>':'')+'</span>'+(told&&j===0?'<b>Correct</b>':picked===j?'<b>Your answer</b>':'')+'</button>').join('')
 }
 function renderTry(i){
  const t=topics[i],k='try'+i;if(!t.path||!$('tryOptions'))return
  $('tryOptions').innerHTML=choices(t,k,'tryIt')
  $('tryFeedback').innerHTML=answers.has(k)?'<p class="tryNext">'+(answers.get(k)===0?'Right. ':'Not this time. ')+'Now see why.</p>':''
 }
 function tryIt(j){if(active===null||!topics[active].path||answers.has('try'+active)||![0,1,2].includes(j))return;answers.set('try'+active,j);renderTry(active);$('tryFeedback').tabIndex=-1;$('tryFeedback').focus({preventScroll:true})}
 function renderQuiz(i){
  const t=topics[i],picked=answers.get(i);renderTry(i)
  $('learnOptions').innerHTML=choices(final(t),i,'answer')
  $('learnFeedback').innerHTML=picked===undefined?'':'<div class="learnFeedback"><strong>'+(picked===0?'Correct. Lesson complete.':'Not this time. Marked “Look again”.')+'</strong>'+(picked===0?'':'<p>Read the reasons, then come back to this lesson later and answer it again.</p>')+(picked===0&&fresh===i&&view==='lessons'?cik.done(t.group,size(t.group),cik.grave(t)):cik.quiz(picked===0,t))+'</div>'
 }
 // The first answer counts. A wrong one keeps the lesson open and marks it to look at again.
 function answer(j){
  const i=view==='cases'?caseAt:active
  if(i===null||![0,1,2].includes(j)||answers.has(i))return
  answers.set(i,j);const had=completed.has(i);if(j===0){completed.add(i);play.markRead(i)}else play.markLook(i)
  // The group is finished by this answer, not by answering again later.
  fresh=!had&&topics.every((x,n)=>x.group!==topics[i].group||completed.has(n))?i:-1
  // Never beside a case on shock or bleeding: she waits on the lesson list instead.
  if(fresh>=0&&cik.grave(topics[i])&&!/shock|complication/i.test(topics[i].group))party=topics[i].group
  renderQuiz(i);if(view==='lessons')renderIndex()
  const bar=dialog().querySelector('.learnProgress');if(bar)bar.outerHTML=progress()
  $('learnFeedback').tabIndex=-1;$('learnFeedback').focus({preventScroll:true})
 }
 // One topic card is open at a time, like pulling one card out of a wallet.
 function openPocket(n){pocket=pocket===n&&!query?null:n;renderIndex();$('learnResults').querySelector('.t'+n+' .pocket')?.focus({preventScroll:true})}
 function resetSearch(){query='';$('learnSearch').value='';renderIndex()}
 // The playing pages redraw themselves; keep says whether to stay at the same height.
 function redraw(keep){const box=wide()?dialog().querySelector('.learnPage'):dialog(),y=keep&&box?box.scrollTop:0;draw();const now=wide()?dialog().querySelector('.learnPage'):dialog();if(now)now.scrollTop=y}
 const at=k=>{view=k;active=null;if(!dialog().open)dialog().showModal()}
 function close(){if(dialog().open)dialog().close()}
 function show(k){remember();play.reset();view=k;active=null;pic=picFrom=null;draw();place(false);(under[view]?dialog().querySelector('h2'):dialog().querySelector('.learnTabs [aria-pressed=true]')).focus({preventScroll:true})}
 function index(){remember();active=null;view='lessons';draw();place(false);dialog().querySelector('h2').focus({preventScroll:true})}
 function topic(i,path=false){if(!topics[i])return;onPath=path===true;if(dialog().open)remember();fresher(i);view='lessons';active=i;pic=picFrom=null;pocket=groups.indexOf(topics[i].group);draw();if(!dialog().open)dialog().showModal();place(false);$('lessonTitle').focus({preventScroll:true})}
 function up(){show(under[view]?.[0]||'lessons')}
 function openRest(){restOpen=!restOpen;renderIndex();$('learnResults').querySelector('.mustHead').focus({preventScroll:true})}
 function openMust(){mustOpen=!mustOpen;const s=dialog().querySelector('.learnOverview .must');if(!s)return;s.outerHTML=mustList();dialog().querySelector('.learnOverview .mustHead').focus({preventScroll:true})}
 function caseGo(i){if(!topics[i])return;fresher(i);caseAt=i;draw();place(false);$('caseText').focus({preventScroll:true})}
 function leaveTo(id,other){remember();returnFrom=id;close();other()}
 function guide(i){leaveTo('lesson',()=>guides.show(i))}
 function trajectory(){leaveTo('roundPanel',()=>roundUI.open(3))}
 document.addEventListener('close',e=>{if(e.target.id===returnFrom){returnFrom=null;open(true)}else if(e.target.id==='learnV3')vis.stop()},true)
 // Where Learn stands, so Back can return to it.
 function mark(){
  if(dialog().open)remember()
  const s=[view,active,caseAt,query,pocket,listY,readY,pic,picFrom,picQ,zoomed,picDoor,mustOpen,restOpen,onPath],busy=doing.includes(view)&&play.busy(),place=play.place(),seen=view==='atlas'&&pic!==null,read=view==='lessons'&&active!==null
  return {key:busy?play.at():read?'lesson'+active:seen?'pic'+pic:under[view]?'learn:'+view:'learn',label:busy?'Practice':read?'Lesson':seen?'Picture':view==='atlas'?'Atlas':view==='guides'?'Guides':'Learn',
   open(){[view,active,caseAt,query,pocket,listY,readY,pic,picFrom,picQ,zoomed,picDoor,mustOpen,restOpen,onPath]=s;if(doing.includes(view))place();open(true)}}
 }
 return {mark,up,must:openMust,rest:openRest,mustKnow:must,pic:showPic,figure:id=>find(id)?.[1]||'',leavePic,zoom,cards,tool:k=>cik.test(k),order,redraw,at,wiped:()=>completed.clear(),open,close,index,show,topic,turn,caseGo,answer,tryIt,guide,trajectory,pocket:openPocket,resetSearch,forget:()=>{returnFrom=null}}
})()
