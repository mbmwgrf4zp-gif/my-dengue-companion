// Back from a calculator returns to the panel it was opened from: Tools, Cik Aedes, or another page (owner's request, 27 Dec 2026).
// Opened from Home, a pathway or an assessment, it goes back there as before.
const backTo=(()=>{
 const again={library:()=>libraryOpen(),ask:()=>cik.open(),medPanel:()=>meds.open(),usPanel:()=>pocus.open(),cxPanel:()=>cxr.open(),clPanel:()=>clot.open(),bpPanel:()=>bedPages.open()}
 const top=()=>[...document.querySelectorAll('dialog[open]')].at(-1)?.id
 let from='',held
 // The panel closes before the calculator opens, so note it at the tap.
 addEventListener('click',e=>{held=e.target.closest?.('dialog')?.id||top()||'';setTimeout(()=>{held=undefined},0)},true)
 const open=openTab;openTab=function(...a){const id=held??top();if(again[id])from=id;else if(shell33.view()!=='tool')from='';return open(...a)}
 return {take(){const f=again[from];from='';return f},at:()=>from}
})()
