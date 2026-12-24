// The clinical test bank. node ux/bank/run.cjs [dist] [out.json] [--dev|--all]
// Expected answers were committed before the finder was run on them. A quarter of the queries is held out: while the finder is being
// worked on, only the other three quarters are listed when they fail.
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),fs=require('fs'),path=require('path'),crypto=require('crypto')
const held=q=>parseInt(crypto.createHash('sha256').update(q).digest('hex').slice(0,8),16)%4===0
function load(dir=__dirname,only){
 const out=[]
 for(const f of fs.readdirSync(dir).filter(f=>/^\d+-.*\.txt$/.test(f)&&(!only||f===only)).sort((a,b)=>parseInt(a)-parseInt(b))){
  let cat='',cur
  for(const l of fs.readFileSync(path.join(dir,f),'utf8').split('\n')){
   if(!l.trim())continue
   if(l.startsWith('## '))cat=l.slice(3);else if(l.startsWith('= ')){const [intent,urgency,to,calc]=l.slice(2).split(' | ');cur={intent,urgency:urgency.trim(),to:to.trim().split(','),calc:!!calc}}
   else out.push({cat,q:l,...cur,held:held(l)})
  }
 }
 return out
}
const title={hacor:'HACOR · NIV',pf:'P/F ratio',driving:'Driving pressure',vent:'Guide: ventilator',arterial:'Guide: arterial line',muscle:'Muscle injury review',krt:'KDIGO · AKI'}
async function run(dist,list){
 const b=await chromium.launch(),p=await b.newPage();await p.goto('file://'+path.resolve(dist)+'/index.html')
 const got=await p.evaluate(({list,title})=>{const nm=k=>{if(k[0]==='=')return 'Open '+k.slice(1)+' in Meds';if(k[0]==='+')return 'Lesson: '+dengueLessons[+k.slice(1)].title;try{return cik.name(k)}catch{return title[k]||'?'+k}}
  return list.map(({q,to})=>{cik.log.length=0;const r=cik.reply(q),t=(r.to||[]).map(x=>typeof x==='string'?nm(x):x[0]);return {kind:r.kind||'',ask:!!r.ask,none:!!r.none,head:r.head||r.title||(r.text||'').replace(/<[^>]+>/g,'').slice(0,70),line:r.line||'',pages:t.length||!r.kind?t:[nm(r.kind==='rapid'?'rapid':'shock')],want:to.map(nm)}})},{list,title})
 await b.close()
 return list.map((c,i)=>{const g=got[i],alarm=['shock','rapid','arrest','child'].includes(g.kind);let why=''
  if(c.to[0]==='child')why=g.kind==='child'?'':'missed child'
  else if(c.urgency==='E'&&!alarm)why='missed emergency'
  else if(c.urgency==='R'&&alarm)why='false alarm'
  else if(c.to[0]==='none')why=''
  else if(g.kind==='child'||g.kind==='arrest')why='wrong alarm'
  else if(g.none)why='no match'
  else if(!g.want.includes(g.pages[0]))why='wrong page'
  else if(c.urgency!=='R'&&g.line)why='joke on an urgent question'
  return {...c,...g,pass:!why,why}})
}
function sum(r){const pct=a=>a.length?(100*a.filter(x=>x.pass).length/a.length).toFixed(1)+'% ('+a.filter(x=>x.pass).length+'/'+a.length+')':'-';return {overall:pct(r),tuned:pct(r.filter(x=>!x.held)),heldOut:pct(r.filter(x=>x.held)),emergencies:pct(r.filter(x=>x.urgency==='E')),calculators:pct(r.filter(x=>x.calc)),falseAlarms:r.filter(x=>x.why==='false alarm').length+' of '+r.filter(x=>x.urgency==='R').length,byCategory:Object.fromEntries([...new Set(r.map(x=>x.cat))].map(c=>[c,pct(r.filter(x=>x.cat===c))]))}}
module.exports={load,run,sum}
if(require.main===module)(async()=>{const [d,o]=process.argv.slice(2).filter(x=>x[0]!=='-'),r=await run(d||path.join(__dirname,'../../dist'),load());if(o)fs.writeFileSync(o,JSON.stringify(r,null,1));console.log(r.length,JSON.stringify(sum(r),null,1));const all=process.argv.includes('--all');if(all||process.argv.includes('--dev'))for(const x of r.filter(x=>!x.pass&&(all||!x.held)))console.log([x.why,x.q,x.to.join(','),(x.kind?'!'+x.kind+' ':'')+(x.pages[0]||'-'),x.head].join(' | '))})()
