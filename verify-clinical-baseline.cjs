const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto')
const root = __dirname
const baseline = JSON.parse(fs.readFileSync(path.join(root, 'clinical-baseline.sha256.json'), 'utf8'))
let failed = false
for (const [file, expected] of Object.entries(baseline)) {
  const abs = path.join(root, file)
  const actual = fs.existsSync(abs) ? crypto.createHash('sha256').update(fs.readFileSync(abs)).digest('hex') : 'MISSING'
  if (actual !== expected) {
    failed = true
    console.error('PROTECTED FILE CHANGED:', file, 'expected', expected, 'actual', actual)
  }
}
if (failed) {
  console.error('Clinical integrity requires independent review. Do not edit the baseline to suppress this warning.')
  process.exit(1)
}
console.log('Protected baseline matches:', Object.keys(baseline).length, 'files (clinical source, guideline and existing tests).')
