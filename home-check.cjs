// Validate home state controls and the direct navigation map without patient input.
const assert=require('assert/strict'),fs=require('fs'),vm=require('vm');
const src=fs.readFileSync('dist/shell.js','utf8');
const els={};
const $=id=>els[id]??=( {innerHTML:'',style:{setProperty(){},getPropertyValue(){return ""}},classList:{add(){},remove(){}},querySelector(){return {focus(){}}}} );
const ctx={$,document:{body:{classList:{add(){}},dataset:{}}},window:{scrollTo(){}},leaveFocus(){},reference:'',reviewing:false,editing:false,previousReadings:()=>'',current:'start',path:[],v:{kg:0},textSafe:s=>s,sky:{mount(){},resultTime:()=> '12:20'},choose:()=>0,answers:{},fmt:x=>String(x)};
vm.createContext(ctx);vm.runInContext(src,ctx);
function home(current,path){ctx.current=current;ctx.path=path;vm.runInContext('shell33.home()',ctx);return els.companion.innerHTML}
let h=home('start',[]);
assert.match(h,/class="primary33" onclick="shell33.start\(8\)"/);
for(let i=0;i<8;i++) assert(h.includes('onclick="shell33.start('+i+')"'));
assert(h.includes('onclick="showInfo(\'sourcesApp\')"'));
assert(h.includes('onclick="walkOpen(0)"')&&h.includes('onclick="walkOpen(6)"'));
assert(els.appFoot.innerHTML.includes('onclick="learnV3.open()"'));
assert(els.appFoot.innerHTML.includes('onclick="libraryOpen()"'));
assert(els.appFoot.innerHTML.includes('onclick="meds.open()"'));
h=home('dStage',['start']);assert.match(h,/class="primary33" onclick="shell33.resume\(\)"/);assert(h.includes('Start new assessment'));
h=home('@major',['start','dStage']);assert.match(h,/class="primary33" onclick="shell33.reassess\(\)"/);assert(h.includes('View previous result · 12:20')&&h.includes('Start new assessment'));
assert(!h.includes('v3-quick'));
console.log('Home: eight one-tap pathways; all three session states; CPG, monitoring and five persistent navigation entries verified.');
