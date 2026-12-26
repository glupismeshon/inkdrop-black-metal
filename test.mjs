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

  for (const platform of ['darwin','win32']) {
    await page.evaluate(({platform,names})=>{
      document.body.className = 'platform-'+platform
      document.body.innerHTML = '<input><div class="cm-editor"><div class="cm-content" contenteditable="true" role="textbox"></div></div>'
      const settings = {'black-metal.keyboardShortcuts':true,'black-metal.colorScheme':names[0]}
      let vim = false, commands
      env.packages = {isPackageActive: () => vim}
      env.commands = {add(node,map){commands=map;return {dispose(){commands=null}}}}
      env.config.get = k => settings[k]
      env.config.set = (k,v) => {settings[k]=v;handlers[k](v)}
      module.exports.activate(env)
      module.exports.activate(env)
      const shiftKey=platform==='win32'
      const key=(code,extra={},target=document.body)=>{
        const e=new KeyboardEvent('keydown',{code,ctrlKey:true,shiftKey,bubbles:true,cancelable:true,...extra})
        target.dispatchEvent(e)
      }
      const check=i=>{
        if(settings['black-metal.colorScheme']!==names[i])throw Error('Expected '+names[i])
      }
      for(let i=1;i<=names.length;i++){
        key('BracketLeft',{key:'х'})
        check(i%names.length)
      }
      key('BracketRight');check(names.length-1)
      commands['black-metal:next-scheme']();check(0)
      for(const extra of [{altKey:true},{metaKey:true},{repeat:true},{ctrlKey:false},{isComposing:true}])key('BracketLeft',extra)
      key('BracketLeft',{},document.querySelector('input'))
      document.body.addEventListener('keydown',e=>e.preventDefault(),{once:true})
      key('BracketLeft');check(0)
      vim=true
      const editor=document.querySelector('.cm-content')
      key('BracketLeft',{shiftKey:false},editor);check(0)
      key('BracketRight',{shiftKey:false},editor);check(0)
      key('BracketLeft',{shiftKey:true},editor);check(1)
      settings['black-metal.keyboardShortcuts']=false
      key('BracketLeft');check(1)
      commands['black-metal:previous-scheme']();check(0)
      settings['black-metal.keyboardShortcuts']=true
      module.exports.deactivate()
      key('BracketLeft');check(0)
      if(commands || Object.keys(handlers).length)throw Error('Leaked commands or subscriptions')
    },{platform,names:choices.enum})
    console.log(platform,'shortcut simulation passed')
  }
} finally { await browser.close() }

// Inkdrop resolves relative README URLs against my.inkdrop.app/plugins/.
const links = [...read('README.md').matchAll(/\]\(([^)]+)\)/g)].map(m => new URL(m[1]))
const gallery = links.filter(u => u.pathname.includes('/comparisons/'))
assert.equal(new Set(gallery.map(u=>u.href)).size, choices.enum.length * 4)
for (const url of gallery) {
  assert.equal(url.origin, 'https://raw.githubusercontent.com')
  const path = url.pathname.slice(url.pathname.indexOf('comparisons/'))
  const png = readFileSync(path)
  assert.equal(png.readUInt32BE(16), path.endsWith('-preview.png') ? 960 : 3840)
}
