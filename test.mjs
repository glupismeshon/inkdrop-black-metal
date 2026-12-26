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
assert.equal(palette['--syntax-heading-color'], '#f19eb7')
assert.equal(choices.default, 'Black Metal')
assert.equal(new Set(choices.enum).size, 11)
const [pack] = JSON.parse(execFileSync('npm', ['pack','--dry-run','--offline','--ignore-scripts','--json']))
const expected = ['LICENSE','README.md','package.json','palette.json','lib/main.js',
  ...pkg.styleSheets.map(file => 'styles/' + file)]
assert.deepEqual(pack.files.map(f => f.path).sort(), expected.sort())

const browser = await puppeteer.launch()
try {
  const page = await browser.newPage()
  await page.setContent('<body class="dark-mode"><aside></aside><section></section><pre></pre><div></div><article></article></body>')
  for (const sheet of ['layers','tokens','ui','syntax','markdown']) {
    await page.addStyleTag({path:'node_modules/@inkdropapp/css/'+sheet+'.css'})
  }
  for (const sheet of pkg.styleSheets) await page.addStyleTag({path:'styles/'+sheet})
  await page.addStyleTag({content:`
    aside { background: var(--sidebar-background) }
    section { background: var(--sidebar-menu-item-inactive-background,var(--sidebar-menu-item-active-background)) }
    pre { background: var(--mde-preview-codeblock-background-color) }
    div { background: var(--note-list-view-item-selected-background) }
    article { background: var(--editor-background) }
  `})
  await page.evaluate(() => { window.module = {exports:{}} })
  await page.addScriptTag({path:pkg.main})
  await page.evaluate(defaults => {
    window.handlers = {}
    window.env = {config:{observe(key,fn) {
      if (!defaults[key] || handlers[key]) throw Error(key)
      handlers[key] = fn
      fn(defaults[key])
      return {dispose(){delete handlers[key]}}
    }}}
    module.exports.activate(env)
  },Object.fromEntries(Object.entries(pkg.configSchema).map(([k,v])=>['black-metal.'+k,v.default])))
  for (const acrylic of [false,true]) {
    const sets = Array.from({length:4},()=>new Set())
    for (const choice of choices.enum) {
      const key = choice === choices.default ? 'black-metal' : 'black-metal-'+choice.toLowerCase().replaceAll(' ','-')
      const [a,b] = [...sources[key+'.yaml'].matchAll(/base0[AB]: "([a-f0-9]{6})"/g)].map(m => '#'+m[1])
      for (const mode of ['Original','Enhanced']) {
        const {bg,colors} = await page.evaluate((name,mode,acrylic)=>{
          document.body.classList.toggle('acrylic-window',acrylic)
          handlers['black-metal.colorScheme'](name)
          handlers['black-metal.accentIntensity'](mode)
          const css = getComputedStyle(document.documentElement)
          const colors=['primary-color','syntax-heading-color','mde-preview-heading-color','mde-preview-blockquote-border-color','syntax-keyword-color','syntax-string-color','syntax-name-function-color','editor-caret-color','link-color'].map(k=>css.getPropertyValue('--'+k).trim())
          const bg=['aside','section','pre','div','article'].map(sel=>getComputedStyle(document.querySelector(sel)).backgroundColor)
          return {bg,colors}
        },choice,mode,acrylic)
        assert.equal(bg[0].includes('/') || bg[0].startsWith('rgba'),acrylic)
        assert.equal(bg[4].startsWith('rgba'),acrylic)
        assert(!colors.includes(''))
        if (mode==='Original') assert.deepEqual(colors.slice(0,4),[b,b,b,a])
        else {
          assert.equal(new Set(colors.slice(4,7)).size,3)
          assert.equal(colors[0],colors[7])
          assert.equal(colors[0],colors[8])
          sets.forEach((set,i)=>set.add(bg[i]))
        }
      }
    }
    for (const set of sets) assert.equal(set.size,11)
    console.log(acrylic?'Acrylic':'Solid', '22 combinations passed')
  }
  assert(await page.evaluate(()=>{
    module.exports.activate(env)
    module.exports.deactivate()
    return !Object.keys(handlers).length && !document.querySelector('[data-black-metal],[data-bm-intensity]')
  }))
} finally { await browser.close() }
