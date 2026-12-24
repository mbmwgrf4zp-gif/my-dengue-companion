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
 info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 11v5M12 7v.2',
 person:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM3 21q0-8 9-8l3 1m4 1v7m-3.5-3.5h7'}
const btn=(icon,s,fn,attr='')=>'<button type="button" '+attr+' onclick="'+fn+'"><svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+(icon==='more'?3.4:1.85)+'"><path d="'+lines[icon]+'"/></svg><span>'+s+'</span></button>'
let landing=false,journeyTitle='',mode='',oldKey='',reverse=false
const done=()=>current.startsWith('@')&&path.length>1
const tools=['tools','Tools','libraryOpen()']
function animate(el,x='0',scale=1){
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)el?.animate?.([{opacity:.62,transform:'translateX('+x+') scale('+scale+')'},{opacity:1,transform:'none'}],{duration:175,easing:'ease-out'})
}
// Home is the first clinical question. Labels and hints reuse the wording of the protected questionnaire.
const pathways=[
 ['Warning signs without shock','','Algorithm 1'],
 ['Compensated shock','Reduced perfusion with maintained systolic pressure','Algorithm 2'],
 ['Decompensated shock','Hypotension with reduced perfusion','Algorithm 3'],
 ['Persistent or recurrent shock','More than one mechanism may be present','Algorithm 4'],
 ['Suspected bleeding'],['Organ dysfunction'],['Further fluid?'],['Recovery']]
const pathway=i=>{
 const [name,hint,ref]=pathways[i]
 return '<button type="button" onclick="shell33.start('+i+')"><span>'+name+(hint?'<small>'+hint+'</small>':'')+'</span>'+(ref?'<em>'+ref.replace('Algorithm ','<i>Algorithm </i>')+'</em>':'')+'</button>'
}
const link=(label,fn)=>'<button type="button" onclick="'+fn+'">'+label+'</button>'
function home(){
 if(typeof journey!=='undefined')journey.leave()
 leaveFocus();reference='';reviewing=editing=false;landing=true
 document.body.classList.add('home')
 const hasSession=current!=='start',finished=done()
 const primary=finished?btn('repeat','Reassess patient','shell33.reassess()','class="primary33"'):hasSession?btn('list','Resume assessment','shell33.resume()','class="primary33"'):btn('plus','Start assessment','shell33.start(8)','class="primary33"')
 const topic=hasSession&&typeof shown==='function'&&answers.start?shown('start'):''
 const secondary=hasSession?'<div class="home-session-actions">'+(finished?btn('list','View previous result'+(sky.resultTime()?' · '+textSafe(sky.resultTime()):''),'shell33.resume()'):'')+btn('plus','Start new assessment','shell33.start(8)')+'</div>':''
 const go='<div class="home-go">'+primary+secondary+'</div>'
 $('companion').innerHTML='<section id="welcome">'+
 '<div class="home-lead"><div><h1 tabindex="-1">'+(hasSession?'Continue with this patient':'Where is this patient?')+'</h1><p>'+(hasSession?(topic?textSafe(topic)+(finished?'. Result ready.':'. Assessment in progress.'):''):'The borders between phases are not sharp. Pick the closest.')+'</p></div>'+(hasSession?go:'')+'</div>'+
 '<div class="home-cols">'+(typeof journey!=='undefined'?'<div class="home-journey">'+journey.home()+'</div>':'')+'<div class="home-rest">'+
 '<section class="anySet"><h2>Can happen anytime</h2>'+[4,5,6].map(pathway).join('')+'</section>'+(hasSession?'':go)+'<div class="home-paths">'+
 '<section class="shockSet"><h2>Straight to treatment</h2>'+[1,2,3].map(pathway).join('')+'<p class="keyNote">Numbers match the CPG algorithms.</p></section>'+
 '<section class="otherSet">'+[0,7].map(pathway).join('')+'</section></div></div>'+
 '<div class="home-side"><section class="home-tools"><h2>Calculators</h2><div class="linkGrid">'+[['Fluid maths',1],['HCT change',2],['Urine output',3],['Blood products',7],['HLH screen',4],['ICU measures',6]].map(([t,i])=>link(t,'tool('+i+')')).join('')+'</div></section>'+
 '<section class="home-review"><h2>Review and monitoring</h2><div class="linkGrid">'+link('Consultant round','roundUI.open(0)')+link('What am I missing?','roundUI.open(1)')+link('Guided assessment','walkOpen(0)')+link('ICU assessment','walkOpen(6)')+link('Disease trajectory','roundUI.open(3)')+'</div></section>'+
 '<section class="home-cpg"><h2>Guideline</h2><div class="linkGrid">'+link('CPG and references','showInfo(\'sourcesApp\')')+'</div></section>'+previousReadings()+'</div></div>'+
 '<p class="home-foot">Adult ICU clinical preview, v7.0. Check results against the Malaysian CPG before use.</p></section>'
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
 if(mode==='result'&&!reference)return home()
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
function weight(){
 const box=$('weight33'),m=basis()
 if(box)box.innerHTML=m?'<button class="pill33" onclick="editWeight()">'+(m[0]&&+m[1]?(m[0]==='Adjusted'?'Adj':typeof weightName44==='function'?weightName44(m[0]):m[0])+' '+fmt(+m[1],2)+' kg'+(typeof estimated44==='function'&&estimated44()?' <small>Est.</small>':''):'Set weight')+' ⌄</button>':''
 if(typeof workspace!=='undefined')workspace.patient()
}
function render(next){
 mode=next;document.body.dataset.view=next
 const root=next==='home',trip=next==='journey',q=next==='question',res=next==='result'
 const title=trip?journeyTitle:res&&$('companion').querySelector('h1')?$('companion').querySelector('h1').textContent:next==='tool'?(shortMode?shortNames[tab]:namesQuick[tab]):reviewing?'Reassessment':reference?'Clinical guide':current==='@mixed'||path.includes('mechanism')?'Persistent shock':path.includes('dStage')?'Decompensated shock':path.includes('cStage')?'Compensated shock':path.includes('cRepeat')&&answers.cRepeat?.[0]===3?'Decompensated shock':answers.start?shown('start'):'Clinical result'
 $('top33').innerHTML=(root?'<img src="icon.svg" width="30" height="36" alt=""><strong><span>MY</span> Dengue Companion</strong>':'<button onclick="shell33.back()">‹ Back</button><strong>'+textSafe(title)+'</strong>')+'<div id="weight33"></div>'
 $('step33').innerHTML=(q&&answers.start?textSafe(shown('start')):'')+'<small>Question '+Math.max(1,path.length)+'</small>'
 const foot=$('appFoot')
 foot.hidden=!(root||trip||next==='tool'||res&&!reference&&done())
 foot.innerHTML=foot.hidden?'':(root||trip||next==='tool'?[['home','Home','shell33.home()',root?'aria-current="page"':''],[...tools,root||trip?'':'aria-current="page"'],['meds','Meds','meds.open()','aria-label="Medications"'],['book','Learn','learnV3.open()','aria-label="Learn dengue"'],['more','More','shell33.more()']]:[['home','Home','shell33.home()'],['repeat','Reassess','shell33.reassess()'],tools,['meds','Meds','meds.open()','aria-label="Medications"']]).map(a=>btn(...a)).join('')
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
 b.textContent=bsa?(m.Actual&&+v.height?'BSA '+Math.sqrt(m.Actual*v.height/3600).toFixed(2)+' m²':'Set BSA'):x?(key==='Adjusted'?'Adj':key)+' '+fmt(x,2)+' kg':'Set weight'
}
function prepare(){
 if($('measured33'))$('measured33').checked=v.measured==='1'
 if($('preg33')){$('preg33').checked=!!yn('preg');$('pw33').value=v.pw||''}
 const el=$('basis33'),med=$('medPanel').open&&$('mdBasis'),blood=!$('medPanel').open&&mode==='tool'&&tab===7&&basis()
 el.innerHTML=''
 if(!med&&!blood)return
 const opts=['Select','Actual','Ideal','Adjusted',...(med?['Manual override']:[])]
 const init=med?+med.value:opts.indexOf(bloodWeights()[v.btWeight]?.[0])
 el.innerHTML='<label>'+(med?'Medication':'Transfusion')+' weight<select id="select33">'+opts.map((s,i)=>'<option '+(init===i?'selected':'')+' value="'+i+'">'+s+'</option>').join('')+'</select></label>'+(med?'<label id="custom33">Override (kg)<input type="number" inputmode="decimal" step="any" min="0" value="'+textSafe($('mdCustom').value)+'"></label>':'')
 if(med){const toggle=()=>$('custom33').hidden=$('select33').value!=='4';$('select33').onchange=toggle;toggle()}
}
function apply(){
 if($('measured33'))v.measured=$('measured33').checked?'1':''
 if($('preg33')){if($('preg33').checked)v.preg='1';else if(yn('preg'))v.preg='2';v.pw=$('preg33').checked?$('pw33').value:''}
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
 $('footNote').textContent='';$('sheet33').classList.remove('expanded');$('sheet33').showModal();$('sheet33').scrollTop=0
}
async function action(i){
 if(i===2||i===6)return shareApp(i===6)
 if(i===3){
 const note=$('footNote')
 if(!navigator.onLine){note.textContent='Offline. Session unchanged.';return}
 note.textContent='Checking…'
 try{
 const r=await navigator.serviceWorker?.getRegistration()
 if(!r)throw Error()
 const old=r.active
 await r.update()
 note.textContent=r.installing||r.waiting||r.active!==old||navigator.serviceWorker.controller!==r.active?'Update available. Reopen after the session.':'No update found.'
 }catch{note.textContent='Unable to check for updates. Session unchanged.'}
 return
 }
 if(i===5){if(confirm('New patient? Clear this session, including all measurements, weights and answers?'))location.reload();return}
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
 $('moreList').innerHTML=['Clinical resources','Application','Session'].map((s,j)=>'<h3>'+s+'</h3><div class="list33">'+[[0,1],[2,6,3,4],[5]][j].map(i=>btn(['book','chart','share','repeat','info','person','list'][i],['CPG and references','Visual guides','Share app','Check for updates','About','New patient','Copy message'][i],'shell33.action('+i+')')).join('')+'</div>').join('')
 sheet($('sheet33'));sheet($('setup'))
}
return {init,view:()=>mode,done,home,start,back,resume,reassess,sync,render,weight,prepare,apply,medPill,more,action,animate,refresh:()=>landing?sync():bedsideHome(),journey:t=>{leaveFocus();reference='';reviewing=editing=false;landing=current==='start';document.body.classList.add('home');journeyTitle=t;render('journey')}}
})()
