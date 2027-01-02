const shell33=(()=>{
const lines={
 home:'M3 10 12 3l9 7v10h-6v-7H9v7H3Z',
 tools:'M5 3h14v18H5z M8 7h8M9 12h.2m5.6 0h.2M9 16h.2m5.6 0h.2',
 meds:'M4 20a5 5 0 0 1 0-7L13 4a5 5 0 0 1 7 7l-9 9a5 5 0 0 1-7 0ZM8.5 8.5l7 7',
 more:'M4 12h.3M12 12h.3M20 12h.3',
 repeat:'M4 10a8 8 0 1 1 1 7M4 4v6h6',plus:'M12 4v16M4 12h16',
 signs:'M12 3 2 20h20ZM12 9v4m0 3v.2',pulse:'M2 12h5l3-8 4 16 3-8h5',
 down:'M3 5v14h18M6 7l5 6 4-4 6 7h-5m5 0v-5',
 drop:'M12 2Q5 11 5 14a7 7 0 1 0 14 0Q19 11 12 2ZM8 14q0 3 3 4',
 organ:'M10 3v7C6 7 3 13 3 19q0 3 7-1V9m4-6v7c4-3 7 3 7 9q0 3-7-1V9',
 fluid:'M8 3h8v12H8zM8 10h8m-4 5v4q0 3 4 2',
 check:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM8 12l3 3 5-6',
 list:'M7 5H4v16h16V5h-3M8 3h8v4H8zM8 12h8M8 16h5',
 search:'M16 10a6 6 0 1 1-12 0 6 6 0 1 1 12 0Zm-1 5 6 6',
 chart:'M3 4v16h18M6 15l4-6 4 3 6-8',
 book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
 share:'M8 6l4-4 4 4M12 2v13M7 10H4v11h16V10h-3',
 help:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9.5 9.7a2.5 2.5 0 1 1 3.7 2.2Q12 12.6 12 13.8M12 16.8v.2',
 info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 11v5M12 7v.2',
 person:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM3 21q0-8 9-8l3 1m4 1v7m-3.5-3.5h7'}
// Learn: a small drawing in the colours of the CPG cover, with no logos. The letters are drawn, so they look the same on every phone.
const cpgIcon='<svg class="cpgIcon" aria-hidden="true" viewBox="0 0 24 24"><path fill="#fff" d="M6 2H20Q21 2 21 3V21Q21 22 20 22H6Z"/><path stroke="#8d9db5" stroke-width="1.1" stroke-linecap="round" d="M9 8H18M9 11.500H18M9 15H15"/><g class="cpgCover"><path fill="#f4f8ff" d="M5.500 1H19.500Q21 1 21 2.500V21.500Q21 23 19.500 23H5.500Q4 23 4 21.500V2.500Q4 1 5.500 1Z"/><path fill="#2457b3" d="M5.500 1H19.500Q21 1 21 2.500V11.500H4V2.500Q4 1 5.500 1Z"/><path fill="#1c98a4" d="M4 16.500Q8.500 13.500 12.500 16.300T21 15.500V21.500Q21 23 19.500 23H5.500Q4 23 4 21.500Z"/><path transform="translate(-.9 0)" fill="none" stroke="#fff" stroke-width="1.250" stroke-linecap="round" stroke-linejoin="round" d="M10.200 5Q8.300 3.300 7.300 5.300V7.300Q8.300 9.300 10.200 7.600M12.300 8.700V4H13.700Q15.300 4 15.300 5.500T13.700 7H12.300M19.500 5Q17.600 3.300 16.700 5.300V7.300Q17.600 9.300 19.500 7.700V6.500H18.500"/></g></svg>'
const hubLogo='<svg class="hubLogo" aria-hidden="true" viewBox="-6 -6 132 132"><path fill="#e02e4b" d="M60 3 C49 24 15 51 15 75 A45 43 0 0 0 105 75 C105 51 71 24 60 3Z"/><g transform="translate(24 34) scale(.6)"><path fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M57 45L36 34L30 12M56 51L27 50L11 38M56 57L30 80L32 105"/><path class="hubWing" fill="#fff" d="M50 56C17 53 2 68 10 78C18 88 39 69 50 56"/><g transform="translate(120 0) scale(-1 1)"><path fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M57 45L36 34L30 12M56 51L27 50L11 38M56 57L30 80L32 105"/><path class="hubWing" fill="#fff" d="M50 56C17 53 2 68 10 78C18 88 39 69 50 56"/></g><path fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M60 7V32"/><circle cx="60" cy="33" r="6" fill="#fff"/><path fill="#fff" d="M52 50Q52 40 60 40Q68 40 68 50L65 70H55ZM55 74H65V82H55ZM55 86H65Q64 107 60 113Q56 107 55 86"/></g></svg>' // the shapes of icon.svg, inline so the wings can move
 const btn=(icon,s,fn,attr='')=>'<button type="button" '+attr+' onclick="'+fn+'"><svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+(icon==='more'?3.4:1.85)+'"><path d="'+lines[icon]+'"/></svg><span>'+s+'</span></button>'
let landing=false,journeyTitle='',mode='',oldKey='',reverse=false
const done=()=>current.startsWith('@')&&path.length>1
const tools=['tools','Tools','libraryOpen()']
// Pages open at once. The old fade and zoom left pages half drawn on iPhone (owner's recording, 27 Dec 2026).
// iPhone can also drop a page's picture just after it opens, so each new page is drawn once more: two frames at .999 opacity, which nobody can see.
function animate(el){
 if(!el)return
 const frame=requestAnimationFrame
 frame(()=>frame(()=>{el.style.opacity='.999';frame(()=>frame(()=>{el.style.opacity=''}))}))
}
const link=(label,fn)=>'<button type="button" onclick="'+fn+'">'+label+'</button>'
function home(){
 if(typeof journey!=='undefined')journey.leave()
 leaveFocus();reference='';reviewing=editing=false;landing=true
 document.body.classList.add('home');document.body.dataset.phase=typeof journey!=='undefined'&&journey.state.at||''
 const hasSession=current!=='start',finished=done()
 const topic=hasSession&&typeof shown==='function'&&answers.start?(typeof care!=='undefined'?care.now():shown('start')):'',also=topic&&typeof care!=='undefined'?care.line():''
 // One question, one screen. Calculators and reviews are in Tools, the guideline is in More, treatments sit behind the path and the shock bar.
 const resume=!hasSession?'':'<p>'+(topic?textSafe(topic)+(finished?'. Result ready.':'. Assessment in progress.'):'')+(also?'<br><small>'+also+'</small>':'')+'</p><div class="home-go">'+
  (finished?btn('repeat','Reassess patient','shell33.reassess()','class="primary33"'):btn('list','Resume assessment','shell33.resume()','class="primary33"'))+
  '<div class="home-session-actions">'+(finished?link('Previous result'+(sky.resultTime()?' · '+textSafe(sky.resultTime()):''),'shell33.resume()'):'')+link('Start new assessment','shell33.start(8)')+'</div></div>'
 $('companion').innerHTML='<section id="welcome"'+(hasSession?' class="again"':'')+'><div class="home-lead"><h1 tabindex="-1">'+(hasSession?'Continue with this patient':'Which phase?')+'</h1>'+resume+'</div>'+
 (typeof journey!=='undefined'?journey.home():'')+
 '<div class="home-more">'+(typeof needIcu!=='undefined'?needIcu.home():'')+(typeof cik!=='undefined'?cik.home():'')+'</div>'+(!hasSession&&typeof nightWard!=='undefined'?nightWard.home():'')+previousReadings()+
 '</section>'
 render('home');window.scrollTo(0,0)
 if(typeof journey!=='undefined')journey.run()
 $('welcome').querySelector('h1').focus({preventScroll:true})
}
function start(i){
 if(current!=='start'){
 if(!confirm('Start another assessment for this patient? This replaces the current answers and archives available readings.'))return
 restart()
 }
 landing=false;answer(i)
}
function resume(){landing=false;if(steps[current]&&current!=='start'&&!reference)enterFocus();bedsideHome()}
function reassess(){if(done()){landing=false;reference='';reviewAnswers(false)}}
function back(){
 if(mode==='journey')return journey.back()
 if(mode==='tool')return landing?sync():resume()
 reverse=true;backQ()
}
function basis(){
 if(mode==='home'||mode==='journey')return ['Actual',v.kg]
 if(mode==='tool'){
 if(tab===1)return [v.fb,v.dose]
 if(tab===3||tab===6&&(!shortMode||shortIndex===7))return [v.ub,v.uw]
 if(tab===7&&v.btPage===1&&v.btProduct!=null&&v.btProduct<2)return (v.btProduct===0?prbcWeight42():bloodWeights()[v.btWeight])||[]
 }
 if(mode==='result'){
 const k=reference||current.slice(1)
 if(plans[k]?.dose)return [v.fb,v.dose]
 if(k==='urine')return [v.ub,v.uw]
 }
}
// When a weight cannot be used yet, the button says what is missing instead of asking for the weight again.
function pill(m){
 const est=typeof estimated44==='function'&&estimated44()?'<small><i>, </i>estimated</small>':''
 const name=(k,x)=>(x=>x==='Actual'?'':x+' ')(typeof weightName44==='function'?weightName44(k):k)+fmt(+x,2)+' kg'+est
 if(!(+v.kg>0))return m[0]&&+m[1]?name(...m):'Set weight'
 const b=typeof bodyMass==='function'?bodyMass(+v.kg,+v.height,+v.sex):{bmi:1},kg=fmt(+v.kg,2)+' kg, '
 if(typeof yn==='function'&&yn('preg')&&!v.pw)return kg+'which type?'
 if(!(b.bmi>0))return kg+'add height'
 if(b.bmi>27.5&&!(b.Adjusted>0))return kg+'male or female?'
 return m[0]&&+m[1]?name(...m):name('Actual',v.kg)
}
function weight(){
 const box=$('weight33'),m=basis()
 if(box)box.innerHTML=m&&(mode!=='home'||+v.kg)?'<button class="pill33" onclick="editWeight()">'+'<span>'+pill(m)+'</span> ⌄</button>':''
 if(typeof workspace!=='undefined')workspace.patient()
}
// Home is the logo in the middle, in the same place on every page. Its name is kept for screen readers.
function bar(at,first='',res=false){
 const on=k=>at===k?' aria-current="page"':'',b=([icon,s,fn,attr=''])=>btn(icon,s,first+fn,attr+on(icon))
 const hub='<button type="button" class="hub" aria-label="Home"'+on('home')+' onclick="'+first+'shell33.home()">'+hubLogo+'</button>'
 return b(tools)+b(['meds','Meds','meds.open()','aria-label="Medications"'])+hub+b(res?['repeat','Reassess','shell33.reassess()']:['book','Learn','learnV3.open()','aria-label="Learn dengue"']).replace(/<svg[\s\S]*?<\/svg>/,x=>res?x:cpgIcon)+b(['more','More','shell33.more()'])
}
// A tool with tabs is named by the tab that is open.
const toolName=()=>shortTools[tab]?.length>1?shortTools[tab][shortIndex][0]:shortNames[tab]
function render(next){
 mode=next;document.body.dataset.view=next
 if(typeof care!=='undefined')care.note()
 const root=next==='home',trip=next==='journey',q=next==='question',res=next==='result'
 const title=trip?journeyTitle:res&&$('companion').querySelector('h1')?$('companion').querySelector('h1').textContent.replace(/^(Warning signs, no shock):.*/,'$1'):next==='tool'?(shortMode?toolName():namesQuick[tab]):reviewing?'Reassessment':reference?'Clinical guide':current==='@mixed'||path.includes('mechanism')?'Persistent shock':path.includes('dStage')?'Decompensated shock':path.includes('cStage')?'Compensated shock':path.includes('cRepeat')&&answers.cRepeat?.[0]===3?'Decompensated shock':answers.start?shown('start'):'Clinical result'
 $('top33').innerHTML=(root?'<strong><span>MY</span> Dengue Companion</strong>':backButton('shell33.back()')+'<strong>'+textSafe(title)+'</strong>')+'<div id="weight33"></div>'
 const head=next==='tool'&&shortMode&&document.querySelector('#shortCard>.qtHead h1');if(head)head.textContent=title
 $('step33').innerHTML=(q&&answers.start?textSafe(typeof care!=='undefined'&&care.now()||shown('start')):'')+'<small>Question '+Math.max(1,path.length)+'</small>'
 const foot=$('appFoot')
 foot.hidden=!(root||trip||next==='tool'||res&&!reference&&done())
 foot.innerHTML=foot.hidden?'':bar(root?'home':next==='tool'?'tools':'','',res)
 foot.classList.remove('compact');weight()
 if(typeof workspace!=='undefined')workspace.render(next)
 const key=next+current+reference+reviewing,fast=[1,2,3,4].includes(choose('start'))||/shock|major|occult|deterior/i.test(current)
 if(key!==oldKey&&!fast&&q)animate($('companion').firstElementChild,reverse?'-12px':'12px')
 if(next==='tool'&&key!==oldKey)animate(document.querySelector('main'),'0',.985)
 reverse=false;oldKey=key
}
function sync(){
 landing=current==='start'&&!reference
 if(landing)return typeof journey!=='undefined'&&journey.page()?journey.show(true):home()
 if(done()&&!reviewing&&!reference&&mode!=='result'&&mode!=='tool')sky.record()
 render(reviewing?'review':reference||!steps[current]?'result':'question')
}
function medPill(id,m){
 const b=$('drugBasis33')
 if(!b)return
 const bsa=id===8&&$('mdDex')?.value==='3'
 b.hidden=!bsa&&!$('mdBasis')
 if(b.hidden)return
 const key=['','Actual','Ideal','Adjusted','Manual'][+$('mdBasis')?.value]
 const x=key==='Manual'?+$('mdCustom').value:m[key]
 b.textContent=bsa?(m.Actual&&+v.height?'BSA '+Math.sqrt(m.Actual*v.height/3600).toFixed(2)+' m²':'Set BSA'):x?(key==='Actual'?'':(key==='Adjusted'?'Adj':key)+' ')+fmt(x,2)+' kg':'Set weight'
}
function prepare(){
 const el=$('basis33'),med=$('medPanel').open&&$('mdBasis'),blood=!$('medPanel').open&&mode==='tool'&&tab===7&&basis()
 el.innerHTML=''
 if(!med&&!blood)return
 const opts=['Select','Actual','Ideal','Adjusted',...(med?['Manual override']:[])]
 const init=med?+med.value:opts.indexOf(bloodWeights()[v.btWeight]?.[0])
 el.innerHTML='<label>'+(med?'Medication':'Transfusion')+' weight<select id="select33">'+opts.map((s,i)=>'<option '+(init===i?'selected':'')+' value="'+i+'">'+s+'</option>').join('')+'</select></label>'+(med?'<label id="custom33">Override (kg)<input type="number" inputmode="decimal" step="any" min="0" value="'+textSafe($('mdCustom').value)+'"></label>':'')
 if(med){const toggle=()=>$('custom33').hidden=$('select33').value!=='4';$('select33').onchange=toggle;toggle()}
}
function apply(){
 if(!$('select33'))return
 const i=+$('select33').value
 if($('medPanel').open&&$('mdBasis')){
 $('mdBasis').value=String(i);$('mdCustom').value=i===4?$('custom33').querySelector('input').value:''
 }else if(mode==='tool'&&tab===7){
 const n=bloodWeights().findIndex(([k])=>k===['','Actual','Ideal','Adjusted'][i])
 if(n>=0)v.btWeight=n
 }
}
function more(){
 $('offCard').innerHTML=navigator.onLine===false?cik.bug()+'<p><b>You’re offline. I still work.</b>Pathways, calculators and lessons are here. The full CPG PDF needs its own download.</p>':''
 $('footNote').textContent='';$('sheet33').classList.remove('expanded');$('sheet33').showModal();$('sheet33').scrollTop=0;appUpdate.open()
}
// Run a tool from the More sheet: close the sheet first, or the tool opens behind it.
function go(code){$('sheet33').close();setTimeout(()=>{try{(0,eval)(code)}catch(e){}},60)}
function action(i){
 if(i===2)return shareApp()
 if(i===5){if(confirm('New patient? Clear this session, including all measurements, weights and answers?')){gate.forget();exits.leave();location.reload()};return}
 $('sheet33').close()
 if(i===1)learnV3.open()
 else showInfo(i===0?'sourcesApp':'aboutApp')
}
function sheet(el){
 let y=null
 el.addEventListener('click',e=>{
 const b=el.getBoundingClientRect()
 if(e.target===el&&(e.clientY<b.top||e.clientX<b.left||e.clientX>b.right||e.clientY>b.bottom))el.close()
 })
 el.addEventListener('touchstart',e=>{y=e.touches.length===1&&(el.scrollTop===0||e.target.closest('.grab33'))?e.touches[0].clientY:null},{passive:true})
 el.addEventListener('touchend',e=>{
 if(y===null)return
 const dy=e.changedTouches[0].clientY-y;y=null
 if(dy>72)el.close()
 else if(dy< -48)el.classList.add('expanded')
 },{passive:true})
}
function init(){
 // Starting an assessment must not push a shared workstation browser into full screen.
 const native=Object.getOwnPropertyDescriptor(Document.prototype,'fullscreenEnabled')
 if(native)Object.defineProperty(document,'fullscreenEnabled',{configurable:true,get:()=>innerWidth<1024&&native.get.call(document)})
 if(typeof workspace!=='undefined')workspace.init()
 const tile=(icon,label,i)=>btn(icon,label,typeof i==='string'?i:'shell33.action('+i+')')
 $('moreList').innerHTML=tile('person','New patient',5).replace('<button','<button class="newPt"')+'<div id="upCard" class="upCard"></div><div class="moreTiles">'+tile('book','CPG and references',0)+tile('chart','Visual guides',1)+tile('help','1-minute guide','newHere.open()')+tile('share','Share app',2)+'</div><h3 class="moreHead">Needs special equipment</h3><div class="moreTiles">'+tile('drop','PPV / SVV',"shell33.go('tool(6);openTab(6,true,3)')")+tile('fluid','Flow change',"shell33.go('tool(6);openTab(6,true,4)')")+tile('organ','Intra-abdominal pressure',"shell33.go('roundsGuide.show(12)')")+'</div>'
 sheet($('sheet33'))
}
return {init,bar,cpg:cpgIcon,view:()=>mode,done,home,start,back,resume,reassess,sync,render,weight,prepare,apply,medPill,more,action,go,animate,refresh:()=>landing?sync():bedsideHome(),journey:t=>{leaveFocus();reference='';reviewing=editing=false;landing=current==='start';document.body.classList.add('home');journeyTitle=t;render('journey')}}
})()
