// One way out of every page: Back, top left. Tapping it, the phone's own back button and a swipe from the edge all do the same single step.
// Presentation and navigation only. No clinical content.
const exits=(()=>{
 const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
 // The page changes at once. A copy of the button finishes the movement on top, and nothing waits for it.
 function play(b){
  if(still()||!b.animate)return
  const r=b.getBoundingClientRect();if(!r.width)return
  const g=b.cloneNode(true);g.removeAttribute('data-back');g.removeAttribute('onclick');g.removeAttribute('id');g.tabIndex=-1;g.inert=true;g.setAttribute('aria-hidden','true')
  g.classList.add('bkGhost');Object.assign(g.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'})
  const look=getComputedStyle(b);g.style.setProperty('background',look.backgroundColor,'important');g.style.color=look.color;g.querySelector('.bkArrow').style.stroke=getComputedStyle(b.querySelector('.bkArrow')).stroke
  if('popover' in g)g.setAttribute('popover','manual')
  document.body.append(g);try{g.showPopover?.()}catch{}
  const done=()=>g.remove(),last=g.animate([{opacity:1},{opacity:1,offset:.7},{opacity:0}],{duration:b.classList.contains('cells')?420:240,fill:'forwards'})
  last.onfinish=done;setTimeout(done,700)
 }
 const shown=e=>e.checkVisibility?.({visibilityProperty:true})??!!e.offsetParent
 // The Back button of the page on top, or nothing on Home.
 function current(){
  const open=[...document.querySelectorAll('dialog[open]')],modal=open.filter(d=>d.matches(':modal'))
  const top=(modal.length?modal:open).sort((a,b)=>(+a.style.zIndex||0)-(+b.style.zIndex||0)).at(-1)
  if(top)return [...top.querySelectorAll('[data-back]')].find(shown)||null
  return [...document.querySelectorAll('body>header [data-back],.focusBar [data-back]')].find(shown)||null
 }
 const step=()=>{const b=current();if(!b)return false;b.click();return true}

 // Phone back. One history entry is added for each page opened, so back always has somewhere to go inside the app.
 let leaving=false,depth=0,ignore=0,mine=false,escape=0
 const safe=fn=>{try{fn()}catch{}}
 const push=()=>safe(()=>{history.pushState({dengueBack:++depth},'')})
 // Home needs none: from there the phone's back leaves the app, as it should.
 function tidy(){if(!current()&&depth&&!document.querySelector('dialog[open]')){const n=depth;depth=0;ignore++;safe(()=>history.go(-n))}}
 const sign=()=>[document.body.dataset.view,typeof reference==='undefined'?'':reference,typeof path==='undefined'?0:path.length,document.querySelector('#top33 strong')?.textContent,...[...document.querySelectorAll('dialog[open]')].map(d=>d.id+(d.querySelector('h2')?.textContent||'')+(d.querySelector('.learnBack')?.dataset.at||''))].join('|')
 let was=''
 function settle(){
  if(leaving)return
  const now=sign();if(now===was&&!mine){tidy();return}
  const went=mine;mine=false;was=now
  if(!current()&&!document.querySelector('dialog[open]')){tidy();return}
  if(went){if(depth>1){depth--;ignore++;safe(()=>history.back())}}else push()
 }
 addEventListener('click',e=>{
  const b=e.target.closest?.('[data-back]')
  if(b){mine=true;play(b)}
  setTimeout(settle,0)
 },true)
 addEventListener('popstate',()=>{
  if(ignore){ignore--;return}
  depth=Math.max(0,depth-1)
  if(step()){mine=false;setTimeout(()=>{was=sign();mine=false;if(current()&&!depth)push();else tidy()},0)}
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
 return {leave,play,current,step,depth:()=>depth}
})()
