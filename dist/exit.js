// Back, top left, the phone's own back button and a swipe from the edge all do the same single step. Where it leads is decided in trail.js.
// Presentation and navigation only. No clinical content.
const exits=(()=>{
 const shown=e=>e.checkVisibility?.({visibilityProperty:true})??!!e.offsetParent
 // Which panel is on top: the one opened last.
 let opened=0;const order=new WeakMap()
 for(const f of ['show','showModal']){const own=HTMLDialogElement.prototype[f];HTMLDialogElement.prototype[f]=function(){order.set(this,++opened);return own.call(this)}}
 const above=(a,b)=>(+a.style.zIndex||0)-(+b.style.zIndex||0)||(order.get(a)||0)-(order.get(b)||0)
 // The Back button of the page on top, or nothing on Home.
 function current(){
  const open=[...document.querySelectorAll('dialog[open]')],modal=open.filter(d=>d.matches(':modal'))
  const top=(modal.length?modal:open).sort(above).at(-1)
  if(top)return [...top.querySelectorAll('[data-back]')].find(shown)||null
  return [...document.querySelectorAll('body>header [data-back],.focusBar [data-back]')].find(shown)||null
 }
 // Where Back is hidden, one step is Home.
 const step=()=>{const b=current();if(b)b.click();else if(trail.atHome())return false;else trail.home();return true}

 // Phone back. One history entry is added for each page opened, so back always has somewhere to go inside the app.
 let leaving=false,depth=0,ignore=0,mine=false,escape=0
 const safe=fn=>{try{fn()}catch{}}
 const push=()=>safe(()=>{history.pushState({dengueBack:++depth},'')})
 // Home needs none: from there the phone's back leaves the app, as it should.
 function tidy(){if(trail.atHome()&&depth){const n=depth;depth=0;ignore++;safe(()=>history.go(-n))}}
 const sign=()=>[document.body.dataset.view,typeof reference==='undefined'?'':reference,typeof path==='undefined'?0:path.length,document.querySelector('#top33 strong')?.textContent,...[...document.querySelectorAll('dialog[open]')].map(d=>d.id+(d.querySelector('h2')?.textContent||'')+(d.querySelector('.learnBack')?.dataset.at||''))].join('|')
 let was=''
 function settle(){
  if(leaving)return
  const now=sign();if(now===was&&!mine){tidy();return}
  const went=mine;mine=false;was=now
  if(trail.atHome()){tidy();return}
  if(went){if(depth>1){depth--;ignore++;safe(()=>history.back())}}else push()
 }
 addEventListener('click',e=>{
  const b=e.target.closest?.('[data-back]')
  if(b)mine=true
  setTimeout(settle,0)
 },true)
 addEventListener('popstate',()=>{
  if(ignore){ignore--;return}
  depth=Math.max(0,depth-1)
  if(step()){mine=false;setTimeout(()=>{was=sign();mine=false;if(!trail.atHome()&&!depth)push();else tidy()},0)}
 })
 // Escape and Android's back both reach an open panel as "cancel". Escape keeps closing it. Back goes one page.
 addEventListener('keydown',e=>{if(e.key==='Escape')escape=Date.now()},true)
 addEventListener('cancel',e=>{
  const d=e.target;if(d.tagName!=='DIALOG'||/^(gate|walk)$/.test(d.id)||Date.now()-escape<300)return
  const b=[...d.querySelectorAll('[data-back]')].find(shown);if(b){e.preventDefault();b.click()}
 },true)
 // After a reload, older entries belong to the earlier page. Going back over them would load it again and clear what was entered, so they are left alone.
 addEventListener('load',()=>{if(history.state?.dengueBack)safe(()=>history.replaceState(null,''));was=sign()})
 // New patient reloads the page to clear it. Nothing may touch history while that happens.
 const leave=()=>{leaving=true}
 return {leave,above,current,step,depth:()=>depth}
})()
