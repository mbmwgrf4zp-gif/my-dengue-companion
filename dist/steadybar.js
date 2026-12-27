// The bottom bar stays on every page of Meds and Learn, as it does in Tools (owner's decision, 26 Dec 2026).
// Navigation only. Both pages redraw themselves, so the bar is put back in the same moment, before the screen is painted.
const steadyBar=(()=>{
 const tabs={medPanel:'meds',learnV3:'book',usPanel:'tools',cxPanel:'tools',clPanel:'tools',bpPanel:'tools'},wide=matchMedia('(min-width:1024px)')
 // Every open page closes first, so one tap always lands on the page it names.
 function leave(){for(const d of document.querySelectorAll('dialog[open]'))d.close();learnV3.forget?.()}
 function place(){
  for(const [id,at] of Object.entries(tabs)){
   const d=$(id),old=d.querySelector(':scope>.footBar')
   if(!d.open||wide.matches){old?.remove();continue}
   if(old){if(d.lastElementChild!==old)d.append(old);continue}
   d.insertAdjacentHTML('beforeend','<nav class="footBar" aria-label="Main">'+shell33.bar(at,'steadyBar.leave();')+'</nav>')
  }
 }
 const eye=new MutationObserver(place)
 for(const id in tabs)eye.observe($(id),{childList:true,attributes:true,attributeFilter:['open']})
 wide.addEventListener('change',place)
 return {leave,place}
})()
