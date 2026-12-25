// The share message and link preview. node ux/share-check.cjs   (needs Playwright)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),path=require('path'),assert=require('assert/strict'),fs=require('fs')
;(async()=>{
 const html=fs.readFileSync(path.join(__dirname,'../dist/index.html'),'utf8'),live='https://mbmwgrf4zp-gif.github.io/my-dengue-companion/'
 assert(html.includes('property="og:url" content="'+live+'"'));assert(!/chatgpt\.site/.test(html));assert(html.includes('property="og:image" content="'+live+'share.jpg"'));const size=fs.statSync(path.join(__dirname,'../dist/share.jpg')).size;assert(size>2e4&&size<3e5,'picture small enough for WhatsApp '+size)
 const b=await chromium.launch(),p=await b.newPage();await p.addInitScript('navigator.share=async x=>{window.sent=x}');await p.goto('file://'+path.join(__dirname,'../dist/index.html'));await p.evaluate("v.kg='77';v.height='171'")
 await p.evaluate('shareApp()');const m=(await p.evaluate('sent')).text;console.log(m);const n=await p.evaluate('dengueLessons.length')
 assert(m.includes(n+' short lessons'),'counts are true');assert(m.length<420,'short');assert(m.endsWith('/dist/'));assert(!/77|171/.test(m.replace(/file:.*/,'')),'nothing about a patient');await b.close();console.log('All share checks passed')
})().catch(e=>{console.log('FAIL',e.message);process.exit(1)})
