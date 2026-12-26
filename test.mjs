import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'

const read = path => readFileSync(path, 'utf8')
const schemes = JSON.parse(read('schemes.json'))
const names = Object.keys(schemes).filter(n => n.endsWith('.yaml')).map(n => n.slice(0,-5))
assert.equal(names.length, 11)
assert.deepEqual(readdirSync('packages').filter(n=>!n.startsWith('.')).sort(), names.sort())
for (const name of names) {
  const cwd = 'packages/' + name
  const pkg = JSON.parse(read(cwd + '/package.json'))
  const palette = JSON.parse(read(cwd + '/palette.json'))
  assert.equal(pkg.name, name)
  assert.equal(pkg.theme, true)
  assert.equal(pkg.themeAppearance, 'dark')
  assert.equal(palette.name, name)
  assert.equal(palette.themeDevHelpersVersion, pkg.devDependencies['@inkdropapp/theme-dev-helpers'])
  assert.deepEqual(pkg.styleSheets, ['ui.css','syntax.css','preview.css'])
  const accent = '#' + schemes[name+'.yaml'].match(/base0B: "([a-f0-9]{6})"/)[1]
  assert.equal(palette['--syntax-heading-color'], accent)
  assert.equal(palette['--mde-preview-heading-color'], accent)
  for (const sheet of pkg.styleSheets) {
    const css = read(cwd + '/styles/' + sheet)
    const tokens = [...css.matchAll(/(--[\w-]+): (#[\da-f]+);/g)]
    assert(tokens.length > 5)
    for (const [,key,value] of tokens) assert.equal(palette[key], value, name+' '+key)
  }
  const [pack] = JSON.parse(execFileSync('npm',['pack','--dry-run','--offline','--ignore-scripts','--json'],{cwd}))
  const expected = ['LICENSE','README.md','package.json','palette.json',...pkg.styleSheets.map(s=>'styles/'+s)]
  assert.deepEqual(pack.files.map(f => f.path).sort(), expected.sort())
  console.log(name, accent, 'OK')
}
