const fs=require('fs'),assert=require('node:assert/strict')
const panels={},$=id=>panels[id]??={showModal(){this.open=true},setAttribute(){}}
const guide=Function('$',['sources','review'].map(f=>fs.readFileSync('dist/'+f+'.js','utf8')).join('\n')+';return roundsGuide')($)
let n=0
guide.add((name,hint,fn)=>{guide.show(n++);assert($('library').innerHTML.includes(name));assert(!/undefined|NaN/.test($('library').innerHTML))})
assert.equal(n,14)
for(const [j,pattern] of [/6–8 h/,/4–12 h/,/15–30 min/,/Daily/].entries())assert.match(guide.schedule(j),pattern)
const cases=[
[1,[0,1,0,0,1,1,0],/stopping/],[1,[0,1,0,0,0,1,0],/overload/],[1,[1,1,0,0,0,1,0],/shock/],
[8,[3000,1000,50],/4.00%/],[8,[1000,2000,50],/-2.00%/],[8,[1,2,0],/Check/],
[9,[95,50,20],/9.50/],[9,[57,100,20],/below the 6 \/ 12/],[9,[99,0,12],/Check/],
[10,[120,7.35,15,201,30],/HACOR 0/],[10,[121,7.24,10,100,46],/HACOR 25/],[10,[120,7.3,15,175,30],/HACOR 5 .*at or below/],
[11,[4,4,2],/Insufficient/],[11,[0,2,0],/Stage 2/],[11,[0,0,1],/Stage 3/],[11,[1,4,0],/At least stage 1/],
[12,[20,75],/55 mmHg.*grade II\./],[12,[21,80],/grade III.*compartment/],[12,[12,70],/grade I\./],
[13,[50,3,1,3],/ISTH 2/],[13,[49,6,0.99,7],/ISTH 7/],[13,[49,6,0.99,7.01],/ISTH 8/],[13,[100,6,1,8],/ISTH 5.*compatible/],[13,[100,null,1,8],/Complete/]]
for(let [i,v,re] of cases)assert.match(guide.evaluate(i,v),re)
console.log(n,'tools, four schedules and',cases.length,'cases passed')
