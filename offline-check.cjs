const fs=require('fs'),assert=require('assert'),crypto=require('crypto'),vm=require('vm')
const hash=x=>crypto.createHash('sha256').update(x).digest('hex')
const src=fs.readFileSync('dist/sw.js','utf8'),html=fs.readFileSync('dist/index.html','utf8')
const events={},store=new Map(),cache={match:async key=>store.get(typeof key==='string'?key:key.url)?.clone(),addAll:async files=>{for(const f of files){assert.equal(f.cache,'reload');const path=new URL(f.url).pathname;const name=path==='/'?'index.html':path.slice(1);assert(fs.existsSync('dist/'+name),name);store.set(f.url,new Response(fs.readFileSync('dist/'+name)))}}}
const context={self:{registration:{scope:'https://example.test/'},addEventListener:(k,fn)=>events[k]=fn},caches:{open:async()=>cache,keys:async()=>[],delete:async()=>true},fetch:async()=>{throw Error('offline')},URL,Response,Request}
vm.createContext(context);vm.runInContext(src+'\nthis.filesTest=files;this.pdfHashTest=pdfHash;this.pdfNameTest=pdfName;this.cacheTest=cache;',context)
const files=context.filesTest
for(const m of html.matchAll(/(?:src|href)="([a-zA-Z0-9_-]+\.(?:js|css|svg|webmanifest)\?v=[^"]+)"/g)){assert(files.includes('./'+m[1]),m[1]);const [f,h]=m[1].split('?v=');assert.equal(hash(fs.readFileSync('dist/'+f)).slice(0,12),h,f)}
assert(files.includes('./icon.svg'));assert(!files.includes('./cpg-2026.pdf'));assert.equal(context.pdfHashTest,hash(fs.readFileSync('dist/cpg-2026.pdf')));let taken=0;context.self.skipWaiting=()=>{taken++};assert.equal(src.split('skipWaiting').length,2);assert(!/clients\.claim/.test(src));events.message({data:'other'});events.message({});assert.equal(taken,0);events.message({data:'dengue-update-confirmed'});assert.equal(taken,1);taken=0;process.on('exit',()=>assert.equal(taken,0,'install must not take over an open app'))
const manifest=JSON.parse(fs.readFileSync('dist/manifest.webmanifest','utf8'));for(const i of manifest.icons)assert(files.includes('./'+i.src))
async function fetchSW(req){let response;events.fetch({request:req,respondWith:p=>{response=p}});assert(response);return await response}
;(async()=>{
 let wait;events.install({waitUntil:p=>{wait=p}});await wait
 const realAdd=cache.addAll
 cache.addAll=async requests=>{await realAdd(requests);store.set('https://example.test/',new Response('<html>previous shell</html>'))}
 events.install({waitUntil:p=>{wait=p}});await assert.rejects(wait,/Stale offline shell/)
 cache.addAll=realAdd;events.install({waitUntil:p=>{wait=p}});await wait
 const url='https://example.test/cpg-2026.pdf'
 assert.equal((await fetchSW(new Request(url))).status,503)
 const pdf=fs.readFileSync('dist/cpg-2026.pdf')
 store.set(url,new Response(pdf,{headers:{'X-Dengue-PDF-Hash':context.pdfHashTest,'Content-Type':'application/pdf'}}))
 let res=await fetchSW(new Request(url));assert.equal((await res.arrayBuffer()).byteLength,pdf.length)
 for(const [range,expect] of [['bytes=0-99',100],['bytes=100-',pdf.length-100],['bytes=-42',42]]){res=await fetchSW(new Request(url,{headers:{Range:range}}));assert.equal(res.status,206);assert.equal((await res.arrayBuffer()).byteLength,expect)}
 res=await fetchSW(new Request(url,{headers:{Range:'bytes='+pdf.length+'-'}}));assert.equal(res.status,416)
 console.log('Offline manifest, hashes, install assets, missing-PDF fallback, full PDF and range reads passed ('+files.length+' assets)')
})().catch(e=>{console.error(e);process.exitCode=1})
