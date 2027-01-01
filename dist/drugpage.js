// The drug page, rebuilt around what a doctor opens it for (owner's request, 31 Dec 2026): what may share the line, interactions, PK, PD, chemistry.
// It adds no dose and changes none: the dose card above and the approved Meds sentence stay as they are. Every line comes from drugData, with its source.
const drugPage=(()=>{
 const titles=[['line','Same line?'],['inter','Interactions'],['pk','Pharmacokinetics','PK'],['pd','Pharmacodynamics','PD'],['chem','Physicochemical','Chem'],['dengue','In dengue','Dengue']]
 // On this page the sections below already carry the drug's own data, so In dengue keeps only what dengue or ICU patients showed.
 const dengueOnly=([,k])=>!/^(Drug data|Product data|Arithmetic|Drug label|Meds entry|Average adult)$/.test(k)
 const rows=l=>'<dl class="dpList">'+l.map(([k,t])=>'<div><dt>'+k+'</dt><dd>'+t+'</dd></div>').join('')+'</dl>'
 const mix=o=>'<div class="dpMix">'+[['no','Do not mix'],['yes','Can share'],['ask','No data found']].map(([k,h])=>(o[k]||[]).length?'<p class="dp'+k+'"><b>'+h+'</b>'+o[k].map(([t])=>'<span>'+t+'</span>').join('')+'</p>':'').join('')+'</div>'
 const used=f=>{const s=[];for(const part of ['line','inter','pk','pd','chem']){const l=part==='line'?[].concat(f.line.no||[],f.line.yes||[],f.line.ask||[]).map(x=>x[1]):f[part].map(x=>x[2]);for(const k of l)if(k&&!s.includes(k))s.push(k)}return s}
 // The dose when the kidneys are failing, written out for every band. Drugs whose dose does not change have no block.
 function kidney(id){
  const r=drugData.renal[id];if(!r)return ''
  const src=[...new Set(r.rows.map(x=>x[2]))]
  return '<section class="dpKid"><h3>If the kidneys are failing</h3><p class="dpKidWhat">'+r.what+'</p><dl class="dpList">'+
   r.rows.map(([b,d])=>'<div><dt>'+b+'</dt><dd>'+d+'</dd></div>').join('')+'</dl>'+
   '<p class="dpFrom"><span>Sources</span>'+src.map(k=>drugData.from[k][1]?'<a href="'+drugData.from[k][1]+'" target="_blank" rel="noopener">'+drugData.from[k][0]+'</a>':'<span class="dpBook">'+drugData.from[k][0]+'</span>').join('')+'</p></section>'
 }
 // One Sources line for the page: the In dengue notes give theirs here instead of a second block.
 function dengueSrc(id,already){
  const seen=[];for(const n of (inDengue.notes[id]||[]))if(n[3]!=='meds'&&!seen.includes(n[3])&&dengueOnly([n[0],n[1]])&&!(typeof n[3]==='string'&&already.some(k=>drugData.from[k][0]===inDengue.from[n[3]][0]||drugData.from[k][1]&&drugData.from[k][1]===inDengue.from[n[3]][1])))seen.push(n[3])
  return seen.map(k=>typeof k==='number'?'<a href="./cpg-2026.pdf#page='+(k+22)+'" target="_blank" rel="noopener">CPG p. '+k+'</a>':'<a href="'+inDengue.from[k][1]+'" target="_blank" rel="noopener">'+inDengue.from[k][0]+'</a>').join('')
 }
 function html(id){
  const f=drugData.facts[id];if(!f)return ''
  const has=titles.filter(([k])=>k==='line'?(f.line.no||[]).length+(f.line.yes||[]).length+(f.line.ask||[]).length:k==='dengue'?inDengue.notes[id]?.some(dengueOnly):f[k]?.length)
  return kidney(id)+'<nav class="dpJump" aria-label="Jump to a section">'+has.map(([k,t,s])=>'<button type="button" onclick="drugPage.to(\''+k+'\')">'+(s||t)+'</button>').join('')+'</nav>'+
   has.map(([k,t])=>'<section class="dpPart" id="dp_'+k+'"><h3>'+t+'</h3>'+(k==='line'?mix(f.line):k==='dengue'?inDengue.html(id,dengueOnly,true):rows(f[k].map(x=>[x[0],x[1]])))+'</section>').join('')+
   '<p class="dpFrom"><span>Sources</span>'+dengueSrc(id,used(f))+used(f).map(k=>drugData.from[k][1]?'<a href="'+drugData.from[k][1]+'" target="_blank" rel="noopener">'+drugData.from[k][0]+'</a>':'<span class="dpBook">'+drugData.from[k][0]+'</span>').join('')+'</p>'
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
