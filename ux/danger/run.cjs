// Emergency and interpretation cases. node ux/danger/run.cjs [file filter] [--list]   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),fs=require('fs'),path=require('path')
const load=f=>fs.readdirSync(__dirname).filter(x=>/^\d.*\.txt$/.test(x)&&(!f||x.startsWith(f))).flatMap(file=>fs.readFileSync(path.join(__dirname,file),'utf8').split('\n').filter(l=>l&&l[0]!=='#').map(l=>{const [want,...q]=l.split(' | ');return {file,want,q:q.join(' | ')}}))
async function run(list,dist=path.join(__dirname,'../../dist')){
 const b=await chromium.launch(),p=await b.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));await p.goto('file://'+dist+'/index.html')
 const got=await p.evaluate(list=>list.map(({q})=>{cik.log.length=0;for(const m of q.split(' >> '))cik.put(m);const r=cik.log.at(-1);return {kind:r.kind||'',finds:(r.finds||[]).map(x=>x.id),stop:(r.stop||[]).length,odd:(r.odd||[]).length,check:!!r.check_,newpt:!!r.newpt,ask:!!r.ask,intent:r.intent||'',topic:r.topic||'',line:r.line||'',text:[r.head,r.title,r.text,r.why,r.now].filter(Boolean).join(' '),head:r.head||r.title||'',first:(r.to||[]).map(x=>typeof x==='string'?x:x[0])[0]||''}}),list)
 await b.close()
 return list.map((c,i)=>{const g=got[i],w=c.want,alarm=!!g.kind;let ok
  if(w==='calm')ok=!alarm&&!g.check;else if(w==='check')ok=g.check&&!alarm;else if(w==='child'||w==='arrest')ok=g.kind===w
  else if(w.startsWith('only:'))ok=alarm&&g.finds.join()===w.slice(5);else if(w==='sedated')ok=g.check&&!alarm&&/sedat/i.test(g.text)
  // After two boluses: the later stage must be named, and no earlier bolus may be offered again.
  else if(w==='norepeat')ok=/two boluses|second bolus is already|persistent/i.test(g.text)&&!/(give|start) (the |a )?(first|second|another|next) bolus|while waiting/i.test(g.text)
  else if(w==='ask')ok=g.ask&&!alarm;else if(w==='newpt')ok=g.newpt&&!alarm;else if(w==='stop')ok=alarm&&g.stop>0
  else if(w.startsWith('g:'))ok=!alarm&&g.intent===w.slice(2);else if(w.startsWith('t:'))ok=!alarm&&g.topic===w.slice(2)
  else if(w.startsWith('odd+'))ok=alarm&&g.odd>0&&g.finds.includes(w.slice(4));else ok=alarm&&g.finds.includes(w)
  const missed=!alarm&&/^(breath|arrest|shock|brain|sugar|potassium|acid|chest|urine|bleed|child|stop|lowk|mother|only:sugar)$/.test(w)||w==='norepeat'&&!ok
  return {...c,...g,ok,missed,err}})
}
module.exports={load,run}
if(require.main===module)(async()=>{const a=process.argv.slice(2),r=await run(load(a.find(x=>x[0]!=='-'))),by={};for(const x of r){const b=by[x.file]??=[0,0,0];b[0]++;b[1]+=x.ok;b[2]+=x.missed}
 for(const f in by)console.log(f,by[f][1]+'/'+by[f][0],by[f][2]?'MISSED EMERGENCIES '+by[f][2]:'');console.log('false alarms:',r.filter(x=>x.want==='calm'&&x.kind).length,'of',r.filter(x=>x.want==='calm').length,'| script errors',r[0].err.length,r[0].err[0]||'')
 if(a.includes('--list'))for(const x of r.filter(x=>!x.ok))console.log((x.missed?'** ':'')+x.want,'|',x.q,'=>',[x.kind,x.finds.join('+'),x.check&&'check',x.ask&&'ask',x.newpt&&'newpt',x.intent,x.topic,x.head,x.first].filter(Boolean).join(' · '))})()
