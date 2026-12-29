// "Is it dengue?": for a fever that nobody has called dengue yet. Two questions and one danger tick, read against the CPG's own table and checklist.
// It gives no score and no diagnosis. Nothing is stored; New patient clears it.
const isIt=(()=>{
 Object.assign(evidence,{
  vIsIt:['§4.2.1, p. 10 · Table 5, p. 20 · Table 7, p. 29 · Recommendation 2, p. 31 · Appendix 4, p. 101','Vomiting and diarrhoea are febrile phase symptoms. Diarrhoea is not in the printed checklist on p. 101. MaHTAS told the app owner on 28 Dec 2026 that it will be added. Suspected dengue: do the point-of-care dengue test and FBC. If the test cannot be done, refer to the nearest facility where it can. Fever under 5 days with a negative rapid test: not dengue, but if the history suggests dengue, repeat it. Re-evaluate the diagnosis at every follow-up visit.'],
  vIsItGone:['§4.2.2, p. 10','The critical phase occurs when fever subsides, usually days 3–7. No improvement, or worse symptoms, as fever subsides is a warning sign.']})
 let s={},open_=false
 const go=ks=>'<div class="usGo">'+ks.map(([t,f])=>'<button type="button" onclick="'+f+'">'+t+'</button>').join('')+'</div>'
 const leak=['Is leakage starting?',"steadyBar.leave();$('bpPanel').close();journey.open('start')"],shock=['Treat shock',"steadyBar.leave();$('bpPanel').close();journey.open('shock')"],reader=['Rapid test reader',"bedPages.turn('rdt')"],bloods=['Initial investigations',"bedPages.turn('tests')"]
 const daily='See the patient every day. Check BP, pulse pressure, pulse, urine, HCT and platelets.',sick='Poor perfusion or low BP: treat shock now. Do not wait for a test.'
 // [colour, title, line, more, links]
 function read(){
  const {fit,test,gone}=s
  if(gone)return ['bad','Think critical phase','Fever gone but feels worse is a warning sign. Check for leakage and shock now.',[...(test==='pos'?[]:['Send FBC and the dengue rapid test as well.']),sick],[leak,shock]]
  if(test==='pos')return ['watch','Test positive: find the phase','Check for leakage. Read NS1, IgM and IgG with the day of fever.',['Notify within 24 hours of diagnosis.',daily,sick],[leak,reader]]
  if(fit==='no')return ['info','Look for another cause','Ask again at every visit: could it be dengue now?',['A new rash, bleeding, abdominal pain or lethargy changes the answer.',sick],[bloods]]
  if(fit!=='yes'||!test)return null
  if(test==='none')return ['watch','Test today','FBC and dengue rapid test (NS1, IgM, IgG).',['Cannot do it? Send the patient to the nearest place that can.',daily,sick],[bloods,reader]]
  if(test==='early')return ['watch','Repeat the rapid test and FBC today','CPG: “Not dengue, but if history suggestive of dengue, repeat RDT.”',['Do not just carry on with “gastroenteritis”.',daily,sick],[reader,bloods]]
  if(test==='day5')return ['watch','Table 5 does not cover day 5','CPG, less than 5 days: “Not dengue, but if history suggestive of dengue, repeat RDT.” More than 5 days: “Not dengue infection.”',['Negative test results require differential diagnosis to confirm cause of infection.',daily,sick],[reader,bloods]]
  return ['info','Read all three results together','All negative after more than 5 days: “Not dengue infection” (CPG).',['Negative test results require differential diagnosis to confirm cause of infection.',daily,sick],[reader,bloods]]}
 function top(){const a=read();if(!a)return '';const [c,t,l,more,ways]=a;return '<div class="usAnswer" data-vd="'+c+'"><b>'+t+'</b><span>'+l+'</span><details'+(open_?' open':'')+' ontoggle="isIt.keep(this.open)"><summary>What to do</summary><ul>'+more.map(x=>'<li>'+x+'</li>').join('')+'</ul>'+go(ways)+'</details></div>'}
 const pick=(k,x,t)=>'<button type="button" data-bp="ii'+k+x+'" aria-pressed="'+(s[k]===x)+'" onclick="isIt.set(\''+k+'\',\''+x+'\')">'+t+'</button>'
 const page=()=>'<div class="iiPage"><p class="usLead">Fever with vomiting or loose stool can be dengue, not only gastroenteritis.</p>'+
  '<label class="icuTick"><input type="checkbox" data-bp="iigone" '+(s.gone?'checked':'')+' onchange="isIt.set(\'gone\',this.checked)"><span>Fever has settled, but the patient feels worse or no better</span></label>'+
  '<h2 id="iiFit">Suspected dengue?</h2><p class="usNote"><b>Fever, and 2 of the following criteria:</b></p><ul class="iiCrit"><li>Aches and pains</li><li>Rash</li><li>Intense abdominal pain</li><li>Persistent vomiting (&gt;three times per day)</li><li>Diarrhoea*</li><li>Lethargy, restlessness, irritability or confusion</li><li>Bleeding manifestation (mucosa, menses, PR bleed)</li></ul><p class="usNote">*Not in the printed CPG checklist (p. 101). MaHTAS told the app owner on 28 Dec 2026 that it will be added.</p><p class="usNote">The checklist also asks about anyone with a recent history of fever in the house or workplace.</p><div class="bpRow" role="group" aria-labelledby="iiFit">'+pick('fit','yes','Yes')+pick('fit','no','No')+'</div>'+
  '<h2 id="iiTest">Dengue test so far</h2><div class="bpRow" role="group" aria-labelledby="iiTest">'+pick('test','none','Not done')+pick('test','early','Negative, before day&nbsp;5')+pick('test','day5','Negative, day&nbsp;5')+pick('test','late','Negative, after day&nbsp;5')+pick('test','pos','Positive')+'</div>'+
  '<p class="usNote">Day 1 is the first day of fever.</p><p><b>Poor perfusion or low BP?</b> Treat shock now. Do not wait for a test.</p>'+go([shock])+(Object.keys(s).length?'<button type="button" class="usClear" onclick="isIt.clear()">Clear all</button>':'')+'</div>'+badge('vIsIt')+badge('vIsItGone')
 const clear=()=>{s={};if($('bpPanel')?.open)bedPages.redraw()}
 const fresh=gate.fresh;gate.fresh=(...a)=>{s={};return fresh(...a)}
 return {page,top,read,clear,keep(x){open_=x},set(k,x){if(s[k]===x||x===false)delete s[k];else s[k]=x;bedPages.redraw('ii'+(k==='gone'?k:k+x))}}
})()
