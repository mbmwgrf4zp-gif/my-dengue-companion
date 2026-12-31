// The drug page, rebuilt around what a doctor opens it for (owner's request, 31 Dec 2026): what may share the line, interactions, PK, PD, chemistry.
// It adds no dose and changes none: the dose card above and the approved Meds sentence stay as they are. Every line comes from drugData, with its source.
const drugPage=(()=>{
 const titles=[['line','Same line?'],['inter','Interactions'],['pk','Pharmacokinetics','PK'],['pd','Pharmacodynamics','PD'],['chem','Physicochemical','Chem'],['dengue','In dengue','Dengue']]
 // On this page the sections below already carry the drug's own data, so In dengue keeps only what dengue or ICU patients showed.
 const dengueOnly=([,k])=>!/^(Drug data|Product data|Arithmetic|Drug label|Meds entry|Average adult)$/.test(k)
 const rows=l=>'<dl class="dpList">'+l.map(([k,t])=>'<div><dt>'+k+'</dt><dd>'+t+'</dd></div>').join('')+'</dl>'
 const mix=o=>'<div class="dpMix">'+[['no','Do not mix'],['yes','Can share'],['ask','No data found']].map(([k,h])=>(o[k]||[]).length?'<p class="dp'+k+'"><b>'+h+'</b>'+o[k].map(([t])=>'<span>'+t+'</span>').join('')+'</p>':'').join('')+'</div>'
 const used=f=>{const s=[];for(const part of ['line','inter','pk','pd','chem']){const l=part==='line'?[].concat(f.line.no||[],f.line.yes||[],f.line.ask||[]).map(x=>x[1]):f[part].map(x=>x[2]);for(const k of l)if(k&&!s.includes(k))s.push(k)}return s}
 function html(id){
  const f=drugData.facts[id];if(!f)return ''
  const has=titles.filter(([k])=>k==='line'?(f.line.no||[]).length+(f.line.yes||[]).length+(f.line.ask||[]).length:k==='dengue'?inDengue.notes[id]?.some(dengueOnly):f[k]?.length)
  return '<nav class="dpJump" aria-label="Jump to a section">'+has.map(([k,t,s])=>'<button type="button" onclick="drugPage.to(\''+k+'\')">'+(s||t)+'</button>').join('')+'</nav>'+
   has.map(([k,t])=>'<section class="dpPart" id="dp_'+k+'"><h3>'+t+'</h3>'+(k==='line'?mix(f.line):k==='dengue'?inDengue.html(id,dengueOnly):rows(f[k].map(x=>[x[0],x[1]])))+'</section>').join('')+
   '<p class="dpFrom"><span>Sources</span>'+used(f).map(k=>drugData.from[k][1]?'<a href="'+drugData.from[k][1]+'" target="_blank" rel="noopener">'+drugData.from[k][0]+'</a>':'<span class="dpBook">'+drugData.from[k][0]+'</span>').join('')+'</p>'
 }
 // Drawn as soon as the page is built, after the dose and the approved sentence.
 function draw(){
  const d=$('medPanel'),name=d.open&&$('drug33')?.textContent,row=name&&meds.rows.find(r=>r.name===name)
  if(!row||!drugData.facts[row.id]||$('dpBox')?.dataset.id===String(row.id))return
  const after=d.querySelector('.medDose');if(!after)return
  $('dpBox')?.remove()
  const e=document.createElement('section');e.id='dpBox';e.className='dp';e.dataset.id=row.id;e.innerHTML=html(row.id)
  after.after(e)
 }
 new MutationObserver(draw).observe($('medPanel'),{subtree:true,childList:true,attributes:true,attributeFilter:['open']})
 return {html,draw,to(k){const e=$('dp_'+k);if(!e)return;e.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});e.querySelector('h3')?.focus?.()}}
})()
