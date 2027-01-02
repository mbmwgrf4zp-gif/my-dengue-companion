// Lets people put the Tools and Medications tiles in their own order (owner's decision, 2 Jan 2027).
// Reordering never changes what a tile does, and never removes one: in rearrange mode a tap moves a
// tile and nothing opens. A saved order is held on this device only. Tiles are different widths, so a
// grid holding a custom order packs densely, which fills the holes a free order would otherwise leave.
const arrange=(()=>{
 // One browser entry, named like the others the owner has approved. It holds tile names only:
 // nothing about any patient, and nothing that leaves the device.
 const KEY='dengue-order'
 const grids={
  tools:{box:()=>document.getElementById('matches'),
         head:()=>document.querySelector('#library h2'),
         name:'Tools'},
  meds:{box:()=>document.querySelector('#mdList .mdGrid'),
        head:()=>document.querySelector('#medPanel .medNav strong'),
        name:'Medications'}
 }
 let editing=null,picked=null
 // What a tile is called in a saved order. Its action is unique and survives a new release; a block
 // with no action of its own, such as the shock card, is named by its first class.
 const keyOf=el=>el.getAttribute('onclick')||el.className.trim().split(/\s+/)[0]||''
 const all=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return {}}}
 const read=g=>{const v=all()[g];return Array.isArray(v)?v:null}
 const write=(g,v)=>{try{const a=all();v?a[g]=v:delete a[g]
  Object.keys(a).length?localStorage.setItem(KEY,JSON.stringify(a)):localStorage.removeItem(KEY)}catch(e){}}
 const tiles=box=>[...box.children].filter(e=>e.nodeType===1)

 // Put the tiles in the saved order. Anything the saved order does not name keeps its own place at the
 // end, so a tile added by a later release still appears, and a name that no longer exists is ignored.
 function apply(g){
  const box=grids[g].box();if(!box)return
  const saved=read(g)
  const list=tiles(box)
  if(!saved||!saved.length){box.classList.remove('isArranged');return}
  const seen=new Map();for(const el of list)if(!seen.has(keyOf(el)))seen.set(keyOf(el),el)
  const want=[];for(const k of saved)if(seen.has(k)){want.push(seen.get(k));seen.delete(k)}
  for(const el of list)if(seen.has(keyOf(el))){want.push(el);seen.delete(keyOf(el))}
  if(want.length!==list.length)return            // never render a grid that lost or gained a tile
  if(want.every((el,i)=>el===list[i])){box.classList.add('isArranged');return}
  const f=document.createDocumentFragment();for(const el of want)f.appendChild(el)
  box.appendChild(f);box.classList.add('isArranged')
 }

 function say(msg){
  let l=document.getElementById('arrangeSay')
  if(!l){l=document.createElement('p');l.id='arrangeSay';l.className='srOnly';l.setAttribute('aria-live','polite');document.body.appendChild(l)}
  l.textContent=msg
 }

 function label(el){return (el.querySelector('span')?.textContent||el.textContent||'tile').trim().split('\n')[0]}

 function swallow(e){
  if(!editing)return
  const box=grids[editing].box()
  if(!box||!box.isConnected){done();return}      // the panel was closed or redrawn under us
  if(!box.contains(e.target))return
  const el=tiles(box).find(t=>t===e.target||t.contains(e.target))
  e.preventDefault();e.stopPropagation()
  if(!el)return
  if(!picked){picked=el;el.classList.add('arrangePick');say('Picked '+label(el)+'. Now tap where it should go.');return}
  if(picked===el){el.classList.remove('arrangePick');picked=null;say('Put back.');return}
  const list=tiles(box),from=list.indexOf(picked),to=list.indexOf(el)
  box.insertBefore(picked,from<to?el.nextSibling:el)
  picked.classList.remove('arrangePick')
  const at=tiles(box).indexOf(picked)+1
  say('Moved '+label(picked)+' to '+at+' of '+list.length+'.')
  picked=null
  write(editing,tiles(box).map(keyOf))
  box.classList.add('isArranged')
 }

 function bar(g){
  const box=grids[g].box();if(!box)return
  let b=document.getElementById('arrangeBar')
  if(b)b.remove()
  b=document.createElement('div');b.id='arrangeBar';b.className='arrangeBar'
  b.innerHTML='<span>Tap a tile, then tap where it goes.</span>'+
   '<button type="button" onclick="arrange.reset(\''+g+'\')">Reset order</button>'+
   '<button type="button" class="arrangeDone" onclick="arrange.done()">Done</button>'
  box.parentNode.insertBefore(b,box)
 }

 function edit(g){
  if(editing)done()
  editing=g;picked=null
  const box=grids[g].box();if(!box){editing=null;return}
  box.classList.add('arranging')
  bar(g)
  say('Rearranging '+grids[g].name+'. Tap a tile, then tap where it should go.')
  document.getElementById('arrangeBar')?.querySelector('.arrangeDone')?.focus()
 }

 function done(){
  if(!editing)return
  const box=grids[editing].box()
  if(box){box.classList.remove('arranging');picked?.classList.remove('arrangePick')}
  document.getElementById('arrangeBar')?.remove()
  say('Finished rearranging.')
  editing=null;picked=null
 }

 function reset(g){
  write(g,null)
  const box=grids[g].box()
  if(box)box.classList.remove('isArranged')
  say('Order reset. Reopen '+grids[g].name+' to see it.')
  done()
 }

 // The button that starts it, beside each panel's own heading.
 function dress(){
  // a grid that was redrawn or closed while being rearranged ends the rearranging
  if(editing){const b=grids[editing].box();if(!b||!b.isConnected||!b.classList.contains('arranging'))done()}
  for(const g of Object.keys(grids)){
   const box=grids[g].box(),head=grids[g].head()
   if(!box||!head)continue
   apply(g)
   const holder=head.parentNode
   if(holder.querySelector('.arrangeGo'))continue
   const b=document.createElement('button')
   b.type='button';b.className='arrangeGo';b.setAttribute('onclick',"arrange.edit('"+g+"')")
   b.setAttribute('aria-label','Rearrange '+grids[g].name)
   b.innerHTML='<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h7M4 12h7M4 17h7M16 6l3 3-3 3M19 9h-5M16 15l3 3-3 3M19 18h-5"/></svg>'
   head.insertAdjacentElement('afterend',b)
  }
 }

 document.addEventListener('click',swallow,true)
 new MutationObserver(()=>dress()).observe(document.body,{subtree:true,childList:true})
 if(document.readyState!=='loading')dress();else document.addEventListener('DOMContentLoaded',dress)

 return {edit,done,reset,apply,dress,order:g=>read(g)}
})()
