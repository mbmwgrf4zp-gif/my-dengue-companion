// Data and integration regression checks for the educational curriculum.
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const lessons=vm.runInNewContext(fs.readFileSync('dist/learn-content.js','utf8')+'\nJSON.parse(JSON.stringify(dengueLessons))');
assert.equal(lessons.length,19);
assert.equal(new Set(lessons.map(l=>l.title)).size,lessons.length);
assert.equal(new Set(lessons.map(l=>l.group)).size,5);
for(const l of lessons){
 assert(l.intro.length>30&&l.sections.length>=3&&l.sections.every(s=>s.length===2&&s[1].length>75),l.title);
 assert(l.take&&l.q&&l.why&&l.options.length===3&&Number.isInteger(l.correct)&&l.options[l.correct],l.title);
 assert.equal(new Set(l.options).size,3);
 assert(l.pdf>=5&&l.pdf<144&&l.pp&&l.guides.length&&l.guides.every(i=>Number.isInteger(i)&&i>=0&&i<21),l.title);
 assert(fs.existsSync('dist/'+l.art),l.title);
}
const html=fs.readFileSync('dist/index.html','utf8');
assert(html.indexOf('src="learn-content.js?v=')<html.indexOf('src="v3.js?v='));
assert(fs.readFileSync('dist/sw.js','utf8').includes('./learn-content.js?v='));
console.log(lessons.length+' lessons, '+lessons.reduce((n,l)=>n+l.sections.length,0)+' teaching sections, '+lessons.length+' cases; all references and assets verified.');
