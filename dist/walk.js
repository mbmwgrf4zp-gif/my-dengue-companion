const walkSections=()=>tab===6?getSections():[
 ['Emergency findings',danger],
 ['Timing, phase and age','time;onset;phase;age'],
 ['Circulation and perfusion',bp],
 ['Warning signs','vom;liver;'+warn],
 ['Risk factors and oral intake',risk],
 ['Urine output',urine],
 ['Haematocrit and blood tests','unit;base;cur;plt;ast;alt']
]
const walkFor={state:0,rapid:0,bp:0,hypo:0,initial:0,phase:-2,fever:-2,leak:-4,recover:-6,need:7,perfusion:0,response:5,breathing:2,monitor:3,limits:3,method:5,tolerance:4,resp:1,ventilated:2,airway:2,lung:4,heart:4,congestion:4,balance:6,previous:5,resus:7,hct:-7,bleeding:-1,perfusionTrend:0,echo:4,liver:-7}
function walkLinks(id){
 const j=walkFor[id]
 if(id==='start')return '<div class=walkLinks><button onclick="walkOpen(0)">Assessment</button><button onclick="walkOpen(6)">ICU assessment</button></div>'
 if(j==null)return '<button class=walkLink onclick="walkOpen(0)">Guided assessment</button>'
 return '<button class=walkLink onclick="walkOpen('+(j<0?'0,'+(-j-1):'6,'+j)+')">Assess step by step · '+(j<0?['Emergency findings','Timing and phase','','Warning signs','','Urine output','Blood tests'][-j-1]:getSections()[j][0])+'</button>'
}
let walkGroup=-1,walkIndex=0
function walkOpen(t,g=-1){
 openTab(t,false)
 document.body.classList.add('home')
 walkGroup=g;walkIndex=0
 if(!$('walk').open)$('walk').showModal()
 walkDraw()
}
function walkFields(){
 const keys=walkSections()[walkGroup][1].split(';').map(s=>s.split(':')[0])
 if(keys.includes('unit')){keys.splice(keys.indexOf('unit'),1);keys.splice(keys.indexOf('base'),0,'unit')}
 return keys
}
function walkAlerts(){
 const items=[...$('flags').querySelectorAll('.alert')].map(e=>e.textContent)
 if(facts().red.length&&!items.some(x=>x.startsWith('Findings · ')))items.unshift('Findings · '+facts().red.map(k=>names[k]||k).join(', '))
 return [...new Set(items)].map(x=>'<p class=clinicalFinding>'+textSafe(x)+'</p>').join('')
}
function walkClose(){
 $('walk').close()
 $('walk').innerHTML=''
 bedsideHome()
}
function walkBack(){
 if(walkGroup===-1)return walkClose()
 if(walkGroup===-2||walkIndex===0)walkGroup=-1
 else walkIndex--
 walkDraw()
}
function walkNext(){
 const input=$('walkField')
 if(input&&!input.reportValidity())return
 if(++walkIndex>=walkFields().length)walkGroup=-2
 walkDraw()
}
function walkSelect(i){
 $('walkField').value=i
 walkSync()
 walkNext()
}
function walkSync(){
 const field=$('walkField'),original=$(walkFields()[walkIndex])
 if(original.value!==field.value){
 original.value=field.value
 original.dispatchEvent(new Event('input',{bubbles:true}))
 }

}
function walkDraw(){
 const w=$('walk'),sections=walkSections(),icu=tab===6
 let html='<div class=walkBar>'+backButton('walkBack()')+'<span>Guided review</span><i></i></div><div class=walkBody><b>'+(icu?'ICU volume':'Adult dengue')+'</b>'
 if(walkGroup===-1){
 html+='<h1>What would you like to assess?</h1><p>Choose one section. Values are shared with Quick Tools. Check existing entries before reuse.</p><div class=walkChoices>'+sections.map(([title],i)=>'<button onclick="walkGroup='+i+';walkIndex=0;walkDraw()">'+title+' ›</button>').join('')+'</div><button class=primary onclick="walkGroup=-2;walkDraw()">Review findings</button> <button onclick="walkOpen('+(icu?0:6)+')">'+(icu?'General':'ICU')+' assessment</button>'
 }else if(walkGroup===-2){
 html+='<h1>Review findings</h1><p>Current entries only. Missing values remain unknown. Confirm the findings on the chart before resuming.</p>'+walkAlerts()+$('result').innerHTML+[...$('flags').children].filter(e=>!e.classList.contains('alert')).map(e=>e.outerHTML).join('')
 if(icu&&$('result').innerHTML)html+=sections.map(([title],i)=>'<details><summary>'+title+'</summary>'+$('out'+i).innerHTML+'</details>').join('')
 html+='<button class=primary onclick="walkClose()">Resume question</button> <button onclick="walkGroup=-1;walkDraw()">Another section</button><div id="walkSave"><button onclick="handover.save()">Save to handover</button><p role="status">Saved reviews clear when the app closes. Your questionnaire answers remain separate.</p></div>'
 }else{
 const keys=walkFields(),key=keys[walkIndex],src=$(key),select=src.tagName==='SELECT'
 html+='<p>'+sections[walkGroup][0]+' · '+(walkIndex+1)+' of '+keys.length+'</p><h1 id=walkLabel>'+names[key]+'?</h1><div id=walkSlot></div>'
 if(select)html+='<div class=walkChoices>'+[...src.options].map((opt,i)=>'<button aria-pressed="'+opt.selected+'" onclick="walkSelect('+i+')">'+opt.text+(opt.selected?' ✓':'')+'</button>').join('')+'</div>'
 if(former[key]!=null&&src.value===''&&(!['base','cur'].includes(key)||+(v.unit||0)===+former.unit))html+='<button onclick="useFormer()">Use previous · '+textSafe(former[key])+'</button>'
 if(key==='unit')html+='<p>Valid HCT values are converted together. Invalid entries are cleared; confirm both samples.</p>'
 if(key==='hours'||key==='ml')html+='<button onclick="editWeight()">'+(v.uw?v.ub+' '+v.uw+' kg · Edit':'Choose urine weight')+'</button>'
 html+='<div class=walkActions><button class=primary onclick="walkNext()">'+(select?'Keep selection':src.value?'Continue':'Next')+'</button><button onclick="walkGroup=-2;walkDraw()">Review now</button></div><p>Leave unavailable values blank. Resume keeps entries in this session.</p>'
 if(icu)html+='<details><summary>Why check this?</summary><p>'+sections[walkGroup][2]+'</p>'+badge(icuKeys[walkGroup],true)+guides.link(walkGroup)+'</details>'
 }
 w.innerHTML=html+'</div>'
 if(walkGroup>=0){
 const src=$(walkFields()[walkIndex]),field=src.cloneNode(true)
 field.id='walkField';field.value=src.value;field.hidden=src.tagName==='SELECT'
 field.setAttribute('aria-labelledby','walkLabel')
 field.oninput=walkSync
 field.onkeydown=e=>{if(e.key==='Enter')walkNext()}
 $('walkSlot').append(field)
 }
 w.scrollTop=0
 const heading=w.querySelector('h1');heading.tabIndex=-1;heading.focus({preventScroll:true})
}

function useFormer(){
 const key=walkFields()[walkIndex]
 $('walkField').value=former[key];walkSync()
 walkDraw()
}
