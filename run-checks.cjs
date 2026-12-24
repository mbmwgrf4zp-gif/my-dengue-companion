const fs = require('node:fs'), path = require('node:path'), cp = require('node:child_process')
const root = __dirname
const command = args => {
  console.log('\n> node ' + args.join(' '))
  const r = cp.spawnSync(process.execPath, args, {cwd:root,stdio:'inherit'})
  return r.status === 0
}
let ok = command(['verify-clinical-baseline.cjs'])
for (const file of fs.readdirSync(path.join(root,'dist')).filter(x=>x.endsWith('.js'))) {
  if (!command(['--check','dist/'+file])) ok=false
}
for (const name of ['home','learn','offline','clinical-safety44','pathway-safety','med','review','round','safety','bedside']) {
  if (!command([name+'-check.cjs'])) ok=false
}
console.log(ok?'All integrity, syntax and ten regression checks passed.':'One or more checks failed.')
process.exitCode = ok?0:1
