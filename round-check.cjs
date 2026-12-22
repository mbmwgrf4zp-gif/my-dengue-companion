const fs=require('fs'),assert=require('node:assert/strict')
const modal={showModal(){this.open=true},close(){this.open=false},querySelector(){return {focus(){}}}}
const ui=Function('$',['sources','review','round'].map(k=>fs.readFileSync('dist/'+k+'.js','utf8')).join('\n')+';return roundUI')(id=>id==='library'?{}:modal)
let count=0
function walk(x=[]){
 if(x.length===6){
 let out=ui.summary(x)
 assert(!/undefined|NaN/.test(out))
 if(x[1]!==0)assert.match(out,/Reassess perfusion now/)
 if(x[3]!==1)assert.match(out,/Clarify concealed/)
 if(x[0]===2&&x[2]===0)assert.match(out,/conflicts/)
 count++;return
 }
 for(let j=0;j<[4,3,3,3,3,5][x.length];j++)walk([...x,j])
}
walk()
ui.open(1)
for(let j=0;j<7;j++){ui.pick(j);assert.match(modal.innerHTML,/Open|review|assessment|Further fluid/);ui.back()}
ui.open(2);ui.pick(1)
for(let j=0;j<5;j++){ui.pick(j);assert.equal(modal.innerHTML.match(/aria-pressed="true"/g).length,1)}
ui.open(3)
for(let j=0;j<3;j++){ui.pick(j);assert.equal(modal.innerHTML.match(/<polyline/g).length,7)}
ui.open(0);[0,0,0,0,0,0].forEach(ui.pick);ui.open(2,true);ui.back();assert.match(modal.innerHTML,/Round summary/)
console.log(count,'summaries, all scenarios, fluid choices, trajectory and return navigation passed')
