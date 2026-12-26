import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import puppeteer from 'puppeteer'

const read = file => readFileSync(file, 'utf8')
const pkg = JSON.parse(read('package.json'))
const palette = JSON.parse(read('palette.json'))
const sources = JSON.parse(read('schemes.json'))
const choices = pkg.configSchema.colorScheme
assert.equal(pkg.name, 'black-metal')
assert.equal(pkg.theme, true)
assert.equal(palette.name, pkg.name)
assert.equal(palette['--syntax-heading-color'], '#dd9999')
assert.equal(choices.default, 'Black Metal')
assert.equal(new Set(choices.enum).size, 11)
const [pack] = JSON.parse(execFileSync('npm', ['pack','--dry-run','--offline','--ignore-scripts','--json']))
const expected = ['LICENSE','README.md','package.json','palette.json','lib/main.js',
  ...pkg.styleSheets.map(file => 'styles/' + file)]
assert.deepEqual(pack.files.map(f => f.path).sort(), expected.sort())

const browser = await puppeteer.launch()
try {
  const page = await browser.newPage()
  for (const sheet of pkg.styleSheets) await page.addStyleTag({path:'styles/'+sheet})
  // Exercise the actual entry point with Inkdrop's config observer contract.
  await page.evaluate(() => { window.module = { exports: {} } })
  await page.addScriptTag({path:pkg.main})
  await page.evaluate(() => {
    window.env = { config: { observe(key, handler) {
      if (key !== 'black-metal.colorScheme' || window.switchTo) throw Error(key)
      window.switchTo = handler
      handler('Immortal')
      return { dispose() { delete window.switchTo } }
    } } }
    module.exports.activate(env)
  })
  const colors = () => page.evaluate(() => {
    const css = getComputedStyle(document.documentElement)
    return ['primary-color','syntax-heading-color','mde-preview-heading-color',
      'mde-preview-blockquote-border-color','editor-focused-selection-background',
      'sidebar-menu-item-active-background'].map(k => css.getPropertyValue('--'+k).trim())
  })
  assert.equal((await colors())[0], '#7799bb')
  for (const choice of [...choices.enum, choices.default]) {
    const key = choice === choices.default ? 'black-metal' : 'black-metal-'+choice.toLowerCase().replaceAll(' ','-')
    const source = sources[key+'.yaml']
    const [a,b] = [...source.matchAll(/base0[AB]: "([a-f0-9]{6})"/g)].map(m => '#'+m[1])
    await page.evaluate(value => window.switchTo(value), choice)
    assert.deepEqual(await colors(), [b,b,b,a,a+'66',a+'44'])
    console.log(choice, b)
  }
  assert(await page.evaluate(() => {
    module.exports.activate(env)
    module.exports.deactivate()
    return !window.switchTo && !document.documentElement.hasAttribute('data-black-metal')
  }))
} finally {
  await browser.close()
}
