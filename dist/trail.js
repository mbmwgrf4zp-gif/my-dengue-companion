// Back goes to the page you just left, and says its name. When that page is Home, Back is hidden: the Home button is always there.
// (Owner's decision, 28 Dec 2026.) Navigation only. A page is always drawn again by its own function, never from a stored copy, so every result uses the numbers entered now.
const trail=(()=>{
 const pages=['library','medPanel','learnV3','ask','usPanel','cxPanel','clPanel','bpPanel','sheet33','sourcesApp','aboutApp','roundPanel','lesson','hub','walk']
 const wide=matchMedia('(min-width:1024px)'),short=(s,x)=>s&&s.length<=12?s:x
 // ---- which page is this? ----
 const trip={febrile:'Febrile',start:'Leakage',critical:'Critical',end:'Leakage',recovery:'Recovery',shock:'Shock',other:'Problems',icu:'Need ICU',blood:'Blood'}
 const calc={0:['Pressure','Illness day','Perfusion','Signs'],1:['Fluid'],2:['HCT'],3:['Urine'],4:['HLH'],5:['Discharge','Handover'],6:['P/F','Lactate','Ventilator','PPV','Flow','Echo','Perfusion','Urine'],7:['Blood']}
 const review=['Schedule','Stop IV','Pregnancy','High-risk','Drug review','Respiratory','Liver','Myocarditis','Fluid','ROX','HACOR','AKI','Abdomen','DIC']
 const bed={isit:'Is it dengue',rdt:'Bloods',tests:'Bloods',call:'Call doctor',lines:'Lines',signs:'Signs'}
 // These three do not say which page they are on, so it is noted as each one opens.
 let card=0,med={},guide=0
 const note=(o,k,f)=>{const was=o[k];o[k]=function(...a){f(...a);return was.apply(this,a)}}
 note(roundsGuide,'show',i=>{card=i});note(guides,'show',i=>{guide=i})
 note(meds,'open',(g=-1)=>{med={g}});note(meds,'browse',g=>{med={g}});note(meds,'card',id=>{med={g:med.g??-1,id}})
 const picture=(o,key,label)=>{const k=o.at();return {key:key+(k?':'+k:''),label:k?'Finding':label,open(){o.open();if(k)o.look(k)}}}
 const dialogs={
  library(d){
   if($('look')){const q=$('look').value;return {key:'tools',label:'Tools',open(){libraryOpen();if(q){$('look').value=q;filterLibrary()}}}}
   if(!d.querySelector('.rg'))return {key:'missing',label:'Shock check',open:missing}
   const i=card;return {key:'card'+i,label:review[i],open(){roundsGuide.show(i)}}},
  medPanel(){const {g=-1,id}=med;return $('drug33')?{key:'drug'+id,label:short(meds.rows.find(r=>r.id===id)?.name,'Drug'),open(){meds.open(g);meds.card(id);med={g,id}}}:{key:'meds'+g,label:'Meds',open(){meds.open(g)}}},
  learnV3:()=>learnV3.mark(),
  ask:()=>({key:'ask',label:'Cik Aedes',open:()=>cik.open()}),
  usPanel:()=>picture(pocus,'us','Ultrasound'),cxPanel:()=>picture(cxr,'cxr','X-ray'),
  clPanel(){const t=clot.tab(),k=clot.at();return {key:'clot'+(k?':'+k:''),label:k?'Finding':'Clotting',open(){clot.open(t);if(k)clot.look(k)}}},
  bpPanel(){const p=bedPages.at();return {key:'bed'+(/rdt|tests/.test(p)?'bloods':p),label:bed[p],open(){bedPages.open(p)}}},
  sheet33:()=>({key:'more',label:'More',open:()=>shell33.more()}),
  sourcesApp:()=>({key:'sources',label:'Sources',open:()=>showInfo('sourcesApp')}),
  aboutApp:()=>({key:'about',label:'About',open:()=>showInfo('aboutApp')}),
  roundPanel:()=>roundUI.mark(),
  lesson(){const i=guide;return {key:'guide',label:'Guide',open(){guides.show(i)}}},
  hub(d){const k=d.dataset.key;return {key:'hub'+k,label:k==='icu'?'ICU':'Assess',open(){workspace.hub(k)}}},
  walk(){const t=tab,g=walkGroup,i=walkIndex,m=icuQuick.mode(),first=door===[t,g,i,m].join()
   return {key:'walk',label:'Assessment',deep:!first&&(g!==-1||!!m),deepLabel:'Sections',open(){walkOpen(t,g);walkIndex=i;if(t===6&&g>=0)icuQuick.use(m||'guided');else walkDraw();door=''}}}
 }
 let door='',flowIn=0
 function base(){
  const view=shell33.view()
  if(view==='journey'){const k=journey.page();return {key:k,label:trip[k],open(){journey.open(k)}}}
  if(view==='tool'){const t=tab,q=shortMode,i=shortIndex;return {key:'tool'+t+(t===6&&q?i<3:'')+(q?'':'long'),label:short((calc[t]||[])[t===4||t===7?0:q?i:0],'Tool'),open(){openTab(t,t===4||t===7||q,q?i:0)}}}
  if(reference&&view==='result'){const r=reference;return {key:'ref'+r,label:'Guide',open(){openReference('@'+r)}}}
  if((view==='question'||view==='result'||view==='review')&&current!=='start'){const n=flowIn;return {key:'flow',label:view==='result'?'Result':'Question',gone:()=>current==='start',deep:reviewing||!!undo40||path.length>1&&(view==='question'||path.length>n),deepLabel:reviewing?'Result':'Question',open(){reference='';shell33.resume();flowIn=n}}}
  return {key:'home',label:'Home',open(){shell33.home()}}
 }
 const open_=()=>{const all=pages.map($).filter(d=>d?.open),modal=all.filter(d=>d.matches(':modal'));return [...all.filter(d=>!modal.includes(d)).sort(exits.above),...modal.sort(exits.above)]}
 // From the page on top down to the one underneath everything.
 const layers=()=>[...open_().reverse().map(d=>({...dialogs[d.id](d),d})),base()]
 // ---- as you left it: height, typed numbers, opened parts ----
 let visit=0;for(const t of ['pointerdown','wheel','keydown'])addEventListener(t,()=>{visit++},{capture:true,passive:true})
 const stamp=()=>[v.kg,v.height,v.sex,v.preg,v.pw,v.o2,v.fio].join()
 const room=d=>d||(shell33.view()==='tool'?document.querySelector('main'):$('companion'))
 const typed=d=>d&&(d.id==='library'&&!$('look')||d.id==='medPanel'&&$('drug33'))?[...d.querySelectorAll('input[id],select[id]')]:[]
 function snap(){
  const [here]=layers(),d=here.d,box=room(d),list=d?.querySelector('.askLog')
  return {...here,under:d&&base(),y:d?(list||d).scrollTop:scrollY,parts:[...box.querySelectorAll('details')].map(x=>x.open),fields:typed(d).map(e=>[e.id,e.value]),flip:d?.id==='medPanel'&&$('mdReverse')?.getAttribute('aria-pressed')==='true',stamp:stamp(),below:layers().slice(1).map(x=>x.key)}
 }
 function put(s){
  if(s.under&&!s.under.gone?.()&&base().key!==s.under.key)s.under.open() // a panel lies on the page it was opened over
  s.open()
  const d=layers()[0].d,box=room(d)
  const parts=[...box.querySelectorAll('details')];if(parts.length===s.parts.length)parts.forEach((x,i)=>{if(x.open!==s.parts[i])x.open=s.parts[i]})
  // Numbers typed on this page come back only if the weight and the gas they go with are unchanged.
  if(s.stamp===stamp()){
   if(s.flip)meds.direction?.(true)
   for(let turn=0;turn<2;turn++)for(const [id,x] of s.fields){const e=$(id);if(e&&box.contains(e)&&e.value!==x){e.value=x;for(const t of ['input','change'])e.dispatchEvent(new Event(t,{bubbles:true}))}}
  }
  srcLine.run() // the source line is part of the height
  settle(s,d)
 }
 function settle(s,d){
  const el=d?d.querySelector('.askLog')||d:document.scrollingElement,go=()=>{el.scrollTop=s.y}
  go()
  // Pictures and results drawn a moment later add height. Try again, unless the person has touched the page.
  const n=++visit;if(s.y)for(const wait of [16,90,220])setTimeout(()=>{if(n===visit&&el.scrollTop<s.y-2)go()},wait)
 }
 // ---- the pages behind this one ----
 let behind=[],was=null,held=null,moving=false
 function check(){
  if(moving)return
  const now=layers()[0]
  if(!was||now.key!==was.key){
   const left=held?.key===was?.key&&held||was
   if(now.key==='walk')door=[tab,walkGroup,walkIndex,icuQuick.mode()].join()
   if(now.key==='flow')flowIn=path.length
   if(now.key==='home')behind=[]
   else if(left?.below.includes(now.key)){const i=behind.findLastIndex(x=>x.key===now.key);if(i>=0)behind.length=i} // a panel was closed, not a page opened
   else if(left&&!left.bar&&left.d===now.d&&/^(learn|us$|cxr$|clot$|meds)/.test(now.key)&&behind.some(x=>x.key===now.key))behind.length=behind.findLastIndex(x=>x.key===now.key) // “All lessons” or “I see this”: back up to the list it came from
   else if(left&&left.key!=='home'){behind.push(left);if(behind.length>40)behind.shift()}
  }
  was=snap();held=null;name();requestAnimationFrame(name) // once more when the rest of the bar is in place, before it is painted
 }
 const last=()=>{while(behind.length&&behind.at(-1).gone?.())behind.pop();return behind.at(-1)}
 const atHome=()=>!document.querySelector('dialog[open]')&&base().key==='home'
 // Can Home be tapped from this page?
 const homeNear=d=>wide.matches?!d||!d.matches(':modal'):!![...(d||$('appFoot')).querySelectorAll('.hub')].some(e=>e.checkVisibility())
 // Where the page name has no room beside it, the button keeps only its arrow. Screen readers still hear where it goes.
 function fit(b){
  b.classList.remove('tight')
  const t=[...b.parentElement.children].find(e=>e.matches('strong,h2,#step33')&&e.checkVisibility());if(!t||t.getBoundingClientRect().top>b.getBoundingClientRect().bottom)return
  const g=document.createRange();g.selectNodeContents(t);const r=g.getBoundingClientRect(),n=[...b.parentElement.children].filter(e=>e!==t&&e!==b&&e.checkVisibility()&&e.textContent.trim()&&!e.matches('.learnTabs')).map(e=>e.getBoundingClientRect().left).filter(x=>x>r.left)
  if(t.scrollWidth>t.clientWidth+1||r.left<b.getBoundingClientRect().right+2||r.right>Math.min(innerWidth,...n)-2)b.classList.add('tight')
 }
 function name(){
  const here=layers()[0],d=here.d,to=last(),said=here.deep?here.deepLabel:to?to.label:'Home',hide=!here.deep&&!to&&homeNear(d)
  for(const b of (d||document).querySelectorAll(d?'[data-back]':'body>header [data-back],.focusBar [data-back]')){
   if(d&&b.closest('dialog')!==d)continue
   const s=b.querySelector('span');if(s.textContent!==said)s.textContent=said
   if(b.hidden!==hide)b.hidden=hide
   const say='Back to '+said;if(b.getAttribute('aria-label')!==say)b.setAttribute('aria-label',say)
   if(!hide)fit(b)
  }
 }
 function shut(){learnV3.forget();for(const d of open_())d.id==='walk'?walkClose():d.close()}
 // One step. Inside a set of questions it undoes one answer; otherwise it opens the page before this one.
 function back(own){
  const here=layers()[0]
  if(here.deep){own();held=null;queueMicrotask(check);return}
  const to=last()||{key:'home',open(){shell33.home()},y:0,parts:[],fields:[]}
  moving=true
  try{
   if(here.key==='flow'&&path.length===1)shell33.back() // leaving at the first question takes back the answer that opened it
   if(here.d&&layers()[1]?.key===to.key&&here.d.id!=='walk'){learnV3.forget();here.d.close();settle(to,layers()[0].d)} // still open underneath, exactly as it was
   else{shut();put(to)}
   behind.pop()
  }finally{moving=false}
  if(layers()[0].key==='home')behind=[]
  was=snap();held=null;name();requestAnimationFrame(name)
 }
 // Capture phase: note the page as it is before the tap changes it, then take over Back.
 addEventListener('click',e=>{
  const b=e.target.closest?.('[data-back]'),d=b?.closest('dialog')
  if(b&&(!d||pages.includes(d.id))){e.preventDefault();e.stopImmediatePropagation();back(()=>b.onclick());return}
  held=snap();held.bar=!!e.target.closest?.('.footBar,#appFoot,#rail')
 },true)
 const eye=new MutationObserver(check)
 for(const d of document.querySelectorAll('dialog'))eye.observe(d,{childList:true,attributes:true,attributeFilter:['open']})
 for(const e of [$('top33'),$('companion'),$('appFoot')])eye.observe(e,{childList:true})
 wide.addEventListener('change',name);addEventListener('resize',name);document.fonts?.ready.then(name)
 check()
 return {atHome,home(){shut();shell33.home()},list:()=>behind.map(x=>x.key),at:()=>layers()[0].key}
})()
