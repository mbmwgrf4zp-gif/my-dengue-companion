// Validate home state controls and the direct navigation map without patient input.
const assert=require('assert/strict'),fs=require('fs'),vm=require('vm');
const src=fs.readFileSync('dist/shell.js','utf8');
const els={};
const $=id=>els[id]??=( {innerHTML:'',style:{setProperty(){},getPropertyValue(){return ""}},classList:{add(){},remove(){}},querySelector(){return {focus(){}}}} );
const ctx={$,document:{body:{classList:{add(){}},dataset:{}}},window:{scrollTo(){}},leaveFocus(){},reference:'',reviewing:false,editing:false,previousReadings:()=>'',current:'start',path:[],v:{kg:0},textSafe:s=>s,sky:{mount(){},resultTime:()=> '12:20'},choose:()=>0,answers:{},fmt:x=>String(x)};
vm.createContext(ctx);vm.runInContext(src,ctx);
function home(current,path){ctx.current=current;ctx.path=path;vm.runInContext('shell33.home()',ctx);return els.companion.innerHTML}
let h=home('start',[]);
// v9: Home is one question on one screen. The owner approved moving the eight pathways behind the path, Treat shock and Other problems.
// v1.4: Need ICU? takes that place on Home. Other problems stays one tap behind it, and behind Treat shock.
const icu=fs.readFileSync('dist/needicu.js','utf8')+fs.readFileSync('dist/journey.js','utf8');
assert(h.includes('Need ICU?')&&h.includes("journey.open('icu')")&&icu.split("journey.open(").length>3&&/open\(\\'other\\'\)/.test(icu)&&src.includes('cik.home()'));
// v11: Not sure? opens Cik Aedes, whose page carries the step-by-step guide.
assert(fs.readFileSync('dist/ask.js','utf8').includes("page('Guide me step by step instead',()=>shell33.start(8))"));
const trip=fs.readFileSync('dist/journey.js','utf8');
for(let i=0;i<7;i++) assert(trip.includes('key('+i+',')||i===7,'pathway '+i);
assert(trip.includes('shell33.start(7)')&&trip.includes("journey.open('shock')"));
const side=fs.readFileSync('dist/workspace.js','utf8');
assert(side.includes("['Guided assessment',0],['ICU assessment',6]"));
assert(src.includes("showInfo(i===0?'sourcesApp':'aboutApp')"));
assert(els.appFoot.innerHTML.includes('onclick="learnV3.open()"'));
assert(els.appFoot.innerHTML.includes('onclick="libraryOpen()"'));
assert(els.appFoot.innerHTML.includes('onclick="meds.open()"'));
h=home('dStage',['start']);assert.match(h,/class="primary33" onclick="shell33.resume\(\)"/);assert(h.includes('Start new assessment'));
h=home('@major',['start','dStage']);assert.match(h,/class="primary33" onclick="shell33.reassess\(\)"/);assert(h.includes('Previous result · 12:20')&&h.includes('Start new assessment'));
assert(!h.includes('v3-quick'));
console.log('Home: one screen; all eight pathways behind the path, shock bar and Other problems; all three session states; CPG, monitoring and five persistent navigation entries verified.');
